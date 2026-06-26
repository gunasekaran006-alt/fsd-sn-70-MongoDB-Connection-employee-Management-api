// Import required core libraries
const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 8080;

// Middleware to parse incoming JSON payloads
app.use(express.json());

// Establish connection with MongoDB Atlas using Mongoose
mongoose.connect(process.env.atlasPort)
  .then(() => console.log('Successfully connected to MongoDB Atlas ✅'))
  .catch((err) => console.error('Database connection error ❌:', err));

// Define Employee Data Blueprint (Schema)
const employeeSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  department: { type: String, required: true },
  salary: { type: Number, required: true }
}, { timestamps: true });

// Create a wrapper Model around Schema for database interactions
const Employee = mongoose.model('Employee', employeeSchema);

// API Route 1: Append/Create a new employee entry (POST)
app.post('/api/employees', async (req, res) => {
  try {
    const { name, role, department, salary } = req.body;
    const newEmployee = new Employee({ name, role, department, salary });
    await newEmployee.save();
    res.status(201).json({ message: 'Employee added successfully', data: newEmployee });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// API Route 2: Fetch and List all employees (GET)
app.get('/api/employees', async (req, res) => {
  try {
    const employees = await Employee.find();
    res.status(200).json({ count: employees.length, data: employees });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Boot up the Express Server
app.listen(PORT, () => {
  console.log(`Server running successfully on port ${PORT} 🚀`);
});
