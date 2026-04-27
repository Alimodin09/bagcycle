-- ============================================================================
-- BagCycle Laravel Migration Setup Guide
-- ============================================================================

IMPORTANT: USERS TABLE SETUP INSTRUCTIONS
==========================================

If you used Laravel Breeze, Fortify, or Laravel UI for authentication, a users table 
migration likely already exists in your database/migrations/ folder.

OPTION 1: Modify Existing Users Migration (Recommended)
-------------------------------------------------------

1. Open your existing users migration file (usually named something like:
   database/migrations/0001_01_01_000000_create_users_table.php)

2. Find the users table creation and modify it to match BagCycle's schema:

   BEFORE (Default Laravel):
   ```
   Schema::create('users', function (Blueprint $table) {
       $table->id();
       $table->string('name');
       $table->string('email')->unique();
       $table->timestamp('email_verified_at')->nullable();
       $table->string('password');
       $table->rememberToken();
       $table->timestamps();
   });
   ```

   AFTER (BagCycle):
   ```
   Schema::create('users', function (Blueprint $table) {
       $table->id();
       $table->string('full_name');  // Changed from 'name'
       $table->string('email')->unique();
       $table->string('password');
       $table->string('contact_number', 20)->nullable();
       $table->enum('role', ['admin', 'customer'])->default('customer');
       $table->rememberToken();
       $table->timestamps();
   });
   ```

   Key changes:
   - Rename 'name' column to 'full_name'
   - Remove 'email_verified_at' (or keep it if you need email verification)
   - Add 'contact_number' column
   - Add 'role' enum column with 'admin' and 'customer' values
   - Keep timestamps() for created_at and updated_at


OPTION 2: Use Update Migration (If Table Already Exists)
---------------------------------------------------------

If the users table is already created and you just need to add columns:

1. A migration file exists at:
   database/migrations/GUIDE_UPDATE_USERS_TABLE.php

2. Copy the code from that file into a new migration:
   php artisan make:migration add_role_to_users_table

3. This will add the missing columns to your existing users table.


HOW TO RUN THE MIGRATIONS
==========================

After setting up the users table, run all migrations:

    php artisan migrate

To refresh the database (WARNING: deletes all data):

    php artisan migrate:fresh


COLUMN NAME MAPPINGS (Laravel to BagCycle)
============================================

If you need to rename the 'name' column to 'full_name', you can:

Option A - In migration (using Raw SQL):
```php
DB::statement('ALTER TABLE users CHANGE COLUMN name full_name VARCHAR(255) NOT NULL');
```

Option B - Create a new column and migrate data:
```php
Schema::table('users', function (Blueprint $table) {
    $table->string('full_name')->after('id');
});

// Then migrate data from name to full_name
// Then drop the old name column
```

Option C - Keep using 'name' in your migration and add a 'full_name' alias in your User model:
```php
// In app/Models/User.php
protected $appends = ['full_name'];

public function getFullNameAttribute()
{
    return $this->name;
}
```


MODEL RELATIONSHIPS (Add to app/Models/User.php)
================================================

Once migrations are complete, add relationships to your User model:

```php
public function addresses()
{
    return $this->hasMany(Address::class, 'user_id', 'id');
}

public function orders()
{
    return $this->hasMany(Order::class, 'user_id', 'id');
}

public function reviews()
{
    return $this->hasMany(Review::class, 'user_id', 'id');
}
```


VERIFICATION STEPS
==================

1. Run migrations:
   php artisan migrate

2. Check database structure:
   php artisan tinker
   > \DB::table('users')->getConnection()->getDoctrineSchemaManager()->listTableColumns('users')

3. Verify tables exist:
   > \DB::table('categories')->first()
   > \DB::table('products')->first()
   > \DB::table('orders')->first()


FILE STRUCTURE
==============

Your migration files should now be in database/migrations/:

✓ 0001_01_01_000000_create_users_table.php (MODIFY - existing)
✓ 2026_04_20_000001_create_addresses_table.php
✓ 2026_04_20_000002_create_categories_table.php
✓ 2026_04_20_000003_create_products_table.php
✓ 2026_04_20_000004_create_product_images_table.php
✓ 2026_04_20_000005_create_orders_table.php
✓ 2026_04_20_000006_create_order_items_table.php
✓ 2026_04_20_000007_create_payments_table.php
✓ 2026_04_20_000008_create_reviews_table.php


TROUBLESHOOTING
===============

Error: "Base table or view already exists"
- You've already run migrations. To refresh: php artisan migrate:fresh

Error: "Unknown column 'category_id' in foreign key constraint"
- Make sure migrations run in order. Check timestamps in filenames.

Error: "SQLSTATE[HY000]: General error: 1030 Got error 145 from storage engine"
- Verify MySQL is running and bagcycle database exists

Missing columns in users table:
- Edit your existing users migration before first run
- If already migrated, create a new update migration


For more information, see Laravel documentation:
https://laravel.com/docs/migrations
https://laravel.com/docs/schema
