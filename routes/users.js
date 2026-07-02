/**
 * routes/users.js — จัดการบัญชีผู้ใช้งาน (admin เท่านั้น)
 *
 * GET    /api/users?role=evaluatee|evaluator   → รายชื่อผู้ใช้ทั้งหมด
 * POST   /api/users                            → เพิ่มผู้ใช้ใหม่
 * PUT    /api/users/:id                        → แก้ไขข้อมูลผู้ใช้
 * DELETE /api/users/:id                        → ลบผู้ใช้
 *
 * ✅ ส่วนที่เตรียมไว้: router setup, middleware, GET route skeleton
 * 📝 นักเรียนต้องเขียน: logic ของ GET, POST, PUT, DELETE (ดู TODO)
 */
const express  = require('express');
const router   = express.Router();
const bcrypt   = require('bcryptjs');
const { pool } = require('../db');
const { ok, fail } = require('../utils/response');
const { verifyToken, requireRole } = require('../middleware/auth');

// ✅ ทุก route ใน users ต้องเป็น admin เท่านั้น
router.use(verifyToken, requireRole('admin'));

const ALLOWED_ROLES = ['evaluatee', 'evaluator'];

// ════════════════════════════════════════════
//  TODO 1: GET /api/users
//  ────────────────────────────────────────
//  Query: SELECT id, username, full_name, role, department, position, created_at
//         FROM users WHERE role != "admin"
//  ถ้ามี ?role=evaluatee หรือ ?role=evaluator → เพิ่ม AND role = ? ใน query
//  คืน: ok(res, rows)
// ════════════════════════════════════════════
router.get('/', async (req, res) => {
  try {
    // TODO: ค้นหา users ใน DB แล้ว return ok(res, rows)

  } catch (err) {
    return fail(res, err.message, 500);
  }
});

// ════════════════════════════════════════════
//  TODO 2: POST /api/users
//  ────────────────────────────────────────
//  รับ: { username, password, full_name, role, department?, position? }
//  1. ตรวจสอบว่ากรอกครบ (username, password, full_name, role)
//  2. ตรวจสอบว่า role อยู่ใน ALLOWED_ROLES
//  3. Hash password ด้วย bcrypt.hash(password, 10)
//  4. INSERT INTO users (username, password, full_name, role, department, position)
//  5. คืน ok(res, { id, ...ข้อมูล }, 'เพิ่มผู้ใช้งานสำเร็จ', 201)
//  6. ถ้า ER_DUP_ENTRY → fail(res, 'username นี้มีอยู่แล้ว', 409)
// ════════════════════════════════════════════
router.post('/', async (req, res) => {
  try {
    // TODO: เพิ่มผู้ใช้งานใหม่

  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') return fail(res, 'username นี้มีอยู่แล้ว', 409);
    return fail(res, err.message, 500);
  }
});

// ════════════════════════════════════════════
//  TODO 3: PUT /api/users/:id
//  ────────────────────────────────────────
//  รับ: { full_name, department?, position?, password? }
//  ถ้ามี password → hash ก่อน UPDATE
//  UPDATE users SET ... WHERE id=? AND role != "admin"
//  คืน: ok(res, null, 'แก้ไขสำเร็จ')
// ════════════════════════════════════════════
router.put('/:id', async (req, res) => {
  try {
    // TODO: อัปเดตข้อมูลผู้ใช้

  } catch (err) {
    return fail(res, err.message, 500);
  }
});

// ════════════════════════════════════════════
//  TODO 4: DELETE /api/users/:id
//  ────────────────────────────────────────
//  DELETE FROM users WHERE id=? AND role != "admin"
//  ถ้า affectedRows === 0 → fail(res, 'ไม่พบผู้ใช้งาน', 404)
//  คืน: ok(res, null, 'ลบสำเร็จ')
// ════════════════════════════════════════════
router.delete('/:id', async (req, res) => {
  try {
    // TODO: ลบผู้ใช้งาน

  } catch (err) {
    return fail(res, err.message, 500);
  }
});

module.exports = router;
