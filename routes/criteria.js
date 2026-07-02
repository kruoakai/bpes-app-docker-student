/**
 * routes/criteria.js — จัดการหัวข้อ/ตัวชี้วัดการประเมิน
 *
 * GET    /api/criteria         → ดูหัวข้อทั้งหมด (ทุก role ที่ login แล้ว) ✅ เตรียมไว้แล้ว
 * POST   /api/criteria         → เพิ่มหัวข้อใหม่ (admin เท่านั้น)           📝 TODO
 * PUT    /api/criteria/:id     → แก้ไขหัวข้อ (admin เท่านั้น)               📝 TODO
 * DELETE /api/criteria/:id     → ลบหัวข้อ (admin เท่านั้น)                  📝 TODO
 */
const express  = require('express');
const router   = express.Router();
const { pool } = require('../db');
const { ok, fail } = require('../utils/response');
const { verifyToken, requireRole } = require('../middleware/auth');

// ✅ น้ำหนักคะแนนตายตัว = 1 ทุกหัวข้อ (ระบบใช้จำนวนหัวข้อตัดสิน ไม่ใช่ weight)
const FIXED_WEIGHT = 1;

// ════════════════════════════════════════════
//  ✅ GET /api/criteria — เตรียมไว้แล้ว ไม่ต้องแก้ไข
//  ดึงหัวข้อทั้งหมดจาก DB คืนเป็น JSON array
// ════════════════════════════════════════════
router.get('/', verifyToken, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM criteria ORDER BY id');
    return ok(res, rows);
  } catch (err) {
    return fail(res, err.message, 500);
  }
});

// ════════════════════════════════════════════
//  TODO 1: POST /api/criteria  (admin เท่านั้น)
//  ────────────────────────────────────────
//  รับ: { name, description }
//  1. ตรวจสอบว่ามี name (ถ้าไม่มี → fail 400)
//  2. INSERT INTO criteria (name, description, weight) VALUES (?,?,?)
//     ใช้ FIXED_WEIGHT สำหรับ weight, trim() ค่าที่รับมา
//  3. คืน ok(res, { id, name, description, weight }, 'เพิ่มหัวข้อสำเร็จ', 201)
// ════════════════════════════════════════════
router.post('/', verifyToken, requireRole('admin'), async (req, res) => {
  try {
    // TODO: เพิ่มหัวข้อการประเมินใหม่

  } catch (err) {
    return fail(res, err.message, 500);
  }
});

// ════════════════════════════════════════════
//  TODO 2: PUT /api/criteria/:id  (admin เท่านั้น)
//  ────────────────────────────────────────
//  รับ: { name, description }
//  1. ตรวจสอบว่ามี name (ถ้าไม่มี → fail 400)
//  2. UPDATE criteria SET name=?, description=? WHERE id=?
//  3. ถ้า affectedRows === 0 → fail(res, 'ไม่พบหัวข้อ', 404)
//  4. คืน ok(res, null, 'แก้ไขสำเร็จ')
// ════════════════════════════════════════════
router.put('/:id', verifyToken, requireRole('admin'), async (req, res) => {
  try {
    // TODO: อัปเดตหัวข้อการประเมิน

  } catch (err) {
    return fail(res, err.message, 500);
  }
});

// ════════════════════════════════════════════
//  TODO 3: DELETE /api/criteria/:id  (admin เท่านั้น)
//  ────────────────────────────────────────
//  1. DELETE FROM criteria WHERE id=?
//  2. ถ้า affectedRows === 0 → fail(res, 'ไม่พบหัวข้อ', 404)
//  3. คืน ok(res, null, 'ลบหัวข้อสำเร็จ')
// ════════════════════════════════════════════
router.delete('/:id', verifyToken, requireRole('admin'), async (req, res) => {
  try {
    // TODO: ลบหัวข้อการประเมิน

  } catch (err) {
    return fail(res, err.message, 500);
  }
});

module.exports = router;
