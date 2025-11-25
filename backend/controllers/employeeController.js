const Employee = require('../models/employeeModel');

// GET all employees (with optional search)
exports.getEmployees = async (req, res) => {
  try {
    const { search } = req.query;
    const employees = await Employee.getAllEmployees(search);
    res.json(employees);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE a new employee
exports.addEmployee = async (req, res) => {
  try {
    const employee = await Employee.createEmployee(req.body);
    res.status(201).json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE an employee by id
exports.editEmployee = async (req, res) => {
  try {
    const employee = await Employee.updateEmployee(req.params.id, req.body);
    res.json(employee);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE an employee by id
exports.removeEmployee = async (req, res) => {
  try {
    await Employee.deleteEmployee(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
