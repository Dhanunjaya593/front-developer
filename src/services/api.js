import axios from 'axios';

const API_URL = 'http://localhost:5000/api/v1'; // backend URL

// Auth APIs
export const registerUser = (data) => axios.post(`${API_URL}/auth/register`, data);
export const loginUser = (data) => axios.post(`${API_URL}/auth/login`, data);

// Task APIs (need token)
export const createTask = (data, token) =>
  axios.post(`${API_URL}/tasks`, data, { headers: { Authorization: `Bearer ${token}` } });

export const getTasks = (token) =>
  axios.get(`${API_URL}/tasks`, { headers: { Authorization: `Bearer ${token}` } });

export const getTaskById = (id, token) =>
  axios.get(`${API_URL}/tasks/${id}`, { headers: { Authorization: `Bearer ${token}` } });

export const updateTask = (id, data, token) =>
  axios.put(`${API_URL}/tasks/${id}`, data, { headers: { Authorization: `Bearer ${token}` } });

export const deleteTask = (id, token) =>
  axios.delete(`${API_URL}/tasks/${id}`, { headers: { Authorization: `Bearer ${token}` } });