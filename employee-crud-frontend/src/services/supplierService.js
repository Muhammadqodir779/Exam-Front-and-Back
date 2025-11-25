import axios from "axios";

const API_URL = "http://localhost:3333/api/suppliers";

export const getSuppliers = async (search = "") =>
  axios.get(`${API_URL}?search=${search}`);

export const createSupplier = async (supplier) =>
  axios.post(API_URL, supplier);

export const updateSupplier = async (id, supplier) =>
  axios.put(`${API_URL}/${id}`, supplier);

export const deleteSupplier = async (id) =>
  axios.delete(`${API_URL}/${id}`);
