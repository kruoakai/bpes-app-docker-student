/**
 * routes/auth.js — Authentication Routes
 *
 * POST /api/auth/login    → ตรวจสอบ username/password แล้วคืน JWT Token
 * GET  /api/auth/me       → คืนข้อมูลผู้ใช้ปัจจุบัน (ต้องมี Token)
 *
 * ✅ ส่วนที่เตรียมไว้: router setup, import, GET /me
 * 📝 นักเรียนต้องเขียน: logic ของ POST /login (ดู TODO)
 */
const express  = require('express');
const router   = express.Router();
const jwt      = require('jsonwebtoken');
const bcrypt   = require('bcryptjs');
const { pool } = require('../db');
const { ok, fail } = require('../utils/response');
const { verifyToken, JWT_SECRET } = require('../middleware/auth');

// ════════════════════════════════════════════
//  TODO: POST /api/auth/login
//  ────────────────────────────────────────
//  ขั้นตอน:
//    1. รับ { username, password } จาก req.body
//    2. ตรวจว่ากรอกครบ ถ้าไม่ → fail(res, '...', 400)
//    3. ค้นหา user ใน DB: SELECT * FROM users WHERE username = ?
//    4. ถ้าไม่พบ → fail(res, 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง', 401)
//    5. ตรวจสอบรหัสผ่านด้วย bcrypt.compare(password, user.password)
//    6. ถ้าไม่ตรง → fail(res, 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง', 401)
//    7. สร้าง JWT: payload = { id, username, full_name, role }
//                  token   = jwt.sign(payload, JWT_SECRET, { expiresIn: '1h' })
//    8. คืน ok(res, { token, user: payload }, 'เข้าสู่ระบบสำเร็จ')
//    หมายเหตุ: ครอบด้วย try/catch → fail(res, err.message, 500)
// ════════════════════════════════════════════
router.post('/login', async (req, res) => {
  try {
    // TODO: เขียน logic ตาม 8 ขั้นตอนด้านบน

  } catch (err) {
    return fail(res, err.message, 500);
  }
});

// ✅ GET /api/auth/me — เตรียมให้แล้ว ไม่ต้องแก้ไข
router.get('/me', verifyToken, (req, res) => {
  return ok(res, req.user);
});

module.exports = router;
