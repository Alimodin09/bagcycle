import api from './api';

export async function getReviewsByProduct(productId) {
  const response = await api.get(`/products/${productId}/reviews`);
  return response.data;
}

export async function createReview(data) {
  const response = await api.post('/reviews', data);
  return response.data;
}

export async function updateReview(id, data) {
  const response = await api.put(`/reviews/${id}`, data);
  return response.data;
}

export async function deleteReview(id) {
  const response = await api.delete(`/reviews/${id}`);
  return response.data;
}
