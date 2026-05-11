from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .api_views import CheckoutViewSet

router = DefaultRouter()
router.register(r'', CheckoutViewSet, basename='checkout')

urlpatterns = [
    path('', include(router.urls)),
]
