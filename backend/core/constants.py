"""
Core constants for shoppingbuddy project.
"""

# Order statuses
ORDER_STATUS_PENDING = 'pending'
ORDER_STATUS_PROCESSING = 'processing'
ORDER_STATUS_SHIPPED = 'shipped'
ORDER_STATUS_DELIVERED = 'delivered'
ORDER_STATUS_CANCELLED = 'cancelled'
ORDER_STATUS_REFUNDED = 'refunded'

ORDER_STATUS_CHOICES = [
    (ORDER_STATUS_PENDING, 'Pending'),
    (ORDER_STATUS_PROCESSING, 'Processing'),
    (ORDER_STATUS_SHIPPED, 'Shipped'),
    (ORDER_STATUS_DELIVERED, 'Delivered'),
    (ORDER_STATUS_CANCELLED, 'Cancelled'),
    (ORDER_STATUS_REFUNDED, 'Refunded'),
]

# Payment statuses
PAYMENT_STATUS_PENDING = 'pending'
PAYMENT_STATUS_COMPLETED = 'completed'
PAYMENT_STATUS_FAILED = 'failed'
PAYMENT_STATUS_REFUNDED = 'refunded'

PAYMENT_STATUS_CHOICES = [
    (PAYMENT_STATUS_PENDING, 'Pending'),
    (PAYMENT_STATUS_COMPLETED, 'Completed'),
    (PAYMENT_STATUS_FAILED, 'Failed'),
    (PAYMENT_STATUS_REFUNDED, 'Refunded'),
]

# Payment methods
PAYMENT_METHOD_CREDIT_CARD = 'credit_card'
PAYMENT_METHOD_DEBIT_CARD = 'debit_card'
PAYMENT_METHOD_PAYPAL = 'paypal'
PAYMENT_METHOD_BANK_TRANSFER = 'bank_transfer'
PAYMENT_METHOD_CASH_ON_DELIVERY = 'cash_on_delivery'

PAYMENT_METHOD_CHOICES = [
    (PAYMENT_METHOD_CREDIT_CARD, 'Credit Card'),
    (PAYMENT_METHOD_DEBIT_CARD, 'Debit Card'),
    (PAYMENT_METHOD_PAYPAL, 'PayPal'),
    (PAYMENT_METHOD_BANK_TRANSFER, 'Bank Transfer'),
    (PAYMENT_METHOD_CASH_ON_DELIVERY, 'Cash on Delivery'),
]

# Address types
ADDRESS_TYPE_BILLING = 'billing'
ADDRESS_TYPE_SHIPPING = 'shipping'

ADDRESS_TYPE_CHOICES = [
    (ADDRESS_TYPE_BILLING, 'Billing'),
    (ADDRESS_TYPE_SHIPPING, 'Shipping'),
]

# Rating options
RATING_CHOICES = [
    (1, '1 Star - Poor'),
    (2, '2 Stars - Fair'),
    (3, '3 Stars - Good'),
    (4, '4 Stars - Very Good'),
    (5, '5 Stars - Excellent'),
]

# Product sort options
SORT_CHOICES = [
    ('newest', 'Newest'),
    ('price_asc', 'Price: Low to High'),
    ('price_desc', 'Price: High to Low'),
    ('name_asc', 'Name: A to Z'),
    ('name_desc', 'Name: Z to A'),
    ('rating', 'Highest Rated'),
    ('popular', 'Most Popular'),
]

# Pagination
DEFAULT_PAGE_SIZE = 12
MAX_PAGE_SIZE = 100