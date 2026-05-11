from django.conf import settings
from django.db import models
from core.models import TimeStampedModel

class Store(TimeStampedModel):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, on_delete=models.CASCADE, related_name='store')
    name = models.CharField(max_length=200)
    slug = models.SlugField(max_length=220, unique=True)
    description = models.TextField(blank=True)
    logo = models.ImageField(upload_to='stores/logos/', blank=True)
    is_active = models.BooleanField(default=False)
    
    def __str__(self):
        return self.name
