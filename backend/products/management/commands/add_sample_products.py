from django.core.management.base import BaseCommand
from products.models import Product, Category
from decimal import Decimal
import random


class Command(BaseCommand):
    help = 'Adds professional sample products with modern e-commerce features'

    def handle(self, *args, **options):
        # Create categories if they don't exist
        categories = [
            'Electronics',
            'Fashion',
            'Home & Kitchen',
            'Books',
            'Beauty'
        ]

        created_categories = []
        for cat_name in categories:
            category, created = Category.objects.get_or_create(
                name=cat_name,
                slug=cat_name.lower().replace(' ', '-')
            )
            created_categories.append(category)

        # Create featured products with professional descriptions
        products_data = [
            {
                'name': 'Wireless Noise-Cancelling Headphones',
                'description': 'Premium over-ear headphones with 30-hour battery life, adaptive noise cancellation, and spatial audio. Perfect for both work and travel.',
                'price': Decimal('299.99'),
                'stock': 45,
                'color': '#2c3e50',
                'is_featured': True,
                'category': created_categories[0]
            },
            {
                'name': 'Smart LED Desk Lamp',
                'description': 'Adjustable brightness and color temperature with smart home integration. Built-in wireless charging and USB-C port.',
                'price': Decimal('89.99'),
                'stock': 120,
                'color': '#3498db',
                'is_featured': True,
                'category': created_categories[2]
            },
            {
                'name': 'Organic Cotton T-Shirt',
                'description': 'Eco-friendly, sustainable fashion. Made from 100% organic cotton with a modern fit and premium feel.',
                'price': Decimal('24.99'),
                'stock': 300,
                'color': '#e74c3c',
                'is_featured': False,
                'category': created_categories[1]
            }
        ]

        # Add products
        for data in products_data:
            Product.objects.get_or_create(
                name=data['name'],
                defaults={
                    'description': data['description'],
                    'price': data['price'],
                    'stock': data['stock'],
                    'color': data['color'],
                    'is_featured': data['is_featured'],
                    'category': data['category']
                }
            )

        self.stdout.write(self.style.SUCCESS('Successfully added 3 professional sample products!'))