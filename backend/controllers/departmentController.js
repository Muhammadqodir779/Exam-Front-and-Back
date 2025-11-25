const Department = require('../models/departmentModel');

// GET all departments (with optional search)
exports.getDepartments = async (req, res) => {
  try {
    const { search } = req.query; // 🔍 ?search= so‘rovni olish
    const departments = await Department.getAllDepartments(search);
    res.json(departments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// CREATE a new department
exports.addDepartment = async (req, res) => {
  try {
    const department = await Department.createDepartment(req.body);
    res.status(201).json(department);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE a department by id
exports.editDepartment = async (req, res) => {
  try {
    const department = await Department.updateDepartment(req.params.id, req.body);
    res.json(department);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE a department by id
exports.removeDepartment = async (req, res) => {
  try {
    await Department.deleteDepartment(req.params.id);
    res.sendStatus(204);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
