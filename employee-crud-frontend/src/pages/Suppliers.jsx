import React, { useState, useEffect } from "react";
import {
  getSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier,
} from "../services/supplierService";
import SupplierForm from "../components/SupplierForm";
import SupplierList from "../components/SupplierList";
import { Container, Typography } from "@mui/material";
import { toast } from "react-toastify";

const Suppliers = () => {
  const [suppliers, setSuppliers] = useState([]);
  const [selectedSupplier, setSelectedSupplier] = useState(null);

  const loadSuppliers = async (search = "") => {
    const { data } = await getSuppliers(search);
    setSuppliers(data);
  };

  useEffect(() => {
    loadSuppliers();
  }, []);

  const handleAddOrUpdate = async (supplier) => {
    if (selectedSupplier) {
      await updateSupplier(selectedSupplier.id, supplier);
      toast.success("Supplier updated!");
    } else {
      await createSupplier(supplier);
      toast.success("Supplier added!");
    }
    setSelectedSupplier(null);
    loadSuppliers();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this supplier?")) {
      await deleteSupplier(id);
      toast.info("Supplier deleted!");
      loadSuppliers();
    }
  };

  const handleSearch = (query) => {
    loadSuppliers(query);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Supplier Management
      </Typography>

      <SupplierForm
        onSubmit={handleAddOrUpdate}
        selectedSupplier={selectedSupplier}
        onCancel={() => setSelectedSupplier(null)}
        onSearch={handleSearch}
      />

      <SupplierList
        suppliers={suppliers}
        onEdit={setSelectedSupplier}
        onDelete={handleDelete}
      />
    </Container>
  );
};

export default Suppliers;
