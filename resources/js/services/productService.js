import api from './api';

export async function getProducts(params = {}) {
  const response = await api.get('/v1/products', { params });
  return response.data;
}

export async function getProductById(productId) {
  const response = await api.get(`/v1/products/${productId}`);
  return response.data;
}

export async function createProduct(payload) {
  const response = await api.post('/v1/products', payload);
  return response.data;
}

export async function updateProduct(productId, payload) {
  const response = await api.put(`/v1/products/${productId}`, payload);
  return response.data;
}

export async function deleteProduct(productId) {
  const response = await api.delete(`/v1/products/${productId}`);
  return response.data;
}

export async function getCategories() {
  const response = await api.get('/v1/categories');
  return response.data;
}
