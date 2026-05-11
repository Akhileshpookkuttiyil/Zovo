urlpatterns = []

try:
    from rest_framework.routers import DefaultRouter

    from .api_views import CategoryViewSet, ProductViewSet

    router = DefaultRouter()
    if CategoryViewSet is not None:
        router.register('categories', CategoryViewSet, basename='api-categories')
    if ProductViewSet is not None:
        router.register('', ProductViewSet, basename='api-products')

    urlpatterns += router.urls
except ImportError:  # pragma: no cover
    pass
