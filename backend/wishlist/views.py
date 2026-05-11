from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, redirect, render

from products.models import Product

from .models import WishlistItem


@login_required
def wishlist_list(request):
    items = WishlistItem.objects.filter(user=request.user).select_related('product', 'product__category')
    return render(request, 'wishlist/list.html', {'items': items})


@login_required
def add_to_wishlist(request, product_id):
    product = get_object_or_404(Product, pk=product_id, is_active=True)
    _, created = WishlistItem.objects.get_or_create(user=request.user, product=product)
    if created:
        messages.success(request, 'Product added to wishlist.')
    else:
        messages.info(request, 'Product already in wishlist.')
    return redirect('products:detail', slug=product.slug)


@login_required
def remove_from_wishlist(request, item_id):
    item = get_object_or_404(WishlistItem, pk=item_id, user=request.user)
    item.delete()
    messages.info(request, 'Removed from wishlist.')
    return redirect('wishlist:list')
