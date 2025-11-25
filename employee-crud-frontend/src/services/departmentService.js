import axios from "axios";

const API_URL = "http://localhost:3333/api/departments";

export const getDepartments = async (search = "") =>
  axios.get(`${API_URL}?search=${search}`);

export const createDepartment = async (department) =>
  axios.post(API_URL, department);

export const updateDepartment = async (id, department) =>
  axios.put(`${API_URL}/${id}`, department);

export const deleteDepartment = async (id) =>
  axios.delete(`${API_URL}/${id}`);
