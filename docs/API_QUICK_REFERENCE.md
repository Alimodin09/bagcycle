-- ============================================================================
-- BagCycle API Routes Quick Reference
-- ============================================================================

PUBLIC ROUTES (No Authentication Required)
===========================================

Categories
----------
GET    /api/v1/categories
       Returns: All categories
       Example: http://localhost:8000/api/v1/categories

GET    /api/v1/categories/{category_id}
       Returns: Single category with products
       Example: http://localhost:8000/api/v1/categories/1


Products
--------
GET    /api/v1/products
       Params: search, category_id, condition, status, min_price, max_price, sort_by, sort_order, per_page
       Example: http://localhost:8000/api/v1/products?search=leather&category_id=1&per_page=20

GET    /api/v1/products/{product_id}
       Returns: Single product with images and reviews
       Example: http://localhost:8000/api/v1/products/1


Reviews
-------
GET    /api/v1/products/{product_id}/reviews
       Params: rating, per_page
       Example: http://localhost:8000/api/v1/products/1/reviews?rating=5


CUSTOMER PROTECTED ROUTES (Authentication Required)
====================================================

User Account
------------
GET    /api/v1/user
       Returns: Current authenticated user info
       Headers: Authorization: Bearer {token}


Addresses
---------
GET    /api/v1/addresses
       Returns: List of current user's addresses

POST   /api/v1/addresses
       Body: {full_name, contact_number, province, city, barangay, street_address, postal_code, is_default}
       Returns: Created address

GET    /api/v1/addresses/{address_id}
       Returns: Single address

PUT    /api/v1/addresses/{address_id}
       Body: {full_name?, contact_number?, province?, city?, barangay?, street_address?, postal_code?, is_default?}
       Returns: Updated address

DELETE /api/v1/addresses/{address_id}
       Returns: Deleted successfully

POST   /api/v1/addresses/{address_id}/set-default
       Returns: Address set as default


Orders
------
GET    /api/v1/orders
       Params: status, per_page
       Returns: List of current user's orders

POST   /api/v1/orders
       Body: {address_id, items: [{product_id, quantity}, ...]}
       Returns: Created order with items

GET    /api/v1/orders/{order_id}
       Returns: Order details with items and payment

POST   /api/v1/orders/{order_id}/cancel
       Returns: Order cancelled (refunds stock)
       Note: Only works if status is Pending or Processing


Reviews
-------
POST   /api/v1/products/{product_id}/reviews
       Body: {rating, comment?}
       Returns: Created review
       Note: One review per user per product

PUT    /api/v1/products/{product_id}/reviews/{review_id}
       Body: {rating?, comment?}
       Returns: Updated review
       Note: Can only update own reviews

DELETE /api/v1/products/{product_id}/reviews/{review_id}
       Returns: Review deleted
       Note: Can only delete own reviews


ADMIN PROTECTED ROUTES (Admin Role Required)
=============================================

Categories Management
---------------------
POST   /api/v1/admin/categories
       Body: {category_name, description?}
       Returns: Created category

PUT    /api/v1/admin/categories/{category_id}
       Body: {category_name?, description?}
       Returns: Updated category

DELETE /api/v1/admin/categories/{category_id}
       Returns: Category deleted (fails if has products)


Products Management
-------------------
GET    /api/v1/admin/products
       Params: category_id, status, search, per_page
       Returns: List of all products with stats

GET    /api/v1/admin/products/{product_id}
       Returns: Product details with sales stats

POST   /api/v1/admin/products
       Body: {category_id, product_name, brand?, description?, price, bag_condition, color?, material?, stock, status?, images?}
       Returns: Created product with images

PUT    /api/v1/admin/products/{product_id}
       Body: {category_id?, product_name?, brand?, description?, price?, bag_condition?, color?, material?, stock?, status?}
       Returns: Updated product

DELETE /api/v1/admin/products/{product_id}
       Returns: Product deleted

POST   /api/v1/admin/products/{product_id}/images
       Body: {images: ["url1", "url2", ...]}
       Returns: Added images

DELETE /api/v1/admin/products/{product_id}/images/{image_id}
       Returns: Image removed


Orders Management
-----------------
GET    /api/v1/admin/orders
       Params: status, user_id, from_date, to_date, per_page
       Returns: List of all orders

GET    /api/v1/admin/orders/{order_id}
       Returns: Order details

PUT    /api/v1/admin/orders/{order_id}/status
       Body: {order_status, notes?}
       Values: Pending, Processing, Ready for Pickup, Completed, Cancelled
       Returns: Updated order

POST   /api/v1/admin/orders/{order_id}/cancel
       Returns: Order cancelled (admin override, refunds stock)

GET    /api/v1/admin/orders/statistics/overview
       Params: from_date?, to_date?
       Returns: Sales statistics and top products


PAGINATION
===========

All list endpoints support:
- per_page: Number of items per page (default: 15)

Response includes:
{
  "success": true,
  "data": [...],
  "pagination": {
    "total": 100,
    "per_page": 15,
    "current_page": 1,
    "last_page": 7
  }
}


FILTERING EXAMPLES
==================

Products with filters:
GET /api/v1/products?search=leather&category_id=1&min_price=1000&max_price=5000&sort_by=price&sort_order=asc

Orders by status:
GET /api/v1/orders?status=Pending

Admin: Orders by date range:
GET /api/v1/admin/orders?from_date=2026-01-01&to_date=2026-12-31&status=Completed

Admin: Orders by user:
GET /api/v1/admin/orders?user_id=5


RESPONSE CODES
==============

200 - OK (successful GET, PUT, DELETE)
201 - Created (successful POST)
400 - Bad Request (validation failed)
403 - Forbidden (not authorized)
404 - Not Found (resource doesn't exist)
409 - Conflict (unique constraint, stock issues)
500 - Server Error (internal error)


ERROR RESPONSE FORMAT
=====================

{
  "success": false,
  "message": "User-friendly error message",
  "error": "Detailed error message (only in development)"
}


REQUEST EXAMPLES
================

1. Create an order:
   POST /api/v1/orders
   Headers: Authorization: Bearer {token}
   
   {
     "address_id": 1,
     "items": [
       {"product_id": 3, "quantity": 1},
       {"product_id": 5, "quantity": 2}
     ]
   }

2. Create a review:
   POST /api/v1/products/3/reviews
   Headers: Authorization: Bearer {token}
   
   {
     "rating": 5,
     "comment": "Excellent bag, exactly as described!"
   }

3. Update address:
   PUT /api/v1/addresses/1
   Headers: Authorization: Bearer {token}
   
   {
     "is_default": true
   }

4. Create product (admin):
   POST /api/v1/admin/products
   Headers: Authorization: Bearer {admin_token}
   
   {
     "category_id": 1,
     "product_name": "Premium Leather Tote",
     "brand": "Coach",
     "price": 2500,
     "bag_condition": "Excellent",
     "stock": 5,
     "images": [
       "https://cdn.bagcycle.com/image1.jpg",
       "https://cdn.bagcycle.com/image2.jpg"
     ]
   }

5. Update order status (admin):
   PUT /api/v1/admin/orders/5/status
   Headers: Authorization: Bearer {admin_token}
   
   {
     "order_status": "Ready for Pickup"
   }


BUSINESS LOGIC SUMMARY
======================

ORDERS:
✓ Total amount calculated from order items
✓ Stock decremented on order creation
✓ Stock restored on order cancellation
✓ Product status auto-updates based on stock
✓ Unique constraint: one review per user per product
✓ Address required for order placement

PRODUCTS:
✓ Stock cannot be negative
✓ Stock 0 = sold_out status
✓ Stock > 0 after sold_out = back to available
✓ Images can be managed separately
✓ Sales stats available in admin view

USERS:
✓ Customer can only see own orders/reviews/addresses
✓ Admin can see all data and manage it
✓ Role-based access control
✓ Token-based authentication (Sanctum)


AUTHORIZATION HIERARCHY
=======================

Public User (Not authenticated)
→ Can view categories and products

Customer (Authenticated)
→ All public access
→ Can manage own addresses
→ Can create/view orders
→ Can create/update/delete own reviews

Admin (Authenticated + admin role)
→ All public access
→ All customer access
→ Can manage all categories
→ Can manage all products
→ Can manage all orders
→ Can view all reviews


STARTING THE API
================

1. Start Laravel development server:
   php artisan serve
   
   Server runs on: http://localhost:8000

2. API is at:
   http://localhost:8000/api/v1

3. Test with Postman, Insomnia, or curl

4. Example curl:
   curl http://localhost:8000/api/v1/categories


POSTMAN SETUP
=============

1. Create a new environment:
   - base_url: http://localhost:8000/api/v1
   - token: (leave empty, fill after login)

2. Set up Authorization:
   - Type: Bearer Token
   - Token: {{token}}

3. Test endpoints:
   - Start with public endpoints
   - Get token from auth/login
   - Set token in environment
   - Test protected endpoints
   - Test admin endpoints with admin token
