export interface ChangelogEntry {
  version: string;
  date: string;
  titleTh: string;
  titleEn: string;
  highlightsTh: string[];
  highlightsEn: string[];
}

export const APP_VERSION: string =
  typeof __APP_VERSION__ !== 'undefined' ? __APP_VERSION__ : '1.6.0';

export const FEEDBACK_FORM_URL = 'https://forms.gle/gQ9Q1VhH7vVFUwBh9';

export const CHANGELOG_ENTRIES: ChangelogEntry[] = [
  {
    version: '1.8.0',
    date: '2026-12-03',
    titleTh: 'เพิ่มชุดสไลด์บทที่ 2 (35 หน้า) แบบ Interactive 3D + ปุ่มเฉลยรูป 3 มิติในหน้าโจทย์',
    titleEn: 'Add Chapter 2 Interactive 3D Lecture Slides (35 Slides) with Reveal-3D in Examples',
    highlightsTh: [
      'เพิ่มชุดสไลด์บทที่ 2: พื้นผิวในปริภูมิสามมิติ (2 คาบเรียน • 35 หน้า) ทั้งภาษาไทยและ EP/Inter พร้อมสมุดบันทึกแยกส่วน (บท 1 / บท 2) และ Export PDF',
      'หน้าเนื้อหาหมุนดู 3D ได้จริงทุกทรง (Plane, Ellipsoid, Hyperboloid 1 & 2 ชิ้น, Cone, Paraboloid, Saddle, Cylinders, Translation) พร้อมปุ่มสลับแกนสมมาตร, ตัวเลื่อนระนาบตัด k สด, และโหมดรูปเงาเทียบก่อนเลื่อนแกน',
      'หน้าโจทย์ตัวอย่างขึ้นกล่องแกน (x, y, z) เปล่าให้นักศึกษาฝึกสเก็ตช์ก่อน กด "แสดงรูป 3D" เพื่อเปิดเฉลยพื้นผิว 3 มิติแบบหมุนได้ หรือกดเปิดต่อใน 3D Dashboard',
      'เพิ่มตัวอย่างคำนวณ Hyperbolic Paraboloid (รูปอานม้า), นำโจทย์ Translation ภาษาอังกฤษทั้ง 3 ข้อมาลงในทั้งชุดไทย/EP, และแก้สมการโจทย์ไฮเพอร์โบลาในสไลด์เดิมเป็น 4y² - 9x² = 36',
    ],
    highlightsEn: [
      'Added full bilingual Chapter 2 Interactive 3D lecture deck (Surfaces in 3D Space • 2 Lectures, 35 slides) with isolated per-chapter notebook storage and PDF export',
      'Interactive Concept 3D panels for Planes, Ellipsoid, Hyperboloids of 1 & 2 Sheets, Elliptic Cone, Elliptic Paraboloid, Saddle, Cylinders, and Translation of Axes (with axis selector, live slicing plane k, and ghost toggle)',
      'Example slides start with blank (x, y, z) axes for live sketching before tapping "Reveal 3D" to inspect the rotatable solution surface or jumping straight to the 3D Dashboard',
      'Added a worked Hyperbolic Paraboloid (Saddle) calculation example, unified all 3 Translation exercises across both TH/EN decks, and corrected 4y² - 9x² = 36',
    ],
  },
  {
    version: '1.7.9',
    date: '2026-12-03',
    titleTh: 'แก้เส้นตรงบน Apple Pencil (240 Hz) ไม่ยอมแปลงเป็นเส้นตรงเมื่อค้างปลายเส้น',
    titleEn: 'Fix Apple Pencil 240 Hz Hold Jitter Blocking Straight-Line Snap',
    highlightsTh: [
      'แก้บั๊กสำคัญบน iPad/Apple Pencil: เดิมจุดสั่นย่อยระดับ sub-pixel (240 Hz) ระหว่างค้างปลายปากกาทำให้ความยาวเส้นรวม (pathLen) พุ่งเกินเกณฑ์จนเส้นตรงไม่ยอม Snap — ปรับให้กรองจุดสั่นด้วย RDP simplification ก่อนคำนวณความตรง ทำให้เส้นตรง Snap ติดเสถียรทุกเส้นเหมือนสามเหลี่ยมและสี่เหลี่ยม',
    ],
    highlightsEn: [
      'Fixed a critical iPad/Apple Pencil bug where 240 Hz micro-jitter while holding still inflated raw pathLen past the straight-line ratio threshold; straight-line detection now measures path length after RDP simplification so lines snap consistently.',
    ],
  },
  {
    version: '1.7.8',
    date: '2026-12-03',
    titleTh: 'แก้เส้นตรงติดง่ายขึ้น, แก้ลายมือเลื่อนตอนซูม/เปลี่ยนหน้า & หมุน 3D ระหว่างใช้เลเซอร์',
    titleEn: 'Snappier Straight Lines, Zero Ink Shift Across Slides & 3D Rotation in Laser Mode',
    highlightsTh: [
      'ปรับเส้นตรงให้ติดเสถียรขึ้นทั้งในโหมดรูปทรงอัตโนมัติและโหมดเส้นตรง (ลดเวลาค้างเป็น 240 ms, ยกเร็ว 135 ms, รองรับเส้นสั้นขณะซูม 18 px, และกันมือสั่น 28 px)',
      'แก้ปัญหาขยายหน้าสไลด์แล้วเขียนพอกลับหน้าเดิมลายมือเลื่อน: ปรับเลเยอร์ผ้าใบให้คลุมความสูงจริงของสไลด์ที่เลื่อนได้เต็มพื้นที่ และซิงค์ความสูงหัวสไลด์ทันทีแบบ useLayoutEffect',
      'รองรับการใช้มือหมุน/ซูมกราฟ 3D ในสไลด์ได้ทันทีขณะเปิดโหมดเลเซอร์ (ในโหมดเฉพาะปากกา: ใช้นิ้วหมุน 3D ได้อิสระ และใช้ Apple Pencil ชี้เลเซอร์ทับบนกราฟ 3D ได้พร้อมกัน)',
    ],
    highlightsEn: [
      'Improved straight-line hold-to-snap reliability in both Smart and Line modes (240 ms hold, 135 ms early-lift, 18 px zoomed short lines, and 28 px stylus tremor tolerance).',
      'Fixed ink position shifting after zooming/scrolling and switching slides by expanding the canvas wrapper to full scrollable content height and measuring slide header height synchronously via useLayoutEffect.',
      'Enabled hand/finger 3D model rotation and pinch-zoom inside slides while Laser mode is active (in Pencil Only mode, finger rotates 3D while Apple Pencil points the laser right over the 3D scene).',
    ],
  },
  {
    version: '1.7.7',
    date: '2026-12-02',
    titleTh: 'ปรับการลากค้างแปลงเป็นเส้นตรงให้ติดเสถียรทุกเส้น',
    titleEn: 'More Reliable Straight-Line Hold Snap for Hand-Drawn Lines',
    highlightsTh: [
      'ผ่อนความคลาดเคลื่อนแนวเส้นตรงในโหมด Smart Shape ให้เส้นที่ลากด้วยมือแล้วโค้ง/ส่ายเล็กน้อย (ไม่เกิน 28%) แปลงเป็นเส้นตรงได้เสถียรขึ้น โดยยังกันตัวอักษร v, u ไม่ให้เพี้ยนเช่นเดิม',
      'ปรับจังหวะค้างปลายเส้นเป็น 260 ms (และรองรับการยกเร็วหลังค้าง >= 175 ms สำหรับเส้นยาว >= 42 px) พร้อมรัศมีหยุดนิ่ง 24 px เพื่อไม่ให้แรงสั่นมือรีเซ็ตตัวจับเวลา',
    ],
    highlightsEn: [
      'Relaxed Smart Shape straight-line tolerance (up to 28% bow deviation, 1.35x path ratio) so freehand lines with slight curvature snap reliably while still rejecting open letters like v/u.',
      'Restored 260 ms hold-to-snap timer, 24 px stylus stillness radius, and early-lift snap support (>= 175 ms pause for lines >= 42 px) for consistent line straightening.',
    ],
  },
  {
    version: '1.7.6',
    date: '2026-12-02',
    titleTh: 'แก้ปัญหาเขียนตัว v แล้วกลายรูปเป็นสามเหลี่ยม (Smart Shape Snap)',
    titleEn: 'Fix Letter "v" Falsely Snapping to a Triangle',
    highlightsTh: [
      'แก้ตัวรู้จำรูปทรงให้เช็กสัดส่วนการปิดลูปจริงและตรวจว่ามีเส้นหมึกครบทุกด้าน ป้องกันการเขียนตัว v, u หรือเครื่องหมายเปิดกลายเป็นสามเหลี่ยม วงรี หรือเส้นตรง',
      'ปรับจังหวะการค้างปากกาเพื่อแปลงรูปทรงอัตโนมัติ (เพิ่มระยะค้างก่อนยกเป็น 180 ms และลดรัศมีหยุดนิ่งบนปากกาเป็น 15 px) เพื่อไม่ให้ลั่นระหว่างการเขียนตัวอักษรปกติ',
    ],
    highlightsEn: [
      'Hardened Smart Shape recognition with proportional loop closure and per-edge ink coverage checks so open strokes like "v", "u", or checkmarks no longer snap into triangles, ellipses, or straight lines.',
      'Tuned hold-to-snap pause detection (180 ms early-lift threshold, 15 px stylus stillness radius) to prevent accidental shape snapping during normal handwriting.',
    ],
  },
  {
    version: '1.7.5',
    date: '2026-11-30',
    titleTh: 'เพิ่มปุ่มแจ้งปัญหา & เสนอแนะ (Google Form)',
    titleEn: 'Added Report Issue & Feedback Link',
    highlightsTh: [
      'เพิ่มปุ่ม "แจ้งปัญหา" บนแถบเมนูหน้าแรก 3D Dashboard และปุ่ม "แจ้งปัญหา / เสนอแนะ" ในหน้าต่างเลขเวอร์ชัน (ใช้ได้จากทั้งหน้า 3D และหน้าสไลด์)',
    ],
    highlightsEn: [
      'Added a "Feedback" link button on the 3D Dashboard top bar and inside the Version & Release Notes modal (accessible from both 3D Dashboard and Slides views).',
    ],
  },
  {
    version: '1.7.4',
    date: '2026-11-30',
    titleTh: 'แก้ S Pen (Android), ปุ่มแถบปากกากดง่าย & เพิ่มความคมเส้น',
    titleEn: 'Android S Pen Fix, Sharper Ink Rendering & Easier Pen/Eraser Taps',
    highlightsTh: [
      'แก้ปัญหา Samsung Tab S9 FE / ปากกา Android เขียนขาดเป็นเส้นเล็กๆ ด้วยการล็อก touch-action ต่อเนื่องหลังตรวจพบ Stylus และจับรัศมีหัวปากกาบน Android',
      'ปรับเส้นปากกาให้คมขึ้น: รองรับหน้าจอ DPR สูงสุด 3x (Canvas สูงสุด 4096 px), เพิ่มความละเอียดการวาดโค้งแบบสดขณะลาก และปรับขนาดเริ่มต้นเป็น 3 px พร้อมตัวเลือกเส้นเล็ก 1.5 px',
      'ปรับแถบเครื่องมือลอยให้ปุ่ม ปากกา / ยางลบ กดด้วยปลาย Apple Pencil Pro ได้ง่ายขึ้น (กันตัวลากแถบแย่งการแตะ) และแจ้งเตือนกรณีเปิด Export PDF จากไอคอนหน้าจอโฮม iPadOS',
    ],
    highlightsEn: [
      'Fixed Android S Pen (Samsung Tab S9 FE) interrupted short strokes by extending active stylus touch-action lock and narrow-radius Android touch detection.',
      'Improved stroke sharpness with up to 3x DPR (4096 px max buffer), live quadratic curve smoothing while drawing, and crisp 1.5 / 3 / 5.5 px pen presets.',
      'Enlarged Pen/Eraser touch targets for Apple Pencil Pro taps, restricted toolbar drag strictly to the grip handle, and added Home Screen Standalone PDF export notice.',
    ],
  },
  {
    version: '1.7.3',
    date: '2026-11-27',
    titleTh: 'ปุ่มตรวจหาอัปเดต & รีเฟรชแอปจากไอคอน iPad ในคลิกเดียว',
    titleEn: 'One-Tap In-App Update Check & Force Reload for iPad Home Screen App',
    highlightsTh: [
      'เพิ่มระบบเช็ก version.json อัตโนมัติเมื่อเปิดแอป หากมีเวอร์ชันใหม่จะขึ้นจุดสีเขียวข้างเลขเวอร์ชัน',
      'เพิ่มปุ่ม "ตรวจอัปเดต" และ "รีเฟรชแอป" (Cache-Bust) ในหน้าต่างเลขเวอร์ชัน เพื่อให้แอปที่กดเพิ่มลงหน้าจอโฮม iPad อัปเดตเป็นเวอร์ชันล่าสุดได้ทันทีโดยลายมือเดิมไม่หาย',
    ],
    highlightsEn: [
      'Added automatic version.json update checking with a green indicator on the version badge when a newer build is live.',
      'Added "Check" and cache-bust "Force Reload" buttons inside the Version modal for iPad Home Screen apps without losing local notes.',
    ],
  },
  {
    version: '1.7.2',
    date: '2026-11-27',
    titleTh: 'อัปเกรด Kasa Circle Fit สำหรับวาดวงกลม/วงรีบน iPad',
    titleEn: 'Upgraded Open-Arc Circle & Ellipse Fit on iPad',
    highlightsTh: [
      'เพิ่มสมการ Kasa Circle Fit + ตรวจมุมกวาด (Winding Angle >= 225°) ทำให้วาดวงกลมและวงรีบน iPad ติดง่ายแม้ปิดวงไม่สนิทหรือลากเลยจุดเริ่มต้น',
      'ปรับลดเกณฑ์หยุดปลายปากกาก่อนยกเป็น ~85 ms และป้องกันวงกลมขอบเหลี่ยมเล็กน้อยไม่ให้กลายเป็นสี่เหลี่ยม',
    ],
    highlightsEn: [
      'Added Kasa algebraic circle fit and >= 225° winding-angle loop detection so open-arc or overshot iPad circles and ellipses snap reliably.',
      'Lowered early-lift pause threshold to ~85 ms and tightened rectangle fill-ratio guard.',
    ],
  },
  {
    version: '1.7.1',
    date: '2026-11-27',
    titleTh: 'ปรับ Snap วงกลม/วงรีบน iPad, ยางลบทั้งเส้น & แจ้งเวลา Auto-Sync',
    titleEn: 'iPad Shape Snap Fix, Stroke Eraser Default & 5s Sync Label',
    highlightsTh: [
      'ปรับปรุง Hold-to-Snap บน iPad (Apple Pencil) ให้ลดเวลารอเหลือ ~0.3 วินาที เพิ่มระยะรับแรงสั่นมือบนหน้าจอ และรองรับการหยุดปลายปากกาสั้นๆ ก่อนยกเพื่อจัดเป็นวงกลม/วงรี/สามเหลี่ยม/สี่เหลี่ยม',
      'ตั้งค่ายางลบเริ่มต้นเป็นแบบ "ลบทั้งเส้น" (Stroke Eraser) สามารถสลับเป็นลบเฉพาะจุดได้ในแถบตัวเลือกปากกา',
      'แสดงรายละเอียดระยะเวลา Auto-Sync (~5 วินาที) ในหน้าต่างบัญชี Google Sync',
    ],
    highlightsEn: [
      'Improved iPad Apple Pencil shape snap (~0.3s hold threshold, wider screen-space jitter tolerance, and brief pause-before-lift detection for circles, ellipses, triangles, and rectangles).',
      'Defaulted Eraser tool to Stroke mode (whole-stroke erase).',
      'Added explicit ~5s Auto-Sync interval indicator in the Cloud Sync menu.',
    ],
  },
  {
    version: '1.7.0',
    date: '2026-11-27',
    titleTh: 'สลับสมุดบันทึกแยก Sec / คาบสอนได้ (ซิงก์ข้ามอุปกรณ์)',
    titleEn: 'Multi-Section Notebook Switcher with Cloud Sync',
    highlightsTh: [
      'เพิ่มปุ่มสลับสมุดบันทึกบนแถบหัวสไลด์ (เช่น สมุดหลัก, Sec 1, Sec 2) แยกเก็บลายมือและหน้ากระดาษเปล่าคนละชุด',
      'รองรับการสร้าง เปลี่ยนชื่อ และลบสมุดบันทึก พร้อมซิงก์รายชื่อสมุดและลายมือแต่ละ Sec ขึ้น Cloud อัตโนมัติ',
      'ข้อมูลลายมือเดิมของผู้ใช้ทั้งหมดถูกเก็บไว้อย่างปลอดภัยใน "สมุดหลัก"',
    ],
    highlightsEn: [
      'Added Section/Notebook switcher in the Slides top bar to keep separate handwriting & custom blank pages per class section.',
      'Supports creating, renaming, and deleting notebooks with automatic Firestore sync across devices.',
      'All existing notes remain preserved safely inside "Main Notebook".',
    ],
  },
  {
    version: '1.6.0',
    date: '2026-11-27',
    titleTh: 'ล็อกอิน Google + ซิงก์ลายมืออัตโนมัติ & เลขเวอร์ชัน',
    titleEn: 'Google Sign-In, Auto-Sync Notes & Version History',
    highlightsTh: [
      'เพิ่มระบบล็อกอินด้วย Google (Firebase Auth) เพื่อซิงก์ลายมือ หน้ากระดาษเปล่า และรูปที่ตัดแปะข้ามอุปกรณ์ (เช่น iPad ↔ PC ↔ Android)',
      'Auto-Sync ขึ้น Cloud อัตโนมัติหลังหยุดเขียน ~5 วินาที พร้อมเก็บสำรองในเครื่อง (IndexedDB) ให้เขียนออฟไลน์ต่อได้',
      'ปลอดภัย 100% สำหรับผู้ใช้เดิม: เมื่อล็อกอินครั้งแรก ระบบจะอัปโหลด/ผสานลายมือเดิมในเครื่องขึ้น Cloud ให้โดยไม่เขียนทับหรือทำให้โน้ตหาย',
      'เพิ่มป้ายเวอร์ชัน (v1.6.0) และหน้าสรุปอัปเดต เพื่อเช็กได้ทันทีว่าบน iPad/เบราว์เซอร์โหลดเวอร์ชันล่าสุดแล้ว',
    ],
    highlightsEn: [
      'Added Google Sign-In (Firebase Auth) to sync handwriting strokes, custom blank pages, and snippets across iPad, PC, and Android.',
      'Automatic debounced Cloud Sync (~5s after writing) backed by local IndexedDB offline cache.',
      'Zero data loss migration: first sign-in preserves existing local notes and offers Merge / Replace options if Cloud notes already exist.',
      'Added clickable app version badge (v1.6.0) with bilingual release notes.',
    ],
  },
  {
    version: '1.5.0',
    date: '2026-11-25',
    titleTh: 'แถบปากกาแบบลอยพับได้ & ซ่อนแถบล่างอัตโนมัติ',
    titleEn: 'Foldable Amber Pen Bar & Compact Canvas Mode',
    highlightsTh: [
      'ปรับแถบเครื่องมือเขียนแบบลอยสีเหลืองอุ่น พับย่อ/ขยายได้ในคลิกเดียว',
      'ซ่อนแถบนำทางด้านล่างเป็นค่าเริ่มต้น เพื่อเพิ่มพื้นที่จดบนแท็บเล็ตและจอ 7 นิ้ว พร้อมปุ่มสลับเปิด/ปิดด้านบน',
    ],
    highlightsEn: [
      'Added dual-row warm amber foldable floating pen toolbar.',
      'Defaulted compact bottom bar mode to maximize slide writing space on tablets.',
    ],
  },
  {
    version: '1.4.0',
    date: '2026-11-24',
    titleTh: 'รองรับปากกา Android, ป้ายชื่อแกน 3D & สำรองไฟล์ .json',
    titleEn: 'Android Stylus, 3D Labels, Custom Blank Pages & JSON Backup',
    highlightsTh: [
      'รองรับแรงกด/การกันอุ้งมือสำหรับปากกา Android และ iPad (Apple Pencil)',
      'เพิ่มป้ายกำกับเวกเตอร์/แกนในกราฟ 3D, แทรกหน้ากระดาษเปล่า (ลายจุด/มีเส้น/ว่าง) และปุ่มสำรอง-นำเข้าไฟล์ .json',
    ],
    highlightsEn: [
      'Improved Android stylus & Apple Pencil palm-rejection and pressure response.',
      'Added 3D vector labels, insertable blank note pages, and .json deck backup/restore.',
    ],
  },
  {
    version: '1.3.0',
    date: '2026-11-20',
    titleTh: 'สไลด์การสอนบทที่ 1 (TH/EN) + Export PDF',
    titleEn: 'Chapter 1 Interactive Lecture Slides (TH/EN) & PDF Export',
    highlightsTh: [
      'เพิ่มโหมดสไลด์การสอนบทที่ 1 สองภาษา (ไทย/English) พร้อมกราฟ 3D โต้ตอบได้ในสไลด์',
      'รองรับ Export PDF ทั้งแบบมีลายมือและใบงานเปล่า (GoodNotes)',
    ],
    highlightsEn: [
      'Launched bilingual (TH/EN) Chapter 1 lecture slides with embedded 3D canvases.',
      'Added annotated & blank worksheet PDF export.',
    ],
  },
];
