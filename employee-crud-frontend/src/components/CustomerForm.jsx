import React, { useState, useEffect } from "react";
import { TextField, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const CustomerForm = ({ onSubmit, selectedCustomer, onCancel, onSearch }) => {
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedCustomer) setFormData(selectedCustomer);
  }, [selectedCustomer]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ name: "", email: "", phone: "" });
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
          label="Search by name or email"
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
          label="Email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <TextField
          label="Phone"
          name="phone"
          value={formData.phone}
          onChange={handleChange}
        />

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button type="submit" variant="contained" color="primary">
            {selectedCustomer ? "Update" : "Add"}
          </Button>
          {selectedCustomer && (
            <Button variant="outlined" color="error" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </Box>
      </Box>
    </>
  );
};

export default CustomerForm;
