# Changelog

## v1.0.0 — Modular Web App Edition
- แยกโครงสร้างจากไฟล์เดียวออกเป็น Web Application แบบ modular (`index.html`, `src/css/app.css`, `src/js/app.js`)
- เพิ่ม `package.json` พร้อมคำสั่ง `npm run dev`, `npm test` และ `npm run deploy`
- เพิ่มชุดทดสอบอัตโนมัติ `tests/core.test.js` (Node.js)
- อัปเดต `sw.js` (`lst-scheduler-v1-0-0`) ให้แคชทุกไฟล์แยกส่วนสำหรับใช้งานออฟไลน์
- อัปเดต `vercel.json` เพิ่ม `X-Frame-Options: SAMEORIGIN`

## v11.2.0 — Task-First Edition
- ปรับพื้นที่ทำงานเต็มจอ ลด padding และคำอธิบายส่วนเกินให้เน้นใช้งานจริงทั้ง Laptop และ Mobile

## v11.1.0 — Deduplicated Navigation & Controls
- ลบ Left Rail และ Hidden Mobile Tabs ที่ซ้ำซ้อน รวม Backup/Reset ไว้ที่เมนู `อื่นๆ` จุดเดียว

## v11.0.0 — Responsive Laptop & Mobile PWA
- เพิ่ม Mobile Bottom Navigation Bar, safe-area inset และ PWA manifest + Service Worker
