/**
 * db.js — เชื่อมต่อ MySQL + ฟังก์ชันคำนวณผลประเมิน
 *
 * ✅ ส่วนที่เตรียมไว้:  MySQL connection pool (เชื่อมต่อฐานข้อมูลได้ทันที)
 * 📝 นักเรียนต้องเขียน: ฟังก์ชันคำนวณ 3 ตัว (ดู TODO ด้านล่าง)
 */
require('dotenv').config();
const mysql = require('mysql2/promise');

// ✅ Connection Pool — ใช้ได้เลย ไม่ต้องแก้ไข
const pool = mysql.createPool({
  host:               process.env.DB_HOST     || 'localhost',
  port:               process.env.DB_PORT     || 3306,
  user:               process.env.DB_USER     || 'root',
  password:           process.env.DB_PASSWORD || '',
  database:           process.env.DB_NAME     || 'bpes_db',
  waitForConnections: true,
  connectionLimit:    10,
  charset:            'utf8mb4',
});

// ════════════════════════════════════════════
//  SCALE_MAX — คะแนนสูงสุดต่อตัวชี้วัด (สเกล 1-4)
// ════════════════════════════════════════════
const SCALE_MAX = 4;

// ════════════════════════════════════════════
//  TODO 1: calculateResult(pct)
//  ────────────────────────────────────────
//  รับ: pct (number) — เปอร์เซ็นต์ 0–100
//  คืน: string ผลประเมิน ตามเกณฑ์
//       pct >= 90  → 'ดีเยี่ยม'
//       pct >= 75  → 'ดี'
//       pct >= 60  → 'ผ่าน'
//       ต่ำกว่า 60 → 'ไม่ผ่าน'
//  ใช้ใน: routes/report.js และ Unit Test
// ════════════════════════════════════════════
function calculateResult(pct) {
  // TODO: เขียนเงื่อนไข if/else ตามเกณฑ์ด้านบน แล้ว return string ที่ถูกต้อง
}

// ════════════════════════════════════════════
//  TODO 2: isPassed(result)
//  ────────────────────────────────────────
//  รับ: result (string) — ผลที่ได้จาก calculateResult()
//  คืน: boolean — true ถ้าไม่ใช่ 'ไม่ผ่าน', false ถ้าเป็น 'ไม่ผ่าน'
// ════════════════════════════════════════════
function isPassed(result) {
  // TODO: เขียน 1 บรรทัด return boolean
}

// ════════════════════════════════════════════
//  TODO 3: calculateWeightedPercentage(rows)
//  ────────────────────────────────────────
//  รับ: rows — Array ของ { evaluator_score: number|null, weight: number }
//  คืน: number|null
//       - null  ถ้ายังไม่มีคะแนนกรรมการเลย (ทุกแถว evaluator_score เป็น null)
//       - เปอร์เซ็นต์ 0-100 ทศนิยม 1 ตำแหน่ง ถ้ามีคะแนนอย่างน้อย 1 แถว
//
//  สูตร:
//    1. กรอง rows ที่มี evaluator_score (ไม่ null)
//    2. totalWeight  = ผลรวม weight ของ rows ทั้งหมด
//    3. earnedWeight = ผลรวมของ (evaluator_score / SCALE_MAX * weight) เฉพาะแถวที่มีคะแนน
//    4. return parseFloat(((earnedWeight / totalWeight) * 100).toFixed(1))
// ════════════════════════════════════════════
function calculateWeightedPercentage(rows) {
  // TODO: เขียนตามสูตรด้านบน
}

module.exports = { pool, calculateResult, isPassed, calculateWeightedPercentage, SCALE_MAX };
