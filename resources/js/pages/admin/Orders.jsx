import { useEffect, useState } from 'react';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';
import { getAllOrders, updateOrderStatus } from '../../services/orderService';

export default function AdminOrders() {
  const [statusFilter, setStatusFilter] = useState('all');
  const [orders, setOrders] = useState([]);
  const [expandedOrderIds, setExpandedOrderIds] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  useEffect(() => {
    async function loadOrders() {
      setLoading(true);
      setError('');

      try {
        const status = statusFilter === 'all' ? '' : statusFilter;
        const response = await getAllOrders(status);
        setOrders(response.data || []);
      } catch (err) {
        setError(err?.response?.data?.message || 'Failed to load orders.');
      } finally {
        setLoading(false);
      }
    }

    loadOrders();
  }, [statusFilter]);

  const toggleOrderItems = (orderId) => {
    setExpandedOrderIds((prev) =>
      prev.includes(orderId)
        ? prev.filter((id) => id !== orderId)
        : [...prev, orderId]
    );
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'bg-green-100 text-green-800';
      case 'Processing':
        return 'bg-blue-100 text-blue-800';
      case 'Pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'Ready for Pickup':
        return 'bg-purple-100 text-purple-800';
      case 'Cancelled':
        return 'bg-red-100 text-red-700';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdatingOrderId(orderId);
    setError('');

    try {
      const response = await updateOrderStatus(orderId, newStatus);
      const updatedOrder = response.data;

      setOrders((prev) =>
        prev.map((order) =>
          order.order_id === orderId ? updatedOrder : order
        )
      );
    } catch (err) {
      setError(err?.response?.data?.message || 'Failed to update status.');
    } finally {
      setUpdatingOrderId(null);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Orders Management</h1>
            <p className="text-gray-600 mt-2">View and manage all customer orders</p>
          </div>
        </div>
      </section>

      <section className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-900 mb-2">
                  Status
                </label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="all">All Status</option>
                  <option value="Pending">Pending</option>
                  <option value="Processing">Processing</option>
                  <option value="Ready for Pickup">Ready for Pickup</option>
                  <option value="Completed">Completed</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>
            </div>
          </div>

          {loading && <p className="text-gray-600 mb-4">Loading orders...</p>}
          {error && <p className="text-red-600 mb-4">{error}</p>}

          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                      Order ID
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                      Customer
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                      Date
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                      Items
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                      Total
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                      Status
                    </th>
                    <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {!loading && orders.length > 0 ? (
                    orders.map((order) => (
                      <tr key={order.order_id} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <p className="font-semibold text-gray-900">#{order.order_id}</p>
                        </td>
                        <td className="px-6 py-4">
                          <div>
                            <p className="font-medium text-gray-900">{order.user?.name || 'N/A'}</p>
                            <p className="text-sm text-gray-600">{order.user?.email || 'No email'}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {new Date(order.order_date).toLocaleDateString()}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600">
                          {(order.order_items || []).length}
                        </td>
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                          ${Number(order.total_amount || 0).toFixed(2)}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <select
                            value={order.order_status}
                            onChange={(e) => handleStatusChange(order.order_id, e.target.value)}
                            disabled={updatingOrderId === order.order_id}
                            className={`px-3 py-1 rounded-full text-xs font-medium border-0 cursor-pointer ${getStatusColor(order.order_status)} disabled:opacity-60`}
                          >
                            <option value="Pending">Pending</option>
                            <option value="Processing">Processing</option>
                            <option value="Ready for Pickup">Ready for Pickup</option>
                            <option value="Completed">Completed</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <button
                            onClick={() => toggleOrderItems(order.order_id)}
                            className="text-purple-600 hover:text-purple-700 font-medium"
                          >
                            {expandedOrderIds.includes(order.order_id) ? 'Hide Items' : 'View Items'}
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : !loading ? (
                    <tr>
                      <td colSpan="7" className="px-6 py-8 text-center">
                        <p className="text-gray-600">No orders found</p>
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>

            {!loading && orders.length > 0 && (
              <div className="border-t px-6 py-4 space-y-4">
                {orders
                  .filter((order) => expandedOrderIds.includes(order.order_id))
                  .map((order) => (
                    <div key={order.order_id} className="bg-gray-50 rounded-lg p-4">
                      <h3 className="font-semibold text-gray-900 mb-2">Order #{order.order_id} Items</h3>
                      <div className="space-y-2">
                        {(order.order_items || []).map((item) => (
                          <div key={item.order_item_id} className="flex items-center justify-between text-sm">
                            <span className="text-gray-700">
                              {item.product?.product_name || `Product #${item.product_id}`} x {item.quantity}
                            </span>
                            <span className="font-medium text-gray-900">
                              ${Number(item.subtotal || 0).toFixed(2)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
