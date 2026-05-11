from django.core.management.base import BaseCommand
from products.models import Category
from django.utils.text import slugify

class Command(BaseCommand):
    help = 'Updates all category slugs using slugify'

    def handle(self, *args, **kwargs):
        updated = 0
        for category in Category.objects.all():
            new_slug = slugify(category.name)
            if category.slug != new_slug:
                category.slug = new_slug
                category.save()
                updated += 1

        self.stdout.write(
            self.style.SUCCESS(f'Successfully updated {updated} category slugs')
        )