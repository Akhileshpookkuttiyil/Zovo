from django.contrib import admin

from .models import ProductReview


@admin.register(ProductReview)
class ProductReviewAdmin(admin.ModelAdmin):
    list_display = ('product', 'user', 'rating', 'is_approved', 'created')
    list_filter = ('rating', 'is_approved')
    search_fields = ('product__name', 'user__username', 'title', 'comment')
