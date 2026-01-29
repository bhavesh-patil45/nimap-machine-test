const express = require('express');
const router = express.Router();
const db = require('../db');

router.get('/', (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const pageSize = Math.min(100, Math.max(1, parseInt(req.query.pageSize) || 10));
    const offset = (page - 1) * pageSize;

    const countRow = db.prepare('SELECT COUNT(*) as total FROM products').get();
    const total = countRow.total;

    const rows = db.prepare(`
      SELECT p.ProductId, p.ProductName, p.CategoryId, c.CategoryName
      FROM products p
      LEFT JOIN categories c ON p.CategoryId = c.CategoryId
      ORDER BY p.ProductId
      LIMIT ? OFFSET ?
    `).all(pageSize, offset);

    res.json({
      data: rows,
      pagination: {
        page,
        pageSize,
        total,
        totalPages: Math.ceil(total / pageSize)
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/:id', (req, res) => {
  try {
    const row = db.prepare(`
      SELECT p.ProductId, p.ProductName, p.CategoryId, c.CategoryName
      FROM products p
      LEFT JOIN categories c ON p.CategoryId = c.CategoryId
      WHERE p.ProductId = ?
    `).get(req.params.id);
    if (!row) return res.status(404).json({ error: 'Product not found' });
    res.json(row);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.post('/', (req, res) => {
  try {
    const { ProductName, CategoryId } = req.body;
    if (!ProductName) return res.status(400).json({ error: 'ProductName is required' });
    const result = db.prepare('INSERT INTO products (ProductName, CategoryId) VALUES (?, ?)').run(ProductName, CategoryId || null);
    res.status(201).json({ ProductId: result.lastInsertRowid, ProductName, CategoryId: CategoryId || null });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/:id', (req, res) => {
  try {
    const { ProductName, CategoryId } = req.body;
    if (!ProductName) return res.status(400).json({ error: 'ProductName is required' });
    const result = db.prepare('UPDATE products SET ProductName = ?, CategoryId = ? WHERE ProductId = ?').run(ProductName, CategoryId ?? null, req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ ProductId: parseInt(req.params.id), ProductName, CategoryId: CategoryId ?? null });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.delete('/:id', (req, res) => {
  try {
    const result = db.prepare('DELETE FROM products WHERE ProductId = ?').run(req.params.id);
    if (result.changes === 0) return res.status(404).json({ error: 'Product not found' });
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
