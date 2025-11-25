import React, { useState, useEffect } from "react";
import { TextField, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const DepartmentForm = ({
  onSubmit,
  selectedDepartment,
  onCancel,
  onSearch,
}) => {
  const [formData, setFormData] = useState({ name: "", location: "" });
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedDepartment) setFormData(selectedDepartment);
  }, [selectedDepartment]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ name: "", location: "" });
  };

  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearch(value);
    onSearch(value);
  };

  const handleBack = () => navigate("/");

  return (
    <>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
        <TextField
          label="Search by name or location"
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
          label="Department Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <TextField
          label="Location"
          name="location"
          value={formData.location}
          onChange={handleChange}
        />

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button type="submit" variant="contained" color="primary">
            {selectedDepartment ? "Update" : "Add"}
          </Button>
          {selectedDepartment && (
            <Button variant="outlined" color="error" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </Box>
      </Box>
    </>
  );
};

export default DepartmentForm;
