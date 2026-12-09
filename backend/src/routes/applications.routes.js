const express = require('express');
const db = require('../config/db');
const { verifyToken, checkRole } = require('../middlewares/auth');
const router = express.Router();

router.post('/', verifyToken, checkRole(['customer']), async (req, res) => {
  const { job_id, resume_url, cover_letter } = req.body;
  try {
    await db.query(
      'INSERT INTO applications (job_id, user_id, resume_url, cover_letter) VALUES (?, ?, ?, ?)',
      [job_id, req.user.id, resume_url, cover_letter]
    );
    res.status(201).json({ message: 'ส่งใบสมัครเรียบร้อยแล้ว' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
