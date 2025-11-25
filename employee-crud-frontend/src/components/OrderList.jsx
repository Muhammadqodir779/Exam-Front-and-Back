import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
} from "@mui/material";
import { Edit, Delete } from "@mui/icons-material";

const OrderList = ({ orders, onEdit, onDelete }) => {
  return (
    <TableContainer component={Paper}>
      <Table>
        <TableHead sx={{ backgroundColor: "#1976d2" }}>
          <TableRow>
            <TableCell sx={{ color: "white" }}>#</TableCell>
            <TableCell sx={{ color: "white" }}>Customer</TableCell>
            <TableCell sx={{ color: "white" }}>Product</TableCell>
            <TableCell sx={{ color: "white" }}>Description</TableCell>
            <TableCell sx={{ color: "white" }}>Quantity</TableCell>
            <TableCell sx={{ color: "white" }}>Price</TableCell>
            <TableCell sx={{ color: "white" }}>Total</TableCell>
            <TableCell sx={{ color: "white" }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {orders.map((o, index) => (
            <TableRow key={o.id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{o.customer_name}</TableCell>
              <TableCell>{o.product_name}</TableCell>
              <TableCell>{o.product_description}</TableCell>
              <TableCell>{o.quantity}</TableCell>
              <TableCell>${o.product_price}</TableCell>
              <TableCell>${o.product_price * o.quantity}</TableCell>
              <TableCell>
                <IconButton color="primary" onClick={() => onEdit(o)}>
                  <Edit />
                </IconButton>
                <IconButton color="error" onClick={() => onDelete(o.id)}>
                  <Delete />
                </IconButton>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default OrderList;
