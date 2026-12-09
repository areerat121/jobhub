const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const db = require('../config/db');
const { verifyToken, authorizeRoles } = require('../middleware/auth.middleware');

const uploadDir = path.join(__dirname, '../../uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname);
    cb(null, `resume-${req.user.id}-${uniqueSuffix}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    const allowed = ['.pdf', '.doc', '.docx', '.png', '.jpg', '.jpeg'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowed.includes(ext)) {
      cb(null, true);
    } else {
      cb(new Error('รองรับเฉพาะไฟล์ PDF, DOC, DOCX, PNG หรือ JPG เท่านั้น'));
    }
  }
});

// ยื่นใบสมัครงานพร้อมเบอร์โทรและไฟล์ Resume (เฉพาะ customer)
router.post('/', verifyToken, authorizeRoles('customer'), upload.single('resume'), async (req, res) => {
  const { job_id, phone, cover_letter } = req.body;

  if (!phone || !phone.trim()) {
    return res.status(400).json({ message: 'กรุณาระบุเบอร์โทรศัพท์ติดต่อกลับ' });
  }

  if (!req.file) {
    return res.status(400).json({ message: 'กรุณาแนบเอกสารสมัครงาน (Resume / CV / Portfolio)' });
  }

  const resumeUrl = `/uploads/${req.file.filename}`;

  try {
    const [existing] = await db.query(
      'SELECT id FROM applications WHERE job_id = ? AND user_id = ?',
      [job_id, req.user.id]
    );
    if (existing.length > 0) {
      return res.status(400).json({ message: 'คุณได้ยื่นใบสมัครตำแหน่งงานนี้ไปแล้ว' });
    }

    const [result] = await db.query(
      'INSERT INTO applications (job_id, user_id, phone, resume_url, cover_letter) VALUES (?, ?, ?, ?, ?)',
      [job_id, req.user.id, phone.trim(), resumeUrl, cover_letter || '']
    );
    res.status(201).json({ message: 'ส่งใบสมัครและอัปโหลดเอกสารสำเร็จ', applicationId: result.insertId });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// ดูประวัติการสมัครงานของตนเอง (customer)
router.get('/my', verifyToken, authorizeRoles('customer'), async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT a.*, j.title AS job_title, j.company_name, j.job_type, j.location
       FROM applications a
       JOIN jobs j ON a.job_id = j.id
       WHERE a.user_id = ?
       ORDER BY a.applied_at DESC`,
      [req.user.id]
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// ดูรายชื่อผู้สมัครงานทั้งหมด (SuperAdmin, Admin, staff)
router.get('/', verifyToken, authorizeRoles('SuperAdmin', 'Admin', 'staff'), async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT a.*, j.title AS job_title, j.company_name, u.full_name AS applicant_name, u.email AS applicant_email
       FROM applications a
       JOIN jobs j ON a.job_id = j.id
       JOIN users u ON a.user_id = u.id
       ORDER BY a.applied_at DESC`
    );
    res.json(rows);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// อัปเดตสถานะใบสมัคร (SuperAdmin, Admin, staff)
router.put('/:id/status', verifyToken, authorizeRoles('SuperAdmin', 'Admin', 'staff'), async (req, res) => {
  const { status } = req.body;
  const validStatuses = ['pending', 'interview', 'accepted', 'rejected'];
  if (!validStatuses.includes(status)) {
    return res.status(400).json({ message: 'สถานะไม่ถูกต้อง' });
  }
  try {
    await db.query('UPDATE applications SET status = ? WHERE id = ?', [status, req.params.id]);
    res.json({ message: 'อัปเดตสถานะใบสมัครสำเร็จ' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

module.exports = router;