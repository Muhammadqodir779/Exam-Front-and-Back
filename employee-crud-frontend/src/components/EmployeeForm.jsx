import React, { useState, useEffect } from "react";
import { TextField, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const EmployeeForm = ({
  onSubmit,
  selectedEmployee,
  onCancel,
  onSearch, // 🔍 yangi prop
}) => {
  const [formData, setFormData] = useState({
    name: "",
    position: "",
    salary: "",
  });

  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedEmployee) {
      setFormData(selectedEmployee);
    }
  }, [selectedEmployee]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ name: "", position: "", salary: "" });
  };

  const handleBack = () => navigate("/");

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    onSearch(value); // parentga qidiruvni yuborish
  };

  return (
    <>
      {/* 🔍 Qidiruv inputi */}
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <TextField
          label="Search by name or position"
          variant="outlined"
          size="small"
          value={search}
          onChange={handleSearchChange}
          sx={{ width: "70%" }}
        />
        <Button variant="outlined" color="secondary" onClick={handleBack}>
          Back to Home
        </Button>
      </Box>

      <Box
        component="form"
        onSubmit={handleSubmit}
        sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 3 }}
      >
        <TextField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <TextField
          label="Position"
          name="position"
          value={formData.position}
          onChange={handleChange}
        />
        <TextField
          label="Salary"
          name="salary"
          value={formData.salary}
          onChange={handleChange}
        />

        <Box sx={{ display: "flex", gap: 1, flexWrap: "wrap" }}>
          <Button type="submit" variant="contained" color="primary">
            {selectedEmployee ? "Update" : "Add"}
          </Button>

          {selectedEmployee && (
            <Button variant="outlined" color="error" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </Box>
      </Box>
    </>
  );
};

export default EmployeeForm;
