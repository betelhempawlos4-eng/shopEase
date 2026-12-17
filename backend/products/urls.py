
from django.urls import path
from . import views

urlpatterns = [
    # ShopEase Homepage
    path('', views.home, name='home'),
]