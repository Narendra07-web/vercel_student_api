const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// Dummy student data
let students = [
  { id: 1, name: "Narendra Kumar", age: 22, state: 'Uttar Pradesh' },
  { id: 2, name: "Nipender Singh", age: 21, state: 'Uttar Pradesh' },
  { id: 3, name: "Nishant Kumar Tomar", age: 23, state: 'Uttar Pradesh' }
];

// GET all students
app.get('/api/students', (req, res) => {
  res.json(students);
});

// PUT update student by ID
app.put('/api/students/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const updated = req.body;

  let student = students.find(s => s.id === id);
  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  student.name = updated.name || student.name;
  student.age = updated.age || student.age;
  student.state = updated.state || student.state;

  res.json({ message: "Student updated", student });
});

// Vercel specific (export app instead of listen)
module.exports = app;
