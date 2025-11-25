import React, { useState, useEffect } from "react";
import { getOrders, createOrder, updateOrder, deleteOrder } from "../services/orderService";
import OrderForm from "../components/OrderForm";
import OrderList from "../components/OrderList";
import { Container, Typography } from "@mui/material";
import { toast } from "react-toastify";

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const loadOrders = async (search = "") => {
    const { data } = await getOrders(search);
    setOrders(data);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleAddOrUpdate = async (order) => {
    if (selectedOrder) {
      await updateOrder(selectedOrder.id, order);
      toast.success("Order updated!");
    } else {
      await createOrder(order);
      toast.success("Order added!");
    }
    setSelectedOrder(null);
    loadOrders();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      await deleteOrder(id);
      toast.info("Order deleted!");
      loadOrders();
    }
  };

  const handleSearch = (query) => loadOrders(query);

  return (
    <Container sx={{ mt: 4 }}>
      <Typography variant="h4" gutterBottom>
        Order Management
      </Typography>

      <OrderForm
        onSubmit={handleAddOrUpdate}
        selectedOrder={selectedOrder}
        onCancel={() => setSelectedOrder(null)}
        onSearch={handleSearch}
      />

      <OrderList
        orders={orders}
        onEdit={setSelectedOrder}
        onDelete={handleDelete}
      />
    </Container>
  );
};

export default Orders;
