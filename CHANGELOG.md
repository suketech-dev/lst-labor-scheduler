## [6.1.1] - 2026-12-24
### Fixed — KPI Analytics Review Polish & Mobile Proportions
- Stacked KPI card titles above solid status pills on narrow screens so labels (`Weekly VTI%`, `Est. Weekly IPLH`, `NC% Share`) never truncate to `W...` (`DashboardView.tsx`).
- Changed the `NC Hours` doughnut chart slice from `--warning` (same amber as `MID Floor`) to distinct `--teal` so all 4 shift mix slices are immediately readable.
- Upgraded all sortable table column header buttons in `DashboardView.tsx` to `>= 44×44px` mobile touch targets.
- Tightened the editable Staff column in `WeeklyView.tsx` on mobile (`min-w-[164px]`) and enforced `min-w-0` on `<main>` / `<section>`.

## [6.1.0] - 2026-12-24
### Added — Interactive KPI Analytics Module (`build-dashboard`)
- Rebuilt `src/components/DashboardView.tsx` into a full interactive WFM Analytics dashboard:
  - **Today / Weekly Scope Toggle** recalculating the 5-KPI Store Health Scorecard dynamically.
  - **3 Theme-Aware Chart.js Visualizations**: 30-Min Floor Coverage vs Min Floor, Weekly Scheduled vs Target C. Hours (filtered live by day), and Shift Hours Mix Doughnut (`OPEN` / `MID` / `CLOSE` / `NC`).
  - **Multi-Filter Sortable Drill-Down Table**: switch between **By Day (Mon–Sun)** and **By Staff** utilization with Day / Role / Status filters, sortable column headers, and instant **Export KPI CSV** (Pure WFM — zero cost/wage/Baht).

## [6.0.3] - 2026-12-24
### Changed — Solid High-Contrast Colors
- Upgraded `OPEN`, `MID`, and `CLOSE` Gantt tiles & Weekly Roster `<select>` badges to solid opaque fills with crisp white text and white dropdown chevrons (Light & Dark themes).
- Upgraded KPI status pills (`.gh-pill-success`, `.gh-pill-warning`, `.gh-pill-danger`) and `.ln-btn-danger` to solid high-contrast fills in `src/styles/index.css` (0 hardcoded hex in components).

## [6.0.2] - 2026-12-24
### Added — Editable Weekly Roster Staff Directory
- Made Weekly Roster staff rows inline-editable: staff **Name**, **Role** (`ASM` / `HL` / `SSV` / `FT` / `PT`), and **Max Weekly Hours** (`4–72h`, `tabular-nums`) can now be edited directly (`src/components/WeeklyView.tsx`).
- Added **Add Staff** and **Remove Staff** buttons (guards against deleting the last remaining row) wired to undo/redo history in `src/App.tsx`.

## [6.0.1] - 2026-12-24
### Fixed — Mobile 360px Proportions & WCAG Touch Target Patch
- Fixed Top Bar subtitle bleed behind right-side action buttons on 360px screens (`TopNav.tsx`).
- Widened Weekly Roster shift `<select>` controls (`min-w-[92px]`) so `CLOSE` renders in full without clipping to `CLOS` (`WeeklyView.tsx`).
- Upgraded `Remove NC block` and `+ Add NC` buttons to `>= 44×44px` mobile touch targets (`DailyView.tsx`).
- Added missing semantic `.gh-pill-*` status badges and `.ln-btn-danger` styling in `src/styles/index.css` (0 hardcoded hex).
- Added mobile-accessible `EN / TH` language segmented control inside `SettingsView.tsx`.

## [6.0.0] - 2026-12-24
### Changed — Frontend Migration to Vite + React + TypeScript + Compiled Tailwind CSS
- Migrated Frontend from Zero-Build Vanilla HTML/JS + Tailwind CDN to **Vite 5 + React 18 + TypeScript 5 + Compiled Tailwind CSS 3 (PostCSS)** for production-ready tree-shaken builds with zero runtime CDN overhead.
- Modularized codebase into typed domain engine (`src/domain/wfmEngine.ts`), TypeScript models (`src/types/wfm.ts`), API service (`src/services/api.ts`), and React views (`TopNav`, `DailyView`, `WeeklyView`, `ForecastView`, `DashboardView`, `SettingsView`, `Modals`).
- Preserved **Linear / Notion Pure-White Minimal (Schedule-First)** design system, **0 hardcoded hex colors** in UI components, Dark/Light mode toggle, `inert` + `aria-hidden` modal lock, offline banner, and Pure KPI WFM (Zero Cost/Wage/Baht).
- Added Vitest unit tests (`tests/wfmEngine.test.ts`) alongside existing Vercel API tests (`tests/api.test.js`) and Python OR-Tools CP-SAT tests (`optimizer/test_solver.py`).
- Configured `vercel.json` for native Vite production builds (`dist/`).

## [1.2.5] - 2026-12-24
### Changed
- **Laptop proportions**: Converted Step 2 Shift Editor list into a balanced 2-column grid on `xl:` (`grid-cols-1 xl:grid-cols-2 gap-3 items-start`) to cut vertical scroll in half on 1280px–1440px laptops.
- Aligned footer width flush with `app-shell` (`w-full px-3 sm:px-5`).
- Unified Weekly & Forecast headers to Sage-Ivory (`#fafbf7` / `#e7e9df`) and removed leftover `rounded-md` overrides on `.easy-input`.
- Compacted summary banner and Step 1 input grid spacing for better above-the-fold density on laptops.
- Made 5th Forecast KPI (`NC%`) span cleanly (`col-span-2 lg:col-span-1`) and tightened Step 3 legend wrapping.
- Bumped Service Worker cache to `lst-scheduler-v1-2-5`.

## [5.0.0] - 2026-12-24
### Linear / Notion Pure-White Minimal Redesign (Schedule-First)
- **Schedule-First Visual Hierarchy**: Elevated the 30-Min Shift Schedule & Coverage Grid as the primary hero centerpiece directly below the slim title bar, with taller `28px` calm Notion-pastel Gantt bars (`OPEN` sage, `MID` sand-amber, `CLOSE` lavender) and inline WFM driver controls attached cleanly in its footer.
- **Pure-White Minimal Aesthetic**: Switched to pure white (`#ffffff`) and warm alabaster (`#f7f7f5`) surfaces, whisper-thin `#e9e9e7` hairlines, monochrome ink `#191919` Primary CTAs, and an ultra-slim single-row top navigation bar (with Linear Dark `#111113` toggle).
- **Full 5-Point UI Checklist Compliance**: Zero hardcoded hex in `index.html` and `src/js/app.js`, `>= 11px` type floor, `>= 44px` mobile touch targets, 3-button mobile top bar (`360px` safe), modal `inert` background lock, and live Offline Banner.

## [4.1.0] - 2026-12-24
### GitHub Dark Obsidian Studio Craft Upgrade
- **GitHub Dark Default (`#0d1117` / `#161b22`)**: Switched default theme to GitHub's iconic Dark Obsidian aesthetic with subtle top atmospheric glow, crisp `#30363d` hairline borders, and instant Light Mode toggle.
- **De-Cluttered 3-Group Header & Unified Hero Row**: Consolidated 6 separate header utility boxes into one sleek ghost pill, and merged Page Title + Day Segmented Picker + Primary CTAs into a single balanced hero row.
- **Tinted GitHub-Label Gantt Tiles**: Replaced harsh solid blocks with refined translucent bordered pills (`OPEN` emerald, `MID` amber, `CLOSE` violet) and ultra-quiet empty slots.

## [4.0.0] - 2026-12-24
### Ground-Up Redesign — GitHub Primer Design System (Light & Dark)
- **GitHub Repo Header & UnderlineNav**: Replaced left sidebar with GitHub's iconic global repository header (`suketech-dev / lst-labor-scheduler`), `Pure KPI` label, compact KPI Health Activity Ring button, and 5-tab UnderlineNav bar with coral-orange active indicator and Counter badges.
- **Primer Box Architecture**: Rebuilt control bar, 5-KPI metric row, 30-Min Contribution-style coverage grid, and `OPEN -> MID -> CLOSE` shift cards using Primer `1px` bordered boxes (`--border`), shaded `Box-header` strips (`--surface-2`), monospace tabular data, and GitHub Green (`#1f883d` / `#238636`) primary CTAs.
- **Full 5-Point UI Checklist Compliance**: Zero hardcoded hex colors in `index.html` and `src/js/app.js`, native Light (`#ffffff`/`#f6f8fa`) & Dark (`#0d1117`/`#161b22`) mode toggle, `>= 11px` type floor, `>= 44px` mobile touch targets, 3-button mobile top bar for `360px` safety, modal `inert` background lock, and live Offline Banner.

## [3.2.0] - 2026-12-24
### Semantic Design Token Architecture & 5-Point UI Checklist Compliance
- **Zero Hardcoded Hex in Components**: Migrated 100% of color classes and Chart.js palettes in `index.html` and `src/js/app.js` to 3-level surface & semantic CSS tokens (`--bg`, `--surface`, `--surface-2`, `--fg`, `--muted`, `--border`, `--accent`, `--success`, `--warning`, `--danger`).
- **Native Light & Dark Mode Toggle**: Added `[data-theme="dark"]` palette with high-contrast `--muted` (`#9da4b4`) and `1px` surface borders, persisted in `localStorage` with instant Chart.js re-theming.
- **5 Interactive States & Modal `inert` Lock**: Added live `online`/`offline` network monitor with non-blocking Offline Banner + Retry button, and automatic `inert` + `aria-hidden` background lock when any modal opens.
- **360px Mobile Safety & 4-Level Type Floor**: Enforced `overflow-x: clip`, strictly 3 actions in Mobile Top Bar (Theme, Sync, CSV), `>= 44px` touch targets, and `>= 11px` minimum caption size across all views.

## [3.1.1] - 2026-12-24
### Design Critique & WCAG 2.1 AA Patch
- **2-Tier Control Toolbar**: Separated Day Picker + Action CTAs (Row 1) from WFM Driver Inputs + highlighted `Target C.` badge + live formula cue (Row 2) with a hairline divider for faster visual scanning.
- **WCAG 1.4.3 Color Contrast**: Replaced low-contrast `#8e8e93` text and darkened `--ios-muted` to `#5a5f6d` (`6.3:1` on white) plus added `--ios-blue-text: #0062cc` (`5.8:1` on white) for small eyebrows and links.
- **WCAG 2.5.5 Mobile Touch Targets**: Enforced `min-height: 44px` on mobile/touch controls (`.ios-btn`, `.ios-input`, day pills, undo/redo) and unified `:focus-visible` outlines across all interactive elements.
- **Shift Card Polish & ARIA**: Upgraded paid hours (`8.0h`) to a crisp tabular pill badge and added `aria-pressed` state on Shift Lock buttons.

## [3.1.0] - 2026-12-24
### Changed (Apple iOS 18 / macOS Sequoia Visual Craft Upgrade)
- **Ambient Mesh Canvas & Luminous Glass Cards (`src/css/app.css`)**: Added subtle multi-point ambient mesh background, translucent glass vibrancy (`saturate(200%) blur(24px)`), inner top highlights, and sculpted hover-lift elevation.
- **Apple Activity Ring KPI Gauge & Hero KPI Cards (`index.html`, `src/js/app.js`)**: Replaced the flat sidebar dot with an animated SVG Activity Ring (`X/5 KPI Health`), added a crisp Desktop Display Header, and upgraded KPI cards with semantic top accent strips, status pills, and NC% progress bar.
- **Custom Apple Dropdowns, Sculpted Gantt Pills & Icon Controls**: Removed raw native browser select arrows with custom SVG chevrons, added dimensional gradient Gantt shift bars, and replaced text Lock/Del labels with crisp padlock and trash icons.

## [3.0.0] - 2026-12-24
### Added & Redesigned (Ground-Up Apple iOS HIG Rebuild — Pure KPI WFM)
- **Brand-New Apple Sidebar + iOS Frosted TabBar Architecture (`index.html`, `src/css/app.css`, `src/js/app.js`)**: Rebuilt from scratch with a `236px` translucent desktop sidebar + live 5-KPI health badge (`>= 1024px`) and native iOS frosted bottom tab bar (`< 1024px`), removing all legacy stacked banners and shrinking `src/js/app.js` from 2,530 lines to ~610 clean lines.
- **5-KPI Store Health Scorecard (`VTI%`, `IPLH`, `NC%`, `FA%`, `Compliance`)**: Dedicated pure-hours & productivity scorecard with traffic-light status and 1-line actionable guidance (zero cost/wage/currency).
- **Backend Hardening (`optimizer/solver.py`, `api/optimize.js`)**: Added `locked: true` hard constraints to Google OR-Tools CP-SAT solver and added optional `SYNC_SECRET` (`timingSafeEqual`) + 256 KB payload size guard (`413`) to `/api/optimize`.

## [2.1.2] - 2026-12-24
### Fixed (iOS HIG Polish & WCAG AA Integrity Patch)
- **Unified iOS Blue CTAs & Removed Legacy Sage Hexes (`index.html`, `src/js/app.js`)**: Replaced all remaining legacy charcoal/sage hex colors (`#343734`, `#adb3a7`, `#e4e7dc`, `#eceee4`) with native iOS Blue (`#007AFF` / `#0066D6`) for primary CTAs and iOS System Grays (`#C7C7CC`, `#E5E5EA`) for dividers/secondary actions.
- **Deduplicated iOS PWA Meta Tags (`index.html`)**: Removed duplicate `apple-mobile-web-app-capable` and `apple-mobile-web-app-status-bar-style` meta tags.
- **WCAG 2.1 AA Focus Trap & Skip Link (`index.html`, `src/css/app.css`, `src/js/app.js`)**: Added keyboard Skip-to-Content link (`2.4.1`) and modal `Tab`/`Shift+Tab` focus trap + focus restoration (`2.4.3`) across `#confirm-modal`, `#sync-modal`, and `#optimize-modal`.

## [2.1.1] - 2026-12-24
### Changed (iOS HIG UI Patch)
- **Apple iOS System Palette & Typography (`src/css/app.css`, `index.html`, `manifest.webmanifest`)**: Migrated surfaces to iOS System Grouped Background (`#F2F2F7`), elevated inset cards (`#FFFFFF`), hairline separators (`rgba(60,60,67,0.12)`), iOS Blue primary tint (`#007AFF`), and native SF Pro / system-ui typography.
- **iOS Frosted Glass Bars & Segmented Control**: Upgraded sticky header, mobile bottom tab bar, and sticky coverage bar to translucent vibrancy (`saturate(180%) blur(20px)`), restyled desktop tabs into an iOS Segmented Control, and updated mobile bottom nav active state to native iOS Blue tint.
- **iOS Form Controls, Sheets & Accessibility**: Added iOS Blue focus rings, spring tap feedback, `20px` frosted modal sheets, and `@media (prefers-reduced-motion: reduce)` while preserving v2.0.2 Desktop Compact Density (`>= 1024px`).

## [2.1.0] - 2026-12-24
### Fixed
- **Smart Optimizer Lock & MID Support (`api/optimize.js`)**: Preserved `locked: true` shifts verbatim during heuristic optimization (skipping Peak break/NC mutation and trim/extend steps) and added `MID` shift trim/extend support.
- **Auto-Balance VTI for MID Shifts (`src/js/app.js`)**: Extended `autoBalanceVTI()` to trim and extend unlocked `MID` shifts alongside `OPEN` and `CLOSE`.
- **Scenario Leave Persistence (`src/js/app.js`)**: Saved and restored `weeklyUnavailable` inside `saveScenario()` and `loadScenario()` so saved plans retain staff leave/unavailability rules.
- **Modal Accessibility & Keyboard Navigation (`index.html`, `src/js/app.js`)**: Added `role="dialog" aria-modal="true"` to `#sync-modal` and `#optimize-modal`, wired `Escape` key closing for both modals, and included `dashboard` in keyboard arrow-key tab navigation.
- **Test Coverage (`tests/core.test.js`, `tests/api.test.js`)**: Added unit tests for `MID` VTI balancing, `weeklyUnavailable` scenario persistence, and `/api/optimize` locked/MID shift preservation.

## [2.0.2] - 2026-12-24
### Changed (Desktop Compact Density Mode)
- Added `@media (min-width: 1024px)` Desktop Compact Density Tokens in `src/css/app.css` while preserving full `44px` touch targets on Mobile/Tablet (`< 1024px`).
- Scaled desktop base typography (`13px`), folder tabs (`36px`), inputs/buttons (`30–32px`), KPI strips, Shift Editor cards, Coverage bars (`18px`), Weekly/Forecast table cells (`4px 6px`), and Dashboard charts (`195px` / `175px`) so managers can scan the overall view in one screen.
- Bumped Service Worker cache to `lst-scheduler-v2-0-2`.

## [2.0.1] - 2026-12-24
### Changed
- Enforced **`OPEN → MID → CLOSE`** display order across Daily Shift Editor cards, Gantt timeline rows, and schedule evaluation numbering via `getOrderedShifts()` (preserving original shift indices for edits/locks/undo).
- Added unit test in `tests/core.test.js` verifying `OPEN > MID > CLOSE` ordering.
- Bumped Service Worker cache to `lst-scheduler-v2-0-1`.

## [2.0.0] - 2026-12-24
### Added (Phase 3 — Decisional Smart Optimizer & Embedded Live Analytics Dashboard)
- **Lock Shift (`locked`) & AI Badge (`aiAssigned`)**: Managers can lock preferred Daily shifts before running `Smart Optimizer` or `autoBalanceVTI()`, while unlocked shifts adjusted by AI show a clear `AI` badge (cleared on manual edit).
- **Before vs. After Optimizer Preview**: `#optimize-modal` displays current VTI%, Floor Hrs, NC Hrs, and Locked count alongside each AI option's delta before applying.
- **Embedded Live Analytics Dashboard (`Tab 4: Dashboard`)**: Integrated interactive Chart.js 4.5.1 dashboard directly into both Desktop Folder Tabs and Mobile Bottom Nav with live Period/Shift/Role filters, 4 KPI cards, 3 charts (Daily Hours vs Target C., Shift Mix Doughnut, Staff Hours vs Limit), and sortable Staff Roster Breakdown table.
- Updated `api/optimize.js` to preserve `locked` shifts during optimization.
- Added unit tests in `tests/core.test.js` covering Lock Shift, `autoBalanceVTI()` lock preservation, and Live Dashboard rendering.
- Bumped Service Worker cache to `lst-scheduler-v2-0-0`.

## [1.5.0] - 2026-12-24
### Added (Phase 2 — Labor Rule Guardrails & Staff Availability)
- **Rest Period Guardrail**: Detects tight `CLOSE → OPEN` consecutive-day turnarounds and highlights the offending cell in both Laptop Matrix and Mobile Daily Cards.
- **Weekly Day-Off Guardrail**: Flags employees with **0 `OFF` days** across Mon–Sun with a `0 วันหยุด` badge and alert list item.
- **Staff Availability / Leave Setup (`weeklyUnavailable`)**: Added collapsible 7-day unavailability toggles per employee, real-time clash detection, and 1-click **Auto-fix (`แก้ชนวันลาเป็น OFF`)** with Undo support.
- Added unit tests in `tests/core.test.js` covering all 3 guardrails and auto-fix.
- Bumped Service Worker cache to `lst-scheduler-v1-5-0`.

## [1.4.0] - 2026-12-24
### Added (Phase 1 — Adaptive Dual-Viewport & Sync Conflict UX)
- **Mobile Weekly Adaptive View (`< 768px`)**: Replaced horizontal-scroll table with thumb-friendly **Daily Card View** (7-day pill strip, touch swipe left/right, headcount & keyholder status) and **"My Shift" View** (personal 7-day schedule with saved employee selector).
- **Laptop Weekly Keyboard Shortcuts & Role Filter (`>= 768px`)**: Added Role Filter pills (`All`, `ASM`, `SSV`, `FT`, `HL`) and full grid keyboard navigation (`↑↓←→` move cell, `1–4 / 0` quick shift codes, `Ctrl/Cmd+C` & `Ctrl/Cmd+V` copy/paste).
- **Sync Conflict Resolver (`#sync-conflict-box`)**: Inline resolution panel inside Cloud Sync Modal on `409 Conflict` with **Pull Latest (Cloud)** and **Force Push (Local)** actions.
- Bumped Service Worker cache to `lst-scheduler-v1-4-0`.

## [1.3.0] - 2026-12-24
### Added
- Added **`MID` (8h)** shift type across Weekly Roster dropdowns, Daily Shift Editor (cycles `OPEN → MID → CLOSE → OPEN`), Timeline/Gantt chart, and `normalizeState`/`getShiftHrsByType`. Distinct Amber-Bronze `#b45309` badge color (WCAG AA contrast with white text).

### Changed
- Standardized shift & timeline labels to **EN**: `OPEN (8h)`, `MID (8h)`, `CLOSE (8h)`, `PART (6h)`, `OFF`, `OPEN`/`MID`/`CLOSE`, `FLR`, `NC`, `BRK`.
- Bumped Service Worker cache to `lst-scheduler-v1-3-0`.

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
