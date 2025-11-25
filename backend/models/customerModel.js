const pool = require('../config/database');

// GET all customers
const getAllCustomers = async (search) => {
  if (search) {
    const query = `
      SELECT * FROM customers
      WHERE LOWER(name) LIKE LOWER($1)
         OR LOWER(email) LIKE LOWER($1)
      ORDER BY id ASC
    `;
    const { rows } = await pool.query(query, [`%${search}%`]);
    return rows;
  } else {
    const { rows } = await pool.query('SELECT * FROM customers ORDER BY id ASC');
    return rows;
  }
};

// CREATE customer
const createCustomer = async (data) => {
  const { name, email, phone } = data;
  const { rows } = await pool.query(
    'INSERT INTO customers (name, email, phone) VALUES ($1, $2, $3) RETURNING *',
    [name, email, phone]
  );
  return rows[0];
};

// UPDATE customer
const updateCustomer = async (id, data) => {
  const { name, email, phone } = data;
  const { rows } = await pool.query(
    'UPDATE customers SET name=$1, email=$2, phone=$3 WHERE id=$4 RETURNING *',
    [name, email, phone, id]
  );
  return rows[0];
};

// DELETE customer
const deleteCustomer = async (id) => {
  await pool.query('DELETE FROM customers WHERE id=$1', [id]);
};

module.exports = {
  getAllCustomers,
  createCustomer,
  updateCustomer,
  deleteCustomer,
};
