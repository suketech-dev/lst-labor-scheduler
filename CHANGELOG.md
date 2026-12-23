# Changelog

## v1.2.0 — Smart Shift Optimizer (OR-Tools CP-SAT + Heuristic Fallback)
- เพิ่ม Python microservice `optimizer/` (`solver.py` ใช้ **Google OR-Tools CP-SAT**, `main.py` FastAPI, `Dockerfile`, `requirements.txt`, `test_solver.py`)
- เพิ่ม Vercel proxy `api/optimize.js` (`POST /api/optimize`) ที่เชื่อมต่อไปยัง `OPTIMIZER_URL` เมื่อตั้งค่า และมี **Smart Heuristic Fallback** ในตัวเพื่อให้ใช้งานได้ทันทีบน Vercel แม้ยังไม่ Deploy Python service
- อัปเกรดปุ่ม **ช่วยจัดเวลาให้พอดีอัตโนมัติ** เป็น **Smart Optimizer Modal** แสดง 3 แผนทางเลือก (`สมดุลตามเป้า`, `ประหยัดชั่วโมง`, `เน้นหน้าร้านแน่น`) พร้อม metrics เปรียบเทียบและ Undo support

## v1.1.0 — Full-Stack Cloud Sync (Vercel API + Upstash Redis)
- เพิ่ม `api/health.js`, `api/state.js` และ Cloud Sync modal

## v1.0.0 — Initial Release
- เวอร์ชันเริ่มต้น Modular Web App + PWA สำหรับ Laptop และ Mobile
