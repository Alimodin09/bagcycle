import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import { useCart } from '../../hooks/useCart';

export default function Cart() {
  const navigate = useNavigate();
  const { cartItems, cartCount, cartTotal, updateQuantity, removeFromCart, clearCart } = useCart();

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      <section className="flex-1 py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-gray-900">My Cart</h1>
            {cartItems.length > 0 && (
              <button
                onClick={clearCart}
                className="text-sm font-medium text-red-600 hover:text-red-700"
              >
                Clear Cart
              </button>
            )}
          </div>

          {cartItems.length === 0 ? (
            <div className="bg-gray-50 rounded-xl p-10 text-center">
              <p className="text-lg text-gray-700 mb-4">Your cart is empty.</p>
              <Link
                to="/shop"
                className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700"
              >
                Continue Shopping
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                {cartItems.map((item) => {
                  const subtotal = item.price * item.quantity;

                  return (
                    <div
                      key={item.product_id}
                      className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row gap-4"
                    >
                      <img
                        src={item.image_url || 'https://via.placeholder.com/160x160?text=Bag'}
                        alt={item.product_name}
                        className="w-full sm:w-32 h-32 object-cover rounded-lg"
                      />

                      <div className="flex-1">
                        <h2 className="text-lg font-semibold text-gray-900">{item.product_name}</h2>
                        <p className="text-sm text-gray-500 mb-2">{item.brand || 'BagCycle'}</p>
                        <p className="text-sm text-gray-700 mb-3">${item.price.toFixed(2)} each</p>

                        <div className="flex items-center gap-3 mb-3">
                          <label className="text-sm text-gray-600">Qty</label>
                          <input
                            type="number"
                            min="1"
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.product_id, e.target.value)}
                            className="w-20 px-2 py-1 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                          />
                        </div>

                        <div className="flex items-center justify-between">
                          <p className="font-semibold text-gray-900">
                            Subtotal: ${subtotal.toFixed(2)}
                          </p>
                          <button
                            onClick={() => removeFromCart(item.product_id)}
                            className="text-sm font-medium text-red-600 hover:text-red-700"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-gray-50 border border-gray-200 rounded-xl p-6 sticky top-24">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">Order Summary</h3>
                  <div className="flex items-center justify-between mb-2 text-gray-700">
                    <span>Items</span>
                    <span>{cartCount}</span>
                  </div>
                  <div className="flex items-center justify-between mb-6 text-gray-700">
                    <span>Total</span>
                    <span className="text-2xl font-bold text-gray-900">${cartTotal.toFixed(2)}</span>
                  </div>

                  <button
                    className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700"
                    onClick={() => navigate('/checkout')}
                  >
                    Checkout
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
