import React, { useState, useEffect } from "react";
import {
  getProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../services/productService";
import ProductList from "../components/ProductList";
import ProductForm from "../components/ProductForm";
import { Container, Typography } from "@mui/material";
import { toast } from "react-toastify";

const Products = () => {
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  const loadProducts = async (search = "") => {
    const { data } = await getProducts(search);
    setProducts(data);
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleAddOrUpdate = async (product) => {
    if (selectedProduct) {
      await updateProduct(selectedProduct.id, product);
      toast.success("Product updated!");
    } else {
      await createProduct(product);
      toast.success("Product added!");
    }
    setSelectedProduct(null);
    loadProducts();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      await deleteProduct(id);
      toast.info("Product deleted!");
      loadProducts();
    }
  };

  const handleSearch = (query) => {
    loadProducts(query);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Product Management
      </Typography>

      <ProductForm
        onSubmit={handleAddOrUpdate}
        selectedProduct={selectedProduct}
        onCancel={() => setSelectedProduct(null)}
        onSearch={handleSearch}
      />

      <ProductList
        products={products}
        onEdit={setSelectedProduct}
        onDelete={handleDelete}
      />
    </Container>
  );
};

export default Products;
