import React, { useState, useEffect } from "react";
import {
  getCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
} from "../services/customerService";
import CustomerForm from "../components/CustomerForm";
import CustomerList from "../components/CustomerList";
import { Container, Typography } from "@mui/material";
import { toast } from "react-toastify";

const Customers = () => {
  const [customers, setCustomers] = useState([]);
  const [selectedCustomer, setSelectedCustomer] = useState(null);

  const loadCustomers = async (search = "") => {
    const { data } = await getCustomers(search);
    setCustomers(data);
  };

  useEffect(() => {
    loadCustomers();
  }, []);

  const handleAddOrUpdate = async (customer) => {
    if (selectedCustomer) {
      await updateCustomer(selectedCustomer.id, customer);
      toast.success("Customer updated!");
    } else {
      await createCustomer(customer);
      toast.success("Customer added!");
    }
    setSelectedCustomer(null);
    loadCustomers();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this customer?")) {
      await deleteCustomer(id);
      toast.info("Customer deleted!");
      loadCustomers();
    }
  };

  const handleSearch = (query) => {
    loadCustomers(query);
  };

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Customer Management
      </Typography>

      <CustomerForm
        onSubmit={handleAddOrUpdate}
        selectedCustomer={selectedCustomer}
        onCancel={() => setSelectedCustomer(null)}
        onSearch={handleSearch}
      />

      <CustomerList
        customers={customers}
        onEdit={setSelectedCustomer}
        onDelete={handleDelete}
      />
    </Container>
  );
};

export default Customers;
