from django.urls import include, path
from rest_framework_simplejwt.views import (
    TokenObtainPairView,
    TokenRefreshView,
)

urlpatterns = [
    path('token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
    path('products/', include('products.api_urls')),
    path('cart/', include('cart.api_urls')),
    path('checkout/', include('checkout.api_urls')),
    path('orders/', include('orders.api_urls')),
    path('users/', include('users.api_urls')),
]
