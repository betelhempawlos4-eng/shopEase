from django.shortcuts import render, get_object_or_404
from .models import Product, Category


def home(request):
    products = Product.objects.filter(
        is_available=True
    ).select_related('category')

    categories = Category.objects.all()

    return render(request, 'index.html', {
        'products': products,
        'categories': categories
    })


def wishlist(request):
    products = Product.objects.filter(
        is_available=True
    )

    return render(request, 'wishlist.html', {
        'products': products
    })


def product_detail(request, product_id):
    product = get_object_or_404(
        Product,
        id=product_id,
        is_available=True
    )

    related_products = Product.objects.filter(
        category=product.category,
        is_available=True
    ).exclude(
        id=product.id
    )[:4]

    return render(request, 'product_detail.html', {
        'product': product,
        'related_products': related_products
    })