# BPES App — ฉบับนักเรียน (Docker)

ระบบประเมินผลการปฏิบัติงานเบื้องต้น (Basic Performance Evaluation System)  
**แบบฝึกหัดสมรรถนะ TPQI นักพัฒนาระบบ ระดับ 3 — รูปแบบ Docker**

---

## โครงสร้างโปรเจค

```
bpes-app-docker-student/
├── Dockerfile             ✅ เตรียมไว้แล้ว (build Node.js image)
├── docker-compose.yml     ✅ เตรียมไว้แล้ว (3 services: app, db, phpmyadmin)
├── .dockerignore          ✅ เตรียมไว้แล้ว
├── index.js               ✅ เตรียมไว้แล้ว
├── db.js                  📝 TODO: เขียนฟังก์ชัน 3 ตัว
├── package.json           ✅ เตรียมไว้แล้ว
├── schema.sql             ✅ Docker จะ import ให้อัตโนมัติ
├── middleware/
│   └── auth.js            📝 TODO: verifyToken + requireRole
├── routes/
│   ├── auth.js            📝 TODO: POST /login
│   ├── criteria.js        📝 TODO: POST/PUT/DELETE (GET ✅)
│   ├── evaluations.js     📝 TODO: 5 routes (GET /me ✅)
│   ├── report.js          📝 TODO: GET /
│   └── users.js           📝 TODO: GET/POST/PUT/DELETE
├── public/
│   ├── index.html         ✅ เตรียมไว้แล้ว
│   ├── css/style.css      ✅ เตรียมไว้แล้ว
│   └── js/app.js          📝 TODO: ฟังก์ชัน A–O
├── utils/response.js      ✅ เตรียมไว้แล้ว
└── tests/TEST_CASES.md    ✅ เตรียมไว้แล้ว
```

---

## การติดตั้งและรันด้วย Docker

### สิ่งที่ต้องติดตั้งก่อน

- [Docker Desktop](https://www.docker.com/products/docker-desktop/)

### รันทั้งระบบ

```bash
# สร้าง image และเริ่ม 3 services พร้อมกัน
docker compose up --build

# หรือรันเป็น background
docker compose up --build -d
```

### URL ที่ใช้งานได้

| Service     | URL                  | หน้าที่                      |
|-------------|----------------------|-------------------------------|
| แอปพลิเคชัน | http://localhost:3001 | หน้าเว็บ BPES                 |
| phpMyAdmin  | http://localhost:8081 | ดู/แก้ไขฐานข้อมูล            |
| MySQL       | localhost:3307        | เชื่อมต่อด้วย MySQL Workbench |

### หยุดและลบ containers

```bash
# หยุดชั่วคราว (ข้อมูลยังอยู่)
docker compose down

# หยุดและลบข้อมูล DB ด้วย (เริ่มใหม่ตั้งแต่ต้น)
docker compose down -v
```

---

## บัญชีทดสอบ (seed จาก schema.sql — import อัตโนมัติ)

| username | password  | role      | หน้าที่              |
|----------|-----------|-----------|----------------------|
| admin    | admin1234 | admin     | ฝ่ายบุคลากร          |
| eval01   | eval1234  | evaluator | กรรมการผู้ประเมิน     |
| emp001   | emp1234   | evaluatee | ผู้รับการประเมิน      |

---

## ความแตกต่างจากฉบับ XAMPP

| หัวข้อ       | XAMPP                    | Docker                              |
|-------------|--------------------------|-------------------------------------|
| DB Setup    | สร้างเอง ผ่าน phpMyAdmin  | อัตโนมัติ (schema.sql → initdb)     |
| DB_HOST     | localhost                | db (ชื่อ service ใน docker-compose) |
| DB_PORT     | 3306                     | 3306 (ภายใน) / 3307 (host)         |
| รัน         | node index.js            | docker compose up --build           |
| Rebuild     | รีสตาร์ท node เอง         | docker compose up --build           |

---

## สมรรถนะ TPQI ที่ฝึกในโปรเจคนี้

| สมรรถนะ  | หัวข้อ |
|---------|--------|
| 10301.01 | แปลง GUI/Work Flow เป็น Flowchart |
| 10301.02 | พัฒนาโปรแกรมตาม Flowchart + ทำงานกับ Docker |
| 10302.01 | ออกแบบ Test Case ตาม TEST_CASES.md |
| 10302.02 | จัดทำรายงาน Unit Test |

---

## ขั้นตอนการทำแบบฝึกหัด

1. เขียน TODO ทั้งหมดให้เสร็จ (ลำดับเดียวกับฉบับ XAMPP)
2. `docker compose up --build` — Docker จะ build image ให้อัตโนมัติ
3. ตรวจสอบ log: `docker compose logs -f app`
4. ทดสอบ API ตาม tests/TEST_CASES.md

> 💡 ทุกครั้งที่แก้ไข code ต้อง rebuild: `docker compose up --build`
