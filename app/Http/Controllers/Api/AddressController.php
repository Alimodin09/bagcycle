<?php

namespace App\Http\Controllers\Api;

use App\Models\Address;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;

class AddressController extends Controller
{
    /**
     * Get all addresses for the authenticated user.
     * 
     * @return \Illuminate\Http\Response
     */
    public function index()
    {
        try {
            $addresses = Address::where('user_id', auth()->id())
                ->orderBy('is_default', 'desc')
                ->orderBy('created_at', 'desc')
                ->get();

            return response()->json([
                'success' => true,
                'data' => $addresses,
                'message' => 'Addresses retrieved successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving addresses',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get a single address.
     * 
     * @param Address $address
     * @return \Illuminate\Http\Response
     */
    public function show(Address $address)
    {
        try {
            // Check if address belongs to the current user
            if ($address->user_id != auth()->id()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthorized. You can only view your own addresses.'
                ], 403);
            }

            return response()->json([
                'success' => true,
                'data' => $address,
                'message' => 'Address retrieved successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error retrieving address',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Create a new address.
     * 
     * @param Request $request
     * @return \Illuminate\Http\Response
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'full_name' => 'required|string|max:255',
            'contact_number' => 'required|string|max:20',
            'province' => 'required|string|max:100',
            'city' => 'required|string|max:100',
            'barangay' => 'required|string|max:100',
            'street_address' => 'required|string|max:255',
            'postal_code' => 'nullable|string|max:10',
            'is_default' => 'sometimes|boolean',
        ]);

        try {
            $userId = auth()->id();

            // If this is the first address, make it default
            $addressCount = Address::where('user_id', $userId)->count();
            if ($addressCount == 0) {
                $validated['is_default'] = true;
            }

            // If is_default is true, unset other addresses as default
            if ($validated['is_default'] ?? false) {
                Address::where('user_id', $userId)->update(['is_default' => false]);
            }

            $address = Address::create([
                'user_id' => $userId,
                ...$validated
            ]);

            return response()->json([
                'success' => true,
                'data' => $address,
                'message' => 'Address created successfully'
            ], 201);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error creating address',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Update an address.
     * 
     * @param Request $request
     * @param Address $address
     * @return \Illuminate\Http\Response
     */
    public function update(Request $request, Address $address)
    {
        try {
            // Check if address belongs to the current user
            if ($address->user_id != auth()->id()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthorized. You can only update your own addresses.'
                ], 403);
            }

            $validated = $request->validate([
                'full_name' => 'sometimes|string|max:255',
                'contact_number' => 'sometimes|string|max:20',
                'province' => 'sometimes|string|max:100',
                'city' => 'sometimes|string|max:100',
                'barangay' => 'sometimes|string|max:100',
                'street_address' => 'sometimes|string|max:255',
                'postal_code' => 'nullable|string|max:10',
                'is_default' => 'sometimes|boolean',
            ]);

            // If is_default is true, unset other addresses as default
            if ($validated['is_default'] ?? false) {
                Address::where('user_id', auth()->id())
                    ->where('address_id', '!=', $address->address_id)
                    ->update(['is_default' => false]);
            }

            $address->update($validated);

            return response()->json([
                'success' => true,
                'data' => $address,
                'message' => 'Address updated successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error updating address',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Delete an address.
     * 
     * @param Address $address
     * @return \Illuminate\Http\Response
     */
    public function destroy(Address $address)
    {
        try {
            // Check if address belongs to the current user
            if ($address->user_id != auth()->id()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthorized. You can only delete your own addresses.'
                ], 403);
            }

            // If deleting default address, set another as default
            if ($address->is_default) {
                $anotherAddress = Address::where('user_id', auth()->id())
                    ->where('address_id', '!=', $address->address_id)
                    ->first();

                if ($anotherAddress) {
                    $anotherAddress->update(['is_default' => true]);
                }
            }

            $address->delete();

            return response()->json([
                'success' => true,
                'message' => 'Address deleted successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error deleting address',
                'error' => $e->getMessage()
            ], 500);
        }
    }

    /**
     * Set an address as the default address.
     * 
     * @param Address $address
     * @return \Illuminate\Http\Response
     */
    public function setDefault(Address $address)
    {
        try {
            // Check if address belongs to the current user
            if ($address->user_id != auth()->id()) {
                return response()->json([
                    'success' => false,
                    'message' => 'Unauthorized. You can only modify your own addresses.'
                ], 403);
            }

            // Unset all other addresses as default
            Address::where('user_id', auth()->id())
                ->where('address_id', '!=', $address->address_id)
                ->update(['is_default' => false]);

            // Set this address as default
            $address->update(['is_default' => true]);

            return response()->json([
                'success' => true,
                'data' => $address,
                'message' => 'Address set as default successfully'
            ], 200);
        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Error setting default address',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}
