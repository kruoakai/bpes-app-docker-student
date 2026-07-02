/**
 * routes/report.js — รายงานผลการประเมินทั้งหมด (admin, evaluator)
 *
 * GET /api/report?year=Y
 *
 * 📝 นักเรียนต้องเขียน: logic ดึงข้อมูลและคำนวณผลรวม (ดู TODO)
 *
 * 힐힐힐 ฟังก์ชันที่ต้องใช้ (import มาแล้ว):
 *   calculateWeightedPercentage(rows) — คำนวณ % จาก evaluator_score + weight
 *   calculateResult(pct)             — แปลง % → 'ดีเยี่ยม'/'ดี'/'ผ่าน'/'ไม่ผ่าน'
 *   isPassed(result)                 — คืน boolean (true = ผ่าน)
 */
const express = require('express');
const router  = express.Router();
const { pool, calculateResult, isPassed, calculateWeightedPercentage } = require('../db');
const { ok, fail } = require('../utils/response');
const { verifyToken, requireRole } = require('../middleware/auth');

// ════════════════════════════════════════════
//  TODO: GET /api/report?year=Y  (admin, evaluator)
//  ────────────────────────────────────────
//  ขั้นตอนทั้งหมด:
//
//  1. รับ year จาก req.query.year (ถ้าไม่มีใช้ปีปัจจุบัน)
//
//  2. ดึงข้อมูลจาก DB (4 queries):
//     a) evaluatees  — SELECT id, username, full_name, department, position
//                      FROM users WHERE role='evaluatee' ORDER BY id
//     b) criteria    — SELECT id, weight FROM criteria
//     c) evalRows    — SELECT evaluatee_id, criterion_id, evaluator_score
//                      FROM evaluations WHERE eval_year=?
//     d) summaries   — SELECT evaluatee_id, overall_feedback, submitted_at
//                      FROM evaluation_summaries WHERE eval_year=?
//
//  3. สร้าง report array ด้วย evaluatees.map(emp => { ... }):
//     สำหรับแต่ละ emp:
//       a. สร้าง rows = criteria.map(c => {
//              const found = evalRows.find(e => e.evaluatee_id===emp.id && e.criterion_id===c.id)
//              return { evaluator_score: found ? found.evaluator_score : null, weight: c.weight }
//          })
//       b. filled  = rows.filter(r => r.evaluator_score !== null).length
//       c. pct     = calculateWeightedPercentage(rows)
//       d. result  = pct !== null ? calculateResult(pct) : 'ยังไม่ประเมิน'
//       e. summary = summaries.find(s => s.evaluatee_id === emp.id)
//       f. คืน object:
//          { id, username, full_name, department, position,
//            criteria_filled: filled, criteria_total: criteria.length,
//            percentage: pct, result,
//            passed: pct !== null ? isPassed(result) : null,
//            submitted: !!summary,
//            overall_feedback: summary ? summary.overall_feedback : null }
//
//  4. คืน ok(res, report)
// ════════════════════════════════════════════
router.get('/', verifyToken, requireRole('admin', 'evaluator'), async (req, res) => {
  try {
    // TODO: เขียน logic ตามขั้นตอนด้านบน

  } catch (err) {
    return fail(res, err.message, 500);
  }
});

module.exports = router;
