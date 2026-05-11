from rest_framework import viewsets, status
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from .services import CheckoutService
from cart.models import Cart

class CheckoutViewSet(viewsets.ViewSet):
    permission_classes = [IsAuthenticated]

    def create(self, request):
        """
        Processes the checkout via API.
        Expected data: { 'shipping_address': id, 'billing_address': id, 'payment_method': str }
        """
        try:
            cart = Cart.objects.get(user=request.user, checked_out=False)
            if not cart.items.exists():
                return Response({'error': 'Cart is empty'}, status=status.HTTP_400_BAD_REQUEST)
            
            orders = CheckoutService.create_order_from_cart(
                user=request.user,
                cart=cart,
                checkout_data=request.data
            )
            
            return Response({
                'message': 'Order(s) placed successfully',
                'order_numbers': [o.order_number for o in orders]
            }, status=status.HTTP_201_CREATED)
            
        except Cart.DoesNotExist:
            return Response({'error': 'Active cart not found'}, status=status.HTTP_404_NOT_FOUND)
        except ValueError as e:
            return Response({'error': str(e)}, status=status.HTTP_400_BAD_REQUEST)
        except Exception as e:
            return Response({'error': 'Internal server error'}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
