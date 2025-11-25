const pool = require('../config/database');

const getAllEmployees = async (search) => {
  if (search) {
    const query = `
      SELECT * FROM employees
      WHERE LOWER(name) LIKE LOWER($1)
         OR LOWER(position) LIKE LOWER($1)
      ORDER BY id ASC
    `;
    const { rows } = await pool.query(query, [`%${search}%`]);
    return rows;
  } else {
    const { rows } = await pool.query('SELECT * FROM employees ORDER BY id ASC');
    return rows;
  }
};

const createEmployee = async (data) => {
  const { name, position, salary } = data;
  const { rows } = await pool.query(
    'INSERT INTO employees (name, position, salary) VALUES ($1, $2, $3) RETURNING *',
    [name, position, salary]
  );
  return rows[0];
};

const updateEmployee = async (id, data) => {
  const { name, position, salary } = data;
  const { rows } = await pool.query(
    'UPDATE employees SET name=$1, position=$2, salary=$3 WHERE id=$4 RETURNING *',
    [name, position, salary, id]
  );
  return rows[0];
};

const deleteEmployee = async (id) => {
  await pool.query('DELETE FROM employees WHERE id=$1', [id]);
};

module.exports = { getAllEmployees, createEmployee, updateEmployee, deleteEmployee };
