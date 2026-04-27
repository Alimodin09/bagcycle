<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\CategoryController;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\OrderController;
use App\Http\Controllers\Api\ReviewController;
use App\Http\Controllers\Api\AddressController;
use App\Http\Controllers\Api\Admin\ProductManagementController;
use App\Http\Middleware\CheckAdminRole;

/*
|--------------------------------------------------------------------------
| API Routes - BagCycle E-Commerce API
|--------------------------------------------------------------------------
|
| API version: v1
| Base URL: /api/v1
|
| Route Structure:
| - Public routes (no authentication)
| - Protected routes (authentication required)
| - Admin routes (authentication + admin role required)
|
*/

// ============================================================================
// AUTH ROUTES - Sanctum Token Authentication
// Base URL: /api
// ============================================================================
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);
Route::get('/products/{productId}/reviews', [ReviewController::class, 'indexByProduct']);
Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/orders', [OrderController::class, 'store']);
    Route::post('/reviews', [ReviewController::class, 'store']);
    Route::put('/reviews/{id}', [ReviewController::class, 'update']);
    Route::delete('/reviews/{id}', [ReviewController::class, 'destroy']);

    // Customer orders
    Route::get('/orders', [OrderController::class, 'index']);
    Route::get('/orders/{id}', [OrderController::class, 'show']);
    Route::patch('/orders/{id}/cancel', [OrderController::class, 'cancel']);
});

// Admin orders
Route::prefix('admin')->middleware(['auth:sanctum', CheckAdminRole::class])->group(function () {
    Route::get('/orders', [OrderController::class, 'adminIndex']);
    Route::patch('/orders/{id}/status', [OrderController::class, 'updateStatus']);
});

// ============================================================================
// PUBLIC ROUTES - No Authentication Required
// ============================================================================
Route::prefix('v1')->group(function () {
    
    // Categories - Read Only
    Route::prefix('categories')->group(function () {
        Route::get('/', [CategoryController::class, 'index'])
            ->name('categories.index');
        Route::get('/{category}', [CategoryController::class, 'show'])
            ->name('categories.show');
    });

    // Products - Read Only with Filtering & Search
    Route::prefix('products')->group(function () {
        // List products with filters
        Route::get('/', [ProductController::class, 'index'])
            ->name('products.index');
        
        // Get single product details
        Route::get('/{product}', [ProductController::class, 'show'])
            ->name('products.show');
    });

});

// ============================================================================
// PROTECTED PRODUCT CRUD ROUTES - Admin Only
// ============================================================================
Route::prefix('v1')->middleware(['auth:sanctum', CheckAdminRole::class])->group(function () {
    Route::post('/products', [ProductController::class, 'store'])
        ->name('products.store');
    Route::put('/products/{id}', [ProductController::class, 'update'])
        ->name('products.update');
    Route::delete('/products/{id}', [ProductController::class, 'destroy'])
        ->name('products.destroy');
});

// ============================================================================
// PROTECTED ROUTES - Authentication Required (Sanctum)
// ============================================================================
Route::prefix('v1')->middleware('auth:sanctum')->group(function () {

    // User Profile
    Route::get('/user', function (Request $request) {
        return response()->json([
            'success' => true,
            'data' => $request->user(),
            'message' => 'User profile retrieved successfully'
        ], 200);
    })->name('user.profile');

    // ========================================================================
    // ADDRESSES - Customer Address Management
    // ========================================================================
    Route::prefix('addresses')->group(function () {
        // List user's addresses
        Route::get('/', [AddressController::class, 'index'])
            ->name('addresses.index');
        
        // Create new address
        Route::post('/', [AddressController::class, 'store'])
            ->name('addresses.store');
        
        // View single address
        Route::get('/{address}', [AddressController::class, 'show'])
            ->name('addresses.show');
        
        // Update address
        Route::put('/{address}', [AddressController::class, 'update'])
            ->name('addresses.update');
        
        // Delete address
        Route::delete('/{address}', [AddressController::class, 'destroy'])
            ->name('addresses.destroy');
        
        // Set as default address
        Route::post('/{address}/set-default', [AddressController::class, 'setDefault'])
            ->name('addresses.setDefault');
    });

});

// ============================================================================
// ADMIN ROUTES - Authentication + Admin Role Required
// ============================================================================
Route::prefix('v1/admin')->middleware(['auth:sanctum', CheckAdminRole::class])->group(function () {

    // ========================================================================
    // ADMIN: CATEGORY MANAGEMENT
    // ========================================================================
    Route::prefix('categories')->group(function () {
        // Create category
        Route::post('/', [CategoryController::class, 'store'])
            ->name('admin.categories.store');
        
        // Update category
        Route::put('/{category}', [CategoryController::class, 'update'])
            ->name('admin.categories.update');
        
        // Delete category
        Route::delete('/{category}', [CategoryController::class, 'destroy'])
            ->name('admin.categories.destroy');
    });

    // ========================================================================
    // ADMIN: PRODUCT MANAGEMENT
    // ========================================================================
    Route::prefix('products')->group(function () {
        // List all products (admin view with all statuses)
        Route::get('/', [ProductManagementController::class, 'index'])
            ->name('admin.products.index');
        
        // View product details with sales stats
        Route::get('/{product}', [ProductManagementController::class, 'show'])
            ->name('admin.products.show');
        
        // Create product
        Route::post('/', [ProductManagementController::class, 'store'])
            ->name('admin.products.store');
        
        // Update product
        Route::put('/{product}', [ProductManagementController::class, 'update'])
            ->name('admin.products.update');
        
        // Delete product
        Route::delete('/{product}', [ProductManagementController::class, 'destroy'])
            ->name('admin.products.destroy');

        // ====================================================================
        // PRODUCT IMAGES - Manage images for products
        // ====================================================================
        Route::prefix('{product}/images')->group(function () {
            // Add images to product
            Route::post('/', [ProductManagementController::class, 'addImages'])
                ->name('admin.product-images.store');
            
            // Remove image from product
            Route::delete('/{image}', [ProductManagementController::class, 'removeImage'])
                ->name('admin.product-images.destroy');
        });
    });

});

