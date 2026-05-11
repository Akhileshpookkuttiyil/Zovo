from decimal import Decimal
from django.db import transaction
from django.core.exceptions import PermissionDenied
from orders.models import Order, OrderItem, Payment
from cart.utils import get_cart_totals
from users.models import Address

class CheckoutService:
    @staticmethod
    def create_order_from_cart(user, cart, checkout_data):
        """
        Encapsulates the logic of creating an order from a cart.
        Logic extracted from checkout/views.py for headless support.
        """
        # Security Check: Verify Address Ownership
        shipping_addr_id = checkout_data.get('shipping_address')
        billing_addr_id = checkout_data.get('billing_address')
        
        try:
            shipping_address = Address.objects.get(pk=shipping_addr_id, user=user)
            billing_address = Address.objects.get(pk=billing_addr_id, user=user)
        except Address.DoesNotExist:
            raise PermissionDenied("Invalid address or address does not belong to user.")

        cart_items = cart.items.select_related('product').select_for_update().all()
        
        # Re-validate stock with locked rows
        out_of_stock_items = []
        for item in cart_items:
            product = item.product
            if not product.is_active or item.quantity > product.stock:
                out_of_stock_items.append(product.name)

        if out_of_stock_items:
            raise ValueError(f"Items out of stock: {', '.join(out_of_stock_items)}")

        subtotal = sum(item.get_total_price() for item in cart_items)

        # Split items by store
        store_items = {}
        for item in cart_items:
            store = item.product.store
            if store not in store_items:
                store_items[store] = []
            store_items[store].append(item)

        orders = []
        with transaction.atomic():
            for store, items in store_items.items():
                subtotal = sum(item.get_total_price() for item in items)
                # For simplicity, divide shipping evenly or apply per-store rules
                shipping = get_cart_totals(cart)['shipping'] / len(store_items)
                tax = (subtotal * Decimal('0.05')).quantize(Decimal('0.01'))
                total = subtotal + shipping + tax

                order = Order.objects.create(
                    user=user,
                    store=store,
                    shipping_address=shipping_address,
                    billing_address=billing_address,
                    payment_method=checkout_data['payment_method'],
                    notes=checkout_data.get('notes', ''),
                    subtotal=subtotal,
                    shipping_cost=shipping,
                    tax_amount=tax,
                    total=total,
                )

                for item in items:
                    OrderItem.objects.create(
                        order=order,
                        product=item.product,
                        product_name=item.product.name,
                        product_sku=item.product.sku,
                        unit_price=item.product.final_price,
                        quantity=item.quantity,
                    )
                    # Decrement stock
                    product = item.product
                    product.stock -= item.quantity
                    product.save(update_fields=['stock'])

                Payment.objects.create(order=order, amount=total, status='pending')
                orders.append(order)

            cart.checked_out = True
            cart.save(update_fields=['checked_out', 'modified'])
            cart.items.all().delete()

            return orders
