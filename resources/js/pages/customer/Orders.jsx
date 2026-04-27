import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import { cancelOrder, getMyOrders } from '../../services/orderService';

export default function Orders() {
  const location = useLocation();
  const [statusFilter, setStatusFilter] = useState('all');
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [expandedOrderIds, setExpandedOrderIds] = useState([]);
  const [cancellingOrderId, setCancellingOrderId] = useState(null);

  useEffect(() => {
    async function loadOrders() {
      setLoading(true);
      setError('');

      try {
        const response = await getMyOrders();
        setOrders(response.data || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load orders.');
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, [statusFilter]);

  const toggleOrderDetails = (orderId) => {
    setExpandedOrderIds((prev) =>
      prev.includes(orderId)
        ? prev.filter((id) => id !== orderId)
        : [...prev, orderId]
    );
  };

  const filteredOrders =
    statusFilter === 'all' ? orders : orders.filter((o) => o.order_status === statusFilter);

  const handleCancelOrder = async (orderId) => {
    setCancellingOrderId(orderId);
    setError('');

    try {
      const response = await cancelOrder(orderId);
      const updatedOrder = response.data;

      setOrders((prev) =>
        prev.map((order) =>
          order.order_id === orderId ? updatedOrder : order
        )
      );
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to cancel order.');
    } finally {
      setCancellingOrderId(null);
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Processing':
        return 'bg-blue-100 text-blue-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />

      <section className="bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">My Orders</h1>
          <p className="text-gray-600 mt-2">View and manage your purchases</p>
          {location.state?.message && (
            <div className="mt-4 bg-green-50 border border-green-200 text-green-700 px-4 py-2 rounded-lg">
              {location.state.message}
            </div>
          )}
        </div>
      </section>

      <section className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-wrap gap-2 border-b">
            {['all', 'Pending', 'Processing', 'Completed'].map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`px-4 py-3 font-medium text-sm border-b-2 transition ${
                  statusFilter === status
                    ? 'border-purple-600 text-purple-600'
                    : 'border-transparent text-gray-600 hover:text-gray-900'
                }`}
              >
                {status === 'all' ? 'All Orders' : status}
              </button>
            ))}
          </div>

          {loading && <p className="text-gray-600">Loading orders...</p>}
          {error && <p className="text-red-600 mb-4">{error}</p>}

          {!loading && filteredOrders.length > 0 ? (
            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div
                  key={order.order_id}
                  className="bg-white border border-gray-200 rounded-lg shadow-md hover:shadow-lg transition p-6"
                >
                  <div className="hidden md:grid md:grid-cols-5 gap-4 items-center">
                    <div>
                      <p className="font-semibold text-gray-900">Order #{order.order_id}</p>
                      <p className="text-sm text-gray-600">
                        {new Date(order.order_date).toLocaleDateString()}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">
                        {(order.order_items || []).length} item{(order.order_items || []).length > 1 ? 's' : ''}
                      </p>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">${Number(order.total_amount || 0).toFixed(2)}</p>
                    </div>
                    <div>
                      <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.order_status)}`}>
                        {order.order_status}
                      </span>
                    </div>
                    <div>
                      <button
                        onClick={() => toggleOrderDetails(order.order_id)}
                        className="text-purple-600 hover:text-purple-700 font-medium text-sm"
                      >
                        {expandedOrderIds.includes(order.order_id) ? 'Hide Items' : 'View Items'}
                      </button>
                      {order.order_status === 'Pending' && (
                        <button
                          onClick={() => handleCancelOrder(order.order_id)}
                          disabled={cancellingOrderId === order.order_id}
                          className="ml-3 text-red-600 hover:text-red-700 font-medium text-sm disabled:text-gray-400"
                        >
                          {cancellingOrderId === order.order_id ? 'Cancelling...' : 'Cancel Order'}
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="md:hidden">
                    <div className="flex justify-between mb-4">
                      <div>
                        <p className="font-semibold text-gray-900">Order #{order.order_id}</p>
                        <p className="text-sm text-gray-600">
                          {new Date(order.order_date).toLocaleDateString()}
                        </p>
                      </div>
                      <span className={`inline-flex px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.order_status)}`}>
                        {order.order_status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">
                      {(order.order_items || []).length} item(s)
                    </p>
                    <div className="flex justify-between pt-3 border-t">
                      <p className="font-bold text-gray-900">${Number(order.total_amount || 0).toFixed(2)}</p>
                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => toggleOrderDetails(order.order_id)}
                          className="text-purple-600 hover:text-purple-700 font-medium text-sm"
                        >
                          {expandedOrderIds.includes(order.order_id) ? 'Hide Items' : 'View Items'}
                        </button>
                        {order.order_status === 'Pending' && (
                          <button
                            onClick={() => handleCancelOrder(order.order_id)}
                            disabled={cancellingOrderId === order.order_id}
                            className="text-red-600 hover:text-red-700 font-medium text-sm disabled:text-gray-400"
                          >
                            {cancellingOrderId === order.order_id ? 'Cancelling...' : 'Cancel'}
                          </button>
                        )}
                      </div>
                    </div>
                  </div>

                  {expandedOrderIds.includes(order.order_id) && (
                    <div className="mt-4 border-t pt-4">
                      <h4 className="font-semibold text-gray-900 mb-2">Order Items</h4>
                      <div className="space-y-2">
                        {(order.order_items || []).map((item) => (
                          <div key={item.order_item_id} className="flex items-center justify-between text-sm">
                            <span className="text-gray-700">
                              {item.product?.product_name || `Product #${item.product_id}`} x {item.quantity}
                              <span className="text-gray-500"> @ ${Number(item.unit_price || 0).toFixed(2)}</span>
                            </span>
                            <span className="font-medium text-gray-900">${Number(item.subtotal || 0).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      {order.payment?.payment_method && (
                        <p className="text-sm text-gray-600 mt-3">
                          Payment: <span className="font-medium text-gray-900">{order.payment.payment_method}</span>
                        </p>
                      )}

                      {order.address && (
                        <p className="text-sm text-gray-600 mt-1">
                          Address: <span className="font-medium text-gray-900">
                            {order.address.street_address}, {order.address.barangay}, {order.address.city}, {order.address.province}
                          </span>
                        </p>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : !loading ? (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">📦</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders found</h3>
              <p className="text-gray-600 mb-6">
                {statusFilter === 'all'
                  ? "You haven't placed any orders yet."
                  : `No ${statusFilter.toLowerCase()} orders.`}
              </p>
              <Link
                to="/shop"
                className="inline-block bg-purple-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-purple-700 transition"
              >
                Start Shopping
              </Link>
            </div>
          ) : null}
        </div>
      </section>

      <Footer />
    </div>
  );
}
