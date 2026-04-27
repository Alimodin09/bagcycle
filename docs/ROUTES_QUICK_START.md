-- ============================================================================
-- BagCycle API - Quick Start Guide
-- ============================================================================

FILES CREATED/UPDATED
=====================

1. Routes File
   ✓ routes/api.php - UPDATED with complete route structure

2. Middleware
   ✓ app/Http/Middleware/CheckAdminRole.php - NEW

3. Controllers (Previously created)
   ✓ app/Http/Controllers/Api/
   ✓ app/Http/Controllers/Api/Admin/

4. Documentation
   ✓ docs/ROUTES_MIDDLEWARE_SETUP.md
   ✓ docs/ROUTES_VISUAL_REFERENCE.md
   ✓ docs/CONTROLLERS_DOCUMENTATION.md
   ✓ docs/API_QUICK_REFERENCE.md


IMPLEMENTATION SUMMARY
======================

✅ ROUTE ORGANIZATION

Three-tier structure:
1. Public routes (no auth)
   - /api/v1/categories
   - /api/v1/products
   - /api/v1/products/{id}/reviews

2. Protected routes (auth:sanctum)
   - /api/v1/user
   - /api/v1/addresses
   - /api/v1/orders
   - /api/v1/products/{id}/reviews (write)

3. Admin routes (auth:sanctum + CheckAdminRole)
   - /api/v1/admin/categories
   - /api/v1/admin/products
   - /api/v1/admin/orders


✅ MIDDLEWARE IMPLEMENTATION

CheckAdminRole:
- Verifies user is authenticated (401 if not)
- Verifies user has admin role (403 if not)
- Passes request to controller if both checks pass

Applied to admin routes:
```php
Route::middleware(['auth:sanctum', CheckAdminRole::class])->group(...)
```


✅ ROUTE GROUPING

Public prefix: /api/v1/
Protected prefix: /api/v1/ with auth:sanctum
Admin prefix: /api/v1/admin/ with auth:sanctum + CheckAdminRole

All grouped by resource:
- Categories
- Products
- Addresses
- Orders
- Reviews


✅ COMPLETE API COVERAGE

35 total endpoints:
- 5 public (read-only)
- 15 protected (customer)
- 15 admin (admin-only)


IMPORTANT FILES TO KNOW
=======================

Main Files:
- routes/api.php ...................... All API routes
- app/Http/Middleware/CheckAdminRole.php . Admin middleware
- app/Http/Controllers/Api/ ........... Customer controllers
- app/Http/Controllers/Api/Admin/ ..... Admin controllers

Config Files (if needed):
- config/cors.php ..................... CORS settings
- config/auth.php ..................... Authentication config

Database:
- database/migrations/ ................ Table schemas


HOW TO USE
==========

1. Start Development Server
   php artisan serve
   Server: http://localhost:8000

2. Test Public Endpoint (No Setup)
   curl http://localhost:8000/api/v1/categories

3. Test Protected Endpoint (Need Token)
   - Register user via auth endpoint
   - Get bearer token
   - Include token: Authorization: Bearer {token}
   - curl http://localhost:8000/api/v1/orders -H "Authorization: Bearer {token}"

4. Test Admin Endpoint (Need Admin Token)
   - Create/login as admin user
   - Get bearer token
   - Access /api/v1/admin/* endpoints


KEY DECISIONS
=============

✓ Sanctum for API authentication (recommended for Laravel APIs)
✓ Middleware for role-based access (clean, reusable)
✓ Prefixed routes (API versioning)
✓ Named routes (for easy reference)
✓ Resource-based structure (RESTful)
✓ Grouped organization (readable)
✓ Separate admin routes (clear separation)


SECURITY FEATURES
=================

✓ Authentication required for protected routes
✓ Authorization checks via middleware
✓ Role-based access control (admin-only routes)
✓ Input validation in controllers
✓ Database transactions for atomicity
✓ Ownership verification (users access own data)
✓ Unique constraints (one review per user per product)
✓ Foreign key validation


WHAT EACH MIDDLEWARE DOES
==========================

auth:sanctum
├─ Checks if bearer token is valid
├─ Checks if token hasn't expired
├─ Loads authenticated user
├─ Returns 401 if not authenticated
└─ Passes to next middleware if authenticated

CheckAdminRole
├─ Checks if user exists (401 if not)
├─ Checks if user.role = 'admin'
├─ Returns 403 if not admin
└─ Passes to controller if admin


RESPONSE FORMAT (All Endpoints)
================================

Success:
{
  "success": true,
  "data": {...} or [...],
  "message": "Description",
  "pagination": {...} (if list endpoint)
}

Error:
{
  "success": false,
  "message": "Error description",
  "error": "Detailed error" (dev only)
}


TESTING WITH POSTMAN
====================

Setup:
1. Create environment with variables:
   - base_url: http://localhost:8000
   - token: (leave empty, fill after login)

2. Create collection with folders:
   - Public
   - Customer
   - Admin

3. For each endpoint:
   - Set method (GET, POST, etc)
   - Set URL: {{base_url}}/api/v1/...
   - For protected: Headers → Authorization: Bearer {{token}}

4. Workflow:
   - Test public endpoints first
   - Get token from login endpoint
   - Set token in environment: token = {received_token}
   - Test customer endpoints
   - Create admin user and login as admin
   - Set admin token
   - Test admin endpoints


TESTING WITH CURL
=================

Public (no auth):
curl http://localhost:8000/api/v1/categories

Protected (with token):
curl http://localhost:8000/api/v1/orders \
  -H "Authorization: Bearer YOUR_TOKEN"

Admin (with admin token):
curl http://localhost:8000/api/v1/admin/orders \
  -H "Authorization: Bearer ADMIN_TOKEN"

With data (POST/PUT):
curl -X POST http://localhost:8000/api/v1/addresses \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"full_name":"John Doe","contact_number":"+63912345",...}'


NEXT STEPS
==========

1. Verify Setup:
   ✓ Check routes/api.php exists and looks correct
   ✓ Check CheckAdminRole.php exists
   ✓ Check all controllers exist

2. Database Setup:
   ✓ php artisan migrate
   ✓ Verify tables created

3. Authentication Setup:
   ✓ Ensure Sanctum is installed
   ✓ Create login/register endpoints (if not exists)
   ✓ Test authentication flow

4. Testing:
   ✓ Start server: php artisan serve
   ✓ Test public endpoints with curl or Postman
   ✓ Get token and test protected endpoints
   ✓ Create admin and test admin endpoints

5. Frontend Integration:
   ✓ Update frontend API URLs to /api/v1/*
   ✓ Implement token storage (localStorage/sessionStorage)
   ✓ Add Authorization header to requests
   ✓ Handle authentication errors


COMMON SETUP ISSUES
===================

Issue: "Method not allowed" or "404 Not Found"
Solution: 
- Verify exact route path in api.php
- Check HTTP method (GET vs POST)
- Ensure controller method exists

Issue: "CheckAdminRole not found"
Solution:
- Ensure file exists at app/Http/Middleware/CheckAdminRole.php
- Check namespace is correct

Issue: "Unauthorized" on protected routes
Solution:
- Check token is included in Authorization header
- Check token hasn't expired
- Verify token format: Bearer {token}

Issue: "Forbidden" on admin routes
Solution:
- Verify user role is 'admin' in database
- Check token belongs to admin user
- Verify CheckAdminRole middleware is applied


ROUTE ORGANIZATION EXPLANATION
===============================

Why Three Groups?

1. PUBLIC ROUTES
   Purpose: Display products, categories, reviews to anyone
   Why: No signup/login required for browsing
   Examples: Homepage, product list, category filter

2. PROTECTED ROUTES
   Purpose: Authenticated customer features
   Why: Users need login to manage addresses and orders
   Examples: My orders, My addresses, My reviews

3. ADMIN ROUTES
   Purpose: Admin-only management functions
   Why: Only admins should manage inventory and orders
   Examples: Edit products, Manage categories, Update order status


Why Middleware?

auth:sanctum
- Ensures request comes from authenticated user
- Validates bearer token
- Loads user data

CheckAdminRole
- Double-checks user is admin
- Prevents customer accessing admin features
- Clean separation of concerns


COMPLETE ENDPOINT COUNT
=======================

Public Endpoints: 5
├─ GET /categories (list)
├─ GET /categories/{id} (detail)
├─ GET /products (list)
├─ GET /products/{id} (detail)
└─ GET /products/{id}/reviews (list)

Protected Endpoints: 15
├─ GET /user (1)
├─ Addresses: 6
│  ├─ GET /addresses
│  ├─ POST /addresses
│  ├─ GET /addresses/{id}
│  ├─ PUT /addresses/{id}
│  ├─ DELETE /addresses/{id}
│  └─ POST /addresses/{id}/set-default
├─ Orders: 4
│  ├─ GET /orders
│  ├─ POST /orders
│  ├─ GET /orders/{id}
│  └─ POST /orders/{id}/cancel
└─ Reviews: 3
   ├─ POST /products/{id}/reviews
   ├─ PUT /products/{id}/reviews/{id}
   └─ DELETE /products/{id}/reviews/{id}

Admin Endpoints: 15
├─ Categories: 3
│  ├─ POST /admin/categories
│  ├─ PUT /admin/categories/{id}
│  └─ DELETE /admin/categories/{id}
├─ Products: 7
│  ├─ GET /admin/products
│  ├─ POST /admin/products
│  ├─ GET /admin/products/{id}
│  ├─ PUT /admin/products/{id}
│  ├─ DELETE /admin/products/{id}
│  ├─ POST /admin/products/{id}/images
│  └─ DELETE /admin/products/{id}/images/{img_id}
└─ Orders: 5
   ├─ GET /admin/orders
   ├─ GET /admin/orders/{id}
   ├─ PUT /admin/orders/{id}/status
   ├─ POST /admin/orders/{id}/cancel
   └─ GET /admin/orders/statistics/overview

Total: 35 endpoints


PERFORMANCE CONSIDERATIONS
==========================

✓ Named routes (avoid hardcoding URLs)
✓ Eager loading relationships (avoid N+1 queries)
✓ Pagination (prevent huge result sets)
✓ Indexing on foreign keys (database optimization)
✓ Caching (can be added later)
✓ Rate limiting (optional, can be added)


PRODUCTION DEPLOYMENT
====================

Before deploying:
✓ Set APP_DEBUG=false
✓ Configure CORS for production domain
✓ Use environment variables for secrets
✓ Enable HTTPS (routes can specify https://)
✓ Set up logging
✓ Monitor API usage
✓ Test all endpoints

In .env:
APP_ENV=production
APP_DEBUG=false
SANCTUM_STATEFUL_DOMAINS=yourdomain.com


DOCUMENTATION FILES
===================

✓ docs/ROUTES_MIDDLEWARE_SETUP.md
  - Comprehensive setup guide
  - All endpoints documented
  - Middleware explanation

✓ docs/ROUTES_VISUAL_REFERENCE.md
  - Visual route structure
  - Request/response examples
  - Quick reference card

✓ docs/API_QUICK_REFERENCE.md
  - Quick endpoint reference
  - Parameter documentation
  - Common errors

✓ docs/CONTROLLERS_DOCUMENTATION.md
  - Controller methods
  - Business logic
  - Validation rules

✓ docs/IMPLEMENTATION_SUMMARY.md
  - Implementation details
  - Testing checklist
  - Troubleshooting


DONE! ✅
========

Routes: routes/api.php ✓
Middleware: app/Http/Middleware/CheckAdminRole.php ✓
Documentation: docs/ ✓

Ready to test!

Start with:
php artisan serve
curl http://localhost:8000/api/v1/categories
