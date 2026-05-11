from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, redirect, render

from products.models import Product

from .models import CartItem
from .utils import get_cart_totals, get_or_create_cart


def cart_detail(request):
    cart = get_or_create_cart(request)
    cart_items = cart.items.select_related('product').all()
    totals = get_cart_totals(cart)

    return render(
        request,
        'cart/detail.html',
        {
            'cart': cart,
            'cart_items': cart_items,
            **totals,
        },
    )


def add_to_cart(request, product_id):
    product = get_object_or_404(Product, pk=product_id, is_active=True)
    if product.stock <= 0:
        messages.warning(request, 'This product is currently out of stock.')
        return redirect('products:detail', slug=product.slug)

    cart = get_or_create_cart(request)

    cart_item, created = CartItem.objects.get_or_create(cart=cart, product=product)

    if not created and cart_item.quantity >= product.stock:
        messages.warning(request, 'No more stock available for this item.')
        return redirect('cart:detail')

    if created:
        cart_item.quantity = 1
    else:
        cart_item.quantity += 1
    cart_item.save()

    messages.success(request, f'{product.name} added to cart.')
    return redirect('cart:detail')


def decrease_item(request, item_id):
    cart = get_or_create_cart(request)
    item = get_object_or_404(CartItem, pk=item_id, cart=cart)

    if item.quantity > 1:
        item.quantity -= 1
        item.save(update_fields=['quantity', 'modified'])
    else:
        item.delete()

    return redirect('cart:detail')


def remove_item(request, item_id):
    cart = get_or_create_cart(request)
    item = get_object_or_404(CartItem, pk=item_id, cart=cart)
    item.delete()
    messages.info(request, 'Item removed from cart.')
    return redirect('cart:detail')


def clear_cart(request):
    cart = get_or_create_cart(request)
    cart.items.all().delete()
    messages.info(request, 'Cart cleared.')
    return redirect('cart:detail')


@login_required
def move_to_wishlist(request, item_id):
    cart = get_or_create_cart(request)
    item = get_object_or_404(CartItem, pk=item_id, cart=cart)

    from wishlist.models import WishlistItem

    WishlistItem.objects.get_or_create(user=request.user, product=item.product)
    item.delete()
    messages.success(request, 'Moved item to wishlist.')
    return redirect('cart:detail')
