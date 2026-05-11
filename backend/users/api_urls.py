from django.urls import include, path
from rest_framework.routers import DefaultRouter
from .api_views import ProfileViewSet, AddressViewSet, RegisterAPIView

router = DefaultRouter()
router.register(r'profile', ProfileViewSet, basename='profile')
router.register(r'addresses', AddressViewSet, basename='address')

urlpatterns = [
    path('', include(router.urls)),
    path('register/', RegisterAPIView.as_view(), name='api-register'),
]
