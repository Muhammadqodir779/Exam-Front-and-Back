const Customer = require('../models/customerModel');

// GET all customers (with optional search)
exports.getCustomers = async (req, res) => {
  try {
    const { search } = req.query;
    const customers = await Customer.getAllCustomers(search);
    res.json(customers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE new customer
exports.addCustomer = async (req, res) => {
  try {
    const customer = await Customer.createCustomer(req.body);
    res.status(201).json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE customer
exports.editCustomer = async (req, res) => {
  try {
    const customer = await Customer.updateCustomer(req.params.id, req.body);
    res.json(customer);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE customer
exports.removeCustomer = async (req, res) => {
  try {
    await Customer.deleteCustomer(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
