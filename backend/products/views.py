from django.shortcuts import render
from .models import Product


def home(request):
    products = Product.objects.filter(is_available=True)

    return render(request, 'index.html', {
        'products': products
    })