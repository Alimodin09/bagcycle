<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Address;
use App\Models\Order;
use App\Models\OrderItem;
use App\Models\Payment;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OrderController extends Controller
{
    /**
     * Get all orders for the authenticated user.
     */
    public function index(Request $request)
    {
        try {
            $userId = auth()->id();

            $query = Order::where('user_id', $userId)
                ->with(['address', 'orderItems.product', 'payment'])
                ->latest('order_date');

            // Filter by status if provided
            if ($request->has('status') && $request->status) {
                $query->where('order_status', $request->status);
            }

            $orders = $query->get();

            return response()->json([
                'success' => true,
                'data' => $orders,
                'message' => 'Orders retrieved successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving orders',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get one order with full details.
     */
    public function show($id)
    {
        try {
            $order = Order::with(['user', 'address', 'orderItems.product', 'payment'])
                ->find($id);

            if (!$order) {
                return response()->json([
                    'success' => false,
                    'message' => 'Order not found.'
                ], 404);
            }

            // Customer can only view their own order; admin can view any order.
            if (auth()->id() != $order->user_id && !auth()->user()->isAdmin()) {
                return response()->json([
                    'success' => false,
                    'message' => 'You can only view your own orders.'
                ], 403);
            }

            return response()->json([
                'success' => true,
                'data' => $order,
                'message' => 'Order retrieved successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving order',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Create a new order from checkout items.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'address_id' => 'required|exists:addresses,address_id',
            'items' => 'required|array|min:1',
            'items.*.product_id' => 'required|exists:products,product_id',
            'items.*.quantity' => 'required|integer|min:1',
            'items.*.price' => 'nullable|numeric|min:0',
            'payment_method' => 'required|in:COD,GCash,Bank',
        ]);

        try {
            DB::beginTransaction();

            $userId = auth()->id();

            if (!$userId) {
                DB::rollBack();
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthenticated user.'
                ], 401);
            }

            if (empty($validated['items'])) {
                DB::rollBack();
                return response()->json([
                    'success' => false,
                    'message' => 'Cart cannot be empty.'
                ], 422);
            }

            $address = Address::where('address_id', $validated['address_id'])
                ->where('user_id', $userId)
                ->first();

            if (!$address) {
                DB::rollBack();
                return response()->json([
                    'success' => false,
                    'message' => 'Selected address is invalid for this user.'
                ], 422);
            }

            $totalAmount = 0;
            $items = [];

            // Validate items and calculate the total.
            foreach ($validated['items'] as $item) {
                $product = Product::where('product_id', $item['product_id'])->lockForUpdate()->first();

                // Stop if the product is unavailable.
                if (!$product || $product->status != 'available') {
                    DB::rollBack();
                    return response()->json([
                        'success' => false,
                        'message' => 'Product ' . ($product?->product_name ?? 'not found') . ' is not available'
                    ], 400);
                }

                // Stop if stock is not enough.
                if ($product->stock < $item['quantity']) {
                    DB::rollBack();
                    return response()->json([
                        'success' => false,
                        'message' => "Insufficient stock for {$product->product_name}"
                    ], 400);
                }

                $unitPrice = (float) $product->price;
                $subtotal = $unitPrice * $item['quantity'];
                $totalAmount += $subtotal;

                $items[] = [
                    'product_id' => $product->product_id,
                    'quantity' => $item['quantity'],
                    'unit_price' => $unitPrice,
                    'subtotal' => $subtotal,
                ];
            }

            // Create order
            $order = Order::create([
                'user_id' => $userId,
                'address_id' => $validated['address_id'],
                'order_date' => now(),
                'total_amount' => $totalAmount,
                'order_status' => 'Pending',
            ]);

            // Create order items
            foreach ($items as $item) {
                OrderItem::create([
                    'order_id' => $order->order_id,
                    'product_id' => $item['product_id'],
                    'quantity' => $item['quantity'],
                    'unit_price' => $item['unit_price'],
                    'subtotal' => $item['subtotal'],
                ]);

                // Update product stock
                $product = Product::where('product_id', $item['product_id'])->lockForUpdate()->first();
                $newStock = $product->stock - $item['quantity'];
                
                $updateData = ['stock' => $newStock];
                
                // Auto-update status to sold_out if stock is 0
                if ($newStock == 0) {
                    $updateData['status'] = 'sold_out';
                }
                
                $product->update($updateData);
            }

            $paymentMethodMap = [
                'COD' => 'Cash on Delivery',
                'GCash' => 'GCash',
                'Bank' => 'Bank Transfer',
            ];

            Payment::create([
                'order_id' => $order->order_id,
                'payment_date' => now(),
                'amount_paid' => $totalAmount,
                'payment_method' => $paymentMethodMap[$validated['payment_method']],
                'payment_status' => 'Pending',
            ]);

            DB::commit();

            $order->load(['orderItems.product', 'address', 'payment']);

            return response()->json([
                'success' => true,
                'data' => $order,
                'message' => 'Order created successfully'
            ], 201);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Error creating order',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Cancel a pending customer order.
     */
    public function cancel($id)
    {
        try {
            $order = Order::with('orderItems')->find($id);

            if (!$order) {
                return response()->json([
                    'success' => false,
                    'message' => 'Order not found.'
                ], 404);
            }

            // Customers can only cancel their own orders.
            if (auth()->id() != $order->user_id) {
                return response()->json([
                    'success' => false,
                    'message' => 'You can only cancel your own orders.'
                ], 403);
            }

            // Only pending orders can be cancelled.
            if ($order->order_status !== 'Pending') {
                return response()->json([
                    'success' => false,
                    'message' => 'Only pending orders can be cancelled.'
                ], 422);
            }

            DB::beginTransaction();

            // Restore stock for each cancelled item.
            foreach ($order->orderItems as $item) {
                $product = Product::where('product_id', $item->product_id)->lockForUpdate()->first();
                if (!$product) {
                    continue;
                }

                $newStock = $product->stock + $item->quantity;
                
                $updateData = ['stock' => $newStock];
                
                // Mark product available again when stock returns.
                if ($product->status === 'sold_out' && $newStock > 0) {
                    $updateData['status'] = 'available';
                }
                
                $product->update($updateData);
            }

            // Cancel the order
            $order->update(['order_status' => 'Cancelled']);

            DB::commit();

            return response()->json([
                'success' => true,
                'data' => $order,
                'message' => 'Order cancelled successfully'
            ], 200);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Error cancelling order',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * List all orders for admin.
     */
    public function adminIndex(Request $request)
    {
        if (!auth()->check() || !auth()->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Admin access required.'
            ], 403);
        }

        try {
            $query = Order::with(['user', 'address', 'orderItems.product', 'payment'])
                ->latest('order_date');

            if ($request->filled('order_status')) {
                $query->where('order_status', $request->order_status);
            }

            $orders = $query->get();

            return response()->json([
                'success' => true,
                'data' => $orders,
                'message' => 'Admin orders retrieved successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving admin orders',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update an order status as admin.
     */
    public function updateStatus(Request $request, $id)
    {
        if (!auth()->check() || !auth()->user()->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'Admin access required.'
            ], 403);
        }

        $validated = $request->validate([
            'order_status' => 'required|in:Pending,Processing,Ready for Pickup,Completed,Cancelled',
        ]);

        try {
            $order = Order::with('orderItems')->find($id);

            if (!$order) {
                return response()->json([
                    'success' => false,
                    'message' => 'Order not found.'
                ], 404);
            }

            $oldStatus = $order->order_status;
            $newStatus = $validated['order_status'];

            DB::beginTransaction();

            if ($oldStatus !== 'Cancelled' && $newStatus === 'Cancelled') {
                foreach ($order->orderItems as $item) {
                    $product = Product::where('product_id', $item->product_id)->lockForUpdate()->first();
                    if (!$product) {
                        continue;
                    }

                    $newStock = $product->stock + $item->quantity;
                    $updateData = ['stock' => $newStock];

                    if ($product->status === 'sold_out' && $newStock > 0) {
                        $updateData['status'] = 'available';
                    }

                    $product->update($updateData);
                }
            }

            $order->update(['order_status' => $newStatus]);
            DB::commit();

            $order->load(['user', 'address', 'orderItems.product', 'payment']);

            return response()->json([
                'success' => true,
                'data' => $order,
                'message' => "Order status updated from {$oldStatus} to {$newStatus}."
            ], 200);
        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Error updating order status',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
