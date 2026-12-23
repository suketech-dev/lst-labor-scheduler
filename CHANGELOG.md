## [1.2.5] - 2026-12-24
### Changed
- **Laptop proportions**: Converted Step 2 Shift Editor list into a balanced 2-column grid on `xl:` (`grid-cols-1 xl:grid-cols-2 gap-3 items-start`) to cut vertical scroll in half on 1280px–1440px laptops.
- Aligned footer width flush with `app-shell` (`w-full px-3 sm:px-5`).
- Unified Weekly & Forecast headers to Sage-Ivory (`#fafbf7` / `#e7e9df`) and removed leftover `rounded-md` overrides on `.easy-input`.
- Compacted summary banner and Step 1 input grid spacing for better above-the-fold density on laptops.
- Made 5th Forecast KPI (`NC%`) span cleanly (`col-span-2 lg:col-span-1`) and tightened Step 3 legend wrapping.
- Bumped Service Worker cache to `lst-scheduler-v1-2-5`.

## [1.2.4] - 2026-12-24
### Fixed
- Restored modular `index.html` (was 0 bytes in v1.2.3 zip package, causing blank white screen on Vercel).
- Added `.gitignore` and removed `optimizer/__pycache__/` from zip packaging.
- Bumped Service Worker cache to `lst-scheduler-v1-2-4` to force refresh.

# Changelog

## v1.2.3 — Laptop & Mobile Proportions Polish
- แก้ `#sticky-coverage-bar` ให้รองรับ `safe-area-inset-bottom` เหนือ Mobile Bottom Nav ไม่ถูกบังบน iPhone
- ปรับความกว้าง `#sticky-coverage-bar` ให้ตรงกับ `app-shell` (`max-w-[1440px] px-3 sm:px-5`) บนจอ Laptop
- ปรับ KPI ใบที่ 5 (`VTI%`) บนมือถือ/แท็บเล็ตเป็น `col-span-2 lg:col-span-1` (ไม่มีการ์ดแหว่ง)
- ปรับปุ่ม `Cloud Sync` เป็นวงกลมสมดุลบนจอมือถือ และ `scenario` inputs เต็มความกว้างบน `< sm`

## v1.2.2 — Grouped Undo/Redo Pill
- รวมปุ่ม `Undo` / `Redo` เป็น grouped pill เดียว (`border-[#d9ddd0]`) พร้อมเส้นคั่นกลางและเปลี่ยนไอคอนเป็น Lucide `undo-2` / `redo-2` ทั้งบน Top Bar และเมนูมือถือ
- คงพื้นขาวคมชัดแม้สถานะ disabled (เปลี่ยนสีเฉพาะไอคอนเป็น `#adb3a7`)

## v1.2.1 — Visual Polish & Version Sync
- แก้หัวตาราง Gantt ช่วง `Peak` (`08:30`, `09`, `09:30`) ให้สูงเท่ากัน `h-7` เป็นแถบเรียบเสมอกัน
- ปรับข้อความ tooltip ใน Timeline ให้กระชับ (`16:00 • ร้าน 2 | NC 0 | พัก 0`) ไม่ล้นขอบขวา
- ปรับสีปุ่ม `Undo` / `Redo` สถานะ disabled ให้กรอบสีขาวคมชัดเสมอกับปุ่ม `Local` และ `อื่นๆ`
- ซิงก์เลขเวอร์ชัน `api/health.js` จาก `1.1.0` เป็น `1.2.1` ให้ตรงทุกไฟล์

## v1.2.0 — Smart Shift Optimizer (OR-Tools CP-SAT + Heuristic Fallback)
- เพิ่ม Python microservice `optimizer/` (`solver.py` ใช้ **Google OR-Tools CP-SAT**, `main.py` FastAPI, `Dockerfile`, `requirements.txt`, `test_solver.py`)
- เพิ่ม Vercel proxy `api/optimize.js` (`POST /api/optimize`) ที่เชื่อมต่อไปยัง `OPTIMIZER_URL` เมื่อตั้งค่า และมี **Smart Heuristic Fallback** ในตัวเพื่อให้ใช้งานได้ทันทีบน Vercel แม้ยังไม่ Deploy Python service
- อัปเกรดปุ่ม **ช่วยจัดเวลาให้พอดีอัตโนมัติ** เป็น **Smart Optimizer Modal** แสดง 3 แผนทางเลือก (`สมดุลตามเป้า`, `ประหยัดชั่วโมง`, `เน้นหน้าร้านแน่น`) พร้อม metrics เปรียบเทียบและ Undo support

## v1.1.0 — Full-Stack Cloud Sync (Vercel API + Upstash Redis)
- เพิ่ม `api/health.js`, `api/state.js` และ Cloud Sync modal

## v1.0.0 — Initial Release
- เวอร์ชันเริ่มต้น Modular Web App + PWA สำหรับ Laptop และ Mobile
