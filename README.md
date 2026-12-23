# Store Labor Scheduling Tool — v1.0.0 (Modular Web App)

Web Application จัดตารางกะงานหน้าร้าน รองรับทั้ง **Laptop และ Mobile** พร้อม PWA และ deploy บน **Vercel** ได้ทันที

## โครงสร้างโปรเจกต์
```text
lst_labor_scheduler_webapp/
├── index.html              # Semantic HTML shell
├── src/
│   ├── css/app.css         # Sage-Ivory design tokens, responsive & print styles
│   └── js/app.js           # Formulas, state, Undo/Redo, two-way sync, rendering
├── tests/
│   └── core.test.js        # Automated regression tests (Node.js)
├── manifest.webmanifest    # PWA config (Add to Home Screen)
├── sw.js                   # Service Worker (offline caching)
├── vercel.json             # Vercel headers & cleanUrls
├── package.json            # Scripts: dev, test, deploy
├── CHANGELOG.md
└── README.md
```

## คำสั่งใช้งานบนเครื่อง
```bash
npm test      # รันชุดทดสอบสูตรคำนวณและการซิงก์ข้อมูล
npm run dev   # เปิดเซิร์ฟเวอร์พัฒนาที่ http://localhost:3000
npm run deploy # Deploy ขึ้น Vercel production
```

## Deploy บน Vercel
- **วิธี CLI:** แตกไฟล์ `.zip` → รัน `npx vercel login` → `npx vercel --prod`
- **วิธี GitHub:** อัปขึ้น GitHub repository → Import ที่ [vercel.com/new](https://vercel.com/new) (Framework Preset: `Other`, Build Command: เว้นว่าง, Output Directory: `.`)
