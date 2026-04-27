-- ============================================================================
-- BagCycle API Controllers Documentation
-- ============================================================================

CONTROLLERS GENERATED
=====================

1. CategoryController (App\Http\Controllers\Api\CategoryController)
2. ProductController (App\Http\Controllers\Api\ProductController)
3. OrderController (App\Http\Controllers\Api\OrderController)
4. ReviewController (App\Http\Controllers\Api\ReviewController)
5. AddressController (App\Http\Controllers\Api\AddressController)
6. Admin\ProductManagementController (App\Http\Controllers\Api\Admin\ProductManagementController)
7. Admin\OrderManagementController (App\Http\Controllers\Api\Admin\OrderManagementController)


ROUTES SETUP
============

Update your routes/api.php file with the code provided in ROUTES_API_SETUP.php

The routes are organized as follows:
- /v1/categories - Public read-only
- /v1/products - Public read-only
- /v1/products/{product}/reviews - Public read-only
- /v1/addresses - Protected (authenticated users)
- /v1/orders - Protected (authenticated users)
- /v1/admin/categories - Admin only
- /v1/admin/products - Admin only
- /v1/admin/orders - Admin only


AUTHENTICATION
==============

Uses Laravel Sanctum for token-based API authentication.

Ensure you have installed Sanctum:
    composer require laravel/sanctum
    php artisan vendor:publish --provider="Laravel\Sanctum\SanctumServiceProvider"
    php artisan migrate

For protected routes, send Authorization header:
    Authorization: Bearer {token}


BUSINESS RULES IMPLEMENTED
===========================

PRODUCT MANAGEMENT
------------------
✓ Stock cannot go below 0
✓ When stock reaches 0, product status auto-updates to 'sold_out'
✓ When product is marked as sold_out and stock is added back, status auto-updates to 'available'
✓ Only admins can create/update/delete products
✓ Products are searchable by name, brand, and description
✓ Products can be filtered by category, condition, status, and price range
✓ Product images can be added/removed by admins

ORDER MANAGEMENT
----------------
✓ Customers can only see their own orders
✓ Order total_amount is automatically calculated from order_items
✓ Product stock is decremented when order is created
✓ Stock is restored when order is cancelled (Pending/Processing only)
✓ When order is cancelled, sold_out products with newly available stock update to 'available'
✓ Orders require valid address (foreign key validation)
✓ Order status flow: Pending → Processing → Ready for Pickup → Completed (or Cancelled)
✓ Admins can view all orders and update their status
✓ Admins can get sales statistics

REVIEW MANAGEMENT
-----------------
✓ One review per user per product (unique constraint)
✓ Customers can only update/delete their own reviews
✓ Customers cannot post multiple reviews for the same product
✓ Existing reviews are shown in product details
✓ Admins see reviews alongside product information

ADDRESS MANAGEMENT
-------------------
✓ Customers can only manage their own addresses
✓ First address is automatically set as default
✓ One default address per user
✓ When default address is deleted, another becomes default automatically
✓ Addresses are required for placing orders


AUTHENTICATION & AUTHORIZATION
==============================

PUBLIC ENDPOINTS (No authentication needed):
- GET /v1/categories
- GET /v1/categories/{id}
- GET /v1/products
- GET /v1/products/{id}
- GET /v1/products/{id}/reviews

CUSTOMER ENDPOINTS (Authentication required):
- GET /v1/user (get current user info)
- GET /v1/addresses (own addresses)
- POST /v1/addresses (create address)
- GET /v1/addresses/{id} (view own address)
- PUT /v1/addresses/{id} (update own address)
- DELETE /v1/addresses/{id} (delete own address)
- POST /v1/addresses/{id}/set-default
- GET /v1/orders (own orders)
- POST /v1/orders (create order)
- GET /v1/orders/{id} (view own order)
- POST /v1/orders/{id}/cancel (cancel own order)
- POST /v1/products/{id}/reviews (create review)
- PUT /v1/products/{id}/reviews/{id} (update own review)
- DELETE /v1/products/{id}/reviews/{id} (delete own review)

ADMIN ENDPOINTS (Authentication + Admin role required):
- POST /v1/admin/categories (create)
- PUT /v1/admin/categories/{id} (update)
- DELETE /v1/admin/categories/{id} (delete)
- GET /v1/admin/products (list all)
- GET /v1/admin/products/{id} (details with stats)
- POST /v1/admin/products (create)
- PUT /v1/admin/products/{id} (update)
- DELETE /v1/admin/products/{id} (delete)
- POST /v1/admin/products/{id}/images (add images)
- DELETE /v1/admin/products/{id}/images/{id} (remove image)
- GET /v1/admin/orders (list all)
- GET /v1/admin/orders/{id} (view)
- PUT /v1/admin/orders/{id}/status (update status)
- POST /v1/admin/orders/{id}/cancel (cancel)
- GET /v1/admin/orders/statistics/overview (sales stats)


AUTHORIZATION CHECKS
====================

All controllers check:
1. Authentication (user is logged in)
2. Authorization (user has proper role for admin endpoints)
3. Ownership (users can only access their own data)

Examples:
- isAdmin() method checks if user has 'admin' role
- auth()->id() gets current user ID for ownership checks
- Foreign key validation ensures data integrity


VALIDATION RULES
================

CATEGORY:
  store/update:
    - category_name: required|string|unique|max:255
    - description: nullable|string|max:1000

PRODUCT:
  store/update:
    - category_id: required|exists:categories,category_id
    - product_name: required|string|max:255
    - brand: nullable|string|max:100
    - description: nullable|string
    - price: required|numeric|min:0
    - bag_condition: required|in:Excellent,Good,Fair
    - color: nullable|string|max:50
    - material: nullable|string|max:50
    - stock: required|integer|min:0
    - status: sometimes|in:available,sold_out,inactive

ORDER:
  store:
    - address_id: required|exists:addresses,address_id
    - items: required|array|min:1
    - items.*.product_id: required|exists:products,product_id
    - items.*.quantity: required|integer|min:1

REVIEW:
  store/update:
    - rating: required|integer|min:1|max:5
    - comment: nullable|string|max:1000

ADDRESS:
  store/update:
    - full_name: required|string|max:255
    - contact_number: required|string|max:20
    - province: required|string|max:100
    - city: required|string|max:100
    - barangay: required|string|max:100
    - street_address: required|string|max:255
    - postal_code: nullable|string|max:10
    - is_default: sometimes|boolean


JSON RESPONSE FORMAT
====================

All endpoints return standardized JSON:

Success (200):
{
    "success": true,
    "data": { ... },
    "message": "Description of what happened",
    "pagination": {
        "total": 50,
        "per_page": 15,
        "current_page": 1,
        "last_page": 4
    }
}

Error (4xx or 5xx):
{
    "success": false,
    "message": "Error description",
    "error": "Detailed error (development only)"
}


EXAMPLE API USAGE
=================

1. LIST ALL PRODUCTS
   GET /api/v1/products?search=leather&category_id=2&min_price=1000&max_price=5000

2. CREATE ORDER
   POST /api/v1/orders
   {
     "address_id": 1,
     "items": [
       {
         "product_id": 3,
         "quantity": 1
       },
       {
         "product_id": 5,
         "quantity": 2
       }
     ]
   }

3. CREATE REVIEW
   POST /api/v1/products/3/reviews
   {
     "rating": 5,
     "comment": "Excellent bag, exactly as described!"
   }

4. ADD PRODUCT (ADMIN)
   POST /api/v1/admin/products
   {
     "category_id": 1,
     "product_name": "Leather Tote Bag",
     "brand": "Coach",
     "price": 2500,
     "bag_condition": "Excellent",
     "stock": 5,
     "images": [
       "https://example.com/image1.jpg",
       "https://example.com/image2.jpg"
     ]
   }

5. UPDATE ORDER STATUS (ADMIN)
   PUT /api/v1/admin/orders/5/status
   {
     "order_status": "Ready for Pickup"
   }


FILTERING & PAGINATION
======================

Products Filter:
- ?category_id=1
- ?status=available
- ?condition=Excellent
- ?search=leather
- ?min_price=1000&max_price=5000
- ?sort_by=price&sort_order=asc
- ?per_page=20

Orders Filter (Admin):
- ?status=Pending
- ?user_id=3
- ?from_date=2026-01-01&to_date=2026-12-31
- ?per_page=20

Reviews Filter:
- ?rating=5
- ?per_page=20


DATABASE TRANSACTIONS
=====================

Used in:
1. Order Creation - Ensures atomicity:
   - Validates all products and stock
   - Creates order + order_items in single transaction
   - Updates product stocks
   - If any step fails, all changes rollback

2. Order Cancellation - Ensures stock restoration:
   - Restores product stocks
   - Updates product status if needed
   - Marks order as cancelled
   - If any step fails, all changes rollback


ERROR HANDLING
==============

403 Unauthorized
- User not authenticated or doesn't have admin role
- User trying to access someone else's data

404 Not Found
- Resource doesn't exist
- Product/Order/Address not found

409 Conflict
- User already reviewed product
- Cannot delete category with products
- Insufficient stock

400 Bad Request
- Cannot cancel completed/cancelled order
- Product not available
- Validation failed


TESTING WITH POSTMAN
====================

1. Register/Login to get token
2. Set Authorization header:
   Type: Bearer Token
   Token: {your_token}
3. Test endpoints:
   - Start with public endpoints (no auth needed)
   - Then test customer endpoints (with auth)
   - Then test admin endpoints (with admin auth)

Example curl:
curl -X GET http://localhost:8000/api/v1/products \
  -H "Accept: application/json"

curl -X POST http://localhost:8000/api/v1/orders \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"address_id": 1, "items": [{"product_id": 1, "quantity": 1}]}'


SETUP INSTRUCTIONS
==================

1. Ensure routes/api.php is updated with provided routes
2. Ensure all models have relationships defined
3. Ensure migrations are run:
   php artisan migrate

4. Test endpoints:
   php artisan serve
   
   Then test with Postman, curl, or your frontend

5. Debug mode:
   - Check .env APP_DEBUG=true for detailed error messages
   - Check logs in storage/logs/

6. Production:
   - Set APP_DEBUG=false
   - Hide error details in responses
   - Enable CORS if frontend is separate domain


COMMON ISSUES
=============

Issue: "Unauthorized"
Solution: Make sure Authorization header has valid token

Issue: "User can only view their own orders"
Solution: You're accessing someone else's order. Use /v1/orders to list your own

Issue: "You have already reviewed this product"
Solution: Update existing review instead of creating new one

Issue: "Product is not available"
Solution: Product is either sold_out or inactive

Issue: "Insufficient stock"
Solution: Requested quantity exceeds available stock

Issue: "Cannot delete category with existing products"
Solution: Delete products first, then delete category


DATABASE RELATIONSHIP QUERIES
=============================

Get user with all relations:
$user->load(['addresses', 'orders', 'reviews']);

Get product with category and reviews:
$product->load(['category', 'productImages', 'reviews.user']);

Get order with all details:
$order->load(['user', 'address', 'orderItems.product', 'payment']);

Get review with user and product:
$review->load(['user', 'product']);
