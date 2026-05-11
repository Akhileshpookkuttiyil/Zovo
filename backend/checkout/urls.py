from django.urls import path

from . import views

app_name = 'checkout'

urlpatterns = [
    path('', views.checkout, name='index'),
    path('success/<str:order_number>/', views.success, name='success'),
]
