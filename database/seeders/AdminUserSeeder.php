<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Schema;

class AdminUserSeeder extends Seeder
{
    /**
     * Seed the application's admin user.
     */
    public function run(): void
    {
        $adminData = [
            'name' => 'BagCycle Admin',
            'email' => 'admin@bagcycle.com',
            'password' => Hash::make('password123'),
        ];

        // Only set role if the column exists in this database schema.
        if (Schema::hasColumn('users', 'role')) {
            $adminData['role'] = 'admin';
        }

        User::updateOrCreate(
            ['email' => 'admin@bagcycle.com'],
            $adminData
        );
    }
}
