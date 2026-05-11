from django.urls import path

from .views import (
    UserLoginView,
    address_create,
    address_delete,
    address_edit,
    address_list,
    address_set_default,
    dashboard,
    logout_view,
    profile,
    register,
)

app_name = 'users'

urlpatterns = [
    path('register/', register, name='register'),
    path('login/', UserLoginView.as_view(), name='login'),
    path('logout/', logout_view, name='logout'),
    path('dashboard/', dashboard, name='dashboard'),
    path('profile/', profile, name='profile'),
    path('addresses/', address_list, name='address_list'),
    path('addresses/add/', address_create, name='address_add'),
    path('addresses/<int:pk>/edit/', address_edit, name='address_edit'),
    path('addresses/<int:pk>/delete/', address_delete, name='address_delete'),
    path('addresses/<int:pk>/set-default/', address_set_default, name='address_set_default'),
]
