-- ============================================================================
-- LARAVEL MIGRATIONS SUMMARY FOR BAGCYCLE
-- ============================================================================

QUICK REFERENCE: MIGRATIONS CREATED
=====================================

1. GUIDE_UPDATE_USERS_TABLE.php (Reference Only)
   - Shows how to update existing Laravel users table
   - Use if table already exists from auth scaffolding

2. 2026_04_20_000001_create_addresses_table.php
   - Stores delivery addresses for users
   - Foreign key: users.id
   - Has is_default boolean flag
   - Only has created_at timestamp (no updates)

3. 2026_04_20_000002_create_categories_table.php
   - Product categories (Tote Bag, Shoulder Bag, etc.)
   - Simple table with no foreign keys
   - category_name is unique

4. 2026_04_20_000003_create_products_table.php
   - All second-hand bags inventory
   - Foreign key: categories.category_id (RESTRICT on delete)
   - Uses ENUM for bag_condition and status
   - Has timestamps (created_at, updated_at)

5. 2026_04_20_000004_create_product_images_table.php
   - Multiple images per product
   - Foreign key: products.product_id (CASCADE on delete)
   - Only has created_at timestamp (no updates)

6. 2026_04_20_000005_create_orders_table.php
   - Customer orders with status tracking
   - Foreign keys: users.id (RESTRICT), addresses.address_id (SET NULL)
   - Uses ENUM for order_status
   - Has timestamps (created_at, updated_at)

7. 2026_04_20_000006_create_order_items_table.php
   - Individual items in each order (line items)
   - Foreign keys: orders.order_id (CASCADE), products.product_id (RESTRICT)
   - No timestamps

8. 2026_04_20_000007_create_payments_table.php
   - Payment information for orders
   - Foreign key: orders.order_id (CASCADE)
   - order_id is UNIQUE (one payment per order)
   - Uses ENUM for payment_method and payment_status
   - Only has payment_date timestamp (created_at/updated_at not needed)

9. 2026_04_20_000008_create_reviews_table.php
   - Customer reviews and ratings
   - Foreign keys: products.product_id (CASCADE), users.id (CASCADE)
   - UNIQUE constraint on (user_id, product_id) - one review per user per product
   - Only has review_date timestamp (no updates)


EXECUTION ORDER
===============

These migrations are designed to run in sequence due to foreign key dependencies:

1. User table must exist first (from Laravel auth)
2. Addresses → depends on users
3. Categories → no dependencies
4. Products → depends on categories
5. Product Images → depends on products
6. Orders → depends on users and addresses
7. Order Items → depends on orders and products
8. Payments → depends on orders
9. Reviews → depends on products and users


FOREIGN KEY BEHAVIOR
====================

CASCADE: When parent record deleted, child records auto-deleted
RESTRICT: Prevents deletion if child records exist (safer)
SET NULL: When parent deleted, child foreign key set to NULL

Table          | Foreign Key           | Behavior  | Reason
-------------- | --------------------- | --------- | ----------
addresses      | user_id → users       | CASCADE   | Delete addresses with user
products       | category_id → cat     | RESTRICT  | Prevent category deletion
orders         | user_id → users       | RESTRICT  | Prevent user deletion
orders         | address_id → address  | SET NULL  | Keep order if address deleted
order_items    | order_id → orders     | CASCADE   | Delete items with order
order_items    | product_id → products | RESTRICT  | Prevent product deletion
product_images | product_id → products | CASCADE   | Delete images with product
payments       | order_id → orders     | CASCADE   | Delete payment with order
reviews        | product_id → products | CASCADE   | Delete reviews with product
reviews        | user_id → users       | CASCADE   | Delete reviews with user


ENUM FIELDS
===========

Table       | Column              | Values
----------- | ------------------- | ----------------------------------------
users       | role                | 'admin', 'customer'
products    | bag_condition       | 'Excellent', 'Good', 'Fair'
products    | status              | 'available', 'sold_out', 'inactive'
orders      | order_status        | 'Pending', 'Processing', 'Ready for Pickup', 'Completed', 'Cancelled'
payments    | payment_method      | 'Cash on Delivery', 'GCash', 'Bank Transfer'
payments    | payment_status      | 'Pending', 'Paid', 'Failed'


PRIMARY KEY STRATEGY
====================

All tables use Laravel's standard id() primary key (BIGINT UNSIGNED AUTO_INCREMENT)
Custom column names used: address_id, category_id, product_id, image_id, order_id, 
order_item_id, payment_id, review_id

This maintains compatibility with Laravel conventions while matching your ERD.


INDEXES CREATED
===============

For performance optimization, indexes are on:
- All foreign key columns
- Columns frequently used in WHERE clauses (status, order_status, etc.)
- Columns frequently used in ORDER BY (dates, names)
- Columns with unique constraints


HOW TO USE THESE MIGRATIONS
============================

1. Ensure your existing users migration matches BagCycle requirements
   (See MIGRATION_SETUP_GUIDE.md for exact steps)

2. Place all .php files in database/migrations/ folder
   (They should already be there from this generation)

3. Run migrations:
   php artisan migrate

4. Verify with:
   php artisan migrate:status

5. If you need to rollback:
   php artisan migrate:rollback
   php artisan migrate:rollback --step=5  (rollback last 5 migrations)
   php artisan migrate:fresh  (start over - DELETES ALL DATA)


LARAVEL MODEL SETUP (NEXT STEPS)
=================================

After migrations succeed, generate Models:

php artisan make:model User
php artisan make:model Address
php artisan make:model Category
php artisan make:model Product
php artisan make:model ProductImage
php artisan make:model Order
php artisan make:model OrderItem
php artisan make:model Payment
php artisan make:model Review

Then add relationships to each model file.


TESTING YOUR MIGRATIONS
=======================

php artisan tinker

> \DB::table('categories')->insert(['category_name' => 'Test', 'description' => 'Test']);
> \DB::table('categories')->first();

If this works, your database is properly configured!


NOTES
=====

- All timestamps use CURRENT_TIMESTAMP for database-level defaults
- Nullable columns are specified where appropriate
- Check constraints not used (MySQL limitations)
- No column comments (for clean migrations)
- All migrations use InnoDB engine (implicit in Laravel)
- utf8mb4 collation for Unicode support (Laravel default)
