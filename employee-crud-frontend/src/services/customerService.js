import axios from "axios";

const API_URL = "http://localhost:3333/api/customers";

export const getCustomers = async (search = "") =>
  axios.get(`${API_URL}?search=${search}`);

export const createCustomer = async (customer) =>
  axios.post(API_URL, customer);

export const updateCustomer = async (id, customer) =>
  axios.put(`${API_URL}/${id}`, customer);

export const deleteCustomer = async (id) =>
  axios.delete(`${API_URL}/${id}`);
