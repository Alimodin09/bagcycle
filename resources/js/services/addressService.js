import api from './api';

export async function getAddresses() {
  const response = await api.get('/v1/addresses');
  return response.data;
}
