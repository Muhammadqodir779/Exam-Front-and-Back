const Product = require('../models/productModel');

// GET all products (with optional search)
exports.getProducts = async (req, res) => {
  try {
    const { search } = req.query; // 🔍 ?search=...
    const products = await Product.getAllProducts(search);
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE a new product
exports.addProduct = async (req, res) => {
  try {
    const product = await Product.createProduct(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE a product by id
exports.editProduct = async (req, res) => {
  try {
    const product = await Product.updateProduct(req.params.id, req.body);
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE a product by id
exports.removeProduct = async (req, res) => {
  try {
    await Product.deleteProduct(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
