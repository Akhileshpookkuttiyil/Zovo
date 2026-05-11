"""Development settings for shoppingbuddy."""
from .base import *
import importlib.util

DEBUG = True
ALLOWED_HOSTS = ['127.0.0.1', 'localhost']

if importlib.util.find_spec('debug_toolbar') is not None:
    INSTALLED_APPS += ['debug_toolbar']
    MIDDLEWARE.insert(1, 'debug_toolbar.middleware.DebugToolbarMiddleware')
    INTERNAL_IPS = ['127.0.0.1']
