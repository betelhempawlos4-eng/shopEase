from django.contrib import admin
from .models import Order, OrderItem


class OrderItemInline(admin.TabularInline):
    model = OrderItem
    extra = 0
    readonly_fields = ('price',)


@admin.register(Order)
class OrderAdmin(admin.ModelAdmin):

    list_display = (
        'id',
        'user',
        'full_name',
        'phone',
        'total_amount',
        'status',
        'created_at'
    )

    list_filter = ('status', 'created_at')

    search_fields = (
        'full_name',
        'phone',
        'user__username'
    )

    list_editable = ('status',)

    readonly_fields = ('created_at',)

    inlines = [OrderItemInline]

    ordering = ('-created_at',)