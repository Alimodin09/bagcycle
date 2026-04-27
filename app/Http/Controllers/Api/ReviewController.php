<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Order;
use App\Models\Product;
use App\Models\Review;
use Illuminate\Http\Request;

class ReviewController extends Controller
{
    /**
     * Get all reviews for a specific product.
     */
    public function indexByProduct($productId)
    {
        try {
            $product = Product::find($productId);

            if (!$product) {
                return response()->json([
                    'success' => false,
                    'message' => 'Product not found.'
                ], 404);
            }

            $reviews = Review::where('product_id', $product->product_id)
                ->with('user')
                ->orderByDesc('review_date')
                ->get();

            return response()->json([
                'success' => true,
                'data' => $reviews,
                'message' => 'Reviews retrieved successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving reviews',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Create a new review.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,product_id',
            'rating' => 'required|integer|min:1|max:5',
            'comment' => 'nullable|string|max:1000',
        ]);

        try {
            $userId = auth()->id();

            if (!$userId) {
                return response()->json([
                    'success' => false,
                    'message' => 'Authentication required.'
                ], 401);
            }

            $product = Product::find($validated['product_id']);

            if (!$product) {
                return response()->json([
                    'success' => false,
                    'message' => 'Product not found.'
                ], 404);
            }

            $hasPurchased = Order::where('user_id', $userId)
                ->whereHas('orderItems', function ($query) use ($product) {
                    $query->where('product_id', $product->product_id);
                })
                ->exists();

            if (!$hasPurchased) {
                return response()->json([
                    'success' => false,
                    'message' => 'You can only review products you have ordered before.'
                ], 403);
            }

            // Check if user already reviewed this product
            $existingReview = Review::where('product_id', $product->product_id)
                ->where('user_id', $userId)
                ->first();

            if ($existingReview) {
                return response()->json([
                    'success' => false,
                    'message' => 'You have already reviewed this product. Please update your existing review instead.'
                ], 409);
            }

            // Create review
            $review = Review::create([
                'product_id' => $product->product_id,
                'user_id' => $userId,
                'rating' => $validated['rating'],
                'comment' => $validated['comment'] ?? null,
            ]);

            $review->load('user');

            return response()->json([
                'success' => true,
                'data' => $review,
                'message' => 'Review created successfully'
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error creating review',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update a review (only own reviews).
     */
    public function update($id, Request $request)
    {
        try {
            $review = Review::find($id);

            if (!$review) {
                return response()->json([
                    'success' => false,
                    'message' => 'Review not found.'
                ], 404);
            }

            // Check if user is the review owner
            if (auth()->id() != $review->user_id) {
                return response()->json([
                    'success' => false,
                    'message' => 'You can only update your own review.'
                ], 403);
            }

            $validated = $request->validate([
                'rating' => 'sometimes|integer|min:1|max:5',
                'comment' => 'sometimes|nullable|string|max:1000',
            ]);

            if (empty($validated)) {
                return response()->json([
                    'success' => false,
                    'message' => 'Please provide at least one field to update.'
                ], 422);
            }

            $review->update($validated);

            $review->load('user');

            return response()->json([
                'success' => true,
                'data' => $review,
                'message' => 'Review updated successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error updating review',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete a review (only own reviews).
     */
    public function destroy($id)
    {
        try {
            $review = Review::find($id);

            if (!$review) {
                return response()->json([
                    'success' => false,
                    'message' => 'Review not found.'
                ], 404);
            }

            // Check if user is the review owner
            if (auth()->id() != $review->user_id) {
                return response()->json([
                    'success' => false,
                    'message' => 'You can only delete your own review.'
                ], 403);
            }

            $review->delete();

            return response()->json([
                'success' => true,
                'message' => 'Review deleted successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error deleting review',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
