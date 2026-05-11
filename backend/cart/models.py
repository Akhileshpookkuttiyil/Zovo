from django.conf import settings
from django.db import models

from core.models import TimeStampedModel


class Cart(TimeStampedModel):
    user = models.ForeignKey(settings.AUTH_USER_MODEL, null=True, blank=True, on_delete=models.CASCADE, related_name='carts')
    session_key = models.CharField(max_length=255, unique=True, db_index=True)
    checked_out = models.BooleanField(default=False)

    class Meta:
        ordering = ['-modified']

    def __str__(self):
        owner = self.user.username if self.user else self.session_key
        return f'Cart({owner})'


class CartItem(TimeStampedModel):
    cart = models.ForeignKey(Cart, on_delete=models.CASCADE, related_name='items')
    product = models.ForeignKey('products.Product', on_delete=models.CASCADE, related_name='cart_items')
    quantity = models.PositiveIntegerField(default=1)

    class Meta:
        unique_together = ('cart', 'product')

    def __str__(self):
        return f'{self.product.name} x {self.quantity}'

    def get_unit_price(self):
        return self.product.final_price

    def get_total_price(self):
        return self.get_unit_price() * self.quantity
