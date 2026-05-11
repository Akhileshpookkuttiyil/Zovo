from decimal import Decimal

from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.db import transaction
from django.shortcuts import get_object_or_404, redirect, render

from cart.utils import get_cart_totals, get_or_create_cart
from orders.models import Order, OrderItem, Payment

from .forms import CheckoutForm


def _create_order_from_cart(user, cart, form, cart_items):
    """Helper to create order within atomic transaction with locked items."""
    subtotal = sum(item.get_total_price() for item in cart_items)
    shipping = get_cart_totals(cart)['shipping']  # shipping based on subtotal
    tax = (subtotal * Decimal('0.05')).quantize(Decimal('0.01'))
    total = subtotal + shipping + tax

    order = Order.objects.create(
        user=user,
        shipping_address=form.cleaned_data['shipping_address'],
        billing_address=form.cleaned_data['billing_address'],
        payment_method=form.cleaned_data['payment_method'],
        notes=form.cleaned_data['notes'],
        subtotal=subtotal,
        shipping_cost=shipping,
        tax_amount=tax,
        total=total,
    )

    for item in cart_items:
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

    cart.checked_out = True
    cart.save(update_fields=['checked_out', 'modified'])
    cart.items.all().delete()

    return order


@login_required
def checkout(request):
    cart = get_or_create_cart(request)

    if not cart.items.exists():
        messages.warning(request, 'Your cart is empty.')
        return redirect('cart:detail')

    if not request.user.addresses.exists():
        messages.info(request, 'Please add an address before checkout.')
        return redirect('users:address_add')

    # For GET or invalid POST, we fetch cart items normally for display
    cart_items = cart.items.select_related('product').all()
    totals = get_cart_totals(cart)

    form = CheckoutForm(request.POST or None, user=request.user)
    if request.method == 'POST' and form.is_valid():
        try:
            with transaction.atomic():
                # Lock cart items and products for update to prevent race conditions
                cart_items_locked = cart.items.select_related('product').select_for_update().all()

                # Re-validate stock with locked rows
                out_of_stock_items = []
                for item in cart_items_locked:
                    product = item.product
                    if not product.is_active or item.quantity > product.stock:
                        out_of_stock_items.append(product.name)

                if out_of_stock_items:
                    messages.error(request, f'The following items are out of stock or quantity exceeds availability: {", ".join(out_of_stock_items)}. Please update your cart.')
                    return redirect('cart:detail')

                # Create order using locked items
                order = _create_order_from_cart(request.user, cart, form, cart_items_locked)

            messages.success(request, 'Order placed successfully.')
            return redirect('checkout:success', order_number=order.order_number)
        except Exception as e:
            messages.error(request, f'An error occurred while processing your order: {str(e)}')
            return redirect('cart:detail')

    return render(
        request,
        'checkout/checkout.html',
        {
            'form': form,
            'cart_items': cart_items,
            **totals,
        },
    )


@login_required
def success(request, order_number):
    order = get_object_or_404(Order, user=request.user, order_number=order_number)
    return render(request, 'checkout/success.html', {'order': order})
