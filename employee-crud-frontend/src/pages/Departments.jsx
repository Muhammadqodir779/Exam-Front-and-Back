import React, { useState, useEffect } from "react";
import {
  getDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
} from "../services/departmentService";
import DepartmentList from "../components/DepartmentList";
import DepartmentForm from "../components/DepartmentForm";
import { Container, Typography } from "@mui/material";
import { toast } from "react-toastify";

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState(null);

  const loadDepartments = async (search = "") => {
    const { data } = await getDepartments(search);
    setDepartments(data);
  };

  useEffect(() => {
    loadDepartments();
  }, []);

  const handleAddOrUpdate = async (department) => {
    if (selectedDepartment) {
      await updateDepartment(selectedDepartment.id, department);
      toast.success("Department updated!");
    } else {
      await createDepartment(department);
      toast.success("Department added!");
    }
    setSelectedDepartment(null);
    loadDepartments();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this department?")) {
      await deleteDepartment(id);
      toast.info("Department deleted!");
      loadDepartments();
    }
  };

  const handleSearch = (query) => {
    loadDepartments(query);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Department Management
      </Typography>

      <DepartmentForm
        onSubmit={handleAddOrUpdate}
        selectedDepartment={selectedDepartment}
        onCancel={() => setSelectedDepartment(null)}
        onSearch={handleSearch}
      />

      <DepartmentList
        departments={departments}
        onEdit={setSelectedDepartment}
        onDelete={handleDelete}
      />
    </Container>
  );
};

export default Departments;
