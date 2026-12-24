// =========================================================================
    // ICONS (Inline Lucide-style SVGs, zero emojis, zero network dependency)
    // =========================================================================
    const ICONS = {
      check: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
      checkSm: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>',
      alert: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
      xCircle: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>',
      xSm: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
      sun: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>',
      moon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>',
      chevDown: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>',
      chevUp: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="18 15 12 9 6 15"/></svg>'
    };
    const icon = (name, cls = 'inline-block shrink-0') => `<span class="${cls}">${ICONS[name] || ''}</span>`;

    // =========================================================================
    // BILINGUAL DICTIONARY (TH / EN)
    // =========================================================================
    const currentLang = 'th';

    const I18N = {
      th: {
        appTitle: 'โปรแกรมจัดตารางกะงาน',
        branchPrefix: 'สาขา:',
        exportBtn: 'ส่งออก Excel',
        moreBtn: 'อื่นๆ',
        tabDaily: '1. จัดกะวันนี้',
        tabWeekly: '2. ตารางสัปดาห์',
        tabForecast: '3. Forecast & NC%',
        tabSettings: '4. Settings',
        menuBackup: 'สำรองข้อมูล (JSON)',
        menuImport: 'นำเข้าไฟล์สำรอง (JSON)',
        menuReset: 'ล้างค่าและกลับไปค่าเริ่มต้น',
        summaryLabel: 'สรุปเข้าใจง่ายของวันนี้',
        autoBalanceBtn: 'ช่วยจัดเวลาให้พอดีอัตโนมัติ',
        step1Title: 'ใส่ยอดขายที่คาดว่าจะได้วันนี้',
        step1Desc: 'เลือกวันเพื่อดึงข้อมูลอัตโนมัติ แก้ไขแล้วคำนวณและซิงก์กลับหน้า 3 ทันที',
        pullFcBtn: 'ดึงยอดจากหน้า 3',
        calcDailyBtn: 'คำนวณชั่วโมงให้ฉัน',
        lblAdt: 'จำนวนบิล/วัน (ADT)',
        hintAdt: 'คาดว่าวันนี้จะมีกี่บิล',
        lblIpts: 'จำนวนชิ้น/บิล (IPTs)',
        hintIpts: 'ค่าเฉลี่ยลูกค้าซื้อกี่ชิ้นต่อบิล',
        lblIplh: 'ความเร็วเป้าหมาย (IPLH)',
        hintIplh: 'ชิ้น/ชม. ตามมาตรฐานร้าน',
        lblTarget: 'ชั่วโมงหน้าร้านเป้า (Target C.)',
        hintTarget: 'คำนวณอัตโนมัติ (แก้เองได้)',
        step2Title: 'เลือกเวลาเข้า–ออกงานของพนักงาน',
        step2Desc: 'ปรับเวลาได้ทันที ด้านบนจะอัปเดตตัวเลขให้เองอัตโนมัติ',
        addShiftBtn: 'เพิ่มพนักงานอีก 1 คน',
        step3Title: 'เช็กว่ามีคนอยู่หน้าร้านพอไหมทั้งวัน',
        step3Desc: 'ดูง่ายๆ ทุก 30 นาที ถ้าช่องไหนขึ้นกรอบสีแดง แปลว่าคนไม่พอ',
        legFloor: 'ยืนหน้าร้าน',
        legNc: 'งานหลังร้าน (NC)',
        legBrk: 'พักทานข้าว',
        legShort: 'คนไม่พอ',
        ganttTitle: 'ตารางดูแยกทีละคน',
        weeklyTitle: 'ตารางกะงานทั้งสัปดาห์ (จันทร์–อาทิตย์)',
        weeklyDesc: 'เลือกกะเช้า กะบ่าย หรือวันหยุดของพนักงานแต่ละคนได้เลย',
        addEmpBtn: 'เพิ่มรายชื่อพนักงาน',
        scenarioLbl: 'บันทึก/สลับแผน:',
        scLoadBtn: 'เปิดดูแผนนี้',
        scPlaceholder: 'ตั้งชื่อแผนใหม่...',
        scSaveBtn: 'บันทึกแผน',
        scDelBtn: 'ลบแผน',
        fcTitle: 'คาดการณ์ยอด 7 วัน และงบ NC%',
        fcDesc: 'ใส่ยอดลูกค้าที่คาดไว้ ระบบจะช่วยคิดชั่วโมงที่ควรจัดให้ทั้งสัปดาห์',
        fcSampleBtn: 'ใส่ตัวเลขตัวอย่าง',
        fcCalcBtn: 'คำนวณให้ครบทั้ง 7 วัน',
        ncBudgetLbl: 'งบงานหลังร้านไม่เกิน (NC%):',
        formulaSummary: 'สำหรับหัวหน้างาน: กดเพื่อดูสูตรคำนวณแบบละเอียด',
        fCol1: 'ค่าที่แสดง',
        fCol2: 'สูตรคำนวณ (ตรงตามรายงานจริง)',
        cfgStoreTitle: 'ข้อมูลสาขา',
        cfgStoreName: 'ชื่อสาขา',
        cfgManpower: 'จำนวนคน/วัน',
        cfgMinFloor: 'ยืนหน้าร้านขั้นต่ำ',
        cfgHoursTitle: 'เวลาเปิด–ปิดร้าน',
        cfgOpTime: 'เวลาเปิดรับลูกค้า',
        cfgWorkTime: 'กรอบเวลาทำงานพนักงาน',
        cfgPeakTime: 'ช่วง Peak (ห้ามพัก/ห้ามทำ NC)',
        cfgTargetTitle: 'เป้าหมาย & สำรอง JSON',
        cfgVti: 'ต่างจากเป้าได้ไม่เกิน (VTI%)',
        cfgAutosave: 'ข้อมูลทุกอย่างถูกบันทึกให้อัตโนมัติในเบราว์เซอร์เครื่องนี้',
        toSep: 'ถึง',
        footerLeft: 'โปรแกรมจัดตารางกะงานหน้าร้าน v2.1.2 • บันทึกอัตโนมัติในเครื่อง',
        modalCancel: 'ยกเลิก',
        modalOk: 'ยืนยันทำรายการ',
        noBreak: 'ไม่พัก',
        openWord: 'เปิด',
        peakWord: 'Peak',
        hrUnit: 'ชม.',
        personUnit: 'คน',
        dayUnit: 'วัน',
        fixWord: 'แก้',
        checkWord: 'เช็ก',
        morningShift: 'OPEN',
        midShift: 'MID',
        afternoonShift: 'CLOSE',
        toggleHint: 'สลับได้',
        keyholderTag: 'Keyholder',
        workedActual: 'ทำงานจริง',
        removePerson: 'ลบคนนี้',
        timeIn: 'เวลาเข้างาน',
        timeOut: 'เวลาเลิกงาน',
        timeBreak: 'เวลาพักทานข้าว (1 ชม.)',
        ncSection: 'งานหลังร้าน (NC):',
        ncPlaceholder: 'เช่น จัดของ',
        delBtn: 'ลบ',
        addNcBtn: '+ เพิ่ม NC',
        floorCell: 'FLR',
        ncCell: 'NC',
        brkCell: 'BRK',
        empCol: 'พนักงาน',
        kpiTarget: 'เป้าหน้าร้าน (Target C.)',
        kpiFloor: 'จัดจริง (C. Hrs.)',
        kpiPaidSub: 'ชั่วโมงรวมทั้งหมด',
        kpiIplh: 'ความเร็วจริง (IPLH)',
        kpiIplhSub: 'ชิ้น/ชม.',
        kpiNc: 'งานหลังร้าน (NC%)',
        kpiOverBudget: 'เกินงบ',
        kpiWithinBudget: 'ไม่เกินงบ',
        kpiVti: 'ต่างจากเป้า (VTI%)',
        kpiOnTarget: 'พอดีเป้า',
        kpiOver: 'เกิน',
        kpiShort: 'ขาด',
        hideDetails: 'ซ่อนรายละเอียด',
        showDetails: 'กดดูรายละเอียด',
        optOpen: 'OPEN (8h)',
        optMid: 'MID (8h)',
        optClose: 'CLOSE (8h)',
        optPart: 'PART (6h)',
        optOff: 'OFF',
        thEmp: 'ชื่อพนักงาน',
        thMax: 'ชม.สูงสุด',
        thTotal: 'รวมสัปดาห์',
        thAction: 'จัดการ',
        headcountRow: 'จำนวนคนมาทำงาน',
        khRow: 'ผู้ถือกุญแจ (Keyholder)',
        sumLabel: 'รวม',
        khMorning: 'เช้า',
        khAfternoon: 'บ่าย',
        wKpiTarget: 'เป้าหมายรวม 7 วัน',
        wKpiPaid: 'ชั่วโมงที่จัดจริงรวม',
        wKpiVti: 'ต่างจากเป้า (VTI%)',
        wKpiIssue: 'เกินชม. / ขาดกุญแจร้าน',
        fcKpiAdt: 'ลูกค้ารวม 7 วัน',
        fcKpiTarget: 'ควรมีรวม 7 วัน',
        fcKpiPaid: 'จัดจริงรวม',
        fcKpiVti: 'ต่างจากเป้า (VTI%)',
        fcKpiNc: 'งานหลังร้าน (NC%)',
        fcDay: 'วัน',
        fcAdtPlan: 'ADT (คาดไว้)',
        fcAdtAct: 'ADT (จริง)',
        fcFa: 'ความแม่นยำ (FA%)',
        fcIpts: 'IPTs',
        fcIplh: 'IPLH เป้า',
        fcTarget: 'Target C.',
        fcPaid: 'C. Hrs.',
        fcDiff: 'VTI%',
        dayPrefix: 'วัน',
        days: ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'],
        roles: {
          ASM: 'ผู้ช่วยผู้จัดการ (ASM)',
          SSV: 'หัวหน้ากะ (SSV)',
          FT: 'พนักงานประจำ (FT)',
          HL: 'พนักงานรายชั่วโมง (HL)'
        }
      },
      en: {
        appTitle: 'Store Labor Scheduler',
        branchPrefix: 'Store:',
        exportBtn: 'Export Excel',
        moreBtn: 'More',
        tabDaily: '1. Daily Schedule',
        tabWeekly: '2. Weekly Roster',
        tabForecast: '3. Forecast',
        tabSettings: '4. Settings',
        menuBackup: 'Save Backup File (JSON)',
        menuImport: 'Open Backup File (JSON)',
        menuReset: 'Reset to Defaults',
        summaryLabel: 'Today at a Glance',
        autoBalanceBtn: 'Auto-Balance Hours',
        step1Title: 'Enter Today’s Expected Sales',
        step1Desc: 'Select a day to auto-load; edits calculate live and sync back to Tab 3',
        pullFcBtn: 'Pull from Tab 3',
        calcDailyBtn: 'Calculate Hours',
        lblAdt: 'Customers (Bills/Day)',
        hintAdt: 'Expected daily transactions (ADT)',
        lblIpts: 'Items per Bill',
        hintIpts: 'Average items per transaction (IPTs)',
        lblIplh: 'Target Speed (Items/Hr)',
        hintIplh: 'Standard target (IPLH)',
        lblTarget: 'Target Floor Hours',
        hintTarget: 'Auto-calculated (editable)',
        step2Title: 'Set Staff Shift Times',
        step2Desc: 'Adjust times below and the totals above update immediately',
        addShiftBtn: 'Add Staff Shift',
        step3Title: 'Check Floor Coverage All Day',
        step3Desc: 'Shown every 30 min. A red border means not enough staff on the floor',
        legFloor: 'On Floor',
        legNc: 'Back Office (NC)',
        legBrk: 'Break',
        legShort: 'Short Staff',
        ganttTitle: 'Shift Timeline by Person',
        weeklyTitle: 'Weekly Roster (Mon–Sun)',
        weeklyDesc: 'Choose morning, afternoon, part-time, or day off for each staff member',
        addEmpBtn: 'Add Staff Member',
        scenarioLbl: 'Saved Plans:',
        scLoadBtn: 'Load Plan',
        scPlaceholder: 'New plan name...',
        scSaveBtn: 'Save Plan',
        scDelBtn: 'Delete',
        fcTitle: '7-Day Forecast & NC% Budget',
        fcDesc: 'Enter expected customers to calculate recommended hours for the whole week',
        fcSampleBtn: 'Load Sample Week',
        fcCalcBtn: 'Calculate All 7 Days',
        ncBudgetLbl: 'Max NC% Budget (%):',
        formulaSummary: 'For Supervisors: Click to view exact formulas',
        fCol1: 'Metric',
        fCol2: 'Formula (Verified against report)',
        cfgStoreTitle: 'Store Info',
        cfgStoreName: 'Store Name',
        cfgManpower: 'Staff / Day',
        cfgMinFloor: 'Min Floor Staff',
        cfgHoursTitle: 'Store Hours',
        cfgOpTime: 'Opening Hours',
        cfgWorkTime: 'Staff Work Window',
        cfgPeakTime: 'Peak Hours (No Break / No NC)',
        cfgTargetTitle: 'Targets & Backup',
        cfgVti: 'Allowed VTI Variance (%)',
        cfgAutosave: 'All data is saved automatically in this browser',
        toSep: 'to',
        footerLeft: 'Store Labor Scheduler v2.1.2 • Auto-saved locally',
        modalCancel: 'Cancel',
        modalOk: 'Confirm',
        noBreak: 'No break',
        openWord: 'Open',
        peakWord: 'Peak',
        hrUnit: 'h',
        personUnit: 'staff',
        dayUnit: 'd',
        fixWord: 'Fix',
        checkWord: 'Check',
        morningShift: 'Morning',
        afternoonShift: 'Afternoon',
        toggleHint: 'Switch',
        keyholderTag: 'Keyholder',
        workedActual: 'Paid Hrs',
        removePerson: 'Remove',
        timeIn: 'Start Time',
        timeOut: 'End Time',
        timeBreak: 'Break Time (1 hr)',
        ncSection: 'Non-Customer Work (NC):',
        ncPlaceholder: 'e.g. Restock',
        delBtn: 'Remove',
        addNcBtn: '+ Add NC Block',
        floorCell: 'F',
        ncCell: 'NC',
        brkCell: 'B',
        empCol: 'Staff',
        kpiTarget: 'Target Floor Hrs',
        kpiFloor: 'Scheduled Floor',
        kpiPaidSub: 'Total paid hrs',
        kpiIplh: 'Actual Speed (IPLH)',
        kpiIplhSub: 'items/paid hr',
        kpiNc: 'NC% Share',
        kpiOverBudget: 'Over budget',
        kpiWithinBudget: 'Within budget',
        kpiVti: 'Variance (VTI%)',
        kpiOnTarget: 'On target',
        kpiOver: 'Over',
        kpiShort: 'Short',
        hideDetails: 'Hide details',
        showDetails: 'View details',
        optOpen: 'OPEN (8h)',
        optMid: 'MID (8h)',
        optClose: 'CLOSE (8h)',
        optPart: 'PART (6h)',
        optOff: 'OFF',
        thEmp: 'Staff Name',
        thMax: 'Max Hrs',
        thTotal: 'Week Total',
        thAction: 'Action',
        headcountRow: 'Staff Count / Day',
        khRow: 'Keyholder (AM / PM)',
        sumLabel: 'Total',
        khMorning: 'AM',
        khAfternoon: 'PM',
        wKpiTarget: '7-Day Target Hrs',
        wKpiPaid: 'Total Paid Hrs',
        wKpiVti: 'Weekly VTI%',
        wKpiIssue: 'Over Hrs / Missing KH',
        fcKpiAdt: '7-Day Total ADT',
        fcKpiTarget: '7-Day Target Hrs',
        fcKpiPaid: 'Total Paid Hrs',
        fcKpiVti: 'Weekly VTI%',
        fcKpiNc: 'Current NC%',
        fcDay: 'Day',
        fcAdtPlan: 'ADT (Forecast)',
        fcAdtAct: 'ADT (Actual)',
        fcFa: 'FA%',
        fcIpts: 'IPTs',
        fcIplh: 'IPLH',
        fcTarget: 'Target C.',
        fcPaid: 'Paid Hrs',
        fcDiff: 'Variance',
        dayPrefix: '',
        days: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        roles: {
          ASM: 'Assistant Manager (ASM)',
          SSV: 'Shift Supervisor (SSV)',
          FT: 'Full-Time (FT)',
          HL: 'Hourly Staff (HL)'
        }
      }
    };

    const t = (key) => (I18N[currentLang] && I18N[currentLang][key] !== undefined) ? I18N[currentLang][key] : (I18N.th[key] ?? key);
    const dayName = (idx) => (I18N[currentLang].days && I18N[currentLang].days[idx]) || WEEK_DAYS[idx];

    function applyStaticTranslations() {
      document.documentElement.lang = 'th';
      const setTxt = (id, key) => { const el = document.getElementById(id); if (el) el.textContent = t(key); };

      setTxt('txt-app-title', 'appTitle');
      setTxt('txt-branch-prefix', 'branchPrefix');
      setTxt('txt-export-btn', 'exportBtn');
      setTxt('txt-more-btn', 'moreBtn');
      setTxt('txt-tab-daily', 'tabDaily');
      setTxt('txt-tab-weekly', 'tabWeekly');
      setTxt('txt-tab-forecast', 'tabForecast');
      setTxt('txt-tab-settings', 'tabSettings');
      setTxt('txt-menu-backup', 'menuBackup');
      setTxt('txt-menu-import', 'menuImport');
      setTxt('txt-menu-reset', 'menuReset');
      setTxt('txt-summary-label', 'summaryLabel');
      setTxt('txt-autobalance-btn', 'autoBalanceBtn');
      setTxt('txt-step1-title', 'step1Title');
      setTxt('txt-step1-desc', 'step1Desc');
      const dStripLbl = document.getElementById('txt-day-strip-lbl');
      if (dStripLbl) dStripLbl.textContent = currentLang === 'en' ? 'Select day (syncs Tab 3):' : 'เลือกวัน (ซิงก์หน้า 3):';
      setTxt('txt-lbl-adt', 'lblAdt');
      setTxt('txt-hint-adt', 'hintAdt');
      setTxt('txt-lbl-ipts', 'lblIpts');
      setTxt('txt-hint-ipts', 'hintIpts');
      setTxt('txt-lbl-iplh', 'lblIplh');
      setTxt('txt-hint-iplh', 'hintIplh');
      setTxt('txt-lbl-target', 'lblTarget');
      setTxt('txt-hint-target', 'hintTarget');
      setTxt('txt-step2-title', 'step2Title');
      setTxt('txt-step2-desc', 'step2Desc');
      setTxt('txt-add-shift-btn', 'addShiftBtn');
      setTxt('txt-step3-title', 'step3Title');
      setTxt('txt-step3-desc', 'step3Desc');
      setTxt('txt-leg-floor', 'legFloor');
      setTxt('txt-leg-nc', 'legNc');
      setTxt('txt-leg-brk', 'legBrk');
      setTxt('txt-leg-short', 'legShort');
      setTxt('txt-gantt-title', 'ganttTitle');
      setTxt('txt-weekly-title', 'weeklyTitle');
      setTxt('txt-weekly-desc', 'weeklyDesc');
      setTxt('txt-add-emp-btn', 'addEmpBtn');
      setTxt('txt-scenario-lbl', 'scenarioLbl');
      setTxt('txt-sc-load-btn', 'scLoadBtn');
      setTxt('txt-sc-save-btn', 'scSaveBtn');
      setTxt('txt-sc-del-btn', 'scDelBtn');
      const scIn = document.getElementById('scenario-name'); if (scIn) scIn.placeholder = t('scPlaceholder');
      setTxt('txt-fc-title', 'fcTitle');
      setTxt('txt-fc-desc', 'fcDesc');
      setTxt('txt-fc-sample-btn', 'fcSampleBtn');
      setTxt('txt-fc-calc-btn', 'fcCalcBtn');
      setTxt('txt-nc-budget-lbl', 'ncBudgetLbl');
      setTxt('txt-formula-summary', 'formulaSummary');
      setTxt('txt-f-col1', 'fCol1');
      setTxt('txt-f-col2', 'fCol2');
      setTxt('txt-cfg-store-title', 'cfgStoreTitle');
      setTxt('txt-cfg-store-name', 'cfgStoreName');
      setTxt('txt-cfg-manpower', 'cfgManpower');
      setTxt('txt-cfg-minfloor', 'cfgMinFloor');
      setTxt('txt-cfg-hours-title', 'cfgHoursTitle');
      setTxt('txt-cfg-op-time', 'cfgOpTime');
      setTxt('txt-cfg-work-time', 'cfgWorkTime');
      setTxt('txt-cfg-peak-time', 'cfgPeakTime');
      setTxt('txt-cfg-target-title', 'cfgTargetTitle');
      setTxt('txt-cfg-vti', 'cfgVti');
      setTxt('txt-cfg-backup-btn', 'menuBackup');
      setTxt('txt-cfg-reset-btn', 'menuReset');
      setTxt('txt-cfg-autosave', 'cfgAutosave');
      setTxt('txt-footer-left', 'footerLeft');
      setTxt('txt-modal-cancel', 'modalCancel');
      setTxt('confirm-modal-ok', 'modalOk');
      document.querySelectorAll('.txt-to-sep').forEach(el => { el.textContent = t('toSep'); });

      if (typeof renderForecastDayPills === 'function') renderForecastDayPills();
    }

    // =========================================================================
    // CONSTANTS & DEFAULT STATE (100% compatible with saved localStorage)
    // =========================================================================
    const STORAGE_KEY = 'lst_clean_rebuild_v1';
    const SLOT_SIZE = 30;
    const ROLES = ['ASM', 'SSV', 'FT', 'HL'];
    const WEEK_DAYS = ['จ.', 'อ.', 'พ.', 'พฤ.', 'ศ.', 'ส.', 'อา.'];

    const ROLE_BADGE = {
      ASM: 'bg-[#1c1c1e] text-white border-[#1c1c1e]',
      SSV: 'bg-[#eef0ff] text-[#2d2a85] border-[#c7ccff]',
      FT:  'bg-[#e3f6ec] text-[#065f46] border-[#b8e8cf]',
      HL:  'bg-[#fdf3dc] text-[#92400e] border-[#f5dfa8]'
    };

    const DEFAULT_STATE = {
      config: {
        storeName: 'สาขาของฉัน',
        opStart: 390,
        opEnd: 1050,
        workStart: 360,
        workEnd: 1080,
        manpowerDaily: 4,
        minFloorCount: 2,
        peakStart: 510,
        peakEnd: 600,
        vtiTarget: 0,
        vtiTolerance: 0.5,
        ncBudgetPct: 5.0
      },
      wfm: {
        adt: 210,
        ipts: 1.80,
        iplh: 11.8,
        targetC: 25.0
      },
      shifts: [
        {
          role: 'ASM', type: 'OPEN', start: 360, end: 900, breakStart: 600,
          ncBlocks: [
            { label: 'เตรียมเปิดร้าน', start: 360, end: 390 },
            { label: 'เคลียร์งานหลังร้าน', start: 780, end: 840 }
          ]
        },
        {
          role: 'HL', type: 'OPEN', start: 360, end: 900, breakStart: 600,
          ncBlocks: [
            { label: 'เตรียมเปิดร้าน', start: 360, end: 390 },
            { label: 'เคลียร์งานหลังร้าน', start: 840, end: 900 }
          ]
        },
        { role: 'SSV', type: 'CLOSE', start: 540, end: 1080, breakStart: 660, ncBlocks: [] },
        { role: 'FT',  type: 'CLOSE', start: 540, end: 1080, breakStart: 720, ncBlocks: [] }
      ],
      employees: [
        { id: 'emp-1', name: 'พนักงาน ASM', role: 'ASM', maxWeeklyHrs: 48 },
        { id: 'emp-2', name: 'พนักงาน SSV', role: 'SSV', maxWeeklyHrs: 48 },
        { id: 'emp-3', name: 'พนักงาน FT', role: 'FT', maxWeeklyHrs: 48 },
        { id: 'emp-4', name: 'พนักงาน HL 1', role: 'HL', maxWeeklyHrs: 40 },
        { id: 'emp-5', name: 'พนักงาน HL 2', role: 'HL', maxWeeklyHrs: 40 }
      ],
      weeklyRoster: {
        'emp-1': ['OPEN', 'OPEN', 'OFF', 'OPEN', 'OPEN', 'OPEN', 'OPEN'],
        'emp-2': ['CLOSE', 'OFF', 'CLOSE', 'CLOSE', 'CLOSE', 'CLOSE', 'CLOSE'],
        'emp-3': ['OPEN', 'OPEN', 'OPEN', 'OFF', 'OPEN', 'OPEN', 'OPEN'],
        'emp-4': ['CLOSE', 'CLOSE', 'OPEN', 'CLOSE', 'OFF', 'CLOSE', 'CLOSE'],
        'emp-5': ['OFF', 'CLOSE', 'CLOSE', 'OPEN', 'CLOSE', 'OFF', 'OFF']
      },
      dailyForecast: [
        { day: 'จ.',  adt: 200, actualAdt: null, ipts: 1.80, iplh: 11.8, targetC: 30.5 },
        { day: 'อ.',  adt: 205, actualAdt: null, ipts: 1.80, iplh: 11.8, targetC: 31.5 },
        { day: 'พ.',  adt: 210, actualAdt: null, ipts: 1.80, iplh: 11.8, targetC: 32.0 },
        { day: 'พฤ.', adt: 215, actualAdt: null, ipts: 1.80, iplh: 11.8, targetC: 33.0 },
        { day: 'ศ.',  adt: 240, actualAdt: null, ipts: 1.85, iplh: 11.8, targetC: 37.5 },
        { day: 'ส.',  adt: 260, actualAdt: null, ipts: 1.90, iplh: 12.0, targetC: 41.0 },
        { day: 'อา.', adt: 250, actualAdt: null, ipts: 1.90, iplh: 12.0, targetC: 39.5 }
      ],
      scenarios: {}
    };

    const clone = (o) => JSON.parse(JSON.stringify(o));
    const escapeHtml = (str) => String(str ?? '')
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const csvCell = (val) => {
      let s = String(val ?? '');
      if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
      return `"${s.replace(/"/g, '""')}"`;
    };
    const toHHMM = (min) => {
      if (min === null || min === undefined || isNaN(min)) return '-';
      const c = Math.max(0, Math.round(min));
      return `${String(Math.floor(c / 60)).padStart(2, '0')}:${String(c % 60).padStart(2, '0')}`;
    };
    const fromHHMM = (str, fallback) => {
      if (!str || !str.includes(':')) return fallback;
      const [h, m] = str.split(':').map(Number);
      return isNaN(h) || isNaN(m) ? fallback : h * 60 + m;
    };
    const isKeyholder = (role) => role === 'ASM' || role === 'SSV';
    const isInNc = (s, t) => Array.isArray(s.ncBlocks) && s.ncBlocks.some(b => t >= b.start && t < b.end);
    const getShiftHrsByType = (type) => (type === 'OPEN' || type === 'MID' || type === 'CLOSE' ? 8 : (type === 'PART' ? 6 : 0));

    let state = loadState();
    let selectedScenarioName = '';
    let pendingConfirmAction = null;
    let storageWarned = false;
    let bannerExpanded = false;

    function normalizeState(raw) {
      const parsed = raw && typeof raw === 'object' ? raw : {};
      const cfg = Object.assign({}, DEFAULT_STATE.config, parsed.config || {});
      cfg.manpowerDaily = Math.max(1, Math.min(20, parseInt(cfg.manpowerDaily, 10) || 4));
      cfg.minFloorCount = Math.max(1, Math.min(10, parseInt(cfg.minFloorCount, 10) || 2));
      cfg.ncBudgetPct = Math.max(0, Math.min(50, Number(cfg.ncBudgetPct) || 0));
      cfg.vtiTolerance = Math.max(0, Number(cfg.vtiTolerance) || 0);
      if (cfg.opEnd <= cfg.opStart) { cfg.opStart = DEFAULT_STATE.config.opStart; cfg.opEnd = DEFAULT_STATE.config.opEnd; }
      if (cfg.workEnd <= cfg.workStart) { cfg.workStart = DEFAULT_STATE.config.workStart; cfg.workEnd = DEFAULT_STATE.config.workEnd; }
      if (cfg.peakEnd <= cfg.peakStart) { cfg.peakStart = DEFAULT_STATE.config.peakStart; cfg.peakEnd = DEFAULT_STATE.config.peakEnd; }

      const shifts = Array.isArray(parsed.shifts) && parsed.shifts.length
        ? parsed.shifts.map(s => {
            const safeStart = Math.max(cfg.workStart, Math.min(cfg.workEnd - SLOT_SIZE, Number(s.start) || cfg.workStart));
            const safeEnd = Math.min(cfg.workEnd, Math.max(safeStart + SLOT_SIZE, Number(s.end) || cfg.workEnd));
            const safeShift = {
              role: ROLES.includes(s.role) ? s.role : 'HL',
              type: s.type === 'CLOSE' ? 'CLOSE' : (s.type === 'MID' ? 'MID' : 'OPEN'),
              start: safeStart, end: safeEnd,
              breakStart: (s.breakStart === null || s.breakStart === undefined || s.breakStart === '') ? null : Number(s.breakStart),
              locked: Boolean(s.locked),
              aiAssigned: Boolean(s.aiAssigned),
              ncBlocks: Array.isArray(s.ncBlocks)
                ? s.ncBlocks.map(b => ({ label: String(b.label || 'NC'), start: Number(b.start) || safeStart, end: Number(b.end) || Math.min(safeEnd, safeStart + SLOT_SIZE) }))
                : []
            };
            clampShiftChildren(safeShift);
            return safeShift;
          })
        : clone(DEFAULT_STATE.shifts);

      const employees = Array.isArray(parsed.employees) && parsed.employees.length
        ? parsed.employees.map((e, i) => ({
            id: String(e.id || `emp-${i + 1}`),
            name: String(e.name || `พนักงาน ${i + 1}`),
            role: ROLES.includes(e.role) ? e.role : 'HL',
            maxWeeklyHrs: Math.max(8, Math.min(60, Number(e.maxWeeklyHrs) || 40))
          }))
        : clone(DEFAULT_STATE.employees);

      const validTypes = ['OPEN', 'MID', 'CLOSE', 'PART', 'OFF'];
      const weeklyRoster = {};
      const weeklyUnavailable = {};
      employees.forEach(e => {
        const arr = (parsed.weeklyRoster && Array.isArray(parsed.weeklyRoster[e.id])) ? parsed.weeklyRoster[e.id] : [];
        weeklyRoster[e.id] = Array.from({ length: 7 }, (_, i) => validTypes.includes(arr[i]) ? arr[i] : 'OFF');
        const uArr = (parsed.weeklyUnavailable && Array.isArray(parsed.weeklyUnavailable[e.id])) ? parsed.weeklyUnavailable[e.id] : [];
        weeklyUnavailable[e.id] = Array.from({ length: 7 }, (_, i) => Boolean(uArr[i]));
      });

      const dailyForecast = Array.isArray(parsed.dailyForecast) && parsed.dailyForecast.length === 7
        ? parsed.dailyForecast.map((d, i) => ({
            day: WEEK_DAYS[i],
            adt: Math.max(0, Number(d.adt) || 0),
            actualAdt: (d.actualAdt === null || d.actualAdt === undefined || d.actualAdt === '') ? null : Math.max(0, Number(d.actualAdt) || 0),
            ipts: Math.max(0, Number(d.ipts) || 0),
            iplh: Math.max(0.1, Number(d.iplh) || 0.1),
            targetC: Math.max(0, Number(d.targetC) || 0)
          }))
        : clone(DEFAULT_STATE.dailyForecast);

      return {
        config: cfg,
        wfm: Object.assign({}, DEFAULT_STATE.wfm, parsed.wfm || {}),
        shifts, employees, weeklyRoster, weeklyUnavailable, dailyForecast,
        scenarios: (parsed.scenarios && typeof parsed.scenarios === 'object') ? parsed.scenarios : {}
      };
    }

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? normalizeState(JSON.parse(raw)) : clone(DEFAULT_STATE);
      } catch (e) { return clone(DEFAULT_STATE); }
    }

    function saveState() {
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
      catch (e) { if (!storageWarned) { storageWarned = true; showToast('บันทึกในเบราว์เซอร์ไม่สำเร็จ กรุณาสำรอง JSON'); } }
    }

    function clampShiftChildren(s) {
      if (s.breakStart !== null && (isNaN(s.breakStart) || s.breakStart < s.start || s.breakStart + 60 > s.end)) s.breakStart = null;
      s.ncBlocks = Array.isArray(s.ncBlocks)
        ? s.ncBlocks.map(b => {
            const dur = Math.max(SLOT_SIZE, (Number(b.end) || 0) - (Number(b.start) || 0));
            let st = Math.max(s.start, Number(b.start) || s.start);
            let en = Math.min(s.end, Number(b.end) || st + dur);
            if (en <= st) { en = Math.min(s.end, st + dur); st = Math.max(s.start, en - dur); }
            return { label: String(b.label || 'NC'), start: st, end: en };
          }).filter(b => b.end > b.start)
        : [];
    }

    const UNDO_LIMIT = 20;
    let undoStack = [];
    let redoStack = [];
    let toastActionFn = null;
    const collapsedShiftIdx = new Set();

    function pushUndoSnapshot() {
      undoStack.push(JSON.stringify(state));
      if (undoStack.length > UNDO_LIMIT) undoStack.shift();
      redoStack = [];
      updateUndoButtons();
    }

    function updateUndoButtons() {
      const bu = document.getElementById('btn-undo'), br = document.getElementById('btn-redo');
      if (bu) bu.disabled = undoStack.length === 0;
      if (br) br.disabled = redoStack.length === 0;
    }

    function undo() {
      if (undoStack.length === 0) return;
      redoStack.push(JSON.stringify(state));
      state = normalizeState(JSON.parse(undoStack.pop()));
      saveState(); syncInputs(); renderAll(); updateUndoButtons();
      showToast(currentLang === 'en' ? 'Undone' : 'ย้อนกลับแล้ว');
    }

    function redo() {
      if (redoStack.length === 0) return;
      undoStack.push(JSON.stringify(state));
      state = normalizeState(JSON.parse(redoStack.pop()));
      saveState(); syncInputs(); renderAll(); updateUndoButtons();
      showToast(currentLang === 'en' ? 'Redone' : 'ทำซ้ำแล้ว');
    }

    function executeToastAction() {
      if (typeof toastActionFn === 'function') {
        const fn = toastActionFn;
        toastActionFn = null;
        fn();
      }
      const el = document.getElementById('toast');
      el.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
      el.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
    }

    function showToast(msg, actionLabel, actionFn) {
      const el = document.getElementById('toast');
      const msgEl = document.getElementById('toast-msg');
      const actBtn = document.getElementById('toast-action');
      if (msgEl) msgEl.textContent = msg;
      else el.textContent = msg;
      if (actBtn) {
        if (actionLabel && typeof actionFn === 'function') {
          toastActionFn = actionFn;
          actBtn.textContent = actionLabel;
          actBtn.classList.remove('hidden');
          el.classList.remove('pointer-events-none');
          el.classList.add('pointer-events-auto');
        } else {
          toastActionFn = null;
          actBtn.classList.add('hidden');
          el.classList.add('pointer-events-none');
          el.classList.remove('pointer-events-auto');
        }
      }
      el.classList.remove('opacity-0', 'translate-y-4');
      el.classList.add('opacity-100', 'translate-y-0');
      clearTimeout(window.__toastTimer);
      window.__toastTimer = setTimeout(() => {
        el.classList.add('opacity-0', 'translate-y-4', 'pointer-events-none');
        el.classList.remove('opacity-100', 'translate-y-0', 'pointer-events-auto');
        toastActionFn = null;
      }, actionLabel ? 4500 : 2400);
    }

    function toggleShiftCard(idx) {
      if (collapsedShiftIdx.has(idx)) collapsedShiftIdx.delete(idx);
      else collapsedShiftIdx.add(idx);
      renderShiftEditor();
    }

    function toggleAllShiftCards() {
      const allCollapsed = state.shifts.length > 0 && state.shifts.every((_, i) => collapsedShiftIdx.has(i));
      collapsedShiftIdx.clear();
      if (!allCollapsed) state.shifts.forEach((_, i) => collapsedShiftIdx.add(i));
      renderShiftEditor();
    }

    function scrollToCoverage() {
      const el = document.getElementById('coverage-timeline');
      if (el && typeof el.scrollIntoView === 'function') el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }

    function autoFixKeyholder(type) {
      const candidates = state.shifts.filter(s => s.type === type);
      if (candidates.length === 0) return showToast(currentLang === 'en' ? 'Add a shift first' : 'กรุณาเพิ่มพนักงานในกะนี้ก่อนครับ');
      pushUndoSnapshot();
      const target = candidates.find(s => s.role === 'FT') || candidates[0];
      target.role = 'SSV';
      saveState(); renderAll();
      showToast(currentLang === 'en' ? `Set ${type} keyholder to SSV` : `ตั้งผู้ถือกุญแจกะ${type === 'OPEN' ? 'เช้า' : 'บ่าย'} เป็น SSV แล้ว`, currentLang === 'en' ? 'Undo' : 'ย้อนกลับ', undo);
    }

    function autoFixPeakOverlaps() {
      const c = state.config;
      let fixed = 0;
      pushUndoSnapshot();
      state.shifts.forEach(s => {
        if (s.breakStart !== null && s.breakStart < c.peakEnd && s.breakStart + 60 > c.peakStart) {
          if (c.peakEnd + 60 <= s.end) { s.breakStart = c.peakEnd; fixed++; }
          else if (c.peakStart - 60 >= s.start) { s.breakStart = c.peakStart - 60; fixed++; }
        }
        (s.ncBlocks || []).forEach(b => {
          if (b.start < c.peakEnd && b.end > c.peakStart) {
            const dur = b.end - b.start;
            if (c.peakEnd + dur <= s.end) { b.start = c.peakEnd; b.end = c.peakEnd + dur; fixed++; }
            else if (c.peakStart - dur >= s.start) { b.end = c.peakStart; b.start = c.peakStart - dur; fixed++; }
          }
        });
        clampShiftChildren(s);
      });
      if (fixed === 0) { undoStack.pop(); updateUndoButtons(); return showToast(currentLang === 'en' ? 'No movable peak overlaps' : 'ไม่พบช่วงที่ขยับออกอัตโนมัติได้'); }
      saveState(); renderAll();
      showToast(currentLang === 'en' ? `Shifted ${fixed} peak conflict(s)` : `ขยับออกจากช่วงคนเยอะแล้ว ${fixed} จุด`, currentLang === 'en' ? 'Undo' : 'ย้อนกลับ', undo);
    }

    function toggleMoreMenu() {
      const menu = document.getElementById('more-menu'), btn = document.getElementById('more-menu-btn');
      const opening = menu.classList.contains('hidden');
      menu.classList.toggle('hidden', !opening);
      btn.setAttribute('aria-expanded', opening ? 'true' : 'false');
    }

    document.addEventListener('click', (e) => {
      const menu = document.getElementById('more-menu'), btn = document.getElementById('more-menu-btn');
      if (!menu.classList.contains('hidden') && !menu.contains(e.target) && !btn.contains(e.target)) {
        menu.classList.add('hidden'); btn.setAttribute('aria-expanded', 'false');
      }
    });

    let lastFocusedBeforeModal = null;
    function getActiveModal() {
      for (const id of ['confirm-modal', 'sync-modal', 'optimize-modal']) {
        const el = document.getElementById(id);
        if (el && !el.classList.contains('hidden')) return el;
      }
      return null;
    }
    function saveFocusForModal(modalEl) {
      if (document.activeElement && document.activeElement !== document.body) {
        lastFocusedBeforeModal = document.activeElement;
      }
      if (modalEl && typeof modalEl.querySelector === 'function') {
        const firstFocusable = modalEl.querySelector('button:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])');
        if (firstFocusable && typeof firstFocusable.focus === 'function') firstFocusable.focus();
      }
    }
    function restoreFocusAfterModal() {
      const prev = lastFocusedBeforeModal;
      lastFocusedBeforeModal = null;
      if (prev && typeof prev.focus === 'function') prev.focus();
    }
    function openConfirmModal(title, message, onConfirm) {
      pendingConfirmAction = onConfirm;
      document.getElementById('confirm-modal-title').textContent = title;
      document.getElementById('confirm-modal-msg').textContent = message;
      const modal = document.getElementById('confirm-modal');
      modal.classList.remove('hidden');
      saveFocusForModal(modal);
      document.getElementById('confirm-modal-ok').focus();
    }
    function closeConfirmModal() {
      pendingConfirmAction = null;
      document.getElementById('confirm-modal').classList.add('hidden');
      restoreFocusAfterModal();
    }
    function executeConfirmModal() { const fn = pendingConfirmAction; closeConfirmModal(); if (typeof fn === 'function') fn(); }
    function toggleBannerDetails() { bannerExpanded = !bannerExpanded; renderDailyMetrics(); }

    const TAB_ORDER = ['daily', 'weekly', 'forecast', 'dashboard', 'settings'];
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'z' && !['INPUT', 'TEXTAREA', 'SELECT'].includes((document.activeElement && document.activeElement.tagName) || '')) {
        e.preventDefault();
        if (e.shiftKey) redo(); else undo();
        return;
      }
      if (e.key === 'Tab') {
        const activeModal = getActiveModal();
        if (activeModal && typeof activeModal.querySelectorAll === 'function') {
          const focusables = Array.from(activeModal.querySelectorAll('button:not([disabled]), input:not([disabled]), select:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'));
          if (focusables.length > 0) {
            const first = focusables[0], last = focusables[focusables.length - 1];
            if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); return; }
            if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); return; }
          }
        }
      }
      if (e.key === 'Escape') {
        const confirmM = document.getElementById('confirm-modal');
        if (confirmM && !confirmM.classList.contains('hidden')) closeConfirmModal();
        const syncM = document.getElementById('sync-modal');
        if (syncM && !syncM.classList.contains('hidden')) closeSyncModal();
        const optM = document.getElementById('optimize-modal');
        if (optM && !optM.classList.contains('hidden')) closeOptimizeModal();
        const menu = document.getElementById('more-menu');
        if (menu && !menu.classList.contains('hidden')) toggleMoreMenu();
        return;
      }
      const activeEl = document.activeElement;
      if (activeEl && activeEl.getAttribute && activeEl.getAttribute('role') === 'tab') {
        const id = activeEl.id || '';
        const match = id.match(/^(m?)tab-btn-(daily|weekly|forecast|dashboard|settings)$/);
        if (match) {
          const prefix = match[1];
          const curIdx = TAB_ORDER.indexOf(match[2]);
          let nextIdx = -1;
          if (e.key === 'ArrowRight') nextIdx = (curIdx + 1) % TAB_ORDER.length;
          else if (e.key === 'ArrowLeft') nextIdx = (curIdx - 1 + TAB_ORDER.length) % TAB_ORDER.length;
          else if (e.key === 'Home') nextIdx = 0;
          else if (e.key === 'End') nextIdx = TAB_ORDER.length - 1;
          if (nextIdx >= 0) {
            e.preventDefault();
            const nextTab = TAB_ORDER[nextIdx];
            switchTab(nextTab);
            const targetBtn = document.getElementById(`${prefix}tab-btn-${nextTab}`);
            if (targetBtn && typeof targetBtn.focus === 'function') targetBtn.focus();
          }
        }
      }
    });

    function switchTab(tab) {
      ['daily', 'weekly', 'forecast', 'dashboard', 'settings'].forEach(t => {
        const active = t === tab;
        document.getElementById(`view-${t}`).classList.toggle('hidden', !active);
        const btn = document.getElementById(`tab-btn-${t}`);
        btn.setAttribute('aria-selected', active ? 'true' : 'false');
        btn.className = active ? 'folder-tab folder-tab-active' : 'folder-tab folder-tab-inactive';
        const bbtn = document.getElementById(`bnav-btn-${t}`);
        if (bbtn) {
          bbtn.classList.toggle('active', active);
          bbtn.setAttribute('aria-selected', active ? 'true' : 'false');
        }
      });
      const sbar = document.getElementById('sticky-coverage-bar');
      if (sbar) sbar.classList.toggle('hidden', tab !== 'daily');
      if (tab === 'dashboard') renderDashboard();
      if (tab === 'weekly') { renderWeekly(); renderScenarioOptions(); }
      if (tab === 'forecast') renderForecast(); renderDashboard();
    }

    // =========================================================================
    // CORE FORMULAS & EVALUATION
    // =========================================================================
    function calcShiftPaid(s) {
      let slots = 0;
      for (let t = state.config.workStart; t < state.config.workEnd; t += SLOT_SIZE) {
        if (t < s.start || t >= s.end) continue;
        if (!(s.breakStart !== null && t >= s.breakStart && t < s.breakStart + 60)) slots++;
      }
      return slots * 0.5;
    }

    function calcForecastAccuracy(forecastAdt, actualAdt) {
      const f = Number(forecastAdt) || 0, a = Number(actualAdt) || 0;
      if (a <= 0) return null;
      return Math.max(0, (1 - Math.abs(a - f) / a) * 100);
    }

    function evaluateSchedule() {
      const c = state.config, targetC = state.wfm.targetC || 0;
      const violations = [], warnings = [], timeline = [];

      if (!state.shifts.some(s => s.type === 'OPEN' && isKeyholder(s.role))) violations.push('กะเปิด (OPEN) ไม่มี Keyholder (ASM/SSV)');
      if (!state.shifts.some(s => s.type === 'CLOSE' && isKeyholder(s.role))) violations.push('กะปิด (CLOSE) ไม่มี Keyholder (ASM/SSV)');

      const openers = state.shifts.filter(s => s.start <= c.workStart && s.end > c.workStart).length;
      const closers = state.shifts.filter(s => s.end >= c.workEnd && s.start < c.workEnd).length;
      if (openers < c.minFloorCount) violations.push(`เปิดร้าน ${toHHMM(c.workStart)} มี ${openers} คน (ต้อง ≥ ${c.minFloorCount})`);
      if (closers < c.minFloorCount) violations.push(`ปิดร้าน ${toHHMM(c.workEnd)} มี ${closers} คน (ต้อง ≥ ${c.minFloorCount})`);

      let oN = 0, mN = 0, cN = 0;
      getOrderedShifts().forEach(({ s }) => {
        const sLabel = s.type === 'OPEN' ? `OPEN ${++oN}` : (s.type === 'MID' ? `MID ${++mN}` : `CLOSE ${++cN}`);
        if (s.breakStart !== null && Array.isArray(s.ncBlocks)) {
          s.ncBlocks.forEach(b => {
            if (b.start < s.breakStart + 60 && b.end > s.breakStart) {
              warnings.push(`${sLabel}: พัก ${toHHMM(s.breakStart)}–${toHHMM(s.breakStart + 60)} ซ้อนกับ ${b.label || 'NC'}`);
            }
          });
        }
      });

      let floorSlots = 0, ncSlots = 0;
      const seenPB = new Set(), seenPN = new Set();
      for (let t = c.workStart; t < c.workEnd; t += SLOT_SIZE) {
        let floor = 0, nc = 0, brk = 0;
        const isPeak = t >= c.peakStart && t < c.peakEnd;
        const isOp = t >= c.opStart && t < c.opEnd;
        for (const s of state.shifts) {
          if (t < s.start || t >= s.end) continue;
          if (s.breakStart !== null && t >= s.breakStart && t < s.breakStart + 60) {
            brk++;
            if (isPeak && !seenPB.has(t)) { seenPB.add(t); violations.push(`ห้ามพักช่วง Peak ${toHHMM(t)}`); }
          } else if (isInNc(s, t)) {
            nc++; ncSlots++;
            if (isPeak && !seenPN.has(t)) { seenPN.add(t); violations.push(`ห้าม NC ช่วง Peak ${toHHMM(t)}`); }
          } else { floor++; floorSlots++; }
        }
        const isViolation = isOp && floor < c.minFloorCount;
        if (isViolation) violations.push(`${toHHMM(t)} หน้าร้านเหลือ ${floor} คน (ต้อง ≥ ${c.minFloorCount})`);
        timeline.push({ t, label: toHHMM(t), floor, nc, brk, isPeak, isOp, isViolation });
      }

      const floorHrs = floorSlots * 0.5, ncHrs = ncSlots * 0.5, totalPaidHrs = floorHrs + ncHrs;
      const ncPct = totalPaidHrs > 0 ? (ncHrs / totalPaidHrs) * 100 : 0;
      const totalItems = (state.wfm.adt || 0) * (state.wfm.ipts || 0);
      const actualIplh = totalPaidHrs > 0 ? totalItems / totalPaidHrs : 0;
      const vtiHrs = Number((floorHrs - targetC).toFixed(2));
      const vtiPct = targetC > 0 ? (vtiHrs / targetC) * 100 : 0;
      const diff = Math.abs(vtiPct - c.vtiTarget);
      let vtiStatus = 'green';
      if (diff > c.vtiTolerance && diff <= Math.max(2, c.vtiTolerance * 2)) vtiStatus = 'amber';
      else if (diff > Math.max(2, c.vtiTolerance * 2)) vtiStatus = 'red';

      return { targetC, floorHrs, ncHrs, totalPaidHrs, ncPct, totalItems, actualIplh, vtiHrs, vtiPct, vtiStatus, violations, warnings, timeline };
    }

    function evaluateWeeklyDay(dayIdx) {
      let headcount = 0, hasOpenKh = false, hasCloseKh = false, paidHrs = 0;
      state.employees.forEach(emp => {
        const shift = (state.weeklyRoster[emp.id] || [])[dayIdx] || 'OFF';
        if (shift !== 'OFF') {
          headcount++; paidHrs += getShiftHrsByType(shift);
          if (isKeyholder(emp.role)) { if (shift === 'OPEN') hasOpenKh = true; if (shift === 'CLOSE') hasCloseKh = true; }
        }
      });
      return { headcount, hasOpenKh, hasCloseKh, paidHrs };
    }

    // =========================================================================
    // INPUT SYNC & ACTIONS
    // =========================================================================
    function syncInputs() {
      const c = state.config, w = state.wfm;
      document.getElementById('cfg-name').value = c.storeName;
      document.getElementById('cfg-manpower').value = c.manpowerDaily;
      document.getElementById('cfg-min-floor').value = c.minFloorCount;
      document.getElementById('cfg-op-start').value = toHHMM(c.opStart);
      document.getElementById('cfg-op-end').value = toHHMM(c.opEnd);
      document.getElementById('cfg-work-start').value = toHHMM(c.workStart);
      document.getElementById('cfg-work-end').value = toHHMM(c.workEnd);
      document.getElementById('cfg-peak-start').value = toHHMM(c.peakStart);
      document.getElementById('cfg-peak-end').value = toHHMM(c.peakEnd);
      document.getElementById('cfg-vti-target').value = c.vtiTarget;
      document.getElementById('cfg-vti-tol').value = c.vtiTolerance;
      document.getElementById('wfm-adt').value = w.adt;
      document.getElementById('wfm-ipts').value = w.ipts;
      document.getElementById('wfm-iplh').value = w.iplh;
      document.getElementById('wfm-target').value = w.targetC;
      renderForecastDayPills();
    }

    function onConfigChange() {
      const c = state.config;
      c.storeName = document.getElementById('cfg-name').value.trim() || 'สาขาของฉัน';
      c.minFloorCount = Math.max(1, parseInt(document.getElementById('cfg-min-floor').value, 10) || 1);
      c.vtiTarget = parseFloat(document.getElementById('cfg-vti-target').value) || 0;
      c.vtiTolerance = Math.max(0, parseFloat(document.getElementById('cfg-vti-tol').value) || 0);
      const opS = fromHHMM(document.getElementById('cfg-op-start').value, c.opStart);
      const opE = fromHHMM(document.getElementById('cfg-op-end').value, c.opEnd);
      const wS = fromHHMM(document.getElementById('cfg-work-start').value, c.workStart);
      const wE = fromHHMM(document.getElementById('cfg-work-end').value, c.workEnd);
      const pS = fromHHMM(document.getElementById('cfg-peak-start').value, c.peakStart);
      const pE = fromHHMM(document.getElementById('cfg-peak-end').value, c.peakEnd);
      if (opE > opS) { c.opStart = opS; c.opEnd = opE; }
      if (wE > wS) { c.workStart = wS; c.workEnd = wE; }
      if (pE > pS) { c.peakStart = pS; c.peakEnd = pE; }
      state.shifts.forEach(s => {
        s.start = Math.max(c.workStart, Math.min(c.workEnd - SLOT_SIZE, s.start));
        s.end = Math.min(c.workEnd, Math.max(s.start + SLOT_SIZE, s.end));
        clampShiftChildren(s);
      });
      saveState(); renderAll();
    }

    function onManpowerChange() {
      const n = Math.max(1, Math.min(20, parseInt(document.getElementById('cfg-manpower').value, 10) || 1));
      state.config.manpowerDaily = n;
      while (state.shifts.length < n) addShift(true);
      if (state.shifts.length > n) state.shifts = state.shifts.slice(0, n);
      saveState(); renderAll();
    }

    function onWfmInput(source = 'driver') {
      const adt = Math.max(0, parseFloat(document.getElementById('wfm-adt').value) || 0);
      const ipts = Math.max(0, parseFloat(document.getElementById('wfm-ipts').value) || 0);
      const iplh = Math.max(0, parseFloat(document.getElementById('wfm-iplh').value) || 0);
      state.wfm.adt = adt;
      state.wfm.ipts = ipts;
      state.wfm.iplh = iplh;
      if (source === 'driver' && iplh > 0) {
        const rounded = Math.round(((adt * ipts) / iplh) * 2) / 2;
        state.wfm.targetC = rounded;
        document.getElementById('wfm-target').value = rounded;
      } else {
        state.wfm.targetC = Math.max(0, parseFloat(document.getElementById('wfm-target').value) || 0);
      }
      if (selectedForecastDayIdx >= 0 && state.dailyForecast[selectedForecastDayIdx]) {
        const df = state.dailyForecast[selectedForecastDayIdx];
        df.adt = state.wfm.adt;
        df.ipts = state.wfm.ipts;
        df.iplh = state.wfm.iplh;
        df.targetC = state.wfm.targetC;
      }
      saveState(); renderDailyMetrics();
      if (selectedForecastDayIdx >= 0) { renderForecast(); renderWeekly(); }
    }

    var selectedForecastDayIdx = -1;

    function renderForecastDayPills() {
      const wrap = document.getElementById('wfm-forecast-day-pills');
      if (wrap) {
        wrap.innerHTML = WEEK_DAYS.map((_, i) => {
          const active = selectedForecastDayIdx === i;
          const cls = active
            ? 'bg-[#1c1c1e] text-white border-[#1c1c1e] shadow-sm'
            : 'bg-[#f2f2f7] hover:bg-[#e7e9df] text-[#1c1c1e] border-[#e5e5ea]';
          return `<button type="button" onclick="selectForecastDay(${i})" aria-pressed="${active ? 'true' : 'false'}" aria-label="${t('dayPrefix')}${dayName(i)}" class="w-full min-h-[44px] rounded-full border text-xs sm:text-sm font-bold transition ${cls}">${dayName(i)}</button>`;
        }).join('');
      }
      const badge = document.getElementById('txt-wfm-sync-badge');
      if (badge) {
        if (selectedForecastDayIdx >= 0) {
          badge.classList.remove('hidden');
          badge.textContent = currentLang === 'en' ? `Synced Tab 3: ${dayName(selectedForecastDayIdx)}` : `ซิงก์หน้า 3: ${t('dayPrefix')}${dayName(selectedForecastDayIdx)}`;
        } else {
          badge.classList.add('hidden');
        }
      }
    }

    function selectForecastDay(idx) {
      const d = state.dailyForecast[idx]; if (!d) return;
      pushUndoSnapshot();
      selectedForecastDayIdx = idx;
      state.wfm = { adt: d.adt, ipts: d.ipts, iplh: d.iplh, targetC: d.targetC };
      saveState(); syncInputs(); renderDailyMetrics();
      showToast(currentLang === 'en' ? `Loaded ${dayName(idx)} forecast` : `ดึงยอด${t('dayPrefix')}${dayName(idx)}แล้ว`, currentLang === 'en' ? 'Undo' : 'ย้อนกลับ', undo);
    }

    function loadForecastIntoDaily(idx) {
      selectForecastDay(typeof idx === 'number' ? idx : Math.max(0, selectedForecastDayIdx));
    }

    function calcDailyTargetC() {
      const { adt, ipts, iplh } = state.wfm;
      if (iplh <= 0) return showToast('กรุณากรอก IPLH มากกว่า 0');
      const rounded = Math.round(((adt * ipts) / iplh) * 2) / 2;
      state.wfm.targetC = rounded;
      document.getElementById('wfm-target').value = rounded.toFixed(1);
      saveState(); renderDailyMetrics(); showToast(`Target C. = ${rounded.toFixed(1)}h`);
    }

    function requestResetDefaults() {
      openConfirmModal('ยืนยันรีเซ็ตค่าเริ่มต้น', 'ข้อมูลทั้งหมดจะถูกแทนที่ด้วยค่าเริ่มต้น ต้องการดำเนินการต่อหรือไม่?', () => {
        pushUndoSnapshot();
        state = clone(DEFAULT_STATE); selectedScenarioName = ''; collapsedShiftIdx.clear();
        saveState(); syncInputs(); renderAll(); showToast(currentLang === 'en' ? 'Reset to defaults' : 'ล้างค่าเริ่มต้นแล้ว', currentLang === 'en' ? 'Undo' : 'ย้อนกลับ', undo);
      });
    }

    function addShift(silent = false) {
      if (!silent) pushUndoSnapshot();
      const c = state.config, isOpen = state.shifts.length % 2 === 0;
      const openEnd = Math.min(c.workEnd, c.workStart + 540), closeStart = Math.max(c.workStart, c.workEnd - 540);
      const ns = {
        role: 'HL', type: isOpen ? 'OPEN' : 'CLOSE',
        start: isOpen ? c.workStart : closeStart, end: isOpen ? openEnd : c.workEnd, breakStart: c.peakEnd,
        ncBlocks: isOpen ? [...(c.opStart > c.workStart ? [{ label: 'NC เปิดร้าน', start: c.workStart, end: c.opStart }] : []), { label: 'NC เคลียร์งาน', start: Math.max(c.peakEnd, openEnd - 60), end: openEnd }] : []
      };
      clampShiftChildren(ns); state.shifts.push(ns); state.config.manpowerDaily = state.shifts.length;
      if (!silent) { document.getElementById('cfg-manpower').value = state.config.manpowerDaily; saveState(); renderAll(); showToast(currentLang === 'en' ? 'Shift added' : 'เพิ่มพนักงานแล้ว', currentLang === 'en' ? 'Undo' : 'ย้อนกลับ', undo); }
    }

    function removeShift(idx) {
      if (state.shifts.length <= 1) return showToast(currentLang === 'en' ? 'At least 1 shift required' : 'ต้องมีอย่างน้อย 1 กะ');
      pushUndoSnapshot();
      state.shifts.splice(idx, 1); collapsedShiftIdx.delete(idx); state.config.manpowerDaily = state.shifts.length;
      document.getElementById('cfg-manpower').value = state.config.manpowerDaily;
      saveState(); renderAll(); showToast(currentLang === 'en' ? 'Shift removed' : 'ลบพนักงานแล้ว', currentLang === 'en' ? 'Undo' : 'ย้อนกลับ', undo);
    }

    function updateShift(idx, field, val) {
      const s = state.shifts[idx]; if (!s) return;
      s.aiAssigned = false;
      s[field] = val;
      if (field === 'start' && s.end <= s.start) s.end = Math.min(state.config.workEnd, s.start + SLOT_SIZE);
      if (field === 'end' && s.end <= s.start) s.start = Math.max(state.config.workStart, s.end - SLOT_SIZE);
      clampShiftChildren(s); saveState(); renderAll();
    }

    function toggleShiftType(idx) {
      const s = state.shifts[idx]; if (!s) return;
      s.type = s.type === 'OPEN' ? 'MID' : (s.type === 'MID' ? 'CLOSE' : 'OPEN');
      saveState(); renderAll();
    }

    function addNcBlock(sIdx) {
      const s = state.shifts[sIdx], c = state.config; if (!s) return;
      const st = Math.min(Math.max(s.start, c.peakEnd), Math.max(s.start, s.end - SLOT_SIZE));
      const en = Math.min(s.end, st + SLOT_SIZE);
      s.ncBlocks.push({ label: s.ncBlocks.length === 0 && s.type === 'OPEN' ? 'NC เปิดร้าน' : 'NC เคลียร์งาน', start: st, end: en > st ? en : s.end });
      clampShiftChildren(s); saveState(); renderAll();
    }

    function updateNcBlock(sIdx, nIdx, field, val) {
      const s = state.shifts[sIdx], b = s && s.ncBlocks[nIdx]; if (!b) return;
      b[field] = val;
      if (field === 'start' && b.end <= b.start) b.end = Math.min(s.end, b.start + SLOT_SIZE);
      if (field === 'end' && b.end <= b.start) b.start = Math.max(s.start, b.end - SLOT_SIZE);
      clampShiftChildren(s); saveState(); renderAll();
    }

    function removeNcBlock(sIdx, nIdx) {
      const s = state.shifts[sIdx]; if (!s) return;
      s.ncBlocks.splice(nIdx, 1); saveState(); renderAll();
    }

    function autoBalanceVTI() {
      const c = state.config, desired = state.wfm.targetC * (1 + c.vtiTarget / 100);
      let diffSlots = Math.round((desired - evaluateSchedule().floorHrs) * 2);
      if (diffSlots === 0) return showToast(currentLang === 'en' ? `VTI balanced (${c.vtiTarget.toFixed(1)}%)` : `ชั่วโมงพอดีเป้าอยู่แล้ว (${c.vtiTarget.toFixed(1)}%)`);
      pushUndoSnapshot();
      const prio = state.shifts.map((s, idx) => ({ idx, locked: Boolean(s.locked), score: s.role === 'HL' ? 0 : (s.role === 'FT' ? 1 : 2) })).filter(x => !x.locked).sort((a, b) => a.score - b.score).map(x => x.idx);
      let rem = Math.abs(diffSlots), guard = 0;
      while (rem > 0 && guard++ < 80) {
        let changed = false;
        for (const i of prio) {
          if (rem <= 0) break;
          const s = state.shifts[i];
          if (diffSlots < 0) {
            if (s.type === 'OPEN' && s.end - SLOT_SIZE >= Math.max(c.peakEnd, s.start + 240)) { s.end -= SLOT_SIZE; s.aiAssigned = true; clampShiftChildren(s); rem--; changed = true; }
            else if (s.type === 'MID' && s.end - SLOT_SIZE >= Math.max(c.peakEnd, s.start + 240)) { s.end -= SLOT_SIZE; s.aiAssigned = true; clampShiftChildren(s); rem--; changed = true; }
            else if (s.type === 'MID' && s.start + SLOT_SIZE <= Math.min(c.peakStart, s.end - 240)) { s.start += SLOT_SIZE; s.aiAssigned = true; clampShiftChildren(s); rem--; changed = true; }
            else if (s.type === 'CLOSE' && s.start + SLOT_SIZE <= Math.min(c.peakEnd, s.end - 240)) { s.start += SLOT_SIZE; s.aiAssigned = true; clampShiftChildren(s); rem--; changed = true; }
          } else {
            if (s.type === 'CLOSE' && s.start - SLOT_SIZE >= c.workStart) { s.start -= SLOT_SIZE; s.aiAssigned = true; rem--; changed = true; }
            else if (s.type === 'MID' && s.end + SLOT_SIZE <= c.workEnd) { s.end += SLOT_SIZE; s.aiAssigned = true; rem--; changed = true; }
            else if (s.type === 'MID' && s.start - SLOT_SIZE >= c.workStart) { s.start -= SLOT_SIZE; s.aiAssigned = true; rem--; changed = true; }
            else if (s.type === 'OPEN' && s.end + SLOT_SIZE <= c.workEnd) { s.end += SLOT_SIZE; s.aiAssigned = true; rem--; changed = true; }
          }
        }
        if (!changed) break;
      }
      saveState(); renderAll(); showToast(currentLang === 'en' ? 'VTI auto-balanced' : 'ปรับเวลาให้พอดีเป้าแล้ว', currentLang === 'en' ? 'Undo' : 'ย้อนกลับ', undo);
    }

    // =========================================================================
    // RENDERING
    // =========================================================================
    function buildTimeOpts(selected, allowNull = false, minT = null, maxT = null) {
      const startT = minT !== null ? minT : state.config.workStart, endT = maxT !== null ? maxT : state.config.workEnd;
      let h = allowNull ? `<option value="" ${selected === null ? 'selected' : ''}>ไม่พัก</option>` : '';
      for (let t = startT; t <= endT; t += SLOT_SIZE) h += `<option value="${t}" ${selected === t ? 'selected' : ''}>${toHHMM(t)}</option>`;
      return h;
    }





    // =========================================================================
    // ICON-FIRST, BILINGUAL (TH/EN) RENDERERS
    // =========================================================================
    function renderHeader() {
      const c = state.config;
      document.getElementById('header-store-name').textContent = c.storeName;
      document.getElementById('header-summary').textContent = `${t('openWord')} ${toHHMM(c.opStart)}–${toHHMM(c.opEnd)} • ${t('peakWord')} ${toHHMM(c.peakStart)}–${toHHMM(c.peakEnd)}`;
    }

    function updateNavBadges(res) {
      const bDaily = document.getElementById('badge-nav-daily');
      if (res.violations.length > 0) {
        bDaily.textContent = `${t('fixWord')} ${res.violations.length}`;
        bDaily.className = 'px-2 py-0.5 rounded-full text-xs font-bold leading-none bg-red-600 text-white';
      } else { bDaily.className = 'hidden'; }

      const bWeekly = document.getElementById('badge-nav-weekly');
      const khFail = WEEK_DAYS.filter((_, i) => { const d = evaluateWeeklyDay(i); return !d.hasOpenKh || !d.hasCloseKh; }).length;
      if (khFail > 0) {
        bWeekly.textContent = `${t('checkWord')} ${khFail}${t('dayUnit')}`;
        bWeekly.className = 'px-2 py-0.5 rounded-full text-xs font-bold leading-none bg-amber-700 text-white';
      } else { bWeekly.className = 'hidden'; }

      const bFc = document.getElementById('badge-nav-forecast');
      bFc.className = `w-2.5 h-2.5 rounded-full ${res.ncPct > state.config.ncBudgetPct ? 'bg-red-600 ring-2 ring-red-200' : 'bg-emerald-500'}`;

      const sb = document.getElementById('status-bar-right');
      if (sb) {
        sb.innerHTML = res.violations.length === 0
          ? `${icon('check', 'text-emerald-700 inline-flex')}<span>${currentLang === 'en' ? `All rules passed • VTI ${res.vtiPct > 0 ? '+' : ''}${res.vtiPct.toFixed(1)}%` : `ตารางผ่านทุกเงื่อนไข • ต่างจากเป้า ${res.vtiPct > 0 ? '+' : ''}${res.vtiPct.toFixed(1)}%`}</span>`
          : `${icon('alert', 'text-red-700 inline-flex')}<span>${currentLang === 'en' ? `${res.violations.length} issue(s) to review` : `มี ${res.violations.length} จุดที่ควรแก้ไขก่อนใช้งานจริง`}</span>`;
      }
    }

    const SHIFT_DISPLAY_ORDER = { OPEN: 0, MID: 1, CLOSE: 2 };
    function getOrderedShifts() {
      return state.shifts
        .map((s, idx) => ({ s, idx }))
        .sort((a, b) => {
          const oa = SHIFT_DISPLAY_ORDER[a.s.type] ?? 9;
          const ob = SHIFT_DISPLAY_ORDER[b.s.type] ?? 9;
          if (oa !== ob) return oa - ob;
          if (a.s.start !== b.s.start) return a.s.start - b.s.start;
          return a.idx - b.idx;
        });
    }

    function renderShiftEditor() {
      const toggleAllBtn = document.getElementById('btn-toggle-all-shifts');
      if (toggleAllBtn) {
        const allCol = state.shifts.length > 0 && state.shifts.every((_, i) => collapsedShiftIdx.has(i));
        toggleAllBtn.textContent = currentLang === 'en' ? (allCol ? 'Expand all' : 'Collapse all') : (allCol ? 'ขยายทั้งหมด' : 'พับทั้งหมด');
      }
      let oN = 0, mN = 0, cN = 0;
      document.getElementById('shift-editor-list').innerHTML = getOrderedShifts().map(({ s, idx }) => {
        const isOpen = s.type === 'OPEN';
        const isMid = s.type === 'MID';
        const isCol = collapsedShiftIdx.has(idx);
        const label = isOpen ? `${t('morningShift')} #${++oN}` : (isMid ? `${t('midShift') || 'MID'} #${++mN}` : `${t('afternoonShift')} #${++cN}`);
        const paid = calcShiftPaid(s);
        const ncCount = (s.ncBlocks || []).length;
        const roleCls = ROLE_BADGE[s.role] || ROLE_BADGE.HL;
        const ncItems = (s.ncBlocks || []).map((b, nIdx) => `
          <div class="inline-flex flex-wrap items-center gap-1.5 bg-[#f2f2f7] border border-[#e5e5ea] rounded-xl px-3 py-1.5">
            <input type="text" value="${escapeHtml(b.label || '')}" onchange="updateNcBlock(${idx},${nIdx},'label',this.value)" class="w-32 px-2 py-1 text-sm font-semibold rounded-lg bg-white border border-zinc-300 text-zinc-900" placeholder="${t('ncPlaceholder')}" />
            <select aria-label="NC start" onchange="updateNcBlock(${idx},${nIdx},'start',Number(this.value))" class="text-sm font-bold bg-white border border-zinc-300 text-zinc-900 rounded-lg px-2 py-1 tabular-nums">${buildTimeOpts(b.start, false, s.start, s.end)}</select>
            <span class="text-sm font-bold text-zinc-950">${t('toSep')}</span>
            <select aria-label="NC end" onchange="updateNcBlock(${idx},${nIdx},'end',Number(this.value))" class="text-sm font-bold bg-white border border-zinc-300 text-zinc-900 rounded-lg px-2 py-1 tabular-nums">${buildTimeOpts(b.end, false, s.start, s.end)}</select>
            <button type="button" aria-label="${t('delBtn')}" onclick="removeNcBlock(${idx},${nIdx})" class="px-2 py-1 rounded-lg bg-zinc-100 hover:bg-zinc-200 text-zinc-900 text-xs font-bold">${t('delBtn')}</button>
          </div>
        `).join('');

        return `
          <article class="rounded-2xl bg-white border border-[#e5e5ea] shadow-[0_1px_4px_rgba(34,36,34,0.04)] p-3 sm:p-4">
            <div class="flex flex-wrap items-start justify-between gap-4">
              <div class="flex items-center gap-3">
                <span class="px-3.5 py-2 rounded-full border text-sm font-bold ${roleCls}">${s.role}</span>
                <div>
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="text-base font-bold text-[#1c1c1e]">${label}</span>
                    ${s.aiAssigned ? '<span class="px-2 py-0.5 rounded-full bg-[#eef0ff] text-[#2d2a85] border border-[#c7ccff] text-[10px] font-extrabold">AI</span>' : ''}
                    <button type="button" onclick="toggleShiftLock(${idx})" aria-pressed="${Boolean(s.locked)}" title="${s.locked ? 'ปลดล็อกกะนี้' : 'ล็อกกะนี้ไว้ไม่ให้ Optimizer แก้'}" class="px-2.5 py-1 rounded-full text-xs font-bold border transition flex items-center gap-1 ${s.locked ? 'bg-[#1c1c1e] text-white border-[#1c1c1e]' : 'bg-[#f2f2f7] hover:bg-[#e5e5ea] text-[#6c6c70] border-[#d1d1d6]'}">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${s.locked ? '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>' : '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 9.9-1"/>'}</svg>
                      <span>${s.locked ? 'Locked' : 'Lock'}</span>
                    </button>
                    <button type="button" onclick="toggleShiftType(${idx})" class="px-3 py-1 rounded-full text-xs font-bold border flex items-center gap-1.5 ${isOpen ? 'bg-[#e3f6ec] text-[#065f46] border-[#b8e8cf] hover:bg-[#d3f0e1]' : (isMid ? 'bg-[#fef3c7] text-[#92400e] border-[#f59e0b]/40 hover:bg-[#fde68a]' : 'bg-[#eef0ff] text-[#2d2a85] border-[#d4d8ff] hover:bg-[#e1e4ff]')}">
                      ${isOpen ? icon('sun', 'inline-flex text-[#065f46]') : (isMid ? icon('clock', 'inline-flex text-[#92400e]') : icon('moon', 'inline-flex text-[#2d2a85]'))}
                      <span>${isOpen ? t('morningShift') : (isMid ? (t('midShift') || 'MID') : t('afternoonShift'))} (${t('toggleHint')})</span>
                    </button>
                  </div>
                  <select aria-label="Role ${label}" onchange="updateShift(${idx},'role',this.value)" class="mt-1.5 text-sm font-semibold text-[#1c1c1e] bg-[#f2f2f7] hover:bg-[#e7e9df] rounded-full px-3 py-1 border border-[#d1d1d6] cursor-pointer">
                    ${ROLES.map(r => `<option value="${r}" ${s.role === r ? 'selected' : ''}>${t('roles')[r] || r}${isKeyholder(r) ? ' • ' + t('keyholderTag') : ''}</option>`).join('')}
                  </select>
                </div>
              </div>

              <div class="flex items-center gap-2 ml-auto">
                <span class="hidden sm:inline text-xs font-semibold text-[#6c6c70] tabular-nums">${toHHMM(s.start)}–${toHHMM(s.end)}${ncCount > 0 ? ` • NC ${ncCount}` : ''}</span>
                <div class="mini-tile px-4 py-2 text-center">
                  <div class="text-xs font-bold text-[#6c6c70]">${t('workedActual')}</div>
                  <div class="text-base sm:text-lg font-bold text-[#1c1c1e] tabular-nums leading-tight">${paid.toFixed(1)} ${t('hrUnit')}</div>
                </div>
                <button type="button" onclick="toggleShiftCard(${idx})" aria-expanded="${!isCol}" aria-label="${isCol ? 'ขยาย' : 'พับ'} ${label}" class="min-h-[44px] min-w-[44px] rounded-full border border-[#e5e5ea] bg-[#f2f2f7] hover:bg-[#e7e9df] text-[#1c1c1e] flex items-center justify-center transition">
                  ${isCol ? icon('chevDown', 'inline-flex') : icon('chevUp', 'inline-flex')}
                </button>
                <button type="button" onclick="removeShift(${idx})" aria-label="${t('removePerson')} ${label}" class="px-4 py-2 min-h-[44px] rounded-full border border-[#e5e5ea] bg-[#f2f2f7] hover:bg-[#fce9ec] hover:border-[#f8c6ce] hover:text-[#9f1239] text-[#1c1c1e] text-sm font-bold transition">
                  ${t('removePerson')}
                </button>
              </div>
            </div>

            <div class="${isCol ? 'hidden' : ''} mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label class="block">
                <span class="text-xs font-bold text-zinc-600">${t('timeIn')}</span>
                <select aria-label="${t('timeIn')} ${label}" onchange="updateShift(${idx},'start',Number(this.value))" class="easy-input mt-1 w-full px-3 rounded-md font-medium tabular-nums">${buildTimeOpts(s.start)}</select>
              </label>
              <label class="block">
                <span class="text-xs font-bold text-zinc-600">${t('timeOut')}</span>
                <select aria-label="${t('timeOut')} ${label}" onchange="updateShift(${idx},'end',Number(this.value))" class="easy-input mt-1 w-full px-3 rounded-md font-medium tabular-nums">${buildTimeOpts(s.end)}</select>
              </label>
              <label class="block">
                <span class="text-xs font-bold text-zinc-600">${t('timeBreak')}</span>
                <select aria-label="${t('timeBreak')} ${label}" onchange="updateShift(${idx},'breakStart',this.value===''?null:Number(this.value))" class="easy-input mt-1 w-full px-3 rounded-md font-medium tabular-nums">${buildTimeOpts(s.breakStart, true, s.start, Math.max(s.start, s.end - 60))}</select>
              </label>
            </div>

            <div class="${isCol ? 'hidden' : ''} mt-4 pt-3 border-t border-[#e5e5ea] flex flex-wrap items-center gap-2">
              <span class="text-xs font-bold text-zinc-700">${t('ncSection')}</span>
              ${ncItems}
              <button type="button" onclick="addNcBlock(${idx})" class="px-4 py-1.5 min-h-[44px] rounded-full border border-dashed border-[#d9b45b] bg-[#fdf3dc] hover:bg-[#f9e7be] text-[#92400e] text-xs sm:text-sm font-bold transition">${t('addNcBtn')}</button>
            </div>
          </article>
        `;
      }).join('');
    }

    function renderDailyMetrics() {
      const c = state.config, res = evaluateSchedule();
      updateNavBadges(res);

      const diffAbs = Math.abs(res.vtiHrs).toFixed(1);
      const summaryBox = document.getElementById('easy-summary-box');
      const summaryText = document.getElementById('easy-summary-text');
      if (res.vtiStatus === 'green') {
        summaryBox.className = 'rounded-2xl border border-emerald-200 bg-emerald-50/60 px-4 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3';
        summaryText.innerHTML = `<span class="inline-flex items-center gap-2">${icon('check', 'text-emerald-700 inline-flex')}<span>${currentLang === 'en' ? `Great! Scheduled floor hours (<strong>${res.floorHrs.toFixed(1)}h</strong>) match target (<strong>${res.targetC.toFixed(1)}h</strong>).` : `ยอดเยี่ยม! ชั่วโมงหน้าร้านวันนี้ <strong>${res.floorHrs.toFixed(1)} ชม.</strong> พอดีกับเป้าหมาย <strong>${res.targetC.toFixed(1)} ชม.</strong>`}</span></span>`;
      } else if (res.vtiHrs > 0) {
        summaryBox.className = 'rounded-2xl border border-amber-200 bg-amber-50/60 px-4 py-2.5 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3';
        summaryText.innerHTML = `<span class="inline-flex items-center gap-2">${icon('alert', 'text-amber-700 inline-flex')}<span>${currentLang === 'en' ? `Scheduled floor hours: <strong>${res.floorHrs.toFixed(1)}h</strong> (<span class="text-zinc-900">${diffAbs}h over target</span>). Click the button on the right to balance.` : `วันนี้จัดคนหน้าร้านไว้ <strong>${res.floorHrs.toFixed(1)} ชม.</strong> ซึ่ง<span class="text-zinc-900">เกินเป้าอยู่ ${diffAbs} ชม.</span> กดปุ่มขวาเพื่อปรับให้พอดีได้ครับ`}</span></span>`;
      } else {
        summaryBox.className = 'rounded-2xl border border-[#f8c6ce] bg-[#fce9ec]/85 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-4';
        summaryText.innerHTML = `<span class="inline-flex items-center gap-2">${icon('xCircle', 'text-red-700 inline-flex')}<span>${currentLang === 'en' ? `Scheduled floor hours: <strong>${res.floorHrs.toFixed(1)}h</strong> (<span class="text-zinc-900">${diffAbs}h short of target</span>). Add a shift or reduce NC blocks.` : `วันนี้จัดคนหน้าร้านไว้ <strong>${res.floorHrs.toFixed(1)} ชม.</strong> ซึ่ง<span class="text-zinc-900">ขาดจากเป้าอยู่ ${diffAbs} ชม.</span> ลองเพิ่มพนักงานหรือลดงานหลังร้านครับ`}</span></span>`;
      }

      const tone = (st) => st === 'green'
        ? 'border-[#b9ebc6] bg-[#eaf9ee] text-[#1b7f37]'
        : (st === 'amber' ? 'border-[#ffdba8] bg-[#fff4e5] text-[#a84b00]'
        : (st === 'red' ? 'border-[#ffc7c4] bg-[#ffeceb] text-[#c81e1e]'
        : (st === 'indigo' ? 'border-[#c7dfff] bg-[#eef5ff] text-[#0055b3]'
        : (st === 'sky' ? 'border-[#e5e5ea] bg-white text-[#1c1c1e]'
        : (st === 'violet' ? 'border-[#e5e5ea] bg-white text-[#1c1c1e]'
        : 'border-[#e5e5ea] bg-white text-[#1c1c1e]')))));

      const ncOver = res.ncPct > c.ncBudgetPct;
      const ncBarPct = c.ncBudgetPct > 0 ? Math.min(100, Math.round((res.ncPct / c.ncBudgetPct) * 100)) : (res.ncPct > 0 ? 100 : 0);
      const kpis = [
        { label: t('kpiTarget'), val: `${res.targetC.toFixed(1)} ${t('hrUnit')}`, sub: currentLang === 'en' ? 'Target C.' : 'ชั่วโมงเป้าหมาย', st: 'indigo' },
        { label: t('kpiFloor'), val: `${res.floorHrs.toFixed(1)} ${t('hrUnit')}`, sub: `${t('kpiPaidSub')} ${res.totalPaidHrs.toFixed(1)} ${t('hrUnit')}`, st: 'sky' },
        { label: t('kpiIplh'), val: res.actualIplh.toFixed(2), sub: t('kpiIplhSub'), st: 'violet' },
        { label: t('kpiNc'), val: `${res.ncPct.toFixed(1)}%`, subHtml: `${ncOver ? icon('xCircle', 'inline-flex text-red-700') : icon('check', 'inline-flex text-emerald-700')} ${ncOver ? t('kpiOverBudget') : t('kpiWithinBudget')} ${c.ncBudgetPct.toFixed(1)}%`, st: ncOver ? 'red' : 'green', bar: ncBarPct },
        { label: t('kpiVti'), val: `${res.vtiPct > 0 ? '+' : ''}${res.vtiPct.toFixed(1)}%`, subHtml: res.vtiStatus === 'green' ? `${icon('check', 'inline-flex text-emerald-700')} ${t('kpiOnTarget')}` : `${res.vtiHrs > 0 ? `${t('kpiOver')} +${res.vtiHrs.toFixed(1)}` : `${t('kpiShort')} ${res.vtiHrs.toFixed(1)}`} ${t('hrUnit')}`, st: res.vtiStatus }
      ];
      document.getElementById('daily-kpi-grid').innerHTML = kpis.map((k, idx) => `
        <div class="kpi-card border px-3.5 py-2.5 sm:py-3 ${idx === 4 ? 'col-span-2 lg:col-span-1' : ''} ${tone(k.st)}">
          <div class="text-xs font-bold opacity-80">${k.label}</div>
          <div class="tabular-nums text-xl sm:text-2xl font-bold tracking-[-0.02em] mt-0.5 leading-tight">${k.val}</div>
          <div class="text-xs font-semibold opacity-90 mt-1.5 flex items-center gap-1">${k.subHtml || k.sub}</div>
          ${k.bar !== undefined ? `<div class="mt-2.5 h-2 rounded-full bg-black/10 overflow-hidden"><div class="h-full rounded-full ${ncOver ? 'bg-[#e11d48]' : 'bg-[#059669]'}" style="width:${k.bar}%"></div></div>` : ''}
        </div>
      `).join('');

      const banner = document.getElementById('validator-banner');
      if (res.violations.length === 0 && res.warnings.length === 0) {
        banner.className = 'rounded-[22px] border border-[#b8e8cf] bg-[#e3f6ec]/75 px-5 py-3.5 flex flex-wrap items-center justify-between gap-2';
        banner.innerHTML = `
          <div class="flex items-center gap-2.5 text-sm sm:text-base font-bold text-emerald-900">
            ${icon('check', 'text-emerald-700 inline-flex')}
            <span>${currentLang === 'en' ? `All checks passed! Keyholder covered, peak safe, floor ≥ ${c.minFloorCount} staff all day.` : `ตรวจผ่านครบ! มีผู้ถือกุญแจร้านครบ ช่วงคนเยอะปลอดภัย และหน้าร้านมี ≥ ${c.minFloorCount} คนตลอดวัน`}</span>
          </div>
        `;
      } else {
        const isErr = res.violations.length > 0;
        const count = res.violations.length + res.warnings.length;
        banner.className = `rounded-[22px] border px-5 py-3.5 ${isErr ? 'border-[#f8c6ce] bg-[#fce9ec]/75' : 'border-[#f5dfa8] bg-[#fdf3dc]/80'}`;
        const list = [...res.violations.map(v => `<li class="text-zinc-950 font-semibold">${escapeHtml(v)}</li>`), ...res.warnings.map(w => `<li class="text-zinc-950 font-semibold">${escapeHtml(w)}</li>`)].join('');
        banner.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 text-sm sm:text-base font-bold ${isErr ? 'text-red-900' : 'text-amber-900'}">
              ${isErr ? icon('xCircle', 'text-red-700 inline-flex') : icon('alert', 'text-amber-700 inline-flex')}
              <span>${isErr ? (currentLang === 'en' ? `Found ${res.violations.length} rule issue(s) to fix` : `พบจุดที่ต้องแก้ไข ${res.violations.length} เรื่อง`) : (currentLang === 'en' ? `${res.warnings.length} warning(s) to review` : `มีข้อแนะนำเพิ่มเติม ${res.warnings.length} เรื่อง`)}</span>
            </div>
            <button type="button" onclick="toggleBannerDetails()" class="px-4 py-1.5 min-h-[44px] rounded-full bg-white border border-[#d1d1d6] text-sm font-bold text-[#1c1c1e] hover:bg-[#f2f2f7] whitespace-nowrap">${bannerExpanded ? t('hideDetails') : `${t('showDetails')} (${count})`}</button>
          </div>
          ${(() => {
            const fixes = [];
            if (!state.shifts.some(s => s.type === 'OPEN' && isKeyholder(s.role))) fixes.push(`<button type="button" onclick="autoFixKeyholder('OPEN')" class="px-4 min-h-[44px] rounded-full border border-[#f5c2c9] bg-white hover:bg-[#fce9ec] text-[#9f1239] text-xs sm:text-sm font-bold">${currentLang === 'en' ? 'Set OPEN keyholder' : 'ตั้งผู้ถือกุญแจกะเช้า'}</button>`);
            if (!state.shifts.some(s => s.type === 'CLOSE' && isKeyholder(s.role))) fixes.push(`<button type="button" onclick="autoFixKeyholder('CLOSE')" class="px-4 min-h-[44px] rounded-full border border-[#f5c2c9] bg-white hover:bg-[#fce9ec] text-[#9f1239] text-xs sm:text-sm font-bold">${currentLang === 'en' ? 'Set CLOSE keyholder' : 'ตั้งผู้ถือกุญแจกะบ่าย'}</button>`);
            if (res.violations.some(v => v.includes('Peak'))) fixes.push(`<button type="button" onclick="autoFixPeakOverlaps()" class="px-4 min-h-[44px] rounded-full border border-[#ecd089] bg-white hover:bg-[#fdf3dc] text-[#92400e] text-xs sm:text-sm font-bold">${currentLang === 'en' ? 'Clear peak conflicts' : 'ขยับออกจากช่วงคนเยอะ'}</button>`);
            return fixes.length > 0 ? `<div class="flex flex-wrap gap-2 mt-3 no-print">${fixes.join('')}</div>` : '';
          })()}
          ${bannerExpanded ? `<ul class="list-disc pl-6 mt-3 text-sm space-y-1">${list}</ul>` : ''}
        `;
      }

      const cols = res.timeline.length;
      const tGrid = document.getElementById('coverage-timeline');
      tGrid.style.gridTemplateColumns = `repeat(${cols}, minmax(28px, 1fr))`;
      tGrid.style.minWidth = `${Math.max(680, cols * 30)}px`;
      tGrid.innerHTML = res.timeline.map(sl => {
        const blocks = [
          ...Array(sl.floor).fill(`<div class="h-6 rounded-md bg-[#1c1c1e] text-white text-[11px] font-bold flex items-center justify-center shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]">${t('floorCell')}</div>`),
          ...Array(sl.nc).fill(`<div class="h-6 rounded bg-amber-100 text-amber-900 border border-amber-400 text-[11px] font-bold flex items-center justify-center">${t('ncCell')}</div>`),
          ...Array(sl.brk).fill(`<div class="h-6 rounded bg-teal-50 text-teal-900 border border-dashed border-teal-500 text-[11px] font-bold flex items-center justify-center">${t('brkCell')}</div>`)
        ].join('');
        const flag = sl.t === c.peakStart ? `<div class="absolute -top-6 left-0 px-2 py-0.5 rounded-md bg-amber-50 border border-amber-300 text-[11px] font-bold text-amber-900 whitespace-nowrap">${t('peakWord')} ${toHHMM(c.peakStart)}–${toHHMM(c.peakEnd)}</div>` : '';
        return `
          <div class="relative flex flex-col items-center gap-1 p-1 rounded-md border ${sl.isViolation ? 'border-red-500 bg-red-50/60' : 'border-transparent'} ${sl.isPeak && !sl.isViolation ? 'bg-amber-50/60' : ''} ${sl.isOp ? '' : 'opacity-60'}" title="${sl.label} • ${t('floorCell')} ${sl.floor} | ${t('ncCell')} ${sl.nc} | ${t('brkCell')} ${sl.brk}">
            ${flag}
            <div class="h-32 w-full flex flex-col-reverse gap-0.5 justify-start">${blocks}</div>
            <div class="tabular-nums text-xs font-bold ${sl.isViolation ? 'text-red-700' : 'text-zinc-900'}">${sl.floor}</div>
            <div class="tabular-nums text-[11px] font-semibold text-zinc-600">${sl.label.endsWith(':00') ? sl.label.slice(0,2) : ''}</div>
          </div>
        `;
      }).join('');

      const gGrid = document.getElementById('shift-gantt');
      gGrid.style.gridTemplateColumns = `128px repeat(${cols}, minmax(26px, 1fr))`;
      gGrid.style.minWidth = `${128 + cols * 28}px`;
      let oN = 0, mN = 0, cN = 0;
      const gHead = `<div class="text-xs font-bold text-[#6c6c70] h-7 flex items-center">${t('empCol')}</div>` + res.timeline.map(sl => `<div class="tabular-nums text-[11px] font-bold h-7 flex items-center justify-center rounded-md ${sl.isPeak ? 'bg-[#fdf3dc] text-[#92400e] border border-[#f5dfa8]' : 'text-[#6c6c70]'}" title="${sl.label}${sl.isPeak ? ' • ' + t('peakWord') : ''}">${sl.label.endsWith(':00') ? sl.label.slice(0,2) : ''}</div>`).join('');
      const gRows = getOrderedShifts().map(({ s }) => {
        const name = s.type === 'OPEN' ? `${t('morningShift')} #${++oN}` : (s.type === 'MID' ? `${t('midShift') || 'MID'} #${++mN}` : `${t('afternoonShift')} #${++cN}`);
        const cells = res.timeline.map(sl => {
          let cls = sl.isPeak ? 'bg-amber-50/70 text-transparent' : 'bg-zinc-100/80 text-transparent', txt = '';
          if (sl.t >= s.start && sl.t < s.end) {
            if (s.breakStart !== null && sl.t >= s.breakStart && sl.t < s.breakStart + 60) { cls = 'bg-teal-50 text-teal-900 border border-dashed border-teal-500'; txt = t('brkCell'); }
            else if (isInNc(s, sl.t)) { cls = 'bg-amber-100 text-amber-900 border border-amber-400'; txt = t('ncCell'); }
            else { cls = s.type === 'OPEN' ? 'bg-[#0f766e] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]' : (s.type === 'MID' ? 'bg-[#b45309] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]' : 'bg-[#3730a3] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]'); txt = t('floorCell'); }
          }
          return `<div class="h-7 rounded text-[11px] font-bold flex items-center justify-center whitespace-nowrap overflow-hidden ${cls}" title="${name} ${sl.label}${sl.isPeak ? ' (' + t('peakWord') + ')' : ''}">${txt}</div>`;
        }).join('');
        return `<div class="text-xs sm:text-sm font-bold text-zinc-800 truncate pr-2 flex items-center gap-1.5"><span class="w-1.5 h-4 rounded-full shrink-0 ${s.type === 'OPEN' ? 'bg-[#0f766e]' : (s.type === 'MID' ? 'bg-[#b45309]' : 'bg-[#3730a3]')}"></span><span class="truncate">${name}</span> <span class="text-xs font-semibold text-zinc-500 shrink-0">${s.role}</span></div>${cells}`;
      }).join('');
      gGrid.innerHTML = gHead + gRows;

      const sStats = document.getElementById('sticky-coverage-stats');
      if (sStats) {
        const vtiCls = res.vtiStatus === 'green' ? 'text-emerald-700' : (res.vtiHrs > 0 ? 'text-amber-800' : 'text-red-700');
        const ncCls = ncOver ? 'text-red-700' : 'text-emerald-700';
        const issueHtml = res.violations.length > 0
          ? `<span class="text-red-700 inline-flex items-center gap-1">${icon('xCircle', 'inline-flex')} ${res.violations.length} ${currentLang === 'en' ? 'issue(s)' : 'จุดต้องแก้'}</span>`
          : `<span class="text-emerald-700 inline-flex items-center gap-1">${icon('check', 'inline-flex')} ${currentLang === 'en' ? 'All OK' : 'ผ่านครบ'}</span>`;
        sStats.innerHTML = `<span>${currentLang === 'en' ? 'Floor' : 'หน้าร้าน'} <strong>${res.floorHrs.toFixed(1)}</strong> / ${res.targetC.toFixed(1)} ${t('hrUnit')}</span><span class="${vtiCls}">VTI ${res.vtiPct > 0 ? '+' : ''}${res.vtiPct.toFixed(1)}%</span><span class="${ncCls}">NC ${res.ncPct.toFixed(1)}%</span>${issueHtml}`;
      }
    }

    // =========================================================================
    // WEEKLY ROSTER & SCENARIOS
    // =========================================================================
    function renderScenarioOptions() {
      const sel = document.getElementById('scenario-select');
      const names = Object.keys(state.scenarios || {});
      if (!names.includes(selectedScenarioName)) selectedScenarioName = names[0] || '';
      sel.innerHTML = names.length
        ? names.map(n => `<option value="${escapeHtml(n)}" ${n === selectedScenarioName ? 'selected' : ''}>${escapeHtml(n)}</option>`).join('')
        : `<option value="">-- ${currentLang === 'en' ? 'No saved plans' : 'ยังไม่มีแผนที่บันทึกไว้'} --</option>`;
    }

    function saveScenario() {
      const name = document.getElementById('scenario-name').value.trim();
      if (!name) return showToast(currentLang === 'en' ? 'Please enter a plan name first' : 'กรุณาตั้งชื่อแผนก่อนกดบันทึกครับ');
      const write = () => {
        state.scenarios[name] = { employees: clone(state.employees), weeklyRoster: clone(state.weeklyRoster), weeklyUnavailable: clone(state.weeklyUnavailable || {}), dailyForecast: clone(state.dailyForecast), ncBudgetPct: state.config.ncBudgetPct };
        selectedScenarioName = name; document.getElementById('scenario-name').value = '';
        saveState(); renderScenarioOptions(); showToast(currentLang === 'en' ? `Saved "${name}"` : `บันทึกแผน "${name}" แล้ว`);
      };
      if (Object.prototype.hasOwnProperty.call(state.scenarios, name)) openConfirmModal(currentLang === 'en' ? 'Overwrite plan?' : 'บันทึกทับแผนเดิม?', currentLang === 'en' ? `Plan "${name}" already exists. Overwrite it?` : `พบแผนชื่อ "${name}" อยู่แล้ว ต้องการบันทึกทับเลยไหมครับ?`, write);
      else write();
    }

    function loadScenario() {
      const name = document.getElementById('scenario-select').value, sc = state.scenarios[name];
      if (!sc) return showToast(currentLang === 'en' ? 'Plan not found' : 'ไม่พบแผนที่เลือกครับ');
      selectedScenarioName = name;
      state.employees = clone(sc.employees); state.weeklyRoster = clone(sc.weeklyRoster);
      state.weeklyUnavailable = clone(sc.weeklyUnavailable || {});
      state.dailyForecast = clone(sc.dailyForecast); state.config.ncBudgetPct = sc.ncBudgetPct ?? state.config.ncBudgetPct;
      state = normalizeState(state); saveState(); syncInputs(); renderAll(); showToast(currentLang === 'en' ? `Loaded "${name}"` : `เปิดแผน "${name}" แล้ว`);
    }

    function requestDeleteScenario() {
      const name = document.getElementById('scenario-select').value;
      if (!state.scenarios[name]) return showToast(currentLang === 'en' ? 'No plan selected' : 'ไม่พบแผนที่จะลบครับ');
      openConfirmModal(currentLang === 'en' ? 'Delete plan?' : 'ยืนยันลบแผน', currentLang === 'en' ? `Delete "${name}"? This cannot be undone.` : `ต้องการลบแผน "${name}" หรือไม่? ลบแล้วกู้คืนไม่ได้นะครับ`, () => {
        delete state.scenarios[name]; if (selectedScenarioName === name) selectedScenarioName = '';
        saveState(); renderScenarioOptions(); showToast(currentLang === 'en' ? `Deleted "${name}"` : `ลบแผน "${name}" แล้ว`);
      });
    }

    function addEmployee() {
      const id = 'emp-' + Date.now();
      state.employees.push({ id, name: `${currentLang === 'en' ? 'Staff' : 'พนักงานใหม่'} ${state.employees.length + 1}`, role: 'HL', maxWeeklyHrs: 40 });
      state.weeklyRoster[id] = ['OFF', 'OFF', 'OFF', 'OFF', 'OFF', 'OFF', 'OFF'];
      saveState(); renderWeekly(); updateNavBadges(evaluateSchedule()); showToast(currentLang === 'en' ? 'Staff added' : 'เพิ่มรายชื่อพนักงานแล้ว');
    }

    function removeEmployee(idx) {
      if (state.employees.length <= 1) return showToast(currentLang === 'en' ? 'At least 1 staff member is required' : 'ต้องมีพนักงานอย่างน้อย 1 คนครับ');
      pushUndoSnapshot();
      const [removed] = state.employees.splice(idx, 1); delete state.weeklyRoster[removed.id];
      saveState(); renderWeekly(); updateNavBadges(evaluateSchedule()); showToast(currentLang === 'en' ? `Removed ${removed.name}` : `ลบรายชื่อ ${removed.name} แล้ว`, currentLang === 'en' ? 'Undo' : 'ย้อนกลับ', undo);
    }

    function updateEmployee(idx, field, val) {
      if (!state.employees[idx]) return;
      state.employees[idx][field] = val; saveState(); renderWeekly(); updateNavBadges(evaluateSchedule());
    }

    
    // =========================================================================
    // PHASE 1 (v2.1.2): WEEKLY ROLE FILTER, KEYBOARD SHORTCUTS & MOBILE CARDS
    // =========================================================================
    let weeklyRoleFilter = 'ALL';
    let weeklyClipboardShift = null;
    let mobileWeeklyMode = 'daily'; // 'daily' | 'myshift'
    let mobileWeeklyDayIdx = 0;
    let myShiftEmpId = '';
    try { myShiftEmpId = localStorage.getItem('lst_my_shift_emp_v1') || ''; } catch (e) {}

    function setWeeklyRoleFilter(role) {
      weeklyRoleFilter = role || 'ALL';
      const wrap = document.getElementById('weekly-role-filters');
      if (wrap) {
        wrap.querySelectorAll('button[data-role-filter]').forEach(btn => {
          const active = btn.getAttribute('data-role-filter') === weeklyRoleFilter;
          btn.className = active
            ? 'px-3 min-h-[36px] rounded-full text-xs font-bold bg-[#1c1c1e] text-white transition'
            : 'px-3 min-h-[36px] rounded-full text-xs font-bold bg-[#f2f2f7] hover:bg-[#e5e5ea] text-[#1c1c1e] border border-[#d1d1d6] transition';
        });
      }
      renderWeekly();
    }

    function focusWeeklyCell(vRow, col) {
      const target = document.querySelector(`#weekly-table select[data-wrow="${vRow}"][data-wcol="${col}"]`);
      if (target) target.focus();
    }

    function handleWeeklyCellKey(e, empId, dayIdx, vRow) {
      const key = e.key;
      const isMod = e.ctrlKey || e.metaKey;
      const maxRow = document.querySelectorAll('#weekly-table tbody tr').length - 1;

      if (key === 'ArrowRight') { e.preventDefault(); focusWeeklyCell(vRow, Math.min(6, dayIdx + 1)); return; }
      if (key === 'ArrowLeft')  { e.preventDefault(); focusWeeklyCell(vRow, Math.max(0, dayIdx - 1)); return; }
      if (key === 'ArrowDown')  { e.preventDefault(); focusWeeklyCell(Math.min(maxRow, vRow + 1), dayIdx); return; }
      if (key === 'ArrowUp')    { e.preventDefault(); focusWeeklyCell(Math.max(0, vRow - 1), dayIdx); return; }

      if (isMod && key.toLowerCase() === 'c') {
        e.preventDefault();
        weeklyClipboardShift = e.target.value;
        showToast(`คัดลอกกะ ${weeklyClipboardShift} แล้ว`);
        return;
      }
      if (isMod && key.toLowerCase() === 'v' && weeklyClipboardShift) {
        e.preventDefault();
        updateWeeklyCell(empId, dayIdx, weeklyClipboardShift);
        focusWeeklyCell(vRow, dayIdx);
        showToast(`วางกะ ${weeklyClipboardShift} แล้ว`);
        return;
      }

      const quickMap = { '1': 'OPEN', '2': 'MID', '3': 'CLOSE', '4': 'PART', '0': 'OFF', 'Backspace': 'OFF', 'Delete': 'OFF' };
      if (!isMod && quickMap[key]) {
        e.preventDefault();
        updateWeeklyCell(empId, dayIdx, quickMap[key]);
        focusWeeklyCell(vRow, dayIdx);
      }
    }

    function setMobileWeeklyMode(mode) {
      mobileWeeklyMode = mode === 'myshift' ? 'myshift' : 'daily';
      renderWeekly();
    }

    function setMobileWeeklyDay(dayIdx) {
      mobileWeeklyDayIdx = (dayIdx + 7) % 7;
      renderWeekly();
    }

    function setMyShiftEmp(empId) {
      myShiftEmpId = empId || '';
      try { localStorage.setItem('lst_my_shift_emp_v1', myShiftEmpId); } catch (e) {}
      renderWeekly();
    }

    let _mSwipeStartX = 0;
    function onMobileWeeklyTouchStart(e) {
      if (e.touches && e.touches.length === 1) _mSwipeStartX = e.touches[0].clientX;
    }
    function onMobileWeeklyTouchEnd(e) {
      if (mobileWeeklyMode !== 'daily' || !e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - _mSwipeStartX;
      if (Math.abs(dx) > 55) setMobileWeeklyDay(mobileWeeklyDayIdx + (dx < 0 ? 1 : -1));
    }

    function renderWeeklyMobile(dayStats, guardrails) {
      const container = document.getElementById('weekly-mobile-view');
      if (!container) return;

      if (!myShiftEmpId || !state.employees.some(e => e.id === myShiftEmpId)) {
        myShiftEmpId = state.employees[0] ? state.employees[0].id : '';
      }

      const modeBar = `
        <div class="grid grid-cols-2 gap-1.5 p-1 rounded-full bg-white border border-[#e5e5ea]">
          <button type="button" onclick="setMobileWeeklyMode('daily')" class="min-h-[44px] rounded-full text-xs font-bold transition ${mobileWeeklyMode === 'daily' ? 'bg-[#1c1c1e] text-white shadow-sm' : 'text-[#4e534a] hover:bg-[#f2f2f7]'}">รายวัน (Daily Cards)</button>
          <button type="button" onclick="setMobileWeeklyMode('myshift')" class="min-h-[44px] rounded-full text-xs font-bold transition ${mobileWeeklyMode === 'myshift' ? 'bg-[#1c1c1e] text-white shadow-sm' : 'text-[#4e534a] hover:bg-[#f2f2f7]'}">กะของฉัน (My Shift)</button>
        </div>
      `;

      const shiftStyle = (v) => v === 'OPEN' ? 'bg-[#0f766e] text-white border-[#0f766e]'
        : (v === 'MID' ? 'bg-[#b45309] text-white border-[#b45309]'
        : (v === 'CLOSE' ? 'bg-[#3730a3] text-white border-[#3730a3]'
        : (v === 'PART' ? 'bg-teal-50 text-teal-900 border-teal-400 border-dashed'
        : 'bg-zinc-100 text-zinc-600 border-zinc-300')));

      if (mobileWeeklyMode === 'myshift') {
        const emp = state.employees.find(e => e.id === myShiftEmpId) || state.employees[0];
        if (!emp) { container.innerHTML = modeBar; return; }
        const plan = state.weeklyRoster[emp.id] || ['OFF','OFF','OFF','OFF','OFF','OFF','OFF'];
        const totalHrs = plan.reduce((s, v) => s + getShiftHrsByType(v), 0);
        const workDays = plan.filter(v => v !== 'OFF').length;
        const over = totalHrs > emp.maxWeeklyHrs;

        const dayCards = WEEK_DAYS.map((_, dIdx) => {
          const v = plan[dIdx] || 'OFF';
          const barClr = v === 'OPEN' ? 'bg-[#0f766e]' : (v === 'MID' ? 'bg-[#b45309]' : (v === 'CLOSE' ? 'bg-[#3730a3]' : (v === 'PART' ? 'bg-teal-500' : 'bg-zinc-300')));
          return `
            <div class="rounded-2xl bg-white border border-[#e5e5ea] p-3 flex items-center justify-between gap-3">
              <div class="flex items-center gap-2.5 min-w-0">
                <span class="w-1.5 h-9 rounded-full shrink-0 ${barClr}"></span>
                <div>
                  <div class="text-sm font-bold text-[#1c1c1e]">${t('dayPrefix')}${dayName(dIdx)}</div>
                  <div class="text-xs text-[#6c6c70] tabular-nums">${getShiftHrsByType(v)} ${t('hrUnit')}</div>
                </div>
              </div>
              <select aria-label="${escapeHtml(emp.name)} ${dayName(dIdx)}" onchange="updateWeeklyCell('${escapeHtml(emp.id)}',${dIdx},this.value)" class="min-h-[44px] min-w-[132px] px-3 rounded-xl border text-xs font-bold ${shiftStyle(v)}">
                <option value="OPEN" ${v === 'OPEN' ? 'selected' : ''}>${t('optOpen')}</option>
                <option value="MID" ${v === 'MID' ? 'selected' : ''}>${t('optMid') || 'MID (8h)'}</option>
                <option value="CLOSE" ${v === 'CLOSE' ? 'selected' : ''}>${t('optClose')}</option>
                <option value="PART" ${v === 'PART' ? 'selected' : ''}>${t('optPart')}</option>
                <option value="OFF" ${v === 'OFF' ? 'selected' : ''}>${t('optOff')}</option>
              </select>
            </div>
          `;
        }).join('');

        container.innerHTML = `
          ${modeBar}
          <div class="rounded-2xl bg-white border border-[#e5e5ea] p-3.5 space-y-3">
            <label class="block">
              <span class="text-xs font-bold text-[#6c6c70]">เลือกชื่อพนักงาน</span>
              <select aria-label="Select employee for My Shift" onchange="setMyShiftEmp(this.value)" class="easy-input mt-1 w-full px-3 text-sm font-bold">
                ${state.employees.map(e => `<option value="${escapeHtml(e.id)}" ${e.id === emp.id ? 'selected' : ''}>${escapeHtml(e.name)} (${e.role})</option>`).join('')}
              </select>
            </label>
            <div class="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-[#e5e5ea] text-xs font-bold">
              <span class="px-2.5 py-1 rounded-full border ${ROLE_BADGE[emp.role] || ROLE_BADGE.HL}">${emp.role}</span>
              <span class="tabular-nums ${over ? 'text-[#9f1239]' : 'text-[#1c1c1e]'}">รวม ${totalHrs} / ${emp.maxWeeklyHrs} ${t('hrUnit')} • ทำงาน ${workDays} วัน</span>
            </div>
          </div>
          <div class="space-y-2">${dayCards}</div>
        `;
        return;
      }

      // Daily Cards mode (with swipe support)
      const ds = dayStats[mobileWeeklyDayIdx] || { headcount: 0, hasOpenKh: false, hasCloseKh: false };
      const khOk = ds.hasOpenKh && ds.hasCloseKh;
      const dayPills = WEEK_DAYS.map((_, dIdx) => {
        const s = dayStats[dIdx];
        const active = dIdx === mobileWeeklyDayIdx;
        const ok = s.hasOpenKh && s.hasCloseKh && s.headcount >= state.config.manpowerDaily;
        return `
          <button type="button" onclick="setMobileWeeklyDay(${dIdx})" class="min-h-[48px] rounded-xl border flex flex-col items-center justify-center gap-0.5 transition ${active ? 'bg-[#1c1c1e] text-white border-[#1c1c1e] shadow-sm' : 'bg-white text-[#1c1c1e] border-[#e5e5ea]'}">
            <span class="text-xs font-bold">${dayName(dIdx)}</span>
            <span class="text-[10px] font-bold tabular-nums flex items-center gap-1 ${active ? 'text-white/80' : 'text-[#6c6c70]'}">
              <span class="w-1.5 h-1.5 rounded-full ${ok ? 'bg-emerald-500' : 'bg-red-500'}"></span>${s.headcount}
            </span>
          </button>
        `;
      }).join('');

      const order = { OPEN: 0, MID: 1, CLOSE: 2, PART: 3, OFF: 4 };
      const sortedEmps = [...state.employees].sort((a, b) => {
        const va = (state.weeklyRoster[a.id] || [])[mobileWeeklyDayIdx] || 'OFF';
        const vb = (state.weeklyRoster[b.id] || [])[mobileWeeklyDayIdx] || 'OFF';
        return (order[va] ?? 9) - (order[vb] ?? 9);
      });

      const empCards = sortedEmps.map(emp => {
        const plan = state.weeklyRoster[emp.id] || ['OFF','OFF','OFF','OFF','OFF','OFF','OFF'];
        const v = plan[mobileWeeklyDayIdx] || 'OFF';
        const hrs = plan.reduce((s, c) => s + getShiftHrsByType(c), 0);
        const over = hrs > emp.maxWeeklyHrs;
        const cf = guardrails && guardrails.cellFlags ? guardrails.cellFlags[`${emp.id}:${mobileWeeklyDayIdx}`] : null;
        const warnTag = cf && cf.unavail ? '<span class="px-2 py-0.5 rounded-full bg-[#fce9ec] text-[#9f1239] text-[10px] font-bold">ชนวันลา</span>'
          : (cf && cf.rest ? '<span class="px-2 py-0.5 rounded-full bg-[#fdf3dc] text-[#92400e] text-[10px] font-bold">CLOSE→OPEN</span>' : '');
        return `
          <div class="rounded-2xl bg-white border ${cf && cf.unavail ? 'border-[#9f1239]' : (cf && cf.rest ? 'border-[#d97706]' : 'border-[#e5e5ea]')} p-3 flex items-center justify-between gap-2.5 ${v === 'OFF' ? 'opacity-75' : ''}">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="text-sm font-bold text-[#1c1c1e] truncate">${escapeHtml(emp.name)}</span>
                <span class="px-2 py-0.5 rounded-full border text-[10px] font-bold shrink-0 ${ROLE_BADGE[emp.role] || ROLE_BADGE.HL}">${emp.role}</span>
                ${warnTag}
              </div>
              <div class="text-xs mt-0.5 tabular-nums ${over ? 'text-[#9f1239] font-bold' : 'text-[#6c6c70]'}">สัปดาห์นี้ ${hrs} / ${emp.maxWeeklyHrs} ${t('hrUnit')}${over ? ' (OT)' : ''}</div>
            </div>
            <select aria-label="${escapeHtml(emp.name)} ${dayName(mobileWeeklyDayIdx)}" onchange="updateWeeklyCell('${escapeHtml(emp.id)}',${mobileWeeklyDayIdx},this.value)" class="min-h-[44px] min-w-[126px] px-2.5 rounded-xl border text-xs font-bold shrink-0 ${shiftStyle(v)}">
              <option value="OPEN" ${v === 'OPEN' ? 'selected' : ''}>${t('optOpen')}</option>
              <option value="MID" ${v === 'MID' ? 'selected' : ''}>${t('optMid') || 'MID (8h)'}</option>
              <option value="CLOSE" ${v === 'CLOSE' ? 'selected' : ''}>${t('optClose')}</option>
              <option value="PART" ${v === 'PART' ? 'selected' : ''}>${t('optPart')}</option>
              <option value="OFF" ${v === 'OFF' ? 'selected' : ''}>${t('optOff')}</option>
            </select>
          </div>
        `;
      }).join('');

      container.innerHTML = `
        ${modeBar}
        <div class="grid grid-cols-7 gap-1">${dayPills}</div>
        <div class="rounded-xl bg-white border border-[#e5e5ea] px-3 py-2 flex items-center justify-between gap-2 text-xs font-bold">
          <div class="flex items-center gap-2">
            <button type="button" aria-label="วันก่อนหน้า" onclick="setMobileWeeklyDay(${mobileWeeklyDayIdx - 1})" class="w-8 h-8 rounded-full bg-[#f2f2f7] text-[#1c1c1e] flex items-center justify-center">‹</button>
            <span class="text-sm text-[#1c1c1e]">${t('dayPrefix')}${dayName(mobileWeeklyDayIdx)} • ${ds.headcount} ${t('personUnit')}</span>
            <button type="button" aria-label="วันถัดไป" onclick="setMobileWeeklyDay(${mobileWeeklyDayIdx + 1})" class="w-8 h-8 rounded-full bg-[#f2f2f7] text-[#1c1c1e] flex items-center justify-center">›</button>
          </div>
          <span class="px-2.5 py-1 rounded-full ${khOk ? 'bg-[#e3f6ec] text-[#065f46]' : 'bg-[#fce9ec] text-[#9f1239]'}">${khOk ? 'Keyholder ครบ' : 'ขาด Keyholder'}</span>
        </div>
        <div class="space-y-2" ontouchstart="onMobileWeeklyTouchStart(event)" ontouchend="onMobileWeeklyTouchEnd(event)">${empCards}</div>
      `;
    }

    
    // =========================================================================
    // PHASE 2 (v2.1.2): LABOR RULE GUARDRAILS & STAFF AVAILABILITY
    // =========================================================================
    function getEmpUnavailable(empId) {
      if (!state.weeklyUnavailable || typeof state.weeklyUnavailable !== 'object') state.weeklyUnavailable = {};
      if (!Array.isArray(state.weeklyUnavailable[empId]) || state.weeklyUnavailable[empId].length !== 7) {
        state.weeklyUnavailable[empId] = [false, false, false, false, false, false, false];
      }
      return state.weeklyUnavailable[empId];
    }

    function toggleWeeklyUnavailable(empId, dayIdx) {
      pushUndoSnapshot();
      const arr = getEmpUnavailable(empId);
      arr[dayIdx] = !arr[dayIdx];
      saveState();
      renderWeekly();
      showToast(arr[dayIdx] ? `ทำเครื่องหมายลา/ไม่สะดวก (${dayName(dayIdx)})` : `ยกเลิกวันลา/ไม่สะดวก (${dayName(dayIdx)})`, 'ย้อนกลับ', undo);
    }

    function autoFixUnavailableClashes() {
      const g = evaluateWeeklyGuardrails();
      if (!g.unavailClashes.length) return;
      pushUndoSnapshot();
      g.unavailClashes.forEach(c => {
        if (state.weeklyRoster[c.empId]) state.weeklyRoster[c.empId][c.dayIdx] = 'OFF';
      });
      saveState();
      renderWeekly();
      renderForecast();
      updateNavBadges(evaluateSchedule());
      showToast(`เปลี่ยนกะที่ชนวันลาเป็น OFF แล้ว ${g.unavailClashes.length} ช่อง`, 'ย้อนกลับ', undo);
    }

    function evaluateWeeklyGuardrails() {
      const restIssues = [];
      const noOffIssues = [];
      const unavailClashes = [];
      const cellFlags = {}; // key: `${empId}:${dayIdx}` -> { rest: bool, unavail: bool }

      const markCell = (empId, dayIdx, kind) => {
        const k = `${empId}:${dayIdx}`;
        if (!cellFlags[k]) cellFlags[k] = { rest: false, unavail: false };
        cellFlags[k][kind] = true;
      };

      state.employees.forEach(emp => {
        const plan = state.weeklyRoster[emp.id] || ['OFF', 'OFF', 'OFF', 'OFF', 'OFF', 'OFF', 'OFF'];
        const unavail = getEmpUnavailable(emp.id);

        // 1. Weekly Day-Off Check (0 OFF in 7 days)
        const offDays = plan.filter(v => v === 'OFF').length;
        if (offDays === 0) {
          noOffIssues.push({ empId: emp.id, name: emp.name, role: emp.role });
        }

        for (let d = 0; d < 7; d++) {
          const cur = plan[d] || 'OFF';
          // 2. Rest Period Check: CLOSE on day d followed by OPEN on day d+1
          if (d < 6 && cur === 'CLOSE' && plan[d + 1] === 'OPEN') {
            restIssues.push({ empId: emp.id, name: emp.name, fromDay: d, toDay: d + 1 });
            markCell(emp.id, d + 1, 'rest');
          }
          // 3. Availability / Leave Clash: working shift on unavailable day
          if (unavail[d] && cur !== 'OFF') {
            unavailClashes.push({ empId: emp.id, name: emp.name, dayIdx: d, shift: cur });
            markCell(emp.id, d, 'unavail');
          }
        }
      });

      return {
        restIssues,
        noOffIssues,
        unavailClashes,
        cellFlags,
        totalIssues: restIssues.length + noOffIssues.length + unavailClashes.length
      };
    }

    function renderWeeklyGuardrailsAndAvailability(guardrails) {
      // 1. Guardrails Banner
      const banner = document.getElementById('weekly-guardrails-banner');
      if (banner) {
        if (guardrails.totalIssues === 0) {
          banner.className = 'rounded-2xl border border-[#b8e8cf] bg-[#e3f6ec] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#065f46] flex flex-wrap items-center justify-between gap-2';
          banner.innerHTML = `
            <span class="flex items-center gap-2">${icon('checkSm', 'inline-flex text-[#065f46]')} ผ่านกติกาแรงงานรายสัปดาห์ครบ (Rest Period, วันหยุดประจำสัปดาห์, วันลา/ไม่สะดวก)</span>
          `;
        } else {
          const items = [];
          guardrails.unavailClashes.forEach(c => items.push(`<li class="text-[#9f1239]"><strong>ชนวันลา/ไม่สะดวก:</strong> ${escapeHtml(c.name)} วัน${dayName(c.dayIdx)} (จัด ${c.shift})</li>`));
          guardrails.restIssues.forEach(r => items.push(`<li class="text-[#92400e]"><strong>พักระหว่างกะน้อย (CLOSE → OPEN):</strong> ${escapeHtml(r.name)} คืนวัน${dayName(r.fromDay)} ต่อเช้าวัน${dayName(r.toDay)}</li>`));
          guardrails.noOffIssues.forEach(n => items.push(`<li class="text-[#92400e]"><strong>ไม่มีวันหยุดประจำสัปดาห์ (0 OFF):</strong> ${escapeHtml(n.name)} ทำงานครบ 7 วัน</li>`));
          banner.className = 'rounded-2xl border border-[#f4d898] bg-[#fdf3dc] px-4 py-3 text-xs sm:text-sm space-y-2';
          banner.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="font-bold text-[#92400e] flex items-center gap-1.5">${icon('alert', 'inline-flex text-[#92400e]')} พบข้อควรระวังกติกาแรงงาน ${guardrails.totalIssues} รายการ</div>
              ${guardrails.unavailClashes.length ? `<button type="button" onclick="autoFixUnavailableClashes()" class="px-3.5 min-h-[38px] rounded-full bg-[#9f1239] hover:bg-[#881337] text-white text-xs font-bold">แก้ชนวันลาเป็น OFF (${guardrails.unavailClashes.length})</button>` : ''}
            </div>
            <ul class="list-disc pl-5 space-y-0.5 text-xs">${items.join('')}</ul>
          `;
        }
      }

      // 2. Staff Availability Grid
      const grid = document.getElementById('weekly-availability-grid');
      const badge = document.getElementById('weekly-unavail-count');
      let totalMarked = 0;
      state.employees.forEach(e => { totalMarked += getEmpUnavailable(e.id).filter(Boolean).length; });
      if (badge) {
        badge.textContent = `${totalMarked} วันที่ระบุลา`;
        badge.className = totalMarked > 0
          ? 'px-2.5 py-0.5 rounded-full bg-[#fce9ec] text-[#9f1239] text-xs font-bold'
          : 'px-2.5 py-0.5 rounded-full bg-[#f2f2f7] text-[#6c6c70] text-xs font-bold';
      }
      if (grid) {
        grid.innerHTML = state.employees.map(emp => {
          const unavail = getEmpUnavailable(emp.id);
          const plan = state.weeklyRoster[emp.id] || [];
          const pills = WEEK_DAYS.map((_, dIdx) => {
            const isU = Boolean(unavail[dIdx]);
            const clash = isU && (plan[dIdx] && plan[dIdx] !== 'OFF');
            const cls = clash
              ? 'bg-[#9f1239] text-white border-[#9f1239]'
              : (isU ? 'bg-[#fce9ec] text-[#9f1239] border-[#f5c2c9]' : 'bg-[#f2f2f7] hover:bg-[#e5e5ea] text-[#4e534a] border-[#d1d1d6]');
            return `<button type="button" onclick="toggleWeeklyUnavailable('${escapeHtml(emp.id)}',${dIdx})" aria-pressed="${isU}" title="${isU ? 'ลา/ไม่สะดวก (กดเพื่อยกเลิก)' : 'กดเพื่อระบุวันลา/ไม่สะดวก'}" class="min-h-[40px] rounded-xl border text-xs font-bold transition ${cls}">${dayName(dIdx)}${isU ? ' ×' : ''}</button>`;
          }).join('');
          return `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2.5 border-b border-[#e5e5ea] last:border-b-0 last:pb-0">
              <div class="flex items-center gap-2 min-w-[160px]">
                <span class="text-xs sm:text-sm font-bold text-[#1c1c1e] truncate">${escapeHtml(emp.name)}</span>
                <span class="px-2 py-0.5 rounded-full border text-[10px] font-bold ${ROLE_BADGE[emp.role] || ROLE_BADGE.HL}">${emp.role}</span>
              </div>
              <div class="grid grid-cols-7 gap-1.5 flex-1 max-w-lg">${pills}</div>
            </div>
          `;
        }).join('');
      }
    }

    function updateWeeklyCell(empId, dayIdx, val) {
      if (!state.weeklyRoster[empId]) state.weeklyRoster[empId] = ['OFF', 'OFF', 'OFF', 'OFF', 'OFF', 'OFF', 'OFF'];
      state.weeklyRoster[empId][dayIdx] = val; saveState(); renderWeekly(); renderForecast(); updateNavBadges(evaluateSchedule());
    }

    
    // =========================================================================
    // PHASE 3 (v2.1.2): LOCK SHIFT, AI BADGE & LIVE ANALYTICS DASHBOARD
    // =========================================================================
    function toggleShiftLock(idx) {
      const s = state.shifts[idx]; if (!s) return;
      pushUndoSnapshot();
      s.locked = !s.locked;
      saveState(); renderAll();
      showToast(s.locked ? 'ล็อกกะนี้แล้ว (Optimizer จะไม่แก้กะนี้)' : 'ปลดล็อกกะนี้แล้ว', 'ย้อนกลับ', undo);
    }

    let _dashCharts = {};
    let _dashSortCol = 'scheduledHrs';
    let _dashSortDir = 'desc';

    function sortDashboardTable(col) {
      if (_dashSortCol === col) _dashSortDir = _dashSortDir === 'asc' ? 'desc' : 'asc';
      else { _dashSortCol = col; _dashSortDir = 'desc'; }
      renderDashboard();
    }

    function renderDashboard() {
      const kpiEl = document.getElementById('dash-kpi-grid');
      const tblEl = document.getElementById('dash-staff-table');
      if (!kpiEl || !tblEl) return;

      const period = (document.getElementById('dash-filter-days') || {}).value || 'all';
      const shiftFilter = (document.getElementById('dash-filter-shift') || {}).value || 'all';
      const roleFilter = (document.getElementById('dash-filter-role') || {}).value || 'all';

      const dayIdx = period === 'weekday' ? [0,1,2,3,4] : (period === 'weekend' ? [5,6] : [0,1,2,3,4,5,6]);
      const emps = state.employees.filter(e => roleFilter === 'all' || e.role === roleFilter);
      const dailyByType = {
        OPEN: dayIdx.map(() => 0), MID: dayIdx.map(() => 0),
        CLOSE: dayIdx.map(() => 0), PART: dayIdx.map(() => 0)
      };

      let totalHrs = 0, totalShifts = 0, khShifts = 0;
      const rows = emps.map(emp => {
        const plan = state.weeklyRoster[emp.id] || [];
        const counts = { OPEN: 0, MID: 0, CLOSE: 0, PART: 0 };
        let scheduledHrs = 0;
        dayIdx.forEach((d, pos) => {
          const code = plan[d] || 'OFF';
          if (code === 'OFF') return;
          if (shiftFilter !== 'all' && code !== shiftFilter) return;
          const h = getShiftHrsByType(code);
          if (counts[code] !== undefined) counts[code]++;
          if (dailyByType[code]) dailyByType[code][pos] += h;
          scheduledHrs += h;
          totalHrs += h;
          totalShifts++;
          if (isKeyholder(emp.role)) khShifts++;
        });
        const scaledMax = Math.round(emp.maxWeeklyHrs * (dayIdx.length / 7));
        const utilPct = scaledMax > 0 ? Math.round((scheduledHrs / scaledMax) * 100) : 0;
        const status = utilPct > 100 ? 'Over' : (utilPct < 60 && shiftFilter === 'all' ? 'Under' : 'OK');
        return { name: emp.name, role: emp.role, counts, scheduledHrs, maxHrs: scaledMax, utilPct, status };
      });

      const targetArr = dayIdx.map(d => (state.dailyForecast[d] && state.dailyForecast[d].targetC) || 0);
      const totalTarget = targetArr.reduce((a, b) => a + b, 0);
      const vtiPct = totalTarget > 0 ? ((totalHrs - totalTarget) / totalTarget) * 100 : 0;
      const dailyRes = evaluateSchedule();
      const ncPct = dailyRes.ncPct || 0;
      const tol = state.config.vtiTolerance || 3;
      const ncBud = state.config.ncBudgetPct || 12;

      kpiEl.innerHTML = `
        <div class="card kpi-card p-4"><div class="text-xs font-bold text-[#6c6c70]">Total Scheduled Hours</div><div class="text-2xl font-extrabold text-[#1c1c1e] tabular-nums mt-1">${totalHrs.toFixed(0)}h</div><div class="text-xs font-semibold text-[#6c6c70] mt-1">vs Target C. ${totalTarget.toFixed(1)}h</div></div>
        <div class="card kpi-card p-4"><div class="text-xs font-bold text-[#6c6c70]">Average VTI%</div><div class="text-2xl font-extrabold tabular-nums mt-1 ${Math.abs(vtiPct) <= tol ? 'text-[#065f46]' : 'text-[#92400e]'}">${vtiPct > 0 ? '+' : ''}${vtiPct.toFixed(1)}%</div><div class="text-xs font-semibold text-[#6c6c70] mt-1">Tolerance ±${tol.toFixed(1)}%</div></div>
        <div class="card kpi-card p-4"><div class="text-xs font-bold text-[#6c6c70]">Active Shifts</div><div class="text-2xl font-extrabold text-[#1c1c1e] tabular-nums mt-1">${totalShifts}</div><div class="text-xs font-semibold text-[#6c6c70] mt-1">${khShifts} keyholder shifts</div></div>
        <div class="card kpi-card p-4"><div class="text-xs font-bold text-[#6c6c70]">Daily NC% Share</div><div class="text-2xl font-extrabold tabular-nums mt-1 ${ncPct <= ncBud ? 'text-[#065f46]' : 'text-[#9f1239]'}">${ncPct.toFixed(1)}%</div><div class="text-xs font-semibold text-[#6c6c70] mt-1">Budget ≤ ${ncBud.toFixed(1)}%</div></div>
      `;

      // Render Chart.js graphs when Chart global is loaded & canvas exists
      if (typeof Chart === 'function') {
        const labels = dayIdx.map(d => dayName(d));
        const sumArr = arr => arr.reduce((a, b) => a + b, 0);
        const destroyIf = (k) => { if (_dashCharts[k]) { _dashCharts[k].destroy(); delete _dashCharts[k]; } };

        const c1 = document.getElementById('dash-chart-daily');
        if (c1 && typeof c1.getContext === 'function') {
          destroyIf('daily');
          _dashCharts.daily = new Chart(c1.getContext('2d'), {
            type: 'bar',
            data: {
              labels,
              datasets: [
                { label: 'OPEN', data: dailyByType.OPEN, backgroundColor: '#0f766e', stack: 'h', borderRadius: 4 },
                { label: 'MID', data: dailyByType.MID, backgroundColor: '#b45309', stack: 'h', borderRadius: 4 },
                { label: 'CLOSE', data: dailyByType.CLOSE, backgroundColor: '#3730a3', stack: 'h', borderRadius: 4 },
                { label: 'PART', data: dailyByType.PART, backgroundColor: '#64748b', stack: 'h', borderRadius: 4 },
                { label: 'Target C.', data: targetArr, type: 'line', borderColor: '#1c1c1e', borderWidth: 2, borderDash: [5,4], pointRadius: 3.5, pointBackgroundColor: '#fff', tension: 0.25 }
              ]
            },
            options: { responsive: true, maintainAspectRatio: false, animation: false, scales: { x: { stacked: true, grid: { display: false } }, y: { stacked: true, beginAtZero: true } } }
          });
        }

        const c2 = document.getElementById('dash-chart-mix');
        if (c2 && typeof c2.getContext === 'function') {
          destroyIf('mix');
          _dashCharts.mix = new Chart(c2.getContext('2d'), {
            type: 'doughnut',
            data: {
              labels: ['OPEN', 'MID', 'CLOSE', 'PART'],
              datasets: [{ data: [sumArr(dailyByType.OPEN), sumArr(dailyByType.MID), sumArr(dailyByType.CLOSE), sumArr(dailyByType.PART)], backgroundColor: ['#0f766e', '#b45309', '#3730a3', '#64748b'], borderColor: '#fff', borderWidth: 2 }]
            },
            options: { responsive: true, maintainAspectRatio: false, animation: false, cutout: '60%', plugins: { legend: { position: 'right' } } }
          });
        }

        const c3 = document.getElementById('dash-chart-staff');
        if (c3 && typeof c3.getContext === 'function') {
          destroyIf('staff');
          _dashCharts.staff = new Chart(c3.getContext('2d'), {
            type: 'bar',
            data: {
              labels: rows.map(r => `${r.name} (${r.role})`),
              datasets: [
                { label: 'Scheduled Hours', data: rows.map(r => r.scheduledHrs), backgroundColor: '#1c1c1e', borderRadius: 5 },
                { label: 'Max Limit', data: rows.map(r => r.maxHrs), backgroundColor: '#d1d1d6', borderRadius: 5 }
              ]
            },
            options: { responsive: true, maintainAspectRatio: false, animation: false, indexAxis: 'y', scales: { x: { beginAtZero: true }, y: { grid: { display: false } } } }
          });
        }
      }

      // Sortable Staff Breakdown Table
      const sorted = [...rows].sort((a, b) => {
        const av = a[_dashSortCol], bv = b[_dashSortCol];
        if (typeof av === 'string') return _dashSortDir === 'asc' ? av.localeCompare(bv) : bv.localeCompare(av);
        return _dashSortDir === 'asc' ? av - bv : bv - av;
      });
      const arrIcon = col => _dashSortCol === col ? (_dashSortDir === 'asc' ? ' ▲' : ' ▼') : '';
      const chipClr = { OPEN: 'bg-[#0f766e]', MID: 'bg-[#b45309]', CLOSE: 'bg-[#3730a3]', PART: 'bg-[#64748b]' };
      tblEl.innerHTML = `
        <table class="w-full min-w-[680px] border-collapse text-xs sm:text-sm">
          <thead>
            <tr class="bg-[#ffffff] border-b border-[#e5e5ea] text-left text-[#6c6c70] text-xs font-bold">
              <th class="p-2.5 cursor-pointer" onclick="sortDashboardTable('name')">Staff${arrIcon('name')}</th>
              <th class="p-2.5 cursor-pointer" onclick="sortDashboardTable('role')">Role${arrIcon('role')}</th>
              <th class="p-2.5">Shifts (OPEN / MID / CLOSE / PART)</th>
              <th class="p-2.5 cursor-pointer" onclick="sortDashboardTable('scheduledHrs')">Hours${arrIcon('scheduledHrs')}</th>
              <th class="p-2.5 cursor-pointer" onclick="sortDashboardTable('utilPct')">Utilization${arrIcon('utilPct')}</th>
              <th class="p-2.5 cursor-pointer" onclick="sortDashboardTable('status')">Status${arrIcon('status')}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#e5e5ea]">
            ${sorted.map(r => {
              const chips = ['OPEN','MID','CLOSE','PART'].filter(k => r.counts[k] > 0).map(k => `<span class="inline-block px-2 py-0.5 rounded-md text-[11px] font-bold text-white mr-1 ${chipClr[k]}">${k} ${r.counts[k]}</span>`).join('') || '—';
              const stCls = r.status === 'Over' ? 'bg-[#fce9ec] text-[#9f1239]' : (r.status === 'Under' ? 'bg-[#fdf3dc] text-[#92400e]' : 'bg-[#e3f6ec] text-[#065f46]');
              return `<tr class="hover:bg-[#ffffff]">
                <td class="p-2.5 font-bold text-[#1c1c1e]">${escapeHtml(r.name)}</td>
                <td class="p-2.5"><span class="px-2 py-0.5 rounded-full border text-xs font-bold ${ROLE_BADGE[r.role] || ROLE_BADGE.HL}">${r.role}</span></td>
                <td class="p-2.5">${chips}</td>
                <td class="p-2.5 font-bold tabular-nums">${r.scheduledHrs}h <span class="text-[#6c6c70] font-normal">/ ${r.maxHrs}h</span></td>
                <td class="p-2.5 font-bold tabular-nums">${r.utilPct}%</td>
                <td class="p-2.5"><span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${stCls}">${r.status}</span></td>
              </tr>`;
            }).join('')}
          </tbody>
        </table>
      `;
    }

    function renderWeekly() {
      const tbl = document.getElementById('weekly-table');
      const dayStats = WEEK_DAYS.map((_, dIdx) => evaluateWeeklyDay(dIdx));
      const guardrails = evaluateWeeklyGuardrails();
      let totalPaid = 0, overCount = 0;

      let visRow = 0;
      const body = state.employees.map((emp, idx) => {
        const plan = state.weeklyRoster[emp.id] || ['OFF', 'OFF', 'OFF', 'OFF', 'OFF', 'OFF', 'OFF'];
        let hrs = 0;
        plan.forEach(v => { hrs += getShiftHrsByType(v); });
        totalPaid += hrs;
        const over = hrs > emp.maxWeeklyHrs; if (over) overCount++;
        if (weeklyRoleFilter !== 'ALL' && emp.role !== weeklyRoleFilter) return '';
        const vRow = visRow++;
        const cells = plan.map((v, dIdx) => {
          const cls = v === 'OPEN' ? 'bg-[#0f766e] text-white border-[#0f766e]'
            : (v === 'MID' ? 'bg-[#b45309] text-white border-[#b45309]'
            : (v === 'CLOSE' ? 'bg-[#3730a3] text-white border-[#3730a3]'
            : (v === 'PART' ? 'bg-teal-50 text-teal-900 border-teal-400 border-dashed'
            : 'bg-zinc-100 text-zinc-600 border-zinc-300')));
          const cf = guardrails.cellFlags[`${emp.id}:${dIdx}`];
          const warnRing = cf && cf.unavail ? ' ring-2 ring-[#9f1239] ring-offset-1' : (cf && cf.rest ? ' ring-2 ring-[#d97706] ring-offset-1' : '');
          const warnTitle = cf && cf.unavail ? ' title="ชนวันลา/ไม่สะดวก"' : (cf && cf.rest ? ' title="พักระหว่างกะน้อย (CLOSE → OPEN)"' : '');
          return `<td class="p-1.5 border-b border-[#e5e5ea]"><select data-wrow="${vRow}" data-wcol="${dIdx}" data-empid="${escapeHtml(emp.id)}" aria-label="${escapeHtml(emp.name)} ${dayName(dIdx)}"${warnTitle} onkeydown="handleWeeklyCellKey(event,'${escapeHtml(emp.id)}',${dIdx},${vRow})" onchange="updateWeeklyCell('${escapeHtml(emp.id)}',${dIdx},this.value)" class="w-full min-h-[44px] px-2 rounded-md border text-xs sm:text-sm font-bold ${cls}${warnRing}">
            <option value="OPEN" ${v === 'OPEN' ? 'selected' : ''}>${t('optOpen')}</option>
            <option value="MID" ${v === 'MID' ? 'selected' : ''}>${t('optMid') || 'MID (8h)'}</option>
            <option value="CLOSE" ${v === 'CLOSE' ? 'selected' : ''}>${t('optClose')}</option>
            <option value="PART" ${v === 'PART' ? 'selected' : ''}>${t('optPart')}</option>
            <option value="OFF" ${v === 'OFF' ? 'selected' : ''}>${t('optOff')}</option>
          </select></td>`;
        }).join('');
        const barPct = emp.maxWeeklyHrs > 0 ? Math.min(100, Math.round((hrs / emp.maxWeeklyHrs) * 100)) : 0;
        return `
          <tr class="hover:bg-[#f2f2f7] transition">
            <td class="p-2.5 border-b border-[#e5e5ea] bg-white sticky left-0 z-10">
              <div class="flex gap-2 items-center">
                <input type="text" value="${escapeHtml(emp.name)}" onchange="updateEmployee(${idx},'name',this.value)" class="easy-input flex-1 min-w-[120px] px-2.5 rounded-md text-sm font-bold" />
                <select aria-label="Role ${escapeHtml(emp.name)}" onchange="updateEmployee(${idx},'role',this.value)" class="min-h-[44px] px-2 rounded-md border text-xs font-bold ${ROLE_BADGE[emp.role] || ROLE_BADGE.HL}">${ROLES.map(r => `<option value="${r}" ${emp.role === r ? 'selected' : ''}>${r}</option>`).join('')}</select>
              </div>
            </td>
            <td class="p-1.5 border-b border-[#e5e5ea] text-center"><input type="number" min="8" max="60" value="${emp.maxWeeklyHrs}" onchange="updateEmployee(${idx},'maxWeeklyHrs',Math.max(8,Math.min(60,Number(this.value)||40)))" class="easy-input w-16 px-1.5 rounded-md text-center font-bold tabular-nums" /></td>
            ${cells}
            <td class="p-2 border-b border-[#e5e5ea] text-center">
              <div class="tabular-nums font-bold ${over ? 'text-amber-800' : 'text-zinc-900'} flex items-center justify-center gap-1">${hrs} ${t('hrUnit')}${over ? icon('alert', 'inline-flex text-amber-700') : ''}</div>
              <div class="mt-1 h-2 rounded-full bg-zinc-200 overflow-hidden"><div class="h-full rounded-full ${over ? 'bg-amber-500' : 'bg-zinc-900'}" style="width:${barPct}%"></div></div>${plan.every(v => v !== 'OFF') ? '<div class="mt-1 text-[10px] font-bold text-[#92400e]">0 วันหยุด</div>' : ''}
            </td>
            <td class="p-1.5 border-b border-[#e5e5ea] text-center no-print"><button type="button" onclick="removeEmployee(${idx})" aria-label="${t('delBtn')} ${escapeHtml(emp.name)}" class="px-3.5 py-2 min-h-[44px] rounded-full border border-[#e5e5ea] bg-[#f2f2f7] hover:bg-[#fce9ec] hover:border-[#f8c6ce] hover:text-[#9f1239] text-[#1c1c1e] font-bold text-xs">${t('delBtn')}</button></td>
          </tr>
        `;
      }).join('');

      tbl.innerHTML = `
        <thead><tr class="bg-zinc-100 text-zinc-700 text-xs sm:text-sm font-bold border-b border-[#e5e5ea]">
          <th class="p-3 text-left sticky left-0 bg-zinc-100 z-20">${t('thEmp')}</th>
          <th class="p-3">${t('thMax')}</th>
          ${WEEK_DAYS.map((_, i) => `<th class="p-3">${t('dayPrefix')}${dayName(i)}</th>`).join('')}
          <th class="p-3 min-w-[96px]">${t('thTotal')}</th>
          <th class="p-3 no-print">${t('thAction')}</th>
        </tr></thead>
        <tbody>${body}</tbody>
        <tfoot>
          <tr class="bg-zinc-100 font-bold border-t border-[#e5e5ea] text-sm">
            <td colspan="2" class="p-3 text-right text-zinc-700">${t('headcountRow')}</td>
            ${dayStats.map(ds => `<td class="p-3 text-center ${ds.headcount < state.config.manpowerDaily ? 'text-red-700' : 'text-zinc-900'}">${ds.headcount} ${t('personUnit')}</td>`).join('')}
            <td colspan="2" class="p-3 text-center text-zinc-900">${t('sumLabel')} ${totalPaid} ${t('hrUnit')}</td>
          </tr>
          <tr class="bg-[#f2f2f7] text-xs font-bold border-t border-[#e5e5ea]">
            <td colspan="2" class="p-2.5 text-right text-zinc-600">${t('khRow')}</td>
            ${dayStats.map(ds => {
              const ok = ds.hasOpenKh && ds.hasCloseKh;
              return `<td class="p-2.5 text-center ${ok ? 'text-emerald-800' : 'text-red-800 bg-red-50/70'}"><span class="inline-flex items-center gap-0.5">${ds.hasOpenKh ? icon('checkSm', 'inline-flex text-emerald-700') : icon('xSm', 'inline-flex text-red-700')}${t('khMorning')}</span> / <span class="inline-flex items-center gap-0.5">${ds.hasCloseKh ? icon('checkSm', 'inline-flex text-emerald-700') : icon('xSm', 'inline-flex text-red-700')}${t('khAfternoon')}</span></td>`;
            }).join('')}
            <td colspan="2" class="p-2.5 text-center text-zinc-600">ASM / SSV</td>
          </tr>
        </tfoot>
      `;

      const weeklyTarget = state.dailyForecast.reduce((s, d) => s + (d.targetC || 0), 0);
      const vtiPct = weeklyTarget > 0 ? ((totalPaid - weeklyTarget) / weeklyTarget) * 100 : 0;
      const khFailDays = dayStats.filter(ds => !ds.hasOpenKh || !ds.hasCloseKh).length;
      renderWeeklyMobile(dayStats, guardrails);
      renderWeeklyGuardrailsAndAvailability(guardrails);
      document.getElementById('weekly-kpi-grid').innerHTML = `
        <div class="card kpi-card p-4 border-t-2 border-t-indigo-500"><div class="text-xs font-bold text-indigo-700">${t('wKpiTarget')}</div><div class="tabular-nums text-2xl font-bold text-zinc-900 mt-1">${weeklyTarget.toFixed(1)} ${t('hrUnit')}</div></div>
        <div class="card kpi-card p-4 border-t-2 border-t-sky-500"><div class="text-xs font-bold text-sky-700">${t('wKpiPaid')}</div><div class="tabular-nums text-2xl font-bold text-zinc-900 mt-1">${totalPaid.toFixed(1)} ${t('hrUnit')}</div></div>
        <div class="rounded-xl border p-4 ${Math.abs(vtiPct) <= state.config.vtiTolerance ? 'border-emerald-200 bg-emerald-50/60 text-emerald-900' : 'border-amber-200 bg-amber-50/60 text-amber-900'}"><div class="text-xs font-bold opacity-80">${t('wKpiVti')}</div><div class="tabular-nums text-2xl font-bold mt-1">${vtiPct > 0 ? '+' : ''}${vtiPct.toFixed(1)}%</div></div>
        <div class="rounded-xl border p-4 ${(overCount > 0 || khFailDays > 0) ? 'border-red-200 bg-red-50/60 text-red-900' : 'border-emerald-200 bg-emerald-50/60 text-emerald-900'}"><div class="text-xs font-bold opacity-80">${t('wKpiIssue')}</div><div class="tabular-nums text-2xl font-bold mt-1">${overCount} / ${khFailDays} ${t('dayUnit')}</div></div>
      `;
    }

    // =========================================================================
    // FORECAST & NC% BUDGET
    // =========================================================================
    function onNcBudgetChange() {
      const val = parseFloat(document.getElementById('cfg-nc-budget').value);
      state.config.ncBudgetPct = isNaN(val) ? 5.0 : Math.max(0, Math.min(50, val));
      saveState(); renderAll();
    }

    function updateForecast(idx, field, val) {
      if (!state.dailyForecast[idx]) return;
      if (field === 'actualAdt') state.dailyForecast[idx].actualAdt = (val === '' || val === null) ? null : Math.max(0, parseFloat(val) || 0);
      else state.dailyForecast[idx][field] = Math.max(0, parseFloat(val) || 0);
      saveState(); renderForecast(); renderWeekly();
    }

    function loadSampleReportWeek() {
      state.wfm = { adt: 415, ipts: 1.83, iplh: 11.85, targetC: 64.0 };
      state.config.ncBudgetPct = 5.3;
      state.dailyForecast = WEEK_DAYS.map(day => ({ day, adt: 415, actualAdt: 415, ipts: 1.83, iplh: 11.85, targetC: 64.0 }));
      saveState(); syncInputs(); renderAll(); showToast(currentLang === 'en' ? 'Loaded 202621-Wk4 sample week' : 'ใส่ตัวเลขตัวอย่างให้แล้วครับ');
    }

    function calcAllForecast() {
      state.dailyForecast.forEach(d => { if (d.iplh > 0) d.targetC = Math.round(((d.adt * d.ipts) / d.iplh) * 2) / 2; });
      saveState(); renderForecast(); renderWeekly(); showToast(currentLang === 'en' ? 'Calculated all 7 days' : 'คำนวณครบทั้ง 7 วันแล้วครับ');
    }

    function renderForecast() {
      document.getElementById('cfg-nc-budget').value = state.config.ncBudgetPct.toFixed(1);
      const dailyRes = evaluateSchedule(), overNc = dailyRes.ncPct > state.config.ncBudgetPct;
      document.getElementById('nc-budget-status').innerHTML = overNc
        ? `<span class="text-red-800 inline-flex items-center gap-1.5">${icon('xCircle', 'inline-flex text-red-700')}<span>${currentLang === 'en' ? `Current ${dailyRes.ncPct.toFixed(1)}% exceeds budget ${state.config.ncBudgetPct.toFixed(1)}%` : `ตอนนี้ใช้ ${dailyRes.ncPct.toFixed(1)}% เกินงบ ${state.config.ncBudgetPct.toFixed(1)}%`}</span></span>`
        : `<span class="text-emerald-800 inline-flex items-center gap-1.5">${icon('check', 'inline-flex text-emerald-700')}<span>${currentLang === 'en' ? `Current ${dailyRes.ncPct.toFixed(1)}% within budget ${state.config.ncBudgetPct.toFixed(1)}%` : `ตอนนี้ใช้ ${dailyRes.ncPct.toFixed(1)}% อยู่ในงบ ${state.config.ncBudgetPct.toFixed(1)}%`}</span></span>`;
      const bar = document.getElementById('nc-budget-bar');
      bar.style.width = `${state.config.ncBudgetPct > 0 ? Math.min(100, Math.round((dailyRes.ncPct / state.config.ncBudgetPct) * 100)) : 100}%`;
      bar.className = `h-full rounded-full transition-all duration-300 ${overNc ? 'bg-red-600' : 'bg-emerald-600'}`;

      const totalAdt = state.dailyForecast.reduce((s, d) => s + d.adt, 0);
      const totalTarget = state.dailyForecast.reduce((s, d) => s + d.targetC, 0);
      let totalPaid = 0; state.employees.forEach(e => totalPaid += (state.weeklyRoster[e.id] || []).reduce((s, v) => s + getShiftHrsByType(v), 0));
      const vtiPct = totalTarget > 0 ? ((totalPaid - totalTarget) / totalTarget) * 100 : 0;

      document.getElementById('forecast-kpi-grid').innerHTML = `
        <div class="card kpi-card p-4 border-t-2 border-t-indigo-500"><div class="text-xs font-bold text-indigo-700">${t('fcKpiAdt')}</div><div class="tabular-nums text-2xl font-bold text-zinc-900 mt-1">${totalAdt.toLocaleString()}</div></div>
        <div class="card kpi-card p-4 border-t-2 border-t-violet-500"><div class="text-xs font-bold text-violet-700">${t('fcKpiTarget')}</div><div class="tabular-nums text-2xl font-bold text-zinc-900 mt-1">${totalTarget.toFixed(1)} ${t('hrUnit')}</div></div>
        <div class="card kpi-card p-4 border-t-2 border-t-sky-500"><div class="text-xs font-bold text-sky-700">${t('fcKpiPaid')}</div><div class="tabular-nums text-2xl font-bold text-zinc-900 mt-1">${totalPaid.toFixed(1)} ${t('hrUnit')}</div></div>
        <div class="rounded-xl border p-4 ${Math.abs(vtiPct) <= state.config.vtiTolerance ? 'border-emerald-200 bg-emerald-50/60 text-emerald-900' : 'border-amber-200 bg-amber-50/60 text-amber-900'}"><div class="text-xs font-bold opacity-80">${t('fcKpiVti')}</div><div class="tabular-nums text-2xl font-bold mt-1">${vtiPct > 0 ? '+' : ''}${vtiPct.toFixed(1)}%</div></div>
        <div class="rounded-xl border p-3.5 sm:p-4 col-span-2 lg:col-span-1 ${overNc ? 'border-red-200 bg-red-50/60 text-red-900' : 'border-emerald-200 bg-emerald-50/60 text-emerald-900'}"><div class="text-xs font-bold opacity-80">${t('fcKpiNc')}</div><div class="tabular-nums text-2xl font-bold mt-1">${dailyRes.ncPct.toFixed(1)}%</div></div>
      `;

      const rows = state.dailyForecast.map((d, i) => {
        const dayPaid = state.employees.reduce((sum, e) => sum + getShiftHrsByType((state.weeklyRoster[e.id] || [])[i] || 'OFF'), 0);
        const diff = dayPaid - d.targetC, ok = Math.abs(diff) <= 0.5;
        const fa = calcForecastAccuracy(d.adt, d.actualAdt);
        const faHtml = fa === null ? '<span class="text-zinc-500">-</span>' : `<span class="inline-flex px-2.5 py-1 rounded-full border text-xs font-bold tabular-nums ${fa < 90 ? 'bg-amber-50 text-amber-900 border-amber-300' : 'bg-emerald-50 text-emerald-800 border-emerald-200'}">${fa.toFixed(1)}%</span>`;
        const vtiPctDay = d.targetC > 0 ? (diff / d.targetC) * 100 : 0;
        return `
          <tr class="hover:bg-[#f2f2f7] transition">
            <td class="p-3 border-b border-[#e5e5ea] font-bold text-center text-zinc-900">${t('dayPrefix')}${dayName(i)}</td>
            <td class="p-2 border-b border-[#e5e5ea] text-center"><input type="number" min="0" value="${d.adt}" onchange="updateForecast(${i},'adt',this.value)" class="easy-input w-24 px-2 rounded-md text-center font-bold tabular-nums" /></td>
            <td class="p-2 border-b border-[#e5e5ea] text-center"><input type="number" min="0" placeholder="-" value="${d.actualAdt ?? ''}" onchange="updateForecast(${i},'actualAdt',this.value)" class="easy-input w-24 px-2 rounded-md text-center font-bold tabular-nums" /></td>
            <td class="p-2 border-b border-[#e5e5ea] text-center">${faHtml}</td>
            <td class="p-2 border-b border-[#e5e5ea] text-center"><input type="number" min="0" step="0.01" value="${d.ipts}" onchange="updateForecast(${i},'ipts',this.value)" class="easy-input w-20 px-2 rounded-md text-center font-bold tabular-nums" /></td>
            <td class="p-2 border-b border-[#e5e5ea] text-center"><input type="number" min="0.1" step="0.1" value="${d.iplh}" onchange="updateForecast(${i},'iplh',this.value)" class="easy-input w-20 px-2 rounded-md text-center font-bold tabular-nums" /></td>
            <td class="p-2 border-b border-[#e5e5ea] text-center"><input type="number" min="0" step="0.5" value="${d.targetC}" onchange="updateForecast(${i},'targetC',this.value)" class="easy-input w-24 px-2 rounded-md text-center font-bold tabular-nums border-zinc-400 bg-[#f2f2f7] text-zinc-950" /></td>
            <td class="p-3 border-b border-[#e5e5ea] text-center font-bold tabular-nums text-zinc-900">${dayPaid.toFixed(1)} ${t('hrUnit')}</td>
            <td class="p-3 border-b border-[#e5e5ea] text-center"><span class="inline-flex px-2.5 py-1 rounded-full border text-xs font-bold tabular-nums ${ok ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-amber-50 text-amber-900 border-amber-300'}">${diff > 0 ? '+' : ''}${diff.toFixed(1)} ${t('hrUnit')} (${vtiPctDay > 0 ? '+' : ''}${vtiPctDay.toFixed(1)}%)</span></td>
          </tr>
        `;
      }).join('');

      document.getElementById('forecast-table').innerHTML = `
        <thead><tr class="bg-zinc-100 text-zinc-700 text-xs sm:text-sm font-bold border-b border-[#e5e5ea]">
          <th class="p-3">${t('fcDay')}</th><th class="p-3">${t('fcAdtPlan')}</th><th class="p-3">${t('fcAdtAct')}</th>
          <th class="p-3">${t('fcFa')}</th><th class="p-3">${t('fcIpts')}</th><th class="p-3">${t('fcIplh')}</th>
          <th class="p-3">${t('fcTarget')}</th><th class="p-3">${t('fcPaid')}</th><th class="p-3">${t('fcDiff')}</th>
        </tr></thead>
        <tbody>${rows}</tbody>
      `;
    }

    // =========================================================================
    // EXPORT CSV & JSON BACKUP / RESTORE
    // =========================================================================
    function safeFilename(name) { return (name || 'store').replace(/[^a-zA-Z0-9ก-๙_-]+/g, '-').replace(/^-+|-+$/g, '') || 'store'; }

    function exportFullCSV() {
      const c = state.config, res = evaluateSchedule();
      const rows = [
        ['Store Name', c.storeName],
        ['Operation Time', `${toHHMM(c.opStart)}-${toHHMM(c.opEnd)}`],
        ['Work Time', `${toHHMM(c.workStart)}-${toHHMM(c.workEnd)}`],
        ['Peak Time', `${toHHMM(c.peakStart)}-${toHHMM(c.peakEnd)}`],
        ['Daily Target C.', res.targetC.toFixed(1)],
        ['Daily C. Hrs. (Floor)', res.floorHrs.toFixed(1)],
        ['Daily NC Hrs.', res.ncHrs.toFixed(1)],
        ['Daily Actual IPLH', res.actualIplh.toFixed(2)],
        ['Daily NC%', res.ncPct.toFixed(1) + '%'],
        ['Daily VTI%', res.vtiPct.toFixed(1) + '%'],
        ['Rule Violations', res.violations.length],
        [], ['--- DAILY SHIFTS ---'],
        ['Role', 'Type', 'Start', 'End', 'Break', 'NC Blocks', 'Paid Hrs']
      ];
      state.shifts.forEach(s => {
        const nc = (s.ncBlocks || []).map(b => `${b.label || 'NC'} ${toHHMM(b.start)}-${toHHMM(b.end)}`).join(' | ') || '-';
        rows.push([s.role, s.type, toHHMM(s.start), toHHMM(s.end), s.breakStart !== null ? `${toHHMM(s.breakStart)}-${toHHMM(s.breakStart + 60)}` : '-', nc, calcShiftPaid(s).toFixed(1)]);
      });
      rows.push([], ['--- FORECAST 7 DAYS ---'], ['Day', 'Forecast ADT', 'Actual ADT', 'FA%', 'IPTs', 'IPLH', 'Target C.']);
      state.dailyForecast.forEach(d => {
        const fa = calcForecastAccuracy(d.adt, d.actualAdt);
        rows.push([d.day, d.adt, d.actualAdt ?? '-', fa === null ? '-' : fa.toFixed(1) + '%', d.ipts, d.iplh, d.targetC]);
      });
      rows.push([], ['--- WEEKLY ROSTER ---'], ['Employee', 'Role', 'Max Hrs', ...WEEK_DAYS, 'Total Hrs']);
      state.employees.forEach(e => {
        const plan = state.weeklyRoster[e.id] || ['OFF', 'OFF', 'OFF', 'OFF', 'OFF', 'OFF', 'OFF'];
        rows.push([e.name, e.role, e.maxWeeklyHrs, ...plan, plan.reduce((s, v) => s + getShiftHrsByType(v), 0)]);
      });
      const csv = '\uFEFF' + rows.map(r => r.map(csvCell).join(',')).join('\n');
      const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8;' }));
      const a = document.createElement('a'); a.href = url; a.download = `LST-${safeFilename(c.storeName)}.csv`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
      showToast(currentLang === 'en' ? 'CSV exported successfully' : 'ส่งออกไฟล์ Excel เรียบร้อยครับ');
    }

    function exportBackupJSON() {
      const payload = { version: '9.0', exportedAt: new Date().toISOString(), data: state };
      const url = URL.createObjectURL(new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8;' }));
      const a = document.createElement('a'); a.href = url; a.download = `LST-backup-${safeFilename(state.config.storeName)}.json`;
      document.body.appendChild(a); a.click(); document.body.removeChild(a); URL.revokeObjectURL(url);
      showToast(currentLang === 'en' ? 'JSON backup saved' : 'เก็บไฟล์สำรองเรียบร้อยครับ');
    }

    function importBackupJSON(event) {
      const file = event.target.files && event.target.files[0]; if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result || ''));
          const incoming = parsed && parsed.data ? parsed.data : parsed;
          if (!incoming || typeof incoming !== 'object' || !incoming.config) return showToast(currentLang === 'en' ? 'Invalid backup file format' : 'ไฟล์นี้เปิดไม่ได้ครับ กรุณาเลือกไฟล์สำรองจากโปรแกรมนี้');
          state = normalizeState(incoming); selectedScenarioName = '';
          saveState(); syncInputs(); renderAll(); showToast(currentLang === 'en' ? 'Backup restored successfully' : 'เปิดข้อมูลจากไฟล์สำรองเรียบร้อยครับ');
        } catch (e) { showToast(currentLang === 'en' ? 'Unable to read backup file' : 'ไม่สามารถอ่านไฟล์ได้ครับ ลองเลือกไฟล์ใหม่อีกครั้ง'); }
        finally { event.target.value = ''; }
      };
      reader.readAsText(file);
    }

    function renderAll() {
      renderHeader(); renderShiftEditor(); renderDailyMetrics();
      renderWeekly(); renderForecast(); renderScenarioOptions();
    }

    // Boot
    applyStaticTranslations();
    syncInputs();
    renderAll();
    updateUndoButtons();


// =========================================================================
// CLOUD SYNC MODULE (Vercel Serverless API + Upstash Redis, Offline-First)
// =========================================================================
const CLOUD_SYNC_CFG_KEY = 'lst_cloud_sync_cfg_v1';
let cloudSyncCfg = { storeId: 'default', syncKey: '', autoSync: true, version: 0 };
let cloudAvailable = false;
let cloudSyncTimer = null;

try {
  const rawCfg = localStorage.getItem(CLOUD_SYNC_CFG_KEY);
  if (rawCfg) cloudSyncCfg = Object.assign(cloudSyncCfg, JSON.parse(rawCfg));
} catch (e) {}

function saveCloudCfg() {
  try { localStorage.setItem(CLOUD_SYNC_CFG_KEY, JSON.stringify(cloudSyncCfg)); } catch (e) {}
}

function setSyncStatus(mode, text) {
  const dot = document.getElementById('cloud-sync-dot');
  const lbl = document.getElementById('cloud-sync-label');
  const mod = document.getElementById('sync-modal-status');
  const colorMap = {
    local: 'bg-[#9ca3af]',
    syncing: 'bg-amber-500',
    synced: 'bg-emerald-600',
    conflict: 'bg-red-600'
  };
  if (dot) dot.className = `w-2 h-2 rounded-full shrink-0 ${colorMap[mode] || colorMap.local}`;
  if (lbl) lbl.textContent = text;
  if (mod) mod.textContent = text;
}

function cloudHeaders() {
  const h = { 'Content-Type': 'application/json' };
  if (cloudSyncCfg.syncKey) h['x-sync-key'] = cloudSyncCfg.syncKey;
  return h;
}

function openSyncModal() {
  const modal = document.getElementById('sync-modal');
  if (!modal) return;
  const sid = document.getElementById('sync-store-id');
  const sky = document.getElementById('sync-key-input');
  const aut = document.getElementById('sync-auto-toggle');
  if (sid) sid.value = cloudSyncCfg.storeId || 'default';
  if (sky) sky.value = cloudSyncCfg.syncKey || '';
  if (aut) aut.checked = Boolean(cloudSyncCfg.autoSync);
  modal.classList.remove('hidden');
  saveFocusForModal(modal);
}

function closeSyncModal() {
  const sid = document.getElementById('sync-store-id');
  const sky = document.getElementById('sync-key-input');
  const aut = document.getElementById('sync-auto-toggle');
  if (sid) cloudSyncCfg.storeId = (sid.value || 'default').trim().toLowerCase().replace(/[^a-z0-9_-]/g, '') || 'default';
  if (sky) cloudSyncCfg.syncKey = sky.value || '';
  if (aut) cloudSyncCfg.autoSync = Boolean(aut.checked);
  saveCloudCfg();
  const modal = document.getElementById('sync-modal');
  if (modal) modal.classList.add('hidden');
}

async function checkCloudHealth() {
  if (typeof fetch !== 'function' || !/^https?:/.test(window.location.protocol || '')) {
    cloudAvailable = false;
    setSyncStatus('local', 'Local');
    return;
  }
  try {
    const r = await fetch('/api/health', { cache: 'no-store' });
    if (!r.ok) { cloudAvailable = false; setSyncStatus('local', 'Local'); return; }
    const d = await r.json();
    cloudAvailable = d.mode === 'upstash';
    setSyncStatus(cloudAvailable ? 'synced' : 'local', cloudAvailable ? 'Cloud Ready' : 'Local');
  } catch (e) {
    cloudAvailable = false;
    setSyncStatus('local', 'Local');
  }
}


function setSyncConflictUI(isConflict) {
  const box = document.getElementById('sync-conflict-box');
  if (box) box.classList.toggle('hidden', !isConflict);
}

async function resolveSyncConflict(choice) {
  setSyncConflictUI(false);
  if (choice === 'cloud') {
    await pullFromCloud();
  } else if (choice === 'local') {
    await pushToCloud(true);
  }
}

async function pullFromCloud() {
  const sid = document.getElementById('sync-store-id');
  const sky = document.getElementById('sync-key-input');
  if (sid) cloudSyncCfg.storeId = (sid.value || 'default').trim().toLowerCase() || 'default';
  if (sky) cloudSyncCfg.syncKey = sky.value || '';
  saveCloudCfg();
  setSyncStatus('syncing', 'กำลังดึง...');
  try {
    const r = await fetch(`/api/state?storeId=${encodeURIComponent(cloudSyncCfg.storeId)}`, {
      headers: cloudHeaders(),
      cache: 'no-store'
    });
    const d = await r.json();
    if (!r.ok) {
      setSyncStatus('conflict', d.error || 'ดึงข้อมูลไม่สำเร็จ');
      showToast(d.error || 'ดึงข้อมูลไม่สำเร็จ');
      return;
    }
    if (d.state) {
      state = normalizeState(d.state);
      cloudSyncCfg.version = Number(d.version) || 0;
      saveCloudCfg();
      try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
      syncInputs(); renderAll();
      setSyncConflictUI(false);
      setSyncStatus('synced', `Synced v${cloudSyncCfg.version}`);
      showToast(`ดึงข้อมูลสาขา ${cloudSyncCfg.storeId} แล้ว`);
    } else {
      cloudSyncCfg.version = 0;
      saveCloudCfg();
      setSyncStatus('synced', 'ยังไม่มีข้อมูลบน Cloud');
      showToast('ยังไม่มีข้อมูลสาขานี้บน Cloud');
    }
  } catch (e) {
    setSyncStatus('local', 'Offline (Local)');
  }
}

async function pushToCloud(force = false) {
  const sid = document.getElementById('sync-store-id');
  const sky = document.getElementById('sync-key-input');
  if (sid && !document.getElementById('sync-modal').classList.contains('hidden')) {
    cloudSyncCfg.storeId = (sid.value || 'default').trim().toLowerCase() || 'default';
    if (sky) cloudSyncCfg.syncKey = sky.value || '';
    saveCloudCfg();
  }
  setSyncStatus('syncing', 'กำลังซิงก์...');
  try {
    const r = await fetch('/api/state', {
      method: 'PUT',
      headers: cloudHeaders(),
      body: JSON.stringify({
        storeId: cloudSyncCfg.storeId,
        expectedVersion: cloudSyncCfg.version,
        force: Boolean(force),
        state
      })
    });
    const d = await r.json();
    if (r.status === 409) {
      setSyncConflictUI(true);
      setSyncStatus('conflict', 'Sync Conflict');
      showToast('ข้อมูลบน Cloud ใหม่กว่า — กดเลือกเวอร์ชันที่ต้องการ', 'แก้ไข', openSyncModal);
      return;
    }
    if (!r.ok) {
      setSyncStatus(r.status === 503 ? 'local' : 'conflict', r.status === 503 ? 'Local' : (d.error || 'Sync error'));
      return;
    }
    cloudSyncCfg.version = Number(d.version) || 0;
    saveCloudCfg();
    setSyncConflictUI(false);
      setSyncStatus('synced', `Synced v${cloudSyncCfg.version}`);
    if (force) showToast(`บันทึกขึ้น Cloud แล้ว (${cloudSyncCfg.storeId})`);
  } catch (e) {
    setSyncStatus('local', 'Offline (Local)');
  }
}

// Wrap saveState to debounce auto-sync when Cloud DB is available
const _origSaveState = saveState;
saveState = function() {
  _origSaveState();
  if (cloudAvailable && cloudSyncCfg.autoSync) {
    clearTimeout(cloudSyncTimer);
    cloudSyncTimer = setTimeout(() => pushToCloud(false), 1200);
  }
};

window.addEventListener('load', checkCloudHealth);


// =========================================================================
// SMART OPTIMIZER UI (POST /api/optimize -> OR-Tools CP-SAT or Fallback)
// =========================================================================
let latestOptimizeOptions = [];

function closeOptimizeModal() {
  const modal = document.getElementById('optimize-modal');
  if (modal) modal.classList.add('hidden');
  restoreFocusAfterModal();
}

function applyOptimizeOption(idx) {
  const opt = latestOptimizeOptions[idx];
  if (!opt || !Array.isArray(opt.shifts)) return;
  pushUndoSnapshot();
  state.shifts = opt.shifts.map((s, i) => {
    const prev = state.shifts[i];
    if (prev && prev.locked) return prev;
    const changed = !prev || prev.start !== s.start || prev.end !== s.end || prev.breakStart !== s.breakStart;
    return clampShiftChildren({ ...s, locked: false, aiAssigned: changed, ncBlocks: (s.ncBlocks || []).map(b => ({ ...b })) });
  });
  saveState(); renderAll();
  closeOptimizeModal();
  showToast(`ใช้แผน "${opt.label}" แล้ว (คงกะที่ล็อกไว้)`, 'ย้อนกลับ', undo);
}

async function openOptimizeModal() {
  const modal = document.getElementById('optimize-modal');
  const listEl = document.getElementById('optimize-options-list');
  const engEl = document.getElementById('optimize-engine-label');
  const baEl = document.getElementById('optimize-before-after');
  const beforeRes = evaluateSchedule();
  const lockedCount = state.shifts.filter(s => s.locked).length;
  if (baEl) {
    baEl.innerHTML = `<div class="rounded-2xl bg-[#f2f2f7] border border-[#e5e5ea] px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
      <div><strong class="text-[#1c1c1e]">Before (แผนปัจจุบัน):</strong> หน้าร้าน <strong class="tabular-nums">${beforeRes.floorHrs.toFixed(1)}h</strong> • VTI <strong class="tabular-nums">${beforeRes.vtiPct > 0 ? '+' : ''}${beforeRes.vtiPct.toFixed(1)}%</strong> • NC <strong class="tabular-nums">${beforeRes.ncHrs.toFixed(1)}h</strong></div>
      <span class="px-2.5 py-0.5 rounded-full bg-white border border-[#d1d1d6] font-bold text-[#1c1c1e]">Locked: ${lockedCount} / ${state.shifts.length} กะ</span>
    </div>`;
  }
  if (!modal || !listEl || !engEl) return autoBalanceVTI();

  modal.classList.remove('hidden');
  saveFocusForModal(modal);
  engEl.textContent = 'กำลังคำนวณ 3 แผนทางเลือก...';
  listEl.innerHTML = '<div class="p-6 text-center text-sm text-[#6c6c70]">กำลังเรียก Optimizer...</div>';

  try {
    const resp = await fetch('/api/optimize', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ config: state.config, wfm: state.wfm, shifts: state.shifts })
    });
    if (!resp.ok) throw new Error('API unavailable');
    const data = await resp.json();
    latestOptimizeOptions = data.options || [];
    engEl.textContent = data.engine === 'ortools-cp-sat'
      ? 'คำนวณโดย Google OR-Tools (CP-SAT Mathematical Optimizer)'
      : 'คำนวณโดย Smart Heuristic Engine (ยังไม่ได้ตั้งค่า OPTIMIZER_URL)';
    listEl.innerHTML = latestOptimizeOptions.map((o, i) => {
      const m = o.metrics || {};
      const vti = Number(m.vtiPct || 0);
      const badgeCls = Math.abs(vti) <= 3 ? 'bg-[#e3f6ec] text-[#065f46]' : (vti > 3 ? 'bg-[#fdf3dc] text-[#92400e]' : 'bg-[#fce9ec] text-[#9f1239]');
      return `
        <div class="rounded-2xl border border-[#e5e5ea] bg-[#ffffff] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div class="space-y-1">
            <div class="flex flex-wrap items-center gap-2">
              <span class="text-sm font-bold text-[#1c1c1e]">${escapeHtml(o.label)}</span>
              <span class="px-2.5 py-0.5 rounded-full text-xs font-bold ${badgeCls}">After VTI ${vti > 0 ? '+' : ''}${vti.toFixed(1)}%</span><span class="text-[11px] font-semibold text-[#6c6c70]">(จาก ${beforeRes.vtiPct > 0 ? '+' : ''}${beforeRes.vtiPct.toFixed(1)}%)</span>
            </div>
            <p class="text-xs text-[#6c6c70]">${escapeHtml(o.summary)}</p>
            <div class="flex flex-wrap gap-3 text-xs font-semibold text-[#1c1c1e] tabular-nums pt-1">
              <span>หน้าร้าน ${Number(m.floorHrs || 0).toFixed(1)} ชม.</span>
              <span>NC ${Number(m.ncHrs || 0).toFixed(1)} ชม.</span>
              <span>Peak ชน: ${m.peakViolations || 0}</span>
              <span>คนขาด: ${m.floorViolations || 0}</span>
            </div>
          </div>
          <button type="button" onclick="applyOptimizeOption(${i})" class="px-5 py-2.5 min-h-[44px] rounded-full bg-[#007aff] hover:bg-[#0066d6] text-white text-sm font-bold whitespace-nowrap">ใช้แผนนี้</button>
        </div>
      `;
    }).join('') || '<div class="p-4 text-sm text-[#6c6c70]">ไม่พบแผนทางเลือก</div>';
  } catch (e) {
    engEl.textContent = 'ไม่สามารถเรียก /api/optimize ได้ — กดปุ่มด้านล่างเพื่อใช้ตัวจัดแบบด่วนในเครื่อง';
    listEl.innerHTML = '<div class="p-4 rounded-xl bg-[#f2f2f7] text-sm text-[#1c1c1e]">ระบบยังทำงานแบบออฟไลน์หรือยังไม่ได้เชื่อม API</div>';
  }
}
