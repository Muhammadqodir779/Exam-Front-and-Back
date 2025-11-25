const pool = require('../config/database');

// GET all suppliers
const getAllSuppliers = async (search) => {
  if (search) {
    const query = `
      SELECT * FROM suppliers
      WHERE LOWER(name) LIKE LOWER($1)
         OR LOWER(email) LIKE LOWER($1)
         OR LOWER(phone) LIKE LOWER($1)
      ORDER BY id ASC
    `;
    const { rows } = await pool.query(query, [`%${search}%`]);
    return rows;
  } else {
    const { rows } = await pool.query('SELECT * FROM suppliers ORDER BY id ASC');
    return rows;
  }
};

// CREATE supplier
const createSupplier = async (data) => {
  const { name, email, phone, address } = data;
  const { rows } = await pool.query(
    'INSERT INTO suppliers (name, email, phone, address) VALUES ($1, $2, $3, $4) RETURNING *',
    [name, email, phone, address]
  );
  return rows[0];
};

// UPDATE supplier
const updateSupplier = async (id, data) => {
  const { name, email, phone, address } = data;
  const { rows } = await pool.query(
    'UPDATE suppliers SET name=$1, email=$2, phone=$3, address=$4 WHERE id=$5 RETURNING *',
    [name, email, phone, address, id]
  );
  return rows[0];
};

// DELETE supplier
const deleteSupplier = async (id) => {
  await pool.query('DELETE FROM suppliers WHERE id=$1', [id]);
};

module.exports = {
  getAllSuppliers,
  createSupplier,
  updateSupplier,
  deleteSupplier,
};
