import React, { useState, useEffect } from "react";
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} from "../services/employeeService";
import EmployeeList from "../components/EmployeeList";
import EmployeeForm from "../components/EmployeeForm";
import { Container, Typography } from "@mui/material";
import { toast } from "react-toastify";

const Employees = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedEmployee, setSelectedEmployee] = useState(null);

  const loadEmployees = async (search = "") => {
    const { data } = await getEmployees(search);
    setEmployees(data);
  };

  useEffect(() => {
    loadEmployees();
  }, []);

  const handleAddOrUpdate = async (employee) => {
    if (selectedEmployee) {
      await updateEmployee(selectedEmployee.id, employee);
      toast.success("Employee updated!");
    } else {
      await createEmployee(employee);
      toast.success("Employee added!");
    }
    setSelectedEmployee(null);
    loadEmployees();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this employee?")) {
      await deleteEmployee(id);
      toast.info("Employee deleted!");
      loadEmployees();
    }
  };

  const handleSearch = (query) => {
    loadEmployees(query);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Employee Management
      </Typography>

      <EmployeeForm
        onSubmit={handleAddOrUpdate}
        selectedEmployee={selectedEmployee}
        onCancel={() => setSelectedEmployee(null)}
        onSearch={handleSearch} // 🔍 search qo‘shildi
      />

      <EmployeeList
        employees={employees}
        onEdit={setSelectedEmployee}
        onDelete={handleDelete}
      />
    </Container>
  );
};

export default Employees;
