
import axios from 'axios';

// Backend API configuration
const API = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// GET: Fetch all customers
export const getCustomers = async () => {
  const response = await API.get('/customers');
  return response.data;
};

// GET: Fetch customer by ID
export const getCustomerById = async (id) => {
  const response = await API.get(`/customers/${id}`);
  return response.data;
};

// POST: Create new customer
export const createCustomer = async (customer) => {
  const response = await API.post('/customers', customer);
  return response.data;
};

// PUT: Update existing customer
export const updateCustomer = async (id, customer) => {
  const response = await API.put(`/customers/${id}`, customer);
  return response.data;
};

// DELETE: Delete customer
export const deleteCustomer = async (id) => {
  const response = await API.delete(`/customers/${id}`);
  return response.data;
};

export default API;
