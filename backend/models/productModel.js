const pool = require('../config/database');

// GET all products (with optional search)
const getAllProducts = async (search) => {
  if (search) {
    const query = `
      SELECT * FROM products
      WHERE LOWER(name) LIKE LOWER($1)
         OR LOWER(description) LIKE LOWER($1)
      ORDER BY id ASC
    `;
    const { rows } = await pool.query(query, [`%${search}%`]);
    return rows;
  } else {
    const { rows } = await pool.query('SELECT * FROM products ORDER BY id ASC');
    return rows;
  }
};

// CREATE new product
const createProduct = async (data) => {
  const { name, description, price, stock } = data;
  const { rows } = await pool.query(
    'INSERT INTO products (name, description, price, stock) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, description, price, stock]
  );
  return rows[0];
};

// UPDATE product
const updateProduct = async (id, data) => {
  const { name, description, price, stock } = data;
  const { rows } = await pool.query(
    'UPDATE products SET name=$1, description=$2, price=$3, stock=$4 WHERE id=$5 RETURNING *',
    [name, description, price, stock, id]
  );
  return rows[0];
};

// DELETE product
const deleteProduct = async (id) => {
  await pool.query('DELETE FROM products WHERE id=$1', [id]);
};

module.exports = {
  getAllProducts,
  createProduct,
  updateProduct,
  deleteProduct,
};
