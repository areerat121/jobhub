const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verifyToken, authorizeRoles } = require('../middleware/auth.middleware');

// ดึงประกาศงานที่เปิดรับสมัครทั้งหมด (Public)
router.get('/', async (req, res) => {
  try {
    const { type, search, all, status } = req.query;
    const showAll = all === 'true' || status === 'all';
    let query = "SELECT j.*, u.full_name AS creator_name FROM jobs j JOIN users u ON j.created_by = u.id WHERE " + (showAll ? "1=1" : "j.status = 'open'");
    const params = [];

    if (type) {
      query += ' AND j.job_type = ?';
      params.push(type);
    }
    if (search) {
      query += ' AND (j.title LIKE ? OR j.company_name LIKE ? OR j.location LIKE ?)';
      params.push(`%${search}%`, `%${search}%`, `%${search}%`);
    }
    query += ' ORDER BY j.created_at DESC';

    const [jobs] = await db.query(query, params);
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// ดึงรายการงานทั้งหมดสำหรับผู้ดูแล (รวมงานที่ closed แล้ว)
router.get('/admin/all', verifyToken, authorizeRoles('SuperAdmin', 'Admin', 'staff'), async (req, res) => {
  try {
    const [jobs] = await db.query(
      'SELECT j.*, u.full_name AS creator_name FROM jobs j JOIN users u ON j.created_by = u.id ORDER BY j.created_at DESC'
    );
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// ดึงรายละเอียดงานรายตำแหน่ง (Public)
router.get('/:id', async (req, res) => {
  try {
    const [jobs] = await db.query(
      'SELECT j.*, u.full_name AS creator_name FROM jobs j JOIN users u ON j.created_by = u.id WHERE j.id = ?',
      [req.params.id]
    );
    if (jobs.length === 0) {
      return res.status(404).json({ message: 'ไม่พบประกาศงานนี้' });
    }
    res.json(jobs[0]);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// สร้างประกาศงานใหม่ (SuperAdmin, Admin, staff)
router.post('/', verifyToken, authorizeRoles('SuperAdmin', 'Admin', 'staff'), async (req, res) => {
  const { title, company_name, job_type, location, salary_or_allowance, description, requirements } = req.body;
  try {
    const [result] = await db.query(
      'INSERT INTO jobs (title, company_name, job_type, location, salary_or_allowance, description, requirements, created_by) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
      [title, company_name, job_type, location, salary_or_allowance, description, requirements, req.user.id]
    );
    res.status(201).json({ message: 'ลงประกาศงานสำเร็จ', jobId: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// แก้ไขประกาศงาน หรือเปลี่ยนสถานะ open/closed (SuperAdmin, Admin, staff)
router.put('/:id', verifyToken, authorizeRoles('SuperAdmin', 'Admin', 'staff'), async (req, res) => {
  const { title, company_name, job_type, location, salary_or_allowance, description, requirements, status } = req.body;
  try {
    await db.query(
      `UPDATE jobs 
       SET title = ?, company_name = ?, job_type = ?, location = ?, salary_or_allowance = ?, description = ?, requirements = ?, status = ?
       WHERE id = ?`,
      [title, company_name, job_type, location, salary_or_allowance, description, requirements, status || 'open', req.params.id]
    );
    res.json({ message: 'อัปเดตประกาศงานสำเร็จ' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// ลบประกาศงาน (SuperAdmin, Admin, staff)
router.delete('/:id', verifyToken, authorizeRoles('SuperAdmin', 'Admin', 'staff'), async (req, res) => {
  try {
    await db.query('DELETE FROM jobs WHERE id = ?', [req.params.id]);
    res.json({ message: 'ลบประกาศงานสำเร็จ' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

module.exports = router;