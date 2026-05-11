from django.contrib import messages
from django.core.paginator import Paginator
from django.db.models import Q
from django.shortcuts import get_object_or_404, redirect, render

from reviews.forms import ProductReviewForm

from .forms import ProductFilterForm
from .models import Category, Product


def product_list(request, category_slug=None):
    products = Product.objects.filter(is_active=True, category__is_active=True).select_related('category')
    category = None

    if category_slug:
        category = get_object_or_404(Category, slug=category_slug, is_active=True)
        products = products.filter(category=category)

    filter_form = ProductFilterForm(request.GET or None)
    if filter_form.is_valid():
        query = filter_form.cleaned_data.get('q')
        min_price = filter_form.cleaned_data.get('min_price')
        max_price = filter_form.cleaned_data.get('max_price')
        sort = filter_form.cleaned_data.get('sort')

        if query:
            products = products.filter(
                Q(name__icontains=query)
                | Q(description__icontains=query)
                | Q(brand__icontains=query)
                | Q(sku__icontains=query)
            )
        if min_price is not None:
            products = products.filter(price__gte=min_price)
        if max_price is not None:
            products = products.filter(price__lte=max_price)

        if sort == 'price_low':
            products = products.order_by('price')
        elif sort == 'price_high':
            products = products.order_by('-price')
        elif sort == 'name':
            products = products.order_by('name')
        else:
            products = products.order_by('-created')

    paginator = Paginator(products, 12)
    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)

    return render(
        request,
        'products/list.html',
        {
            'category': category,
            'page_obj': page_obj,
            'filter_form': filter_form,
        },
    )


def product_detail(request, slug):
    product = get_object_or_404(Product.objects.select_related('category'), slug=slug, is_active=True)
    related_products = Product.objects.filter(
        category=product.category,
        is_active=True,
    ).exclude(pk=product.pk)[:4]

    approved_reviews = product.reviews.filter(is_approved=True).select_related('user').order_by('-created')
    user_review = None
    in_wishlist = False

    if request.user.is_authenticated:
        user_review = product.reviews.filter(user=request.user).first()
        in_wishlist = request.user.wishlist_items.filter(product=product).exists()

    if request.method == 'POST':
        if not request.user.is_authenticated:
            return redirect('users:login')

        review_form = ProductReviewForm(request.POST, instance=user_review)
        if review_form.is_valid():
            review = review_form.save(commit=False)
            review.user = request.user
            review.product = product
            review.save()
            messages.success(request, 'Your review has been saved.')
            return redirect('products:detail', slug=product.slug)
    else:
        review_form = ProductReviewForm(instance=user_review)

    return render(
        request,
        'products/detail.html',
        {
            'product': product,
            'related_products': related_products,
            'reviews': approved_reviews,
            'review_form': review_form,
            'in_wishlist': in_wishlist,
        },
    )
