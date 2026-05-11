"""Core context processors."""
from django.conf import settings
from django.db.utils import OperationalError, ProgrammingError


def global_context(request):
    categories = []
    cart_item_count = 0

    try:
        from products.models import Category

        categories = Category.objects.filter(is_active=True, parent__isnull=True).order_by('name')[:12]
    except (OperationalError, ProgrammingError, ImportError):
        categories = []

    try:
        from cart.utils import get_cart_item_count

        cart_item_count = get_cart_item_count(request)
    except (OperationalError, ProgrammingError, ImportError):
        cart_item_count = 0

    return {
        'nav_categories': categories,
        'cart_item_count': cart_item_count,
        'currency_symbol': getattr(settings, 'CURRENCY_SYMBOL', '₹'),
    }
