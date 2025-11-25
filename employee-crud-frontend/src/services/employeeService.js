import axios from "axios";

const API_URL = "http://localhost:3333/api/employees";

export const getEmployees = async (search = "") =>
  axios.get(`${API_URL}?search=${search}`);

export const createEmployee = async (employee) =>
  axios.post(API_URL, employee);

export const updateEmployee = async (id, employee) =>
  axios.put(`${API_URL}/${id}`, employee);

export const deleteEmployee = async (id) =>
  axios.delete(`${API_URL}/${id}`);
