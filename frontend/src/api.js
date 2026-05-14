import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5005/api';

const api = axios.create({ baseURL: API_URL });

export const getEvents = () => api.get('/events').then((r) => r.data);
export const getRegistrations = () =>
  api.get('/registrations').then((r) => r.data);
export const createRegistration = (data) =>
  api.post('/registrations', data).then((r) => r.data);
export const deleteRegistration = (id) =>
  api.delete(`/registrations/${id}`).then((r) => r.data);

export default api;
