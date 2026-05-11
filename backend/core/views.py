from django.db.models import Q
from django.shortcuts import render

from products.models import Product


def home(request):
    featured_products = Product.objects.filter(is_active=True, is_featured=True).select_related('category')[:8]
    latest_products = Product.objects.filter(is_active=True).select_related('category').order_by('-created')[:8]

    return render(
        request,
        'core/home.html',
        {
            'featured_products': featured_products,
            'latest_products': latest_products,
        },
    )


def about(request):
    return render(request, 'core/about.html')


def contact(request):
    return render(request, 'core/contact.html')


def search(request):
    query = request.GET.get('q', '').strip()
    products = Product.objects.filter(is_active=True).select_related('category')

    if query:
        products = products.filter(
            Q(name__icontains=query)
            | Q(description__icontains=query)
            | Q(brand__icontains=query)
            | Q(category__name__icontains=query)
        )

    return render(
        request,
        'core/search.html',
        {
            'query': query,
            'products': products[:48],
            'count': products.count(),
        },
    )
