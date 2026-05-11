"""Core URL configuration for shoppingbuddy project."""
from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path

admin.site.site_header = 'ShoppingBuddy Admin'
admin.site.site_title = 'ShoppingBuddy Admin Portal'
admin.site.index_title = 'Store Management'

urlpatterns = [
    path('admin/', admin.site.urls),
    path('', include('core.urls')),
    path('products/', include('products.urls')),
    path('cart/', include('cart.urls')),
    path('checkout/', include('checkout.urls')),
    path('orders/', include('orders.urls')),
    path('users/', include('users.urls')),
    path('accounts/', include(('users.urls', 'users'), namespace='accounts')),
    path('reviews/', include('reviews.urls')),
    path('wishlist/', include('wishlist.urls')),
]

if 'rest_framework' in settings.INSTALLED_APPS:
    urlpatterns.append(path('api/', include('config.api_urls')))

if 'debug_toolbar' in settings.INSTALLED_APPS:
    urlpatterns.append(path('__debug__/', include('debug_toolbar.urls')))

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
    urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
