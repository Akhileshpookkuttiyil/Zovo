from django.urls import path

from . import views

app_name = 'cart'

urlpatterns = [
    path('', views.cart_detail, name='detail'),
    path('add/<int:product_id>/', views.add_to_cart, name='add'),
    path('decrease/<int:item_id>/', views.decrease_item, name='decrease'),
    path('remove/<int:item_id>/', views.remove_item, name='remove'),
    path('clear/', views.clear_cart, name='clear'),
    path('move-to-wishlist/<int:item_id>/', views.move_to_wishlist, name='move_to_wishlist'),

    # Legacy aliases for backward compatibility
    path('CartDetails', views.cart_detail, name='cart_details'),
    path('cartAdd/<int:product_id>', views.add_to_cart, name='cartAdd'),
    path('cartMin/<int:item_id>', views.decrease_item, name='cartMin'),
    path('cartdel/<int:item_id>', views.remove_item, name='cartdel'),
    path('clear_cart', views.clear_cart, name='clear_cart'),
]
