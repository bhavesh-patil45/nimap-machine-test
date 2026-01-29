const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
  try {
    const rows = db.prepare('SELECT * FROM categories ORDER BY CategoryName').all();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const row = db.prepare('SELECT * FROM categories WHERE CategoryId = ?').get(req.params.id);
    if (!row) return res.status(404).json({ error: 'Category not found' });
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', (req, res) => {
  try {
    const { CategoryName } = req.body;
    if (!CategoryName) return res.status(400).json({ error: 'CategoryName is required' });
    const result = db.prepare('INSERT INTO categories (CategoryName) VALUES (?)').run(CategoryName);
    res.status(201).json({ CategoryId: result.lastInsertRowid, CategoryName });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    const { CategoryName } = req.body;
    if (!CategoryName) return res.status(400).json({ error: 'CategoryName is required' });
    const result = db.prepare('UPDATE categories SET CategoryName = ? WHERE CategoryId = ?').run(CategoryName, req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Category not found' });
    res.json({ CategoryId: parseInt(req.params.id), CategoryName });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM categories WHERE CategoryId = ?').run(req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Category not found' });
    res.json({ message: 'Category deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
