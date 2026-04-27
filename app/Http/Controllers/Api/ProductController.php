<?php

namespace App\Http\Controllers\Api;

use App\Models\Product;
use App\Models\ProductImage;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use Illuminate\Validation\Rule;

class ProductController extends Controller
{
    /**
     * Transform product model to frontend-friendly structure.
     */
    private function formatProduct(Product $product): array
    {
        $product->loadMissing(['category', 'productImages']);

        return [
            'product_id' => $product->product_id,
            'category_id' => $product->category_id,
            'category_name' => $product->category?->category_name,
            'product_name' => $product->product_name,
            'brand' => $product->brand,
            'description' => $product->description,
            'price' => (float) $product->price,
            'bag_condition' => $product->bag_condition,
            'color' => $product->color,
            'material' => $product->material,
            'stock' => $product->stock,
            'status' => $product->status,
            'image_url' => $product->productImages->first()?->image_url,
            'images' => $product->productImages->pluck('image_url')->values(),
            'created_at' => $product->created_at,
            'updated_at' => $product->updated_at,
        ];
    }

    /**
     * Get all products with optional filtering and search.
     * 
     * @param Request $request
     * @return \Illuminate\Http\Response
     */
    public function index(Request $request)
    {
        $query = Product::with(['category', 'productImages']);

        // By default show active sellable products.
        if ($request->filled('status')) {
            $query->where('status', $request->input('status'));
        } else {
            $query->where('status', 'available');
        }

        // Filter by category_id.
        if ($request->filled('category_id')) {
            $query->where('category_id', $request->input('category_id'));
        }

        // Search by product name or brand.
        if ($request->filled('search')) {
            $search = trim((string) $request->input('search'));
            $query->where(function ($q) use ($search) {
                $q->where('product_name', 'like', "%{$search}%")
                    ->orWhere('brand', 'like', "%{$search}%");
            });
        }

        $products = $query
            ->orderByDesc('created_at')
            ->paginate((int) $request->input('per_page', 12));

        return response()->json([
            'success' => true,
            'message' => 'Products retrieved successfully',
            'data' => collect($products->items())->map(fn ($product) => $this->formatProduct($product))->values(),
            'pagination' => [
                'total' => $products->total(),
                'per_page' => $products->perPage(),
                'current_page' => $products->currentPage(),
                'last_page' => $products->lastPage(),
            ],
        ]);
    }

    /**
     * Get a single product with details.
     * 
     * @param int $id
     * @return \Illuminate\Http\Response
     */
    public function show($id)
    {
        $product = Product::with([
            'category',
            'productImages',
            'reviews' => function ($q) {
                $q->with('user')->latest();
            },
        ])->find($id);

        if (! $product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found',
            ], 404);
        }

        $data = $this->formatProduct($product);
        $data['reviews'] = $product->reviews;

        return response()->json([
            'success' => true,
            'message' => 'Product retrieved successfully',
            'data' => $data,
        ]);
    }

    /**
     * Create a new product (Admin only).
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
            'bag_condition' => ['required', Rule::in(['Excellent', 'Good', 'Fair'])],
            'color' => 'nullable|string|max:50',
            'material' => 'nullable|string|max:50',
            'stock' => 'required|integer|min:0',
            'status' => ['sometimes', Rule::in(['available', 'sold_out', 'inactive'])],
            'image_urls' => 'nullable|array',
            'image_urls.*' => 'url',
        ]);

        if ($validated['stock'] === 0) {
            $validated['status'] = 'sold_out';
        } else {
            $validated['status'] = $validated['status'] ?? 'available';
        }

        $imageUrls = $validated['image_urls'] ?? [];
        unset($validated['image_urls']);

        $product = Product::create($validated);

        foreach ($imageUrls as $imageUrl) {
            ProductImage::create([
                'product_id' => $product->product_id,
                'image_url' => $imageUrl,
            ]);
        }

        return response()->json([
            'success' => true,
            'message' => 'Product created successfully',
            'data' => $this->formatProduct($product->fresh(['category', 'productImages'])),
        ], 201);
    }

    /**
     * Update a product (Admin only).
     * 
     * @param Request $request
    * @param int $id
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, $id)
    {
        // Check if user is admin
        if (!auth()->check() || !auth()->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Admin access required.'
            ], 403);
        }

        $product = Product::with(['category', 'productImages'])->find($id);

        if (! $product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found',
            ], 404);
        }

        $validated = $request->validate([
            'category_id' => 'sometimes|exists:categories,category_id',
            'product_name' => 'sometimes|string|max:255',
            'brand' => 'nullable|string|max:100',
            'description' => 'nullable|string',
            'price' => 'sometimes|numeric|min:0',
            'bag_condition' => ['sometimes', Rule::in(['Excellent', 'Good', 'Fair'])],
            'color' => 'nullable|string|max:50',
            'material' => 'nullable|string|max:50',
            'stock' => 'sometimes|integer|min:0',
            'status' => ['sometimes', Rule::in(['available', 'sold_out', 'inactive'])],
            'image_urls' => 'nullable|array',
            'image_urls.*' => 'url',
        ]);

        if (array_key_exists('stock', $validated)) {
            if ($validated['stock'] === 0) {
                $validated['status'] = 'sold_out';
            } elseif ($product->stock === 0 && $validated['stock'] > 0 && ! array_key_exists('status', $validated)) {
                $validated['status'] = 'available';
            }
        }

        $imageUrls = $validated['image_urls'] ?? null;
        unset($validated['image_urls']);

        $product->update($validated);

        // If image_urls is provided, replace existing images.
        if (is_array($imageUrls)) {
            ProductImage::where('product_id', $product->product_id)->delete();

            foreach ($imageUrls as $imageUrl) {
                ProductImage::create([
                    'product_id' => $product->product_id,
                    'image_url' => $imageUrl,
                ]);
            }
        }

        return response()->json([
            'success' => true,
            'message' => 'Product updated successfully',
            'data' => $this->formatProduct($product->fresh(['category', 'productImages'])),
        ]);
    }

    /**
     * Delete a product (Admin only).
     * 
    * @param int $id
     * @return \Illuminate\Http\Response
     */
    public function destroy($id)
    {
        // Check if user is admin
        if (!auth()->check() || !auth()->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Unauthorized. Admin access required.'
            ], 403);
        }

        $product = Product::find($id);

        if (! $product) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found',
            ], 404);
        }

        $product->delete();

        return response()->json([
            'success' => true,
            'message' => 'Product deleted successfully',
        ]);
    }
}
