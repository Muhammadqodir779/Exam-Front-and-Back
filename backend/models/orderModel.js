const pool = require('../config/database');

// GET all orders (with optional search by customer_id or product_id)
const getAllOrders = async (search) => {
  let query = `
    SELECT 
      o.id,
      o.quantity,
      o.total AS total_price,
      o.order_date,
      c.name AS customer_name,
      p.name AS product_name,
      p.description AS product_description,
      p.price AS product_price
    FROM orders o
    JOIN customers c ON o.customer_id = c.id
    JOIN products p ON o.product_id = p.id
  `;

  const params = [];
  if (search) {
    query += `
      WHERE LOWER(c.name) LIKE LOWER($1)
         OR LOWER(p.name) LIKE LOWER($1)
    `;
    params.push(`%${search}%`);
  }

  query += ' ORDER BY o.id ASC';
  const { rows } = await pool.query(query, params);
  return rows;
};





// CREATE order
const createOrder = async (data) => {
  const { customer_id, product_id, quantity, total } = data;
  const { rows } = await pool.query(
    'INSERT INTO orders (customer_id, product_id, quantity, total) VALUES ($1, $2, $3, $4) RETURNING *',
    [customer_id, product_id, quantity, total]
  );
  return rows[0];
};

// UPDATE order
const updateOrder = async (id, data) => {
  const { customer_id, product_id, quantity, total } = data;
  const { rows } = await pool.query(
    'UPDATE orders SET customer_id=$1, product_id=$2, quantity=$3, total=$4 WHERE id=$5 RETURNING *',
    [customer_id, product_id, quantity, total, id]
  );
  return rows[0];
};

// DELETE order
const deleteOrder = async (id) => {
  await pool.query('DELETE FROM orders WHERE id=$1', [id]);
};

module.exports = { getAllOrders, createOrder, updateOrder, deleteOrder };
