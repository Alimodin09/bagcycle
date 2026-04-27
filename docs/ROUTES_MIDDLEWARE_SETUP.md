-- ============================================================================
-- BagCycle API Routes & Middleware Setup Guide
-- ============================================================================

OVERVIEW
========

The BagCycle API routes are organized into three distinct groups:

1. PUBLIC ROUTES - No authentication needed
2. PROTECTED ROUTES - Authentication required (Sanctum)
3. ADMIN ROUTES - Authentication + Admin role required


FILE LOCATIONS
==============

Routes File:
✓ routes/api.php - Main API routes (UPDATED)

Middleware:
✓ app/Http/Middleware/CheckAdminRole.php - Role-based access control

Controllers:
✓ app/Http/Controllers/Api/ - Customer controllers
✓ app/Http/Controllers/Api/Admin/ - Admin controllers


ROUTE ORGANIZATION
==================

PUBLIC ROUTES (API v1)
----------------------
Base: /api/v1/

Categories (Read-Only):
  GET    /categories              → List all categories
  GET    /categories/{id}         → Get category details

Products (Read-Only with Filtering):
  GET    /products                → List products (search, filter, paginate)
  GET    /products/{id}           → Get product details with images & reviews

Reviews (Read-Only):
  GET    /products/{id}/reviews   → List reviews for a product


PROTECTED ROUTES (API v1 - Authenticated)
------------------------------------------
Base: /api/v1/
Middleware: auth:sanctum

User:
  GET    /user                    → Get current user profile

Addresses (CRUD):
  GET    /addresses               → List user's addresses
  POST   /addresses               → Create new address
  GET    /addresses/{id}          → View address
  PUT    /addresses/{id}          → Update address
  DELETE /addresses/{id}          → Delete address
  POST   /addresses/{id}/set-default → Set as default

Orders (CRUD):
  GET    /orders                  → List user's orders
  POST   /orders                  → Create new order
  GET    /orders/{id}             → View order details
  POST   /orders/{id}/cancel      → Cancel order

Reviews (CRUD):
  POST   /products/{id}/reviews           → Create review
  PUT    /products/{id}/reviews/{id}      → Update own review
  DELETE /products/{id}/reviews/{id}      → Delete own review


ADMIN ROUTES (API v1/admin - Admin Only)
-----------------------------------------
Base: /api/v1/admin/
Middleware: auth:sanctum, CheckAdminRole

Categories Management:
  POST   /categories              → Create category
  PUT    /categories/{id}         → Update category
  DELETE /categories/{id}         → Delete category

Products Management:
  GET    /products                → List all products (admin view)
  GET    /products/{id}           → View product with sales stats
  POST   /products                → Create product
  PUT    /products/{id}           → Update product
  DELETE /products/{id}           → Delete product

Product Images:
  POST   /products/{id}/images           → Add images to product
  DELETE /products/{id}/images/{img_id}  → Remove image

Orders Management:
  GET    /orders                  → List all orders
  GET    /orders/{id}             → View order details
  PUT    /orders/{id}/status      → Update order status
  POST   /orders/{id}/cancel      → Cancel order (admin override)
  GET    /orders/statistics/overview → View sales statistics


MIDDLEWARE SETUP
================

WHAT IS CheckAdminRole MIDDLEWARE?
-----------------------------------

Location: app/Http/Middleware/CheckAdminRole.php

Purpose:
- Checks if user is authenticated
- Checks if user has admin role
- Returns 401 if not authenticated
- Returns 403 if not admin
- Allows request to proceed if both checks pass

Code:
```php
if (!auth()->check()) {
    return 401 Unauthorized response
}
if (!auth()->user()->isAdmin()) {
    return 403 Forbidden response
}
return next($request)
```


HOW TO REGISTER MIDDLEWARE (If Needed)
--------------------------------------

Option 1: In bootstrap/app.php (Laravel 11+):
```php
->withMiddleware(function (Middleware $middleware) {
    $middleware->alias([
        'admin' => \App\Http\Middleware\CheckAdminRole::class,
    ]);
})
```

Option 2: In app/Http/Kernel.php (Laravel 10 and below):
```php
protected $routeMiddleware = [
    'admin' => \App\Http\Middleware\CheckAdminRole::class,
];
```

Then use in routes:
```php
Route::middleware('admin')->group(function () {
    // Routes here
});
```

Note: The api.php already uses the middleware correctly:
```php
Route::middleware(['auth:sanctum', CheckAdminRole::class])
```


AUTHENTICATION FLOW
===================

1. User registers/logs in
   - Receives API token from auth endpoint
   - Token is stored on frontend

2. For protected routes:
   - Send Authorization header: Bearer {token}
   - Sanctum verifies token
   - Request proceeds if valid

3. For admin routes:
   - Same as protected routes
   - Plus CheckAdminRole checks user.role = 'admin'
   - Returns 403 if not admin

Example Headers:
Authorization: Bearer eyJ0eXAiOiJKV1QiLCJhbGc...


ACCESSING ROUTES
================

From Frontend (React/JavaScript):
```javascript
// Public (no auth needed)
const categories = await fetch('/api/v1/categories')
const products = await fetch('/api/v1/products?search=leather')

// Protected (need token)
const orders = await fetch('/api/v1/orders', {
  headers: { 'Authorization': `Bearer ${token}` }
})

// Admin (need token + admin role)
const allOrders = await fetch('/api/v1/admin/orders', {
  headers: { 'Authorization': `Bearer ${token}` }
})
```

From Postman:
1. Set environment variable: token
2. Set Authorization type: Bearer Token
3. Token: {{token}}
4. Test public endpoint first
5. Get token from login
6. Test protected endpoints
7. Login as admin and test admin endpoints


TESTING ENDPOINTS
=================

Public Endpoints (No Setup):
curl http://localhost:8000/api/v1/categories
curl http://localhost:8000/api/v1/products

Protected Endpoints (Need Token):
curl http://localhost:8000/api/v1/orders \
  -H "Authorization: Bearer YOUR_TOKEN"

Admin Endpoints (Need Admin Token):
curl http://localhost:8000/api/v1/admin/orders \
  -H "Authorization: Bearer ADMIN_TOKEN"


ROUTE NAMING
============

All routes have names for easy reference in Laravel:

Public Routes:
- categories.index
- categories.show
- products.index
- products.show
- products.reviews.index

Protected Routes:
- user.profile
- addresses.index / .store / .show / .update / .destroy
- addresses.setDefault
- orders.index / .store / .show / .cancel
- reviews.store / .update / .destroy

Admin Routes:
- admin.categories.store / .update / .destroy
- admin.products.index / .show / .store / .update / .destroy
- admin.product-images.store / .destroy
- admin.orders.index / .show / .updateStatus / .cancel
- admin.orders.statistics

Usage in Laravel:
```php
route('categories.index')      // /api/v1/categories
route('products.show', 5)      // /api/v1/products/5
route('admin.orders.index')    // /api/v1/admin/orders
```

Usage in redirect responses:
```php
return response()->json([
    'redirect' => route('products.show', $product->id)
])
```


FILTERING & QUERY PARAMETERS
=============================

Products Endpoint:
GET /api/v1/products?search=leather&category_id=1&min_price=1000&max_price=5000&sort_by=price&sort_order=asc&per_page=20

Orders Endpoint (Customer):
GET /api/v1/orders?status=Pending&per_page=15

Orders Endpoint (Admin):
GET /api/v1/admin/orders?status=Completed&user_id=5&from_date=2026-01-01&to_date=2026-12-31&per_page=20

Reviews Endpoint:
GET /api/v1/products/1/reviews?rating=5&per_page=10


RESPONSE STRUCTURE
==================

Success Response:
{
  "success": true,
  "data": { ... } or [ ... ],
  "message": "Description",
  "pagination": {
    "total": 100,
    "per_page": 15,
    "current_page": 1,
    "last_page": 7
  }
}

Error Response:
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error (development only)"
}

Status Codes:
200 - OK (successful GET, PUT, DELETE)
201 - Created (successful POST)
400 - Bad Request (validation failed)
401 - Unauthorized (not authenticated)
403 - Forbidden (not authorized/not admin)
404 - Not Found (resource doesn't exist)
409 - Conflict (unique constraint, stock issues)
500 - Server Error (internal error)


POLICY (AUTHORIZATION RULES)
=============================

Can Anyone:
✓ View categories
✓ View products
✓ View reviews
✓ View user profile (if authenticated)

Customer Only:
✓ Manage own addresses
✓ Create orders
✓ View own orders
✓ Cancel own orders
✓ Create/update/delete own reviews

Admin Only:
✓ Create/update/delete categories
✓ Create/update/delete products
✓ Add/remove product images
✓ View all orders (any customer)
✓ Update order status
✓ View sales statistics

Business Rules:
✗ Cannot delete category with products
✗ Cannot view other user's orders
✗ Cannot update other user's reviews
✗ Cannot review same product twice
✗ Cannot order with insufficient stock


CORS SETUP (If Frontend on Different Domain)
=============================================

Add CORS middleware in bootstrap/app.php or config/cors.php:

```php
'paths' => ['api/*'],
'allowed_methods' => ['*'],
'allowed_origins' => ['http://localhost:3000'],
'allowed_origins_patterns' => [],
'allowed_headers' => ['*'],
'exposed_headers' => [],
'max_age' => 0,
'supports_credentials' => false,
```


RATE LIMITING (Optional)
========================

Add to routes/api.php if needed:

```php
Route::middleware('throttle:60,1')->group(function () {
    // Rate limited to 60 requests per minute
    Route::prefix('v1')->group(function () {
        // routes here
    });
});
```


VERSIONING
==========

API Version: v1

All routes prefixed with /api/v1/

If future v2 needed:
```php
Route::prefix('v1')->group(function () { /* v1 routes */ });
Route::prefix('v2')->group(function () { /* v2 routes */ });
```


BEST PRACTICES IMPLEMENTED
===========================

✓ RESTful conventions
✓ Proper HTTP methods (GET, POST, PUT, DELETE)
✓ Resource-based routing
✓ Consistent naming conventions
✓ Grouped related routes
✓ Middleware for security
✓ Authentication & authorization
✓ Clear route organization
✓ Named routes for easy reference
✓ Proper error handling
✓ Consistent response format


TROUBLESHOOTING
===============

Issue: "Middleware not found" or "Class not found"
Solution: 
- Ensure CheckAdminRole.php exists in app/Http/Middleware/
- Check namespace: App\Http\Middleware\CheckAdminRole

Issue: "Unauthorized" or "Forbidden" on admin routes
Solution:
- Check user is authenticated (has valid token)
- Check user role is 'admin' (user.role = 'admin')
- Check token hasn't expired

Issue: "Method not allowed"
Solution:
- Verify HTTP method (GET, POST, PUT, DELETE)
- Check route exists
- Check middleware is correct

Issue: 404 Not Found
Solution:
- Check route prefix (/api/v1/)
- Check route path matches exactly
- Check parameter names {id} vs {address} etc

Issue: CORS error from frontend
Solution:
- Configure CORS in config/cors.php
- Check frontend domain is in allowed_origins
- Ensure credentials: true if needed


TESTING CHECKLIST
=================

Public Routes:
□ GET /api/v1/categories - Should return 200
□ GET /api/v1/categories/1 - Should return 200
□ GET /api/v1/products - Should return 200
□ GET /api/v1/products?search=leather - Should filter
□ GET /api/v1/products/1 - Should return 200
□ GET /api/v1/products/1/reviews - Should return 200

Protected Routes (with valid token):
□ GET /api/v1/user - Should return current user
□ GET /api/v1/addresses - Should return user's addresses
□ POST /api/v1/addresses - Should create address
□ GET /api/v1/orders - Should return user's orders
□ POST /api/v1/orders - Should create order
□ POST /api/v1/products/1/reviews - Should create review

Protected Routes (without token):
□ GET /api/v1/user - Should return 401
□ POST /api/v1/addresses - Should return 401

Admin Routes (with valid admin token):
□ GET /api/v1/admin/products - Should return 200
□ POST /api/v1/admin/products - Should create 201
□ GET /api/v1/admin/orders - Should return 200

Admin Routes (with valid customer token):
□ GET /api/v1/admin/products - Should return 403
□ GET /api/v1/admin/orders - Should return 403

Admin Routes (without token):
□ GET /api/v1/admin/products - Should return 401


DEPLOYMENT NOTES
================

Production Environment:
- Set APP_DEBUG=false to hide error details
- Use environment variables for sensitive data
- Enable HTTPS (change http to https in routes if needed)
- Configure CORS for production domain
- Set up rate limiting
- Monitor API usage
- Log errors to file/service


SUMMARY
=======

Routes File: routes/api.php ✓
Middleware: app/Http/Middleware/CheckAdminRole.php ✓
Controllers: app/Http/Controllers/Api/ ✓

Organization:
- Public routes (no auth)
- Protected routes (auth required)
- Admin routes (auth + admin role required)

Middleware: CheckAdminRole ensures admin-only access

Testing: Use Postman, Insomnia, or curl to test

Start server: php artisan serve
API base URL: http://localhost:8000/api/v1
