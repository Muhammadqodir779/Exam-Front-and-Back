const pool = require('../config/database');

// GET all departments (with optional search)
const getAllDepartments = async (search) => {
  if (search) {
    const query = `
      SELECT * FROM departments
      WHERE LOWER(name) LIKE LOWER($1)
         OR LOWER(location) LIKE LOWER($1)
      ORDER BY id ASC
    `;
    const { rows } = await pool.query(query, [`%${search}%`]);
    return rows;
  } else {
    const { rows } = await pool.query('SELECT * FROM departments ORDER BY id ASC');
    return rows;
  }
};

// CREATE new department
const createDepartment = async (data) => {
  const { name, location } = data;
  const { rows } = await pool.query(
    'INSERT INTO departments (name, location) VALUES ($1, $2) RETURNING *',
    [name, location]
  );
  return rows[0];
};

// UPDATE department
const updateDepartment = async (id, data) => {
  const { name, location } = data;
  const { rows } = await pool.query(
    'UPDATE departments SET name=$1, location=$2 WHERE id=$3 RETURNING *',
    [name, location, id]
  );
  return rows[0];
};

// DELETE department
const deleteDepartment = async (id) => {
  await pool.query('DELETE FROM departments WHERE id=$1', [id]);
};

module.exports = {
  getAllDepartments,
  createDepartment,
  updateDepartment,
  deleteDepartment,
};
