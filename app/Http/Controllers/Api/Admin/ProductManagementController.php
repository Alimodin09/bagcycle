<?php

namespace App\Http\Controllers\Api\Admin;

use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class ProductManagementController extends Controller
{
    /**
     * Get all products (with filters).
     * Admin view with all statuses and additional info.
     * 
     * @param Request $request
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        // Check if user is admin
        if (!auth()->check() || !auth()->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Admin access required.'
            ], 403);
        }

        try {
            $query = Product::with('category', 'productImages');

            // Filter by category
            if ($request->has('category_id') && $request->category_id) {
                $query->where('category_id', $request->category_id);
            }

            // Filter by status
            if ($request->has('status') && $request->status) {
                $query->where('status', $request->status);
            }

            // Search
            if ($request->has('search') && $request->search) {
                $search = $request->search;
                $query->where(function ($q) use ($search) {
                    $q->where('product_name', 'like', "%$search%")
                      ->orWhere('brand', 'like', "%$search%");
                });
            }

            $perPage = $request->input('per_page', 15);
            $products = $query->orderBy('created_at', 'desc')->paginate($perPage);

            return response()->json([
                'success' => true,
                'data' => $products->items(),
                'pagination' => [
                    'total' => $products->total(),
                    'per_page' => $products->perPage(),
                    'current_page' => $products->currentPage(),
                    'last_page' => $products->lastPage(),
                ],
                'message' => 'Products retrieved successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving products',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get detailed product info including sales data.
     * 
     * @param Product $product
     * @return \Illuminate\Http\Response
     */
    public function show(Product $product)
    {
        // Check if user is admin
        if (!auth()->check() || !auth()->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Admin access required.'
            ], 403);
        }

        try {
            $product->load(['category', 'productImages', 'orderItems', 'reviews']);

            // Calculate sales stats
            $totalSold = $product->orderItems->sum('quantity');
            $totalRevenue = $product->orderItems->sum('subtotal');
            $avgRating = $product->reviews->count() > 0 
                ? round($product->reviews->avg('rating'), 2) 
                : null;

            return response()->json([
                'success' => true,
                'data' => $product,
                'stats' => [
                    'total_sold' => $totalSold,
                    'total_revenue' => $totalRevenue,
                    'avg_rating' => $avgRating,
                    'review_count' => $product->reviews->count(),
                ],
                'message' => 'Product details retrieved successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving product',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Create a new product with images.
     * 
     * @param Request $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        // Check if user is admin
        if (!auth()->check() || !auth()->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Admin access required.'
            ], 403);
        }

        $validated = $request->validate([
            'category_id' => 'required|exists:categories,category_id',
            'product_name' => 'required|string|max:255',
            'brand' => 'nullable|string|max:100',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'bag_condition' => 'required|in:Excellent,Good,Fair',
            'color' => 'nullable|string|max:50',
            'material' => 'nullable|string|max:50',
            'stock' => 'required|integer|min:0',
            'status' => 'sometimes|in:available,sold_out,inactive',
            'images' => 'nullable|array',
            'images.*' => 'string|url',
        ]);

        try {
            // Set status based on stock if not provided
            if (!isset($validated['status'])) {
                $validated['status'] = $validated['stock'] == 0 ? 'sold_out' : 'available';
            }

            $product = Product::create($validated);

            // Add images if provided
            if (isset($validated['images'])) {
                foreach ($validated['images'] as $imageUrl) {
                    ProductImage::create([
                        'product_id' => $product->product_id,
                        'image_url' => $imageUrl,
                    ]);
                }
            }

            $product->load(['category', 'productImages']);

            return response()->json([
                'success' => true,
                'data' => $product,
                'message' => 'Product created successfully'
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error creating product',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update a product.
     * 
     * @param Request $request
     * @param Product $product
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Product $product)
    {
        // Check if user is admin
        if (!auth()->check() || !auth()->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Admin access required.'
            ], 403);
        }

        $validated = $request->validate([
            'category_id' => 'sometimes|exists:categories,category_id',
            'product_name' => 'sometimes|string|max:255',
            'brand' => 'nullable|string|max:100',
            'description' => 'nullable|string',
            'price' => 'sometimes|numeric|min:0',
            'bag_condition' => 'sometimes|in:Excellent,Good,Fair',
            'color' => 'nullable|string|max:50',
            'material' => 'nullable|string|max:50',
            'stock' => 'sometimes|integer|min:0',
            'status' => 'sometimes|in:available,sold_out,inactive',
        ]);

        try {
            // Auto-update status based on stock
            if (isset($validated['stock'])) {
                if ($validated['stock'] == 0 && $product->status != 'inactive') {
                    $validated['status'] = 'sold_out';
                } elseif ($validated['stock'] > 0 && $product->status == 'sold_out') {
                    $validated['status'] = 'available';
                }
            }

            $product->update($validated);

            return response()->json([
                'success' => true,
                'data' => $product,
                'message' => 'Product updated successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error updating product',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete a product.
     * 
     * @param Product $product
     * @return \Illuminate\Http\Response
     */
    public function destroy(Product $product)
    {
        // Check if user is admin
        if (!auth()->check() || !auth()->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Admin access required.'
            ], 403);
        }

        try {
            $product->delete();

            return response()->json([
                'success' => true,
                'message' => 'Product deleted successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error deleting product',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Add images to a product.
     * 
     * @param Request $request
     * @param Product $product
     * @return \Illuminate\Http\Response
     */
    public function addImages(Request $request, Product $product)
    {
        // Check if user is admin
        if (!auth()->check() || !auth()->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Admin access required.'
            ], 403);
        }

        $validated = $request->validate([
            'images' => 'required|array|min:1',
            'images.*' => 'required|string|url',
        ]);

        try {
            $images = [];
            foreach ($validated['images'] as $imageUrl) {
                $images[] = ProductImage::create([
                    'product_id' => $product->product_id,
                    'image_url' => $imageUrl,
                ]);
            }

            return response()->json([
                'success' => true,
                'data' => $images,
                'message' => 'Images added successfully'
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error adding images',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Remove an image from a product.
     * 
     * @param Product $product
     * @param ProductImage $image
     * @return \Illuminate\Http\Response
     */
    public function removeImage(Product $product, ProductImage $image)
    {
        // Check if user is admin
        if (!auth()->check() || !auth()->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Admin access required.'
            ], 403);
        }

        try {
            // Check if image belongs to the product
            if ($image->product_id != $product->product_id) {
                return response()->json([
                    'success' => false,
                    'message' => 'Image not found for this product'
                ], 404);
            }

            $image->delete();

            return response()->json([
                'success' => true,
                'message' => 'Image removed successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error removing image',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
