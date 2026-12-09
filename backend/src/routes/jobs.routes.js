const express = require('express');
const db = require('../config/db');
const { verifyToken, checkRole } = require('../middlewares/auth');
const router = express.Router();

router.get('/', async (req, res) => {
  const { type, search } = req.query;
  let sql = 'SELECT j.*, u.full_name as poster_name FROM jobs j JOIN users u ON j.created_by = u.id WHERE j.status = "open"';
  const params = [];

  if (type) {
    sql += ' AND j.job_type = ?';
    params.push(type);
  }
  if (search) {
    sql += ' AND (j.title LIKE ? OR j.company_name LIKE ?)';
    params.push(`%${search}%`, `%${search}%`);
  }
  sql += ' ORDER BY j.created_at DESC';

  try {
    const [jobs] = await db.query(sql, params);
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', verifyToken, checkRole(['SuperAdmin', 'Admin', 'staff']), async (req, res) => {
  const { title, company_name, job_type, location, salary_or_allowance, description, requirements } = req.body;
  try {
    await db.query(
      'INSERT INTO jobs (title, company_name, job_type, location, salary_or_allowance, description, requirements, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, company_name, job_type, location, salary_or_allowance, description, requirements, req.user.id]
    );
    res.status(201).json({ message: 'ลงประกาศงานสำเร็จ' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/:id', verifyToken, checkRole(['SuperAdmin', 'Admin']), async (req, res) => {
  try {
    await db.query('DELETE FROM jobs WHERE id = ?', [req.params.id]);
    res.json({ message: 'ลบประกาศงานเรียบร้อย' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
