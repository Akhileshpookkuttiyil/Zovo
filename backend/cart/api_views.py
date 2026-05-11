from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.permissions import AllowAny, IsAuthenticated
from .models import Cart, CartItem
from .serializers import CartSerializer, CartItemSerializer
from products.models import Product

class CartViewSet(viewsets.ModelViewSet):
    serializer_class = CartSerializer
    permission_classes = [AllowAny]

    def get_queryset(self):
        if self.request.user.is_authenticated:
            return Cart.objects.filter(user=self.request.user, checked_out=False)
        
        session_key = self.request.query_params.get('session_key')
        if session_key:
            return Cart.objects.filter(session_key=session_key, checked_out=False, user__isnull=True)
        return Cart.objects.none()

    @action(detail=False, methods=['post'])
    def add_item(self, request):
        product_id = request.data.get('product_id')
        quantity = int(request.data.get('quantity', 1))
        session_key = request.data.get('session_key')
        
        product = Product.objects.get(pk=product_id, is_active=True)
        
        if request.user.is_authenticated:
            cart, _ = Cart.objects.get_or_create(user=request.user, checked_out=False)
        elif session_key:
            cart, _ = Cart.objects.get_or_create(session_key=session_key, user__isnull=True, checked_out=False)
        else:
            return Response({'error': 'session_key required for guest cart'}, status=status.HTTP_400_BAD_REQUEST)

        cart_item, created = CartItem.objects.get_or_create(cart=cart, product=product)
        if not created:
            cart_item.quantity += quantity
        else:
            cart_item.quantity = quantity
        cart_item.save()

        return Response(CartSerializer(cart).data)

    @action(detail=False, methods=['post'], permission_classes=[IsAuthenticated])
    def merge_cart(self, request):
        session_key = request.data.get('session_key')
        if not session_key:
            return Response({'error': 'session_key required'}, status=status.HTTP_400_BAD_REQUEST)

        try:
            guest_cart = Cart.objects.get(session_key=session_key, user__isnull=True, checked_out=False)
            user_cart, _ = Cart.objects.get_or_create(user=request.user, checked_out=False)

            for item in guest_cart.items.all():
                user_item, created = CartItem.objects.get_or_create(cart=user_cart, product=item.product)
                if not created:
                    user_item.quantity += item.quantity
                else:
                    user_item.quantity = item.quantity
                user_item.save()
            
            guest_cart.delete()
            return Response(CartSerializer(user_cart).data)
        except Cart.DoesNotExist:
            return Response({'message': 'No guest cart found to merge'}, status=status.HTTP_200_OK)

    @action(detail=False, methods=['post'])
    def update_quantity(self, request):
        product_id = request.data.get('product_id')
        quantity = int(request.data.get('quantity', 0))
        session_key = request.data.get('session_key')

        if request.user.is_authenticated:
            cart = Cart.objects.filter(user=request.user, checked_out=False).first()
        elif session_key:
            cart = Cart.objects.filter(session_key=session_key, user__isnull=True, checked_out=False).first()
        else:
            return Response({'error': 'session_key required'}, status=status.HTTP_400_BAD_REQUEST)

        if not cart:
            return Response({'error': 'Cart not found'}, status=status.HTTP_404_NOT_FOUND)

        try:
            cart_item = CartItem.objects.get(cart=cart, product_id=product_id)
            if quantity > 0:
                cart_item.quantity = quantity
                cart_item.save()
            else:
                cart_item.delete()
            return Response(CartSerializer(cart).data)
        except CartItem.DoesNotExist:
            return Response({'error': 'Item not found in cart'}, status=status.HTTP_404_NOT_FOUND)
