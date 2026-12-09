const express = require('express');
const router = express.Router();
const db = require('../config/db');
const { verifyToken, authorizeRoles } = require('../middleware/auth.middleware');

// ดึงรายชื่อผู้ใช้ทั้งหมด (เฉพาะ SuperAdmin)
router.get('/', verifyToken, authorizeRoles('SuperAdmin'), async (req, res) => {
  try {
    const [users] = await db.query(
      'SELECT id, username, email, full_name, role, created_at FROM users ORDER BY id ASC'
    );
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// เปลี่ยนระดับสิทธิ์ผู้ใช้งาน (เฉพาะ SuperAdmin)
router.put('/:id/role', verifyToken, authorizeRoles('SuperAdmin'), async (req, res) => {
  const { id } = req.params;
  const { role } = req.body;
  const validRoles = ['SuperAdmin', 'Admin', 'staff', 'customer'];

  if (!validRoles.includes(role)) {
    return res.status(400).json({ message: 'ระดับสิทธิ์ไม่ถูกต้อง' });
  }

  if (Number(id) === req.user.id) {
    return res.status(400).json({ message: 'ไม่สามารถเปลี่ยนสิทธิ์บัญชีของตัวเองได้' });
  }

  try {
    await db.query('UPDATE users SET role = ? WHERE id = ?', [role, id]);
    res.json({ message: 'อัปเดตสิทธิ์ผู้ใช้งานสำเร็จ' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

// ลบผู้ใช้งาน (เฉพาะ SuperAdmin)
router.delete('/:id', verifyToken, authorizeRoles('SuperAdmin'), async (req, res) => {
  const { id } = req.params;

  if (Number(id) === req.user.id) {
    return res.status(400).json({ message: 'ไม่สามารถลบบัญชีของตัวเองได้' });
  }

  try {
    await db.query('DELETE FROM users WHERE id = ?', [id]);
    res.json({ message: 'ลบผู้ใช้งานสำเร็จ' });
  } catch (err) {
    res.status(500).json({ message: 'Server Error', error: err.message });
  }
});

module.exports = router;