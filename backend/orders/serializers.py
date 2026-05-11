from rest_framework import serializers
from .models import Order, OrderItem, Payment
from users.api_views import AddressSerializer

class OrderItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(read_only=True)
    total = serializers.DecimalField(max_digits=10, decimal_places=2, source='line_total', read_only=True)
    product_image = serializers.SerializerMethodField()

    class Meta:
        model = OrderItem
        fields = ['id', 'product', 'product_name', 'product_sku', 'unit_price', 'quantity', 'total', 'product_image']

    def get_product_image(self, obj):
        if obj.product and obj.product.image:
            request = self.context.get('request')
            if request:
                return request.build_absolute_uri(obj.product.image.url)
            return obj.product.image.url
        return None

class PaymentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Payment
        fields = ['id', 'transaction_id', 'status', 'amount', 'paid_at']

class OrderSerializer(serializers.ModelSerializer):
    items = OrderItemSerializer(many=True, read_only=True)
    payments = PaymentSerializer(many=True, read_only=True)
    store_name = serializers.CharField(source='store.name', read_only=True)
    shipping_address = AddressSerializer(read_only=True)

    class Meta:
        model = Order
        fields = [
            'id', 'order_number', 'store', 'store_name', 'status', 
            'payment_status', 'payment_method', 'subtotal', 
            'shipping_cost', 'tax_amount', 'total', 'created', 
            'items', 'payments', 'shipping_address'
        ]
