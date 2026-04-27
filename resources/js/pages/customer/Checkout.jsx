import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import { useCart } from '../../hooks/useCart';
import { getAddresses } from '../../services/addressService';
import { createOrder } from '../../services/orderService';

export default function Checkout() {
  const navigate = useNavigate();
  const { cartItems, cartCount, cartTotal, clearCart } = useCart();

  const [addresses, setAddresses] = useState([]);
  const [selectedAddressId, setSelectedAddressId] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState('');

  const hasItems = cartItems.length > 0;

  useEffect(() => {
    async function loadAddresses() {
      try {
        const response = await getAddresses();
        const addressList = response.data || [];
        setAddresses(addressList);

        const defaultAddress = addressList.find((address) => address.is_default);
        if (defaultAddress) {
          setSelectedAddressId(String(defaultAddress.address_id));
        } else if (addressList.length > 0) {
          setSelectedAddressId(String(addressList[0].address_id));
        }
      } catch {
        setAddresses([]);
      }
    }

    loadAddresses();
  }, []);

  const canPlaceOrder = useMemo(() => {
    return hasItems && selectedAddressId && paymentMethod && !placingOrder;
  }, [hasItems, selectedAddressId, paymentMethod, placingOrder]);

  const handlePlaceOrder = async () => {
    if (!canPlaceOrder) {
      return;
    }

    setPlacingOrder(true);
    setError('');

    try {
      const payload = {
        address_id: Number(selectedAddressId),
        payment_method: paymentMethod,
        items: cartItems.map((item) => ({
          product_id: item.product_id,
          quantity: item.quantity,
          price: Number(item.price || 0),
        })),
      };

      const response = await createOrder(payload);

      if (!response.success) {
        throw new Error(response.message || 'Failed to place order.');
      }

      clearCart();
      navigate('/orders', {
        state: { message: 'Order placed successfully.' },
      });
    } catch (err) {
      setError(err?.response?.data?.message || err?.message || 'Failed to place order.');
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      <section className="flex-1 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

          {!hasItems ? (
            <div className="bg-gray-50 rounded-xl p-10 text-center">
              <p className="text-lg text-gray-700 mb-4">Your cart is empty.</p>
              <Link
                to="/shop"
                className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700"
              >
                Go to Shop
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Cart Summary</h2>
                  <div className="space-y-3">
                    {cartItems.map((item) => (
                      <div
                        key={item.product_id}
                        className="flex items-center justify-between border-b border-gray-100 pb-3"
                      >
                        <div>
                          <p className="font-medium text-gray-900">{item.product_name}</p>
                          <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                        </div>
                        <p className="font-semibold text-gray-900">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Delivery Address</h2>

                  {addresses.length > 0 ? (
                    <select
                      value={selectedAddressId}
                      onChange={(e) => setSelectedAddressId(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      {addresses.map((address) => (
                        <option key={address.address_id} value={address.address_id}>
                          {address.full_name} - {address.street_address}, {address.barangay}, {address.city}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 px-4 py-3 rounded-lg text-sm">
                      No saved addresses found. Add an address first so you can place an order.
                    </div>
                  )}
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Payment Method</h2>
                  <div className="space-y-3">
                    {[
                      { label: 'Cash on Delivery', value: 'COD' },
                      { label: 'GCash', value: 'GCash' },
                      { label: 'Bank Transfer', value: 'Bank' },
                    ].map((method) => (
                      <label key={method.value} className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="radio"
                          name="payment_method"
                          value={method.value}
                          checked={paymentMethod === method.value}
                          onChange={(e) => setPaymentMethod(e.target.value)}
                          className="w-4 h-4 text-purple-600"
                        />
                        <span className="text-gray-800">{method.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="lg:col-span-1">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 sticky top-24">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Order Total</h3>

                  <div className="flex items-center justify-between mb-2 text-gray-700">
                    <span>Items</span>
                    <span>{cartCount}</span>
                  </div>

                  <div className="flex items-center justify-between mb-6 text-gray-700">
                    <span>Total</span>
                    <span className="text-2xl font-bold text-gray-900">${cartTotal.toFixed(2)}</span>
                  </div>

                  {error && (
                    <div className="mb-4 bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2 rounded">
                      {error}
                    </div>
                  )}

                  <button
                    onClick={handlePlaceOrder}
                    disabled={!canPlaceOrder}
                    className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 disabled:bg-gray-400"
                  >
                    {placingOrder ? 'Placing Order...' : 'Place Order'}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
