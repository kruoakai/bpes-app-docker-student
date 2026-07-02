/**
 * middleware/auth.js — ตรวจสอบ JWT Token + ระดับสิทธิ์ (role)
 *
 * ✅ ส่วนที่เตรียมไว้: โครงสร้างฟังก์ชัน, การ import, JWT_SECRET
 * 📝 นักเรียนต้องเขียน: logic ตรวจสอบ Token และ Role (ดู TODO)
 */
const jwt    = require('jsonwebtoken');
const { fail } = require('../utils/response');

// ✅ ใช้ค่า JWT_SECRET จาก .env
const JWT_SECRET = process.env.JWT_SECRET || 'dev-secret';

// ════════════════════════════════════════════
//  TODO 1: verifyToken(req, res, next)
//  ────────────────────────────────────────
//  Middleware ตรวจสอบ JWT Token ใน Header
//  ขั้นตอน:
//    1. อ่าน req.headers.authorization  (รูปแบบ "Bearer <token>")
//    2. แยก scheme กับ token ออกจากกัน (split(' '))
//    3. ถ้า scheme ไม่ใช่ 'Bearer' หรือไม่มี token → fail(res, 'กรุณาเข้าสู่ระบบก่อน (ไม่พบ Token)', 401)
//    4. ใช้ jwt.verify(token, JWT_SECRET) ตรวจสอบ
//       - ถ้าผ่าน → เก็บ payload ไว้ที่ req.user แล้ว next()
//       - ถ้าไม่ผ่าน (catch) → fail(res, 'Token ไม่ถูกต้องหรือหมดอายุ', 401)
// ════════════════════════════════════════════
function verifyToken(req, res, next) {
  // TODO: เขียน logic ตรวจสอบ JWT Token
}

// ════════════════════════════════════════════
//  TODO 2: requireRole(...roles)
//  ────────────────────────────────────────
//  Higher-order function คืน Middleware ตรวจสอบ role
//  ตัวอย่างการใช้งาน: requireRole('admin', 'evaluator')
//  ขั้นตอน:
//    1. return function(req, res, next) { ... }
//    2. ถ้า req.user ไม่มี → fail(res, 'กรุณาเข้าสู่ระบบก่อน', 401)
//    3. ถ้า req.user.role ไม่อยู่ใน roles array → fail(res, 'ไม่มีสิทธิ์เข้าถึงข้อมูลนี้', 403)
//    4. ถ้าผ่าน → next()
// ════════════════════════════════════════════
function requireRole(...roles) {
  // TODO: คืน middleware function ที่ตรวจสอบ role
}

module.exports = { verifyToken, requireRole, JWT_SECRET };
