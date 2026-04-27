-- ============================================================================
-- BagCycle API Routes - Visual Structure & Examples
-- ============================================================================

COMPLETE API ROUTE STRUCTURE
=============================

/api/v1 (PUBLIC - No Authentication)
├── /categories
│   ├── GET / ........................... List all categories
│   └── GET /{id} ...................... Get category details
│
└── /products
    ├── GET / .......................... List products (searchable, filterable)
    │   Query params: search, category_id, condition, price, sort, per_page
    │
    ├── GET /{id} ...................... Get product details + images + reviews
    │
    └── /{id}/reviews
        └── GET / ...................... List reviews for product

/api/v1 (PROTECTED - auth:sanctum middleware)
├── GET /user .......................... Get current user profile
│
├── /addresses
│   ├── GET / ......................... List user's addresses
│   ├── POST / ........................ Create address
│   ├── GET /{id} ..................... Get address
│   ├── PUT /{id} ..................... Update address
│   ├── DELETE /{id} .................. Delete address
│   └── POST /{id}/set-default ........ Set as default
│
├── /orders
│   ├── GET / ......................... List user's orders (filterable)
│   ├── POST / ........................ Create order
│   ├── GET /{id} ..................... Get order details
│   └── POST /{id}/cancel ............ Cancel order
│
└── /products/{id}/reviews
    ├── POST / ......................... Create review
    ├── PUT /{id} ...................... Update own review
    └── DELETE /{id} ................... Delete own review

/api/v1/admin (PROTECTED - auth:sanctum, CheckAdminRole middleware)
├── /categories
│   ├── POST / ........................ Create category
│   ├── PUT /{id} ..................... Update category
│   └── DELETE /{id} .................. Delete category
│
├── /products
│   ├── GET / ......................... List all products (admin view)
│   ├── GET /{id} ..................... Get product with sales stats
│   ├── POST / ........................ Create product
│   ├── PUT /{id} ..................... Update product
│   ├── DELETE /{id} .................. Delete product
│   │
│   └── /{id}/images
│       ├── POST / .................... Add images to product
│       └── DELETE /{img_id} .......... Remove image
│
└── /orders
    ├── GET / .......................... List all orders
    ├── GET /{id} ...................... Get order details
    ├── PUT /{id}/status .............. Update order status
    ├── POST /{id}/cancel ............ Cancel order (admin override)
    └── GET /statistics/overview ...... Get sales statistics


REQUEST EXAMPLES WITH CURL
===========================

1. GET PUBLIC LIST - No auth needed
   curl http://localhost:8000/api/v1/categories

2. GET PUBLIC WITH FILTERS - No auth needed
   curl "http://localhost:8000/api/v1/products?search=leather&category_id=1"

3. POST PROTECTED - Auth needed
   curl -X POST http://localhost:8000/api/v1/orders \
     -H "Authorization: Bearer {TOKEN}" \
     -H "Content-Type: application/json" \
     -d '{"address_id": 1, "items": [{"product_id": 3, "quantity": 1}]}'

4. PUT ADMIN - Auth + Admin role needed
   curl -X PUT http://localhost:8000/api/v1/admin/products/1 \
     -H "Authorization: Bearer {ADMIN_TOKEN}" \
     -H "Content-Type: application/json" \
     -d '{"price": 2500, "stock": 10}'

5. DELETE ADMIN - Auth + Admin role needed
   curl -X DELETE http://localhost:8000/api/v1/admin/categories/1 \
     -H "Authorization: Bearer {ADMIN_TOKEN}"


MIDDLEWARE CHAIN EXPLANATION
=============================

PUBLIC ROUTES
─────────────
No middleware
↓
Route handler executes immediately


PROTECTED ROUTES (auth:sanctum)
───────────────────────────────
Request received
↓
auth:sanctum middleware
├─ Is token valid?
│  ├─ No → Return 401 Unauthorized
│  └─ Yes → Continue
├─ Is token expired?
│  ├─ Yes → Return 401 Unauthorized
│  └─ No → Continue
├─ Is user authenticated?
│  ├─ No → Return 401 Unauthorized
│  └─ Yes → Continue
↓
Route handler executes


ADMIN ROUTES (auth:sanctum, CheckAdminRole)
──────────────────────────────────────────
Request received
↓
auth:sanctum middleware
├─ All checks from above
└─ Pass
↓
CheckAdminRole middleware
├─ Is user authenticated?
│  ├─ No → Return 401 Unauthorized
│  └─ Yes → Continue
├─ Does user have isAdmin() role?
│  ├─ No → Return 403 Forbidden
│  └─ Yes → Continue
↓
Route handler executes


FILTERING EXAMPLES
==================

1. Products Search:
   GET /api/v1/products?search=leather%20tote

2. Products by Category:
   GET /api/v1/products?category_id=1

3. Products by Condition:
   GET /api/v1/products?condition=Excellent

4. Products by Price Range:
   GET /api/v1/products?min_price=1000&max_price=5000

5. Combined Filters:
   GET /api/v1/products?search=bag&category_id=1&condition=Good&min_price=500&max_price=3000&sort_by=price&sort_order=asc&per_page=20

6. Orders by Status (Customer):
   GET /api/v1/orders?status=Pending

7. Orders Filter (Admin):
   GET /api/v1/admin/orders?user_id=5&status=Completed&from_date=2026-01-01&to_date=2026-12-31

8. Reviews by Rating:
   GET /api/v1/products/1/reviews?rating=5


HTTP METHODS USED
=================

GET     - Retrieve data (safe, idempotent)
POST    - Create new resource
PUT     - Update existing resource
DELETE  - Remove resource


REST CONVENTIONS
================

✓ Noun-based (not verb-based)
  Good:  GET /products
  Bad:   GET /get_products

✓ Hierarchical (nested resources)
  /products/{id}/reviews      (reviews belong to product)
  /orders/{id}/cancel         (action on order)

✓ Proper HTTP methods
  GET    for reading
  POST   for creating
  PUT    for updating
  DELETE for removing

✓ HTTP status codes
  200 OK
  201 Created
  400 Bad Request
  401 Unauthorized
  403 Forbidden
  404 Not Found
  409 Conflict
  500 Server Error


AUTHENTICATION FLOW DIAGRAM
============================

Frontend                          Backend
   │                                │
   ├─ Register/Login ──────────────→│
   │                                │ Validate credentials
   │                        ← Token ─┤
   │                                │
   ├─ Store Token (localStorage)    │
   │                                │
   ├─ API Request ─────────────────→│
   │ + Authorization: Bearer {token}│
   │                                │ Verify token
   │                                │ Load user
   │                        ← Data ─┤
   │                                │
   └─ Display Data                  │


REQUEST/RESPONSE FLOW FOR CREATING ORDER
=========================================

Request:
────────
POST /api/v1/orders HTTP/1.1
Authorization: Bearer eyJ0eXAi...
Content-Type: application/json

{
  "address_id": 1,
  "items": [
    {"product_id": 3, "quantity": 2},
    {"product_id": 5, "quantity": 1}
  ]
}

Processing:
───────────
1. auth:sanctum validates token
2. Controller receives request
3. Validates input (address exists, products exist, stock available)
4. Calculate total_amount from items
5. Create Order record
6. Create OrderItem records for each item
7. Update Product stock
8. Auto-update Product status if stock = 0
9. Return response

Response (201 Created):
──────────────────────
{
  "success": true,
  "data": {
    "order_id": 42,
    "user_id": 5,
    "address_id": 1,
    "total_amount": 5500,
    "order_status": "Pending",
    "order_date": "2026-04-20T10:30:00Z",
    "order_items": [
      {
        "order_item_id": 101,
        "product_id": 3,
        "quantity": 2,
        "unit_price": 2500,
        "subtotal": 5000
      },
      {
        "order_item_id": 102,
        "product_id": 5,
        "quantity": 1,
        "unit_price": 500,
        "subtotal": 500
      }
    ]
  },
  "message": "Order created successfully"
}


ROUTE NAMES AND USAGE
=====================

In Controllers/Views:
```php
route('products.index')            // /api/v1/products
route('products.show', 5)          // /api/v1/products/5
route('admin.orders.statistics')   // /api/v1/admin/orders/statistics/overview
```

In Responses:
```php
response()->json([
    'redirect' => route('orders.show', $order->id),
    'next_url' => route('admin.orders.index')
])
```


MIDDLEWARE LOCATIONS
====================

Built-in Laravel Middleware:
✓ auth:sanctum ..................... app/Http/Middleware/EnsureUserIsAuthorized.php
                                      (Sanctum authentication)

Custom Middleware:
✓ CheckAdminRole ................... app/Http/Middleware/CheckAdminRole.php
                                      (Admin role verification)

Registration:
In bootstrap/app.php or app/Http/Kernel.php:
- Register middleware aliases
- Apply to routes in routes/api.php


COMMON STATUS CODES
===================

200 OK
- GET /api/v1/categories ✓
- PUT /api/v1/addresses/1 ✓
- DELETE /api/v1/reviews/1 ✓

201 Created
- POST /api/v1/addresses ✓
- POST /api/v1/orders ✓
- POST /api/v1/products/1/reviews ✓

400 Bad Request
- Missing required field
- Invalid input data
- Unique constraint violation

401 Unauthorized
- No authentication token
- Invalid/expired token
- Not authenticated

403 Forbidden
- Not admin accessing admin route
- Cannot update other user's data
- Insufficient permissions

404 Not Found
- Resource doesn't exist
- Wrong ID provided

409 Conflict
- Stock insufficient for order
- Already reviewed product
- Cannot delete category with products

500 Server Error
- Unexpected error
- Database error
- Server misconfiguration


QUICK REFERENCE CARD
====================

PUBLIC (No Auth)
GET  /api/v1/categories          → categories.index
GET  /api/v1/categories/{id}     → categories.show
GET  /api/v1/products            → products.index
GET  /api/v1/products/{id}       → products.show
GET  /api/v1/products/{id}/reviews → products.reviews.index

CUSTOMER (Auth Required)
GET  /api/v1/user                → user.profile
GET  /api/v1/addresses           → addresses.index
POST /api/v1/addresses           → addresses.store
GET  /api/v1/orders              → orders.index
POST /api/v1/orders              → orders.store
GET  /api/v1/orders/{id}         → orders.show
POST /api/v1/orders/{id}/cancel  → orders.cancel

ADMIN (Auth + Admin Role)
POST /api/v1/admin/categories         → admin.categories.store
GET  /api/v1/admin/products           → admin.products.index
POST /api/v1/admin/products           → admin.products.store
GET  /api/v1/admin/orders             → admin.orders.index
PUT  /api/v1/admin/orders/{id}/status → admin.orders.updateStatus


SETUP CHECKLIST
===============

✓ routes/api.php created with all routes
✓ CheckAdminRole middleware created
✓ Controllers created
✓ Models created with relationships
✓ Migrations created
✓ Migrations run: php artisan migrate
✓ Authentication working (Sanctum installed)
✓ Routes tested with Postman/curl
✓ Documentation completed

Ready to test! 🎉
