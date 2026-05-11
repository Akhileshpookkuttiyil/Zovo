from rest_framework import viewsets, permissions
from .models import Order
from .serializers import OrderSerializer

class OrderViewSet(viewsets.ReadOnlyModelViewSet):
    serializer_class = OrderSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        user = self.request.user
        
        # Superusers see everything
        if user.is_superuser:
            return Order.objects.all().prefetch_related('items', 'payments')
            
        # Sellers see orders for their store
        if hasattr(user, 'store'):
            return Order.objects.filter(store=user.store).prefetch_related('items', 'payments')
            
        # Regular users see their own orders
        return Order.objects.filter(user=user).prefetch_related('items', 'payments')

    def get_object(self):
        # DRF will use get_queryset() to find the object, 
        # so this automatically enforces the same isolation for detail views.
        return super().get_object()
