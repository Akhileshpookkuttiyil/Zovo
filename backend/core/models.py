"""Core models for shoppingbuddy project."""
from django.db import models


class TimeStampedModel(models.Model):
    """Abstract base class with created and modified timestamps."""

    created = models.DateTimeField(auto_now_add=True)
    modified = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class StatusModel(models.Model):
    """Abstract base class with active status."""

    is_active = models.BooleanField(default=True)

    class Meta:
        abstract = True


class SeoModel(models.Model):
    """Abstract base class with SEO metadata fields."""

    meta_title = models.CharField(max_length=255, blank=True)
    meta_keywords = models.CharField(max_length=255, blank=True)
    meta_description = models.TextField(blank=True)

    class Meta:
        abstract = True
