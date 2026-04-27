// File: database/migrations/YYYY_MM_DD_000000_update_users_table.php
// NOTE: This migration assumes Laravel Breeze/Fortify created a default users table
// Run this AFTER the default users table exists, or modify your existing auth migration

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            // Add BagCycle-specific columns if they don't exist
            // Check if columns exist before adding to avoid errors on rollback
            if (!Schema::hasColumn('users', 'contact_number')) {
                $table->string('contact_number')->nullable()->after('email');
            }
            if (!Schema::hasColumn('users', 'role')) {
                $table->enum('role', ['admin', 'customer'])->default('customer')->after('contact_number');
            }
            
            // Rename 'name' to 'full_name' if using default Laravel migration
            // Uncomment if needed (requires manual data migration):
            // $table->renameColumn('name', 'full_name');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            if (Schema::hasColumn('users', 'contact_number')) {
                $table->dropColumn('contact_number');
            }
            if (Schema::hasColumn('users', 'role')) {
                $table->dropColumn('role');
            }
        });
    }
};
