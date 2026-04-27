import api from './api';

export async function createOrder(payload) {
  const response = await api.post('/orders', payload);
  return response.data;
}

export async function getMyOrders() {
  const response = await api.get('/orders');
  return response.data;
}

export async function getOrderById(id) {
  const response = await api.get(`/orders/${id}`);
  return response.data;
}

export async function cancelOrder(id) {
  const response = await api.patch(`/orders/${id}/cancel`);
  return response.data;
}

export async function getAllOrders(status = '') {
  const params = status ? { order_status: status } : {};
  const response = await api.get('/admin/orders', { params });
  return response.data;
}

export async function updateOrderStatus(id, status) {
  const response = await api.patch(`/admin/orders/${id}/status`, {
    order_status: status,
  });
  return response.data;
}
