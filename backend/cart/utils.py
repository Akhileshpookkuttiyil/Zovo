from decimal import Decimal

from django.db.models import Sum

from .models import Cart, CartItem


def get_or_create_cart(request):
    session_key = request.session.session_key
    if not session_key:
        request.session.create()
        session_key = request.session.session_key

    guest_cart = Cart.objects.filter(session_key=session_key, checked_out=False).first()

    if request.user.is_authenticated:
        user_cart = Cart.objects.filter(user=request.user, checked_out=False).first()

        if user_cart is None and guest_cart is not None:
            guest_cart.user = request.user
            guest_cart.save(update_fields=['user', 'modified'])
            return guest_cart

        if user_cart is None:
            user_cart = Cart.objects.create(user=request.user, session_key=session_key, checked_out=False)
            return user_cart

        if guest_cart is not None and guest_cart.pk != user_cart.pk:
            for guest_item in guest_cart.items.select_related('product').all():
                item, created = CartItem.objects.get_or_create(
                    cart=user_cart,
                    product=guest_item.product,
                    defaults={'quantity': guest_item.quantity},
                )
                if not created:
                    item.quantity += guest_item.quantity
                    item.save(update_fields=['quantity', 'modified'])
            guest_cart.delete()

        if user_cart.session_key != session_key:
            user_cart.session_key = session_key
            user_cart.save(update_fields=['session_key', 'modified'])

        return user_cart

    cart = guest_cart
    if cart is None:
        cart = Cart.objects.create(session_key=session_key, checked_out=False)
    return cart


def get_cart_totals(cart):
    subtotal = Decimal('0.00')
    for item in cart.items.select_related('product').all():
        subtotal += item.get_total_price()

    shipping = Decimal('0.00') if subtotal >= Decimal('999.00') or subtotal == 0 else Decimal('75.00')
    tax = (subtotal * Decimal('0.05')).quantize(Decimal('0.01'))
    total = subtotal + shipping + tax

    return {
        'subtotal': subtotal,
        'shipping': shipping,
        'tax': tax,
        'total': total,
    }


def get_cart_item_count(request):
    try:
        cart = get_or_create_cart(request)
    except Exception:
        return 0

    count = cart.items.aggregate(total=Sum('quantity')).get('total')
    return count or 0
