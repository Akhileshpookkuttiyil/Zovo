"""
Core utility functions for shoppingbuddy project.
"""
from django.db.models import Sum, F


def get_client_ip(request):
    """Get client IP address from request."""
    x_forwarded_for = request.META.get('HTTP_X_FORWARDED_FOR')
    if x_forwarded_for:
        ip = x_forwarded_for.split(',')[0]
    else:
        ip = request.META.get('REMOTE_ADDR')
    return ip


def generate_unique_slug(model, field_value, slug_field='slug'):
    """Generate a unique slug for a model instance."""
    from django.utils.text import slugify
    import re

    base_slug = slugify(field_value)
    slug = base_slug
    counter = 1

    while model._default_manager.filter(**{slug_field: slug}).exists():
        slug = f"{base_slug}-{counter}"
        counter += 1

    return slug


def calculate_cart_total(cart_items):
    """Calculate total price of cart items."""
    total = 0
    for item in cart_items:
        total += item.get_total_price()
    return total


def format_price(price, currency_symbol='$'):
    """Format price with currency symbol."""
    return f"{currency_symbol}{price:.2f}"