import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/Common/Navbar';
import Footer from '../../components/Common/Footer';

export default function AdminDashboard() {
  const [timeRange] = useState('month');

  const stats = {
    totalOrders: 2847,
    revenue: 145230.50,
    pendingOrders: 23,
    avgOrderValue: 51.08,
    totalCustomers: 512,
    productsListed: 248,
  };

  const recentOrders = [
    {
      order_id: 'ORD-002847',
      customer: 'Sarah Miller',
      date: '2024-04-15',
      total: 245.99,
      status: 'Completed',
    },
    {
      order_id: 'ORD-002846',
      customer: 'John Doe',
      date: '2024-04-15',
      total: 125.00,
      status: 'Processing',
    },
    {
      order_id: 'ORD-002845',
      customer: 'Emma Johnson',
      date: '2024-04-14',
      total: 89.99,
      status: 'Pending',
    },
  ];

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
    <div className="flex flex-col min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
            <p className="text-gray-600 mt-2">Welcome back! Here's your business overview</p>
          </div>
        </div>
      </section>

      <section className="flex-1 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Statistics Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {[
              { label: 'Total Orders', value: stats.totalOrders, icon: '📦' },
              { label: 'Total Revenue', value: `$${stats.revenue.toLocaleString()}`, icon: '💰' },
              { label: 'Pending Orders', value: stats.pendingOrders, icon: '⏱️' },
              { label: 'Avg Order Value', value: `$${stats.avgOrderValue}`, icon: '📊' },
              { label: 'Total Customers', value: stats.totalCustomers, icon: '👥' },
              { label: 'Products Listed', value: stats.productsListed, icon: '🎒' },
            ].map((stat, i) => (
              <div key={i} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-600 text-sm font-medium">{stat.label}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
                  </div>
                  <div className="text-4xl">{stat.icon}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
            {[
              { label: 'Manage Products', icon: '🎒', link: '/admin/products' },
              { label: 'Manage Orders', icon: '📦', link: '/admin/orders' },
              { label: 'View Reports', icon: '📊', link: '/admin/reports' },
              { label: 'Settings', icon: '⚙️', link: '/admin/settings' },
            ].map((action, i) => (
              <Link
                key={i}
                to={action.link}
                className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-lg transition text-center"
              >
                <div className="text-3xl mb-2">{action.icon}</div>
                <p className="font-semibold text-gray-900 text-sm">{action.label}</p>
              </Link>
            ))}
          </div>

          {/* Recent Orders */}
          <div className="bg-white rounded-lg shadow-md">
            <div className="p-6 border-b flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
              <Link to="/admin/orders" className="text-purple-600 hover:text-purple-700 text-sm font-medium">
                View All →
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      Order ID
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      Customer
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      Date
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      Total
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {recentOrders.map((order) => (
                    <tr key={order.order_id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {order.order_id}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.customer}</td>
                      <td className="px-6 py-4 text-sm text-gray-600">{order.date}</td>
                      <td className="px-6 py-4 text-sm font-semibold text-gray-900">
                        ${order.total.toFixed(2)}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(order.status)}`}>
                          {order.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
