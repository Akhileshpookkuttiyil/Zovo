try:
    from rest_framework import serializers, viewsets
except ImportError:  # pragma: no cover
    serializers = None
    viewsets = None

from .models import Category, Product


if serializers is not None and viewsets is not None:

    class CategorySerializer(serializers.ModelSerializer):
        class Meta:
            model = Category
            fields = ['id', 'name', 'slug']


    class ProductSerializer(serializers.ModelSerializer):
        category = CategorySerializer(read_only=True)
        images = serializers.SerializerMethodField()
        average_rating = serializers.SerializerMethodField()

        class Meta:
            model = Product
            fields = ['id', 'name', 'slug', 'price', 'discount_price', 'stock', 'category', 'images', 'average_rating']

        def get_images(self, obj):
            # Assuming obj.images is the related name for ProductImage
            return [self.context['request'].build_absolute_uri(img.image.url) for img in obj.images.all()]

        def get_average_rating(self, obj):
            from django.db.models import Avg
            avg = obj.reviews.filter(is_approved=True).aggregate(Avg('rating'))['rating__avg']
            return round(avg, 1) if avg else 0.0


    class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
        queryset = Category.objects.filter(is_active=True)
        serializer_class = CategorySerializer


    class ProductViewSet(viewsets.ReadOnlyModelViewSet):
        queryset = Product.objects.filter(is_active=True).select_related('category')
        serializer_class = ProductSerializer

else:
    CategoryViewSet = None
    ProductViewSet = None
