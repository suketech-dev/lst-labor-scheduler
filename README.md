# Store Labor Scheduling Tool — v1.1.0 (Full-Stack on Vercel)

Web Application จัดตารางกะงานหน้าร้าน รองรับทั้ง **Laptop และ Mobile** พร้อม **Cloud Sync** ผ่าน Vercel Serverless Functions + Upstash Redis (และทำงานแบบ Offline-first ผ่าน `localStorage`)

## โครงสร้างโปรเจกต์
```text
lst_labor_scheduler_webapp/
├── api/
│   ├── health.js           # GET /api/health
│   └── state.js            # GET/PUT /api/state (Upstash Redis + optimistic lock)
├── src/
│   ├── css/app.css         # Sage-Ivory design system
│   └── js/app.js           # Core logic + Cloud Sync module
├── tests/
│   ├── core.test.js        # Formula & UI sync tests
│   └── api.test.js         # Serverless API tests (mocked Redis)
├── index.html
├── manifest.webmanifest
├── sw.js                   # Offline cache (bypasses /api/*)
├── vercel.json
├── .env.example
└── package.json
```

## ตั้งค่า Cloud Database บน Vercel (ฟรี, ~1 นาที)
1. ไปที่โปรเจกต์บน Vercel → แท็บ **Storage** → **Create Database** → เลือก **Upstash Redis** (หรือเชื่อมจาก [console.upstash.com](https://console.upstash.com))
2. ระบบจะใส่ `UPSTASH_REDIS_REST_URL` และ `UPSTASH_REDIS_REST_TOKEN` ให้ใน Environment Variables อัตโนมัติ
3. *(แนะนำ)* เพิ่ม `SYNC_SECRET` เป็นรหัสผ่านกลางใน **Settings → Environment Variables** แล้ว **Redeploy**
4. เปิดแอป → กดปุ่มสถานะ **Cloud / Local** มุมขวาบน → ใส่ `Store ID` และ `Sync Key` เดียวกันทั้ง Laptop และมือถือ เพื่อซิงก์ข้อมูลข้ามเครื่อง

## คำสั่งทดสอบ & Deploy
```bash
npm test      # รันทั้ง tests/core.test.js และ tests/api.test.js
npm run dev   # รัน Vercel dev server พร้อม /api/*
npm run deploy
```
