from django import forms

from core.constants import PAYMENT_METHOD_CHOICES
from users.models import Address


class CheckoutForm(forms.Form):
    shipping_address = forms.ModelChoiceField(queryset=Address.objects.none(), empty_label='Select shipping address')
    billing_address = forms.ModelChoiceField(queryset=Address.objects.none(), empty_label='Select billing address')
    payment_method = forms.ChoiceField(choices=PAYMENT_METHOD_CHOICES)
    notes = forms.CharField(required=False, widget=forms.Textarea(attrs={'rows': 3}))

    def __init__(self, *args, **kwargs):
        user = kwargs.pop('user', None)
        super().__init__(*args, **kwargs)

        if user is not None:
            addresses = Address.objects.filter(user=user)
            self.fields['shipping_address'].queryset = addresses
            self.fields['billing_address'].queryset = addresses
