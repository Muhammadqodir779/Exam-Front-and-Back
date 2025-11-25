import axios from "axios";

const API_URL = "http://localhost:3333/api/products";

export const getProducts = async (search = "") =>
  axios.get(`${API_URL}?search=${search}`);

export const createProduct = async (product) =>
  axios.post(API_URL, product);

export const updateProduct = async (id, product) =>
  axios.put(`${API_URL}/${id}`, product);

export const deleteProduct = async (id) =>
  axios.delete(`${API_URL}/${id}`);
