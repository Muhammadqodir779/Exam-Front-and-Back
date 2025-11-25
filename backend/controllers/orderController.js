const { getAllOrders, createOrder, updateOrder, deleteOrder } = require('../models/orderModel');

// GET all orders
const getOrders = async (req, res) => {
  try {
    const { search } = req.query;
    const orders = await getAllOrders(search);
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE order
const addOrder = async (req, res) => {
  try {
    const { customer_id, product_id, quantity, total } = req.body;

    if (!customer_id || !product_id || !quantity || !total) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const newOrder = await createOrder({ customer_id, product_id, quantity, total });
    res.status(201).json(newOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// UPDATE order
const editOrder = async (req, res) => {
  try {
    const { id } = req.params;
    const updated = await updateOrder(id, req.body);
    res.json(updated);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE order
const removeOrder = async (req, res) => {
  try {
    const { id } = req.params;
    await deleteOrder(id);
    res.json({ message: 'Order deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getOrders, addOrder, editOrder, removeOrder };
