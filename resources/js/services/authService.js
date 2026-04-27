import api from './api';

export async function login(data) {
  const response = await api.post('/login', data);
  return response.data;
}

export async function register(data) {
  const response = await api.post('/register', data);
  return response.data;
}

export async function logout() {
  const response = await api.post('/logout');
  return response.data;
}

export async function getUser() {
  const response = await api.get('/me');
  return response.data;
}
