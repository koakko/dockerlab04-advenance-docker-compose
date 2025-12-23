const express = require('express');
const router = express.Router();
const db = require('../config/db');

// POST: Register user
router.post('/register', (req, res) => {
  const { name, email, position } = req.body;
  const query = 'INSERT INTO users (name, email, position) VALUES (?, ?, ?)';
  db.query(query, [name, email, position], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'User registered', id: result.insertId });
  });
});

// GET: Fetch all users
router.get('/users', (req, res) => {
  const query = 'SELECT * FROM users';
  db.query(query, (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});



module.exports = router;