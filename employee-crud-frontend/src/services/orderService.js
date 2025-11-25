import axios from "axios";

const API_URL = "http://localhost:3333/api/orders";

export const getOrders = async (search = "") =>
  axios.get(`${API_URL}?search=${search}`);

export const createOrder = async (order) => axios.post(API_URL, order);

export const updateOrder = async (id, order) =>
  axios.put(`${API_URL}/${id}`, order);

export const deleteOrder = async (id) => axios.delete(`${API_URL}/${id}`);
