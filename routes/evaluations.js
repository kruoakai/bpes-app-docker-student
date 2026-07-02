/**
 * routes/evaluations.js — บันทึกผลการประเมิน
 *
 * ฝั่งผู้รับการประเมิน (evaluatee):
 *   GET /api/evaluations/me?year=Y    ดูแบบฟอร์มตนเอง ✅ เตรียมไว้แล้ว
 *   PUT /api/evaluations/me           บันทึกคะแนนตนเอง + ลิงก์หลักฐาน  📝 TODO
 *
 * ฝั่งกรรมการ (evaluator) / admin:
 *   GET  /api/evaluations/evaluatees?year=Y   รายชื่อผู้รับการประเมิน   📝 TODO
 *   GET  /api/evaluations/:evaluateeId?year=Y  รายละเอียดของผู้รับฯ     📝 TODO
 *   PUT  /api/evaluations/:evaluateeId         ให้คะแนนตัวชี้วัด         📝 TODO
 *   POST /api/evaluations/:evaluateeId/submit  ยืนยันส่งผล + ข้อเสนอแนะ 📝 TODO
 */
const express  = require('express');
const router   = express.Router();
const { pool, SCALE_MAX } = require('../db');
const { ok, fail } = require('../utils/response');
const { verifyToken, requireRole } = require('../middleware/auth');

// ✅ Helper — ปีปัจจุบัน
function currentYear() { return new Date().getFullYear(); }

// ✅ Helper — ตรวจสอบคะแนน: ต้องเป็นจำนวนเต็ม 1-SCALE_MAX
function validScore(v) {
  const n = parseInt(v);
  return Number.isInteger(n) && n >= 1 && n <= SCALE_MAX;
}

// ════════════════════════════════════════════
//  ✅ GET /api/evaluations/me — เตรียมไว้แล้ว ไม่ต้องแก้ไข
//  ดึงแบบฟอร์มประเมินตนเองของผู้ login อยู่
//  ใช้ LEFT JOIN เชื่อม criteria กับ evaluations ตาม evaluatee_id + eval_year
// ════════════════════════════════════════════
router.get('/me', verifyToken, requireRole('evaluatee'), async (req, res) => {
  try {
    const year = parseInt(req.query.year) || currentYear();
    const [rows] = await pool.query(`
      SELECT c.id AS criterion_id, c.name AS criterion_name, c.description, c.weight,
             e.self_score, e.evidence_url, e.evaluator_score
      FROM   criteria c
      LEFT JOIN evaluations e
             ON e.criterion_id = c.id AND e.evaluatee_id = ? AND e.eval_year = ?
      ORDER BY c.id
    `, [req.user.id, year]);
    return ok(res, rows);
  } catch (err) {
    return fail(res, err.message, 500);
  }
});

// ════════════════════════════════════════════
//  TODO 1: PUT /api/evaluations/me  (evaluatee)
//  ────────────────────────────────────────
//  รับ: { criterion_id, self_score, evidence_url, eval_year }
//  1. ตรวจสอบว่ามี criterion_id และ self_score
//  2. ใช้ validScore(self_score) ตรวจคะแนน (1–SCALE_MAX)
//  3. ตรวจว่า criterion_id มีอยู่ใน DB: SELECT id FROM criteria WHERE id=?
//  4. UPSERT ด้วย ON DUPLICATE KEY UPDATE:
//       INSERT INTO evaluations (evaluatee_id, criterion_id, eval_year, self_score, evidence_url)
//       VALUES (?, ?, ?, ?, ?)
//       ON DUPLICATE KEY UPDATE self_score = VALUES(self_score), evidence_url = VALUES(evidence_url)
//  5. คืน ok(res, null, 'บันทึกคะแนนประเมินตนเองสำเร็จ', 201)
// ════════════════════════════════════════════
router.put('/me', verifyToken, requireRole('evaluatee'), async (req, res) => {
  try {
    // TODO: บันทึกคะแนนประเมินตนเอง

  } catch (err) {
    return fail(res, err.message, 500);
  }
});

// ════════════════════════════════════════════
//  TODO 2: GET /api/evaluations/evaluatees  (evaluator, admin)
//  ────────────────────────────────────────
//  รับ: ?year=Y
//  Query SQL (ใช้ LEFT JOIN users + evaluations + evaluation_summaries):
//    SELECT u.id, u.username, u.full_name, u.department, u.position,
//           COUNT(DISTINCT CASE WHEN e.self_score      IS NOT NULL THEN e.criterion_id END) AS self_filled,
//           COUNT(DISTINCT CASE WHEN e.evaluator_score IS NOT NULL THEN e.criterion_id END) AS evaluator_filled,
//           (SELECT COUNT(*) FROM criteria) AS criteria_total,
//           s.submitted_at
//    FROM users u
//    LEFT JOIN evaluations e ON e.evaluatee_id = u.id AND e.eval_year = ?
//    LEFT JOIN evaluation_summaries s ON s.evaluatee_id = u.id AND s.eval_year = ?
//    WHERE u.role = 'evaluatee'
//    GROUP BY u.id ORDER BY u.id
//  คืน: ok(res, rows)
// ════════════════════════════════════════════
router.get('/evaluatees', verifyToken, requireRole('evaluator', 'admin'), async (req, res) => {
  try {
    // TODO: ดึงรายชื่อผู้รับการประเมินพร้อมสถานะ

  } catch (err) {
    return fail(res, err.message, 500);
  }
});

// ════════════════════════════════════════════
//  TODO 3: GET /api/evaluations/:evaluateeId  (evaluator, admin)
//  ────────────────────────────────────────
//  1. ค้นหา evaluatee: SELECT...FROM users WHERE id=? AND role="evaluatee"
//     ถ้าไม่พบ → fail(404)
//  2. ดึงหัวข้อ + คะแนน (LEFT JOIN เหมือน GET /me แต่ใช้ evaluateeId แทน req.user.id)
//  3. ดึง summary: SELECT overall_feedback, submitted_at FROM evaluation_summaries
//                         WHERE evaluatee_id=? AND eval_year=?
//  4. คืน ok(res, { evaluatee, criteria: rows, summary: summary || null })
// ════════════════════════════════════════════
router.get('/:evaluateeId', verifyToken, requireRole('evaluator', 'admin'), async (req, res) => {
  try {
    // TODO: ดึงรายละเอียดผู้รับการประเมินคนหนึ่ง

  } catch (err) {
    return fail(res, err.message, 500);
  }
});

// ════════════════════════════════════════════
//  TODO 4: PUT /api/evaluations/:evaluateeId  (evaluator, admin)
//  ────────────────────────────────────────
//  รับ: { criterion_id, evaluator_score, eval_year }
//  1. ตรวจ criterion_id + evaluator_score ครบ
//  2. validScore(evaluator_score)
//  3. ตรวจว่า evaluatee มีอยู่ (role='evaluatee')
//  4. ตรวจว่า criterion มีอยู่
//  5. UPSERT:
//       INSERT INTO evaluations (evaluatee_id, criterion_id, eval_year, evaluator_score)
//       VALUES (?, ?, ?, ?)
//       ON DUPLICATE KEY UPDATE evaluator_score = VALUES(evaluator_score)
//  6. คืน ok(res, null, 'บันทึกคะแนนสำเร็จ', 201)
// ════════════════════════════════════════════
router.put('/:evaluateeId', verifyToken, requireRole('evaluator', 'admin'), async (req, res) => {
  try {
    // TODO: บันทึกคะแนนกรรมการ

  } catch (err) {
    return fail(res, err.message, 500);
  }
});

// ════════════════════════════════════════════
//  TODO 5: POST /api/evaluations/:evaluateeId/submit  (evaluator, admin)
//  ────────────────────────────────────────
//  รับ: { overall_feedback, eval_year }
//  1. ตรวจว่า evaluatee มีอยู่
//  2. ตรวจว่าให้คะแนนกรรมการครบทุกหัวข้อแล้ว (evaluator_filled >= criteria_total)
//     ถ้าไม่ครบ → fail(400, 'กรุณาให้คะแนนกรรมการให้ครบทุกหัวข้อก่อน...')
//  3. UPSERT evaluation_summaries:
//       INSERT INTO evaluation_summaries (evaluatee_id, evaluator_id, eval_year, overall_feedback)
//       VALUES (?, ?, ?, ?)
//       ON DUPLICATE KEY UPDATE overall_feedback=VALUES(overall_feedback),
//                               evaluator_id=VALUES(evaluator_id), submitted_at=CURRENT_TIMESTAMP
//  4. คืน ok(res, null, 'ยืนยันและส่งผลการประเมินสำเร็จ', 201)
// ════════════════════════════════════════════
router.post('/:evaluateeId/submit', verifyToken, requireRole('evaluator', 'admin'), async (req, res) => {
  try {
    // TODO: ยืนยันส่งผลการประเมิน

  } catch (err) {
    return fail(res, err.message, 500);
  }
});

module.exports = router;
