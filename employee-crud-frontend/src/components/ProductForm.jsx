import React, { useState, useEffect } from "react";
import { TextField, Button, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const ProductForm = ({ onSubmit, selectedProduct, onCancel, onSearch }) => {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    stock: "",
  });

  const [search, setSearch] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (selectedProduct) setFormData(selectedProduct);
  }, [selectedProduct]);

  const handleChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
    setFormData({ name: "", description: "", price: "", stock: "" });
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
          label="Search by name or description"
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
          label="Product Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          required
        />
        <TextField
          label="Description"
          name="description"
          value={formData.description}
          onChange={handleChange}
        />
        <TextField
          label="Price"
          name="price"
          type="number"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <TextField
          label="Stock"
          name="stock"
          type="number"
          value={formData.stock}
          onChange={handleChange}
          required
        />

        <Box sx={{ display: "flex", gap: 1 }}>
          <Button type="submit" variant="contained" color="primary">
            {selectedProduct ? "Update" : "Add"}
          </Button>
          {selectedProduct && (
            <Button variant="outlined" color="error" onClick={onCancel}>
              Cancel
            </Button>
          )}
        </Box>
      </Box>
    </>
  );
};

export default ProductForm;
