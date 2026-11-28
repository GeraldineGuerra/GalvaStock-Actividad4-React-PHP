import axios from 'axios';

export const api = axios.create({
  baseURL: 'http://localhost/GALVASTOCK_ACTIVIDAD_4_NUEVO/backend/api',
  headers: { 'Content-Type': 'application/json' },
});
