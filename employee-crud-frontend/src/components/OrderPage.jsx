import React, { useEffect, useState } from "react";
import axios from "axios";
import OrderForm from "./OrderForm";
import OrderList from "./OrderList";
import { Container, Typography } from "@mui/material";

const OrderPage = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const loadOrders = async (search = "") => {
    const res = await axios.get(
      `http://localhost:3333/api/orders${search ? `?search=${search}` : ""}`
    );
    setOrders(res.data);
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleAdd = () => loadOrders();
  const handleEdit = (order) => setSelectedOrder(order);
  const handleCancel = () => setSelectedOrder(null);

  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:3333/api/orders/${id}`);
    loadOrders();
  };

  return (
    <Container>
      <Typography variant="h4" sx={{ mb: 3, mt: 2 }}>
        Orders Management
      </Typography>
      <OrderForm
        onOrderAdded={handleAdd}
        selectedOrder={selectedOrder}
        onCancel={handleCancel}
        onSearch={loadOrders}
      />
      <OrderList
        orders={orders}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </Container>
  );
};

export default OrderPage;
