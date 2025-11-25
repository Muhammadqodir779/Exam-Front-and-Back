const Supplier = require('../models/supplierModel');

// GET all suppliers (with optional search)
exports.getSuppliers = async (req, res) => {
  try {
    const { search } = req.query;
    const suppliers = await Supplier.getAllSuppliers(search);
    res.json(suppliers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE new supplier
exports.addSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.createSupplier(req.body);
    res.status(201).json(supplier);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE supplier
exports.editSupplier = async (req, res) => {
  try {
    const supplier = await Supplier.updateSupplier(req.params.id, req.body);
    res.json(supplier);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE supplier
exports.removeSupplier = async (req, res) => {
  try {
    await Supplier.deleteSupplier(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
