from django.contrib import messages
from django.contrib.auth.decorators import login_required
from django.shortcuts import get_object_or_404, redirect

from products.models import Product

from .forms import ProductReviewForm
from .models import ProductReview


@login_required
def add_review(request, product_id):
    product = get_object_or_404(Product, pk=product_id, is_active=True)
    existing_review = ProductReview.objects.filter(user=request.user, product=product).first()

    if request.method == 'POST':
        form = ProductReviewForm(request.POST, instance=existing_review)
        if form.is_valid():
            review = form.save(commit=False)
            review.user = request.user
            review.product = product
            review.save()
            messages.success(request, 'Review submitted successfully.')

    return redirect('products:detail', slug=product.slug)


@login_required
def delete_review(request, review_id):
    review = get_object_or_404(ProductReview, pk=review_id, user=request.user)
    product_slug = review.product.slug
    if request.method == 'POST':
        review.delete()
        messages.info(request, 'Review deleted.')
    return redirect('products:detail', slug=product_slug)
