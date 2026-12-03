import {
  getLocalizedSlide,
  type Ch2DashboardTarget,
  type SlideDef,
  type SlideEmbed3DKind,
} from './slideTypes';

export { getLocalizedSlide };

export const CH2_SLIDES: SlideDef[] = [
  // ==================== LECTURE 1 (Slides 1 - 16) ====================
  {
    id: 1,
    lecture: 1,
    kind: 'cover',
    tagTh: 'รายวิชา 01417168',
    tagEn: 'Engineering Mathematics II',
    badgeEn: 'Course 01417168',
    titleTh: 'บทที่ 2: พื้นผิวในปริภูมิสามมิติ',
    titleEn: 'Chapter 2: Surfaces in 3D Space',
    subtitle: 'ผศ.ดร.พงษ์สัญ ประกฤตศรี คณะวิทยาศาสตร์ ศรีราชา ม.เกษตรศาสตร์',
    subtitleEn: 'Pongsan Prakitsri, Faculty of Science at Sriracha, Kasetsart University Sriracha Campus',
    cards: [
      {
        heading: 'แผนการเรียนบทที่ 2 (2 คาบเรียน • 35 หน้า)',
        bullets: [
          'คาบที่ 1 (หน้า 1–16): จุดและระนาบพิกัด, สมการของระนาบ, ภาพรวม 9 รูปทรง, ทรงรี, ไฮเพอร์โบลาเชิงวงรีหนึ่งชิ้น และไฮเพอร์โบลาเชิงวงรีสองชิ้น',
          'คาบที่ 2 (หน้า 17–35): กรวยเชิงวงรี, พาราโบลาเชิงวงรี, ทรงพาราโบลาเชิงไฮเพอร์โบลา (รูปอานม้า), ทรงกระบอก 3 ชนิด, การเลื่อนแกนทางขนาน และสรุปสูตร',
        ],
      },
      {
        heading: 'วิธีใช้งานสไลด์ Interactive 3D & Apple Pencil',
        bullets: [
          'หน้าเนื้อหา: หมุนรูป 3 มิติ + เลื่อนแถบระนาบตัด k เพื่อดูการเปลี่ยนรูปรอยตัด (Trace) แบบสดๆ',
          'หน้าตัวอย่าง: กด “เขียน” เพื่อทดลองจัดรูปและสเก็ตช์บนกระดานจุด จากนั้นกด “แสดงรูป 3D” ที่กล่องด้านขวาเพื่อเปิดพื้นผิวเฉลยเทียบกับลายมือ',
        ],
        note: 'สื่อการสอน Interactive 3D • สัญญาอนุญาต CC BY-NC 4.0 (เพื่อการศึกษา ห้ามใช้เชิงพาณิชย์)',
      },
    ],
    cardsEn: [
      {
        heading: 'Chapter 2 Lesson Plan (2 Lectures • 35 Slides)',
        bullets: [
          'Lecture 1 (Slides 1–16): 3D points & coordinate planes, Equations of Planes, 9-Surface Taxonomy, Ellipsoid, Hyperboloid of One Sheet & Two Sheets',
          'Lecture 2 (Slides 17–35): Elliptic Cone, Elliptic Paraboloid, Hyperbolic Paraboloid (Saddle), Three Cylinders, Translation of Axes, and Cheat Sheet',
        ],
      },
      {
        heading: 'How to Use Interactive 3D & Apple Pencil',
        bullets: [
          'Concept slides: drag to orbit 3D surfaces and scrub the slicing-plane slider k to watch cross-section traces change live',
          'Example slides: write standard form & traces on the dot-grid canvas first, then tap "Reveal 3D" on the right panel to inspect the 3D surface',
        ],
        note: 'Interactive 3D Lecture Slides • Licensed under CC BY-NC 4.0 (Attribution-NonCommercial)',
      },
    ],
  } as SlideDef & { subtitleTh_noop?: never },

  {
    id: 2,
    lecture: 1,
    kind: 'concept',
    tagTh: 'จุดและระนาบพิกัด 3 มิติ',
    tagEn: '3D Coordinates & Reference Planes',
    badgeEn: 'Lecture 1 • Setup',
    titleTh: 'จุดในปริภูมิสามมิติและระนาบพิกัด',
    titleEn: 'Points & Coordinate Planes in 3D Space',
    embed3D: 'plot_point',
    embedHintTh: 'ลองเปลี่ยนขั้น 1→2→3 และจุดในอัฐภาค II',
    embedHintEn: 'Step through 1→2→3 and toggle Octant II',
    cards: [
      {
        heading: 'พิกัดฉาก 3 มิติ P(x, y, z)',
        bullets: [
          'แทนตำแหน่งของจุด $P$ ด้วยอันดับสาม $(x, y, z)$ ตามระยะทางจากจุดกำเนิด $O(0,0,0)$',
          'ระนาบพิกัดทั้ง $3$ แบ่งปริภูมิออกเป็น $8$ อัฐภาค (Octants)',
        ],
      },
      {
        heading: 'สมการของระนาบพิกัดทั้งสาม',
        formulas: [
          { label: 'ระนาบ xy (z = 0)', latex: 'z = 0', tone: 'emerald' },
          { label: 'ระนาบ xz (y = 0)', latex: 'y = 0', tone: 'sky' },
          { label: 'ระนาบ yz (x = 0)', latex: 'x = 0', tone: 'amber' },
        ],
        formulaCols: 2,
      },
    ],
    cardsEn: [
      {
        heading: '3D Rectangular Coordinates P(x, y, z)',
        bullets: [
          'Each point $P$ is uniquely located by the ordered triple $(x, y, z)$ from origin $O(0, 0, 0)$',
          'The three coordinate planes divide $\\mathbb{R}^3$ into $8$ octants',
        ],
      },
      {
        heading: 'Equations of the Coordinate Planes',
        formulas: [
          { label: 'xy-plane', latex: 'z = 0', tone: 'emerald' },
          { label: 'xz-plane', latex: 'y = 0', tone: 'sky' },
          { label: 'yz-plane', latex: 'x = 0', tone: 'amber' },
        ],
        formulaCols: 2,
      },
    ],
  },

  {
    id: 3,
    lecture: 1,
    kind: 'concept',
    tagTh: 'สมการของระนาบ',
    tagEn: 'Equations of Planes',
    badgeEn: 'Lecture 1 • Planes',
    titleTh: 'สมการของระนาบ (Planes in 3D)',
    titleEn: 'Equations of Planes in 3D Space',
    embed3D: 'ch2_planes',
    embedHintTh: 'สลับดูตัวอย่างระนาบ x=2, y=2, z=2, y=x และระนาบเอียง',
    embedHintEn: 'Switch between x=2, y=2, z=2, y=x, and oblique planes',
    cards: [
      {
        heading: 'สมการทั่วไปของระนาบ',
        formulas: [
          { label: 'รูปทั่วไป', latex: 'Ax + By + Cz + D = 0', tone: 'sky' },
        ],
        bullets: [
          'มีเวกเตอร์ตั้งฉาก (Normal Vector) คือ $\\vec{n} = \\langle A, B, C \\rangle \\neq \\vec{0}$',
        ],
      },
      {
        heading: 'วิธีดูลักษณะของระนาบอย่างรวดเร็ว',
        bullets: [
          '**เหลือ $1$ ตัวแปร** (เช่น $x=2$, $y=2$, $z=2$): ขนานระนาบพิกัด',
          '**เหลือ $2$ ตัวแปร** (เช่น $y=x$, $2y+3z=6$): ขนานกับแกนของตัวแปรที่หายไป',
          '**ครบ $3$ ตัวแปร**: หาจุดตัดแกน $x, y, z$ (แทนอีก $2$ ตัวเป็น $0$) แล้วลากเส้นเชื่อมเป็นสามเหลี่ยม',
        ],
      },
    ],
    cardsEn: [
      {
        heading: 'General Equation of a Plane',
        formulas: [
          { label: 'General Form', latex: 'Ax + By + Cz + D = 0', tone: 'sky' },
        ],
        bullets: [
          'Normal vector perpendicular to the plane: $\\vec{n} = \\langle A, B, C \\rangle \\neq \\vec{0}$',
        ],
      },
      {
        heading: 'Quick Visualization Rules',
        bullets: [
          '**1 variable** (e.g. $x=2, y=2, z=2$): parallel to the coordinate plane of the missing two axes',
          '**2 variables** (e.g. $y=x, 2y+3z=6$): parallel to the missing variable axis',
          '**3 variables**: find all 3 axis intercepts and connect them with coordinate-plane traces',
        ],
      },
    ],
  },

  {
    id: 4,
    lecture: 1,
    kind: 'example',
    tagTh: 'ตัวอย่างระนาบ (ชุดที่ 1)',
    tagEn: 'Plane Sketching Practice 1',
    badgeEn: 'Lecture 1 • Planes',
    titleTh: 'ตัวอย่าง: วาดกราฟระนาบขนานระนาบพิกัดและขนานแกน',
    titleEn: 'Example: Sketching Parallel & Axis-Aligned Planes',
    examples: [
      {
        label: 'โจทย์สั้น 3 ข้อย่อย',
        labelEn: '3 Quick Sketches',
        promptTh: 'จงบอกลักษณะและวาดกราฟของระนาบต่อไปนี้ (ทดลองวาดแกนมุมขวาหรือบนกระดานจุดก่อนกดเฉลย 3D)',
        promptEn: 'Describe and sketch the following planes in 3D space (sketch first, then reveal 3D):',
        promptLatex:
          '(1)\\; z = 2 \\qquad\\qquad (2)\\; 2y + 3z = 6 \\qquad\\qquad (3)\\; x - z = 3',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'เลือกดูเฉลย 3D ทีละข้อ: (1) z=2, (2) 2y+3z=6, (3) x-z=3',
          hintEn: 'Reveal & switch 3D answers: (1) z=2, (2) 2y+3z=6, (3) x-z=3',
          variants: [
            {
              label: '1. z = 2',
              kind: 'planes',
              planes: { a: 0, b: 0, c: 1, d: 2, showRefPlane: true, showIntercepts: true, showCoordTraces: true, showNormal: false },
            },
            {
              label: '2. 2y + 3z = 6',
              kind: 'planes',
              planes: { a: 0, b: 2, c: 3, d: 6, showRefPlane: false, showIntercepts: true, showCoordTraces: true, showNormal: false },
            },
            {
              label: '3. x - z = 3',
              kind: 'planes',
              planes: { a: 1, b: 0, c: -1, d: 3, showRefPlane: false, showIntercepts: true, showCoordTraces: true, showNormal: false },
            },
          ],
        },
      },
    ],
  },

  {
    id: 5,
    lecture: 1,
    kind: 'example',
    tagTh: 'ตัวอย่างระนาบ (ชุดที่ 2)',
    tagEn: 'Plane Sketching Practice 2',
    badgeEn: 'Lecture 1 • Planes',
    titleTh: 'ตัวอย่าง: วาดระนาบ 3 จุดตัด และโจทย์ฝึกเพิ่มเติม',
    titleEn: 'Example: 3-Intercept Oblique Plane Sketch',
    examples: [
      {
        label: 'ตัวอย่างที่ 4',
        labelEn: 'Example 4',
        promptTh: 'จงหาจุดตัดแกนพิกัด รอยตัดบนระนาบพิกัด และวาดกราฟของระนาบ $6x + 3y + 2z = 6$',
        promptEn: 'Find all axis intercepts, coordinate-plane traces, and sketch the plane $6x + 3y + 2z = 6$.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'เฉลย 3D: ตัดแกน x ที่ 1, แกน y ที่ 2, แกน z ที่ 3',
          hintEn: '3D Answer: intercepts at x=1, y=2, z=3',
          variants: [
            {
              label: '6x + 3y + 2z = 6',
              kind: 'planes',
              planes: { a: 6, b: 3, c: 2, d: 6, showRefPlane: false, showIntercepts: true, showCoordTraces: true, showNormal: true },
            },
            {
              label: 'y = x (เทียบ)',
              labelEn: 'y = x (Compare)',
              kind: 'planes',
              planes: { a: 1, b: -1, c: 0, d: 0, showRefPlane: false, showIntercepts: false, showCoordTraces: true, showNormal: true },
            },
          ],
        },
      },
    ],
  },

  {
    id: 6,
    lecture: 1,
    kind: 'concept',
    tagTh: 'ภาพรวมพื้นผิวกำลังสอง',
    tagEn: 'Quadric Surfaces Taxonomy',
    badgeEn: 'Lecture 1 • Quadrics',
    titleTh: 'สมการพื้นผิวกำลังสองและประเภทของพื้นผิว',
    titleEn: 'General Quadratic Equation & Surface Types',
    embed3D: 'ch2_quadric_gallery',
    embedHintTh: 'กดปุ่มด้านล่างเพื่อดูรูปทรงทั้ง 6 ชนิดใน 3 มิติเทียบกัน',
    embedHintEn: 'Tap below to compare all 6 quadric types in 3D',
    cards: [
      {
        heading: 'สมการกำลังสอง 3 ตัวแปรรูปทั่วไป',
        formulas: [
          {
            latex: 'Ax^2 + By^2 + Cz^2 + Dxy + Exz + Fyz + Gx + Hy + Iz + J = 0',
            tone: 'sky',
          },
        ],
        note: 'รอยตัด (Trace / Cross-section): เส้นโค้งที่ได้จากการนำระนาบ (เช่น x=k, y=k, z=k) มาตัดพื้นผิว',
      },
      {
        heading: 'ตารางจำแนกรูปทรงสำคัญ (9 รูปทรง)',
        bullets: [
          '**6 Quadrics (ครบ 3 ตัวแปร):** ทรงรี (Ellipsoid), ไฮเพอร์โบลาเชิงวงรีหนึ่งชิ้น (Hyperboloid of One Sheet), ไฮเพอร์โบลาเชิงวงรีสองชิ้น (Hyperboloid of Two Sheets), กรวยเชิงวงรี (Elliptic Cone), พาราโบลาเชิงวงรี (Elliptic Paraboloid), ทรงพาราโบลาเชิงไฮเพอร์โบลา หรือ รูปอานม้า (Hyperbolic Paraboloid)',
          '**3 Cylinders (ขาด 1 ตัวแปร):** ทรงกระบอกเชิงวงรี (Elliptic Cylinder), ทรงกระบอกเชิงไฮเพอร์โบลา (Hyperbolic Cylinder), ทรงกระบอกเชิงพาราโบลา (Parabolic Cylinder)',
        ],
      },
    ],
    cardsEn: [
      {
        heading: 'General Second-Degree Equation in Three Variables',
        formulas: [
          {
            latex: 'Ax^2 + By^2 + Cz^2 + Dxy + Exz + Fyz + Gx + Hy + Iz + J = 0',
            tone: 'sky',
          },
        ],
        note: 'Trace (Cross-section): the 2D curve of intersection between a surface and a coordinate or parallel plane.',
      },
      {
        heading: 'Surface Classification (6 Quadrics + 3 Cylinders)',
        bullets: [
          '**6 Quadrics (all 3 variables present):** Ellipsoid, Hyperboloid of One Sheet, Hyperboloid of Two Sheets, Elliptic Cone, Elliptic Paraboloid, Hyperbolic Paraboloid (Saddle)',
          '**3 Cylinders (1 variable missing):** Elliptic Cylinder, Hyperbolic Cylinder, Parabolic Cylinder',
        ],
      },
    ],
  },

  {
    id: 7,
    lecture: 1,
    kind: 'concept',
    tagTh: 'ทรงรี (Ellipsoid)',
    tagEn: 'Ellipsoid',
    badgeEn: 'Lecture 1 • Ellipsoid',
    titleTh: 'ทรงรี (Ellipsoid): จุดตัดแกนและรอยตัด',
    titleEn: 'Ellipsoid: Intercepts & Cross-Section Traces',
    embed3D: 'ch2_ellipsoid',
    embedHintTh: 'เลื่อนระนาบตัด z = k ดูวงรีหดจนเป็นจุดที่ k = ±c แล้วหายไปเมื่อ |k| > c',
    embedHintEn: 'Slide plane z = k to watch ellipses shrink to a point at k = ±c and vanish for |k| > c',
    cards: [
      {
        heading: 'สมการรูปทั่วไปและรูปมาตรฐาน',
        formulas: [
          { label: 'รูปทั่วไป (A, B, C > 0)', latex: 'Ax^2 + By^2 + Cz^2 = J', tone: 'slate' },
          {
            label: 'รูปมาตรฐาน (a, b, c > 0)',
            latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1',
            tone: 'sky',
          },
        ],
        formulaCols: 2,
        bullets: [
          '**จุดตัดแกน:** $x$: $(\\pm a, 0, 0)$, $y$: $(0, \\pm b, 0)$, $z$: $(0, 0, \\pm c)$',
        ],
      },
      {
        heading: 'รอยตัดระนาบพิกัดและระนาบ z = k',
        formulas: [
          {
            label: 'ระนาบ xy (z=0) / xz / yz',
            latex: '\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1 \\quad (\\text{วงรีทั้ง } 3 \\text{ ระนาบ})',
            tone: 'emerald',
          },
          {
            label: 'ระนาบขนาน z = k',
            latex: '\\frac{x^2}{a^2}+\\frac{y^2}{b^2} = 1 - \\frac{k^2}{c^2}',
            tone: 'amber',
          },
        ],
        bullets: [
          '$|k| < c \\Rightarrow$ **วงรี**, $|k| = c \\Rightarrow$ **จุด $(0,0,\\pm c)$**, $|k| > c \\Rightarrow$ **ไม่มีรอยตัด**',
        ],
      },
    ],
    cardsEn: [
      {
        heading: 'General & Standard Equations',
        formulas: [
          { label: 'General (A, B, C > 0)', latex: 'Ax^2 + By^2 + Cz^2 = J', tone: 'slate' },
          {
            label: 'Standard (a, b, c > 0)',
            latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1',
            tone: 'sky',
          },
        ],
        formulaCols: 2,
        bullets: [
          '**Axis Intercepts:** $x$: $(\\pm a, 0, 0)$, $y$: $(0, \\pm b, 0)$, $z$: $(0, 0, \\pm c)$',
        ],
      },
      {
        heading: 'Coordinate Traces & Parallel Plane z = k',
        formulas: [
          {
            label: 'xy / xz / yz-traces',
            latex: '\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1 \\quad (\\text{Ellipses in all 3 planes})',
            tone: 'emerald',
          },
          {
            label: 'Parallel plane z = k',
            latex: '\\frac{x^2}{a^2}+\\frac{y^2}{b^2} = 1 - \\frac{k^2}{c^2}',
            tone: 'amber',
          },
        ],
        bullets: [
          '$|k| < c \\Rightarrow$ **Ellipse**, $|k| = c \\Rightarrow$ **Point $(0,0,\\pm c)$**, $|k| > c \\Rightarrow$ **No trace**',
        ],
      },
    ],
  },

  {
    id: 8,
    lecture: 1,
    kind: 'example',
    tagTh: 'ตัวอย่างทรงรี 1',
    tagEn: 'Ellipsoid Example 1',
    badgeEn: 'Lecture 1 • Ellipsoid',
    titleTh: 'ตัวอย่าง: วิเคราะห์และวาดกราฟทรงรี 9x² + 4y² + z² = 36',
    titleEn: 'Example: Analyze & Sketch 9x² + 4y² + z² = 36',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 1 (Ellipsoid)',
        labelEn: 'Example 1 (Ellipsoid)',
        promptTh:
          'กำหนดให้ $9x^2 + 4y^2 + z^2 = 36$ จงจัดให้อยู่ในรูปมาตรฐาน หาจุดตัดแกนพิกัด รอยตัดบนระนาบพิกัด รอยตัดบนระนาบ $x = 3,\\; y = 3$ และ $z = 3$ พร้อมทั้งวาดรูปโดยคร่าว',
        promptEn:
          'Given $9x^2 + 4y^2 + z^2 = 36$, rewrite in standard form, find axis intercepts, coordinate traces, traces on $x = 3,\\; y = 3,\\; z = 3$, and sketch the surface.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'กดแสดงรูป 3D เพื่อตรวจรอยตัดบนระนาบ x=3 (ไม่มี), y=3 (จุด), z=3 (วงรี)',
          hintEn: 'Reveal 3D & test slices z=3 (ellipse), y=3 (point), x=3 (none)',
          variants: [
            {
              label: 'z = 3 (วงรี)',
              labelEn: 'z = 3 (Ellipse)',
              kind: 'quadrics',
              quadrics: {
                mode: 'ellipsoid',
                symmetryAxis: 'z',
                a: 1.3,
                b: 1.95,
                c: 3.9,
                slicingEnabled: true,
                slicePlane: 'z',
                sliceK: 1.95,
              },
            },
            {
              label: 'y = 3 (จุดสัมผัส)',
              labelEn: 'y = 3 (Tangent Pt)',
              kind: 'quadrics',
              quadrics: {
                mode: 'ellipsoid',
                symmetryAxis: 'z',
                a: 1.3,
                b: 1.95,
                c: 3.9,
                slicingEnabled: true,
                slicePlane: 'y',
                sliceK: 1.95,
              },
            },
            {
              label: 'x = 3 (ไม่มีรอยตัด)',
              labelEn: 'x = 3 (No Trace)',
              kind: 'quadrics',
              quadrics: {
                mode: 'ellipsoid',
                symmetryAxis: 'z',
                a: 1.3,
                b: 1.95,
                c: 3.9,
                slicingEnabled: true,
                slicePlane: 'x',
                sliceK: 1.95,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 9,
    lecture: 1,
    kind: 'example',
    tagTh: 'ตัวอย่างทรงรี 2',
    tagEn: 'Ellipsoid Example 2',
    badgeEn: 'Lecture 1 • Ellipsoid',
    titleTh: 'ตัวอย่าง: วิเคราะห์และวาดกราฟ x² + 4y² + z² - 16 = 0',
    titleEn: 'Example: Classify & Sketch x² + 4y² + z² - 16 = 0',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 2 (Ellipsoid)',
        labelEn: 'Example 2 (Ellipsoid)',
        promptTh:
          'กำหนดให้ $x^2 + 4y^2 + z^2 - 16 = 0$ จงทำให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดตัดแกนพิกัด รอยตัดบนระนาบพิกัด รอยตัดบนระนาบ $z = 3,\\; y = 4$ และ $x = 5$ พร้อมทั้งวาดรูปโดยคร่าว',
        promptEn:
          'Rewrite $x^2 + 4y^2 + z^2 - 16 = 0$ in standard form, classify the surface, find intercepts, coordinate traces, traces at $z = 3,\\; y = 4,\\; x = 5$, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'เฉลย 3D: ทรงรี x²/4² + y²/2² + z²/4² = 1 (ตัด z=3 ได้วงรี; y=4, x=5 ไม่มีรอยตัด)',
          hintEn: '3D Answer: x²/4² + y²/2² + z²/4² = 1',
          variants: [
            {
              label: 'z = 3 (วงรี)',
              labelEn: 'z = 3 (Ellipse)',
              kind: 'quadrics',
              quadrics: {
                mode: 'ellipsoid',
                symmetryAxis: 'z',
                a: 4,
                b: 2,
                c: 4,
                slicingEnabled: true,
                slicePlane: 'z',
                sliceK: 3,
              },
            },
            {
              label: 'y = 4 (ไม่มี)',
              labelEn: 'y = 4 (None)',
              kind: 'quadrics',
              quadrics: {
                mode: 'ellipsoid',
                symmetryAxis: 'z',
                a: 4,
                b: 2,
                c: 4,
                slicingEnabled: true,
                slicePlane: 'y',
                sliceK: 4,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 10,
    lecture: 1,
    kind: 'concept',
    tagTh: 'ไฮเพอร์โบลาเชิงวงรี 1 ชิ้น',
    tagEn: 'Hyperboloid of One Sheet',
    badgeEn: 'Lecture 1 • One Sheet',
    titleTh: 'ไฮเพอร์โบลาเชิงวงรีหนึ่งชิ้น (Hyperboloid of One Sheet)',
    titleEn: 'Hyperboloid of One Sheet',
    embed3D: 'ch2_hyperboloid1',
    embedHintTh: 'สลับแกนสมมาตร (x / y / z) ดูทิศการเปิดของท่อ และเลื่อนระนาบตัด k',
    embedHintEn: 'Switch symmetry axis (x / y / z) and drag slice k',
    cards: [
      {
        heading: 'สมการรูปมาตรฐาน (เทอมลบมี 1 ตัว)',
        formulas: [
          {
            label: 'แกน z (ลบที่ z)',
            latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} - \\frac{z^2}{c^2} = 1',
            tone: 'sky',
          },
          {
            label: 'แกน y / แกน x',
            latex: '\\frac{x^2}{a^2}-\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1, \\quad -\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1',
            tone: 'slate',
          },
        ],
        bullets: [
          'แกนของรูปทรงตรงกับ **ตัวแปรที่มีเครื่องหมายลบ** (ไม่มีจุดตัดแกนนั้น)',
        ],
      },
      {
        heading: 'จุดตัดแกน & รอยตัด (กรณีแกน z)',
        bullets: [
          '**จุดตัดแกน:** $x$: $(\\pm a, 0, 0)$, $y$: $(0, \\pm b, 0)$, แกน $z$: **ไม่มีจุดตัด**',
          '**รอยตัดระนาบ $xy$ ($z=0$):** $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ (**วงรี** คอคอด)',
          '**รอยตัดระนาบ $xz$ และ $yz$:** ไฮเพอร์โบลา (และที่ $z=k$ ใดๆ ได้วงรีเสมอ)',
        ],
      },
    ],
    cardsEn: [
      {
        heading: 'Standard Forms (Exactly 1 Negative Squared Term)',
        formulas: [
          {
            label: 'Along z-axis',
            latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} - \\frac{z^2}{c^2} = 1',
            tone: 'sky',
          },
          {
            label: 'Along y-axis / x-axis',
            latex: '\\frac{x^2}{a^2}-\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1, \\quad -\\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1',
            tone: 'slate',
          },
        ],
        bullets: [
          'Symmetry axis matches the **negative squared variable** (no intercept on that axis)',
        ],
      },
      {
        heading: 'Intercepts & Traces (z-axis Case)',
        bullets: [
          '**Intercepts:** $x$: $(\\pm a,0,0)$, $y$: $(0,\\pm b,0)$, **no $z$-intercept**',
          '**$xy$-trace ($z=0$):** $\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1$ (**ellipse** at waist)',
          '**$xz$ & $yz$-traces:** hyperbolas; every $z=k$ slice is an ellipse',
        ],
      },
    ],
  },

  {
    id: 11,
    lecture: 1,
    kind: 'example',
    tagTh: 'ตัวอย่างไฮเพอร์โบลาเชิงวงรี 1 ชิ้น (1)',
    tagEn: 'One Sheet Example 1',
    badgeEn: 'Lecture 1 • One Sheet',
    titleTh: 'ตัวอย่าง: ไฮเพอร์โบลาเชิงวงรีหนึ่งชิ้นตามแกน z (12x² + 3y² - 4z² = 12)',
    titleEn: 'Example: Hyperboloid of One Sheet 12x² + 3y² - 4z² = 12',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 1 (แกน z)',
        labelEn: 'Example 1 (z-axis)',
        promptTh:
          'กำหนดให้ $12x^2 + 3y^2 - 4z^2 = 12$ จงจัดให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดตัดแกนพิกัด รอยตัดระนาบพิกัด รอยตัดบนระนาบ $z = 3$ พร้อมทั้งเขียนกราฟอย่างคร่าวๆ',
        promptEn:
          'Rewrite $12x^2 + 3y^2 - 4z^2 = 12$ in standard form, classify the surface, find intercepts, coordinate traces, trace on $z = 3$, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'เฉลย 3D: แกน z, รอยตัด z=3 เป็นวงรี x²/4 + y²/16 = 1',
          hintEn: '3D Answer: z-axis hyperboloid; z=3 trace is an ellipse',
          variants: [
            {
              label: 'z = 3',
              kind: 'quadrics',
              quadrics: {
                mode: 'hyperboloid_1',
                symmetryAxis: 'z',
                a: 1,
                b: 2,
                c: 1.732,
                slicingEnabled: true,
                slicePlane: 'z',
                sliceK: 3,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 12,
    lecture: 1,
    kind: 'example',
    tagTh: 'ตัวอย่างไฮเพอร์โบลาเชิงวงรี 1 ชิ้น (2)',
    tagEn: 'One Sheet Example 2',
    badgeEn: 'Lecture 1 • One Sheet',
    titleTh: 'ตัวอย่าง: ไฮเพอร์โบลาเชิงวงรีหนึ่งชิ้นตามแกน y (9x² - 4y² + z² - 36 = 0)',
    titleEn: 'Example: Hyperboloid of One Sheet 9x² - 4y² + z² - 36 = 0',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 2 (แกน y)',
        labelEn: 'Example 2 (y-axis)',
        promptTh:
          'กำหนดให้ $9x^2 - 4y^2 + z^2 - 36 = 0$ จงจัดให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดตัดแกนพิกัด รอยตัดระนาบพิกัด รอยตัดบนระนาบ $z = 6$ (สังเกตเส้นตรง $2$ เส้น!) พร้อมเขียนกราฟ',
        promptEn:
          'Rewrite $9x^2 - 4y^2 + z^2 - 36 = 0$ in standard form, classify, find intercepts, coordinate traces, trace at $z = 6$ (two intersecting lines!), and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'เฉลย 3D: แกน y (แสดงเทียบสัดส่วน 0.6x) เมื่อตัด z=6 ได้เส้นตรง 2 เส้นตัดกัน!',
          hintEn: '3D Answer: opens along y; z=6 slice gives two intersecting lines!',
          variants: [
            {
              label: 'z = 6 (เส้นตรงตัดกัน)',
              labelEn: 'z = 6 (Intersecting Lines)',
              kind: 'quadrics',
              quadrics: {
                mode: 'hyperboloid_1',
                symmetryAxis: 'y',
                a: 1.2,
                b: 3.6,
                c: 1.8,
                slicingEnabled: true,
                slicePlane: 'z',
                sliceK: 3.6,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 13,
    lecture: 1,
    kind: 'example',
    tagTh: 'ฝึกหัด One Sheet 3',
    tagEn: 'One Sheet Practice 3',
    badgeEn: 'Lecture 1 • One Sheet',
    titleTh: 'ฝึกหัด: จัดรูปสมการ 4x² - 16y² - 9z² + 16 = 0',
    titleEn: 'Practice: Classify & Sketch 4x² - 16y² - 9z² + 16 = 0',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ข้อสังเกตเครื่องหมาย +16!',
        labelEn: 'Watch the +16 sign!',
        promptTh:
          'จากสมการ $4x^2 - 16y^2 - 9z^2 + 16 = 0$ จงจัดให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดตัดแกน รอยตัดระนาบพิกัด และรอยตัดบนระนาบ $x = 2$ พร้อมเขียนกราฟอย่างคร่าวๆ',
        promptEn:
          'Rewrite $4x^2 - 16y^2 - 9z^2 + 16 = 0$ in standard form, classify, find intercepts, coordinate traces, trace on $x = 2$, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'ย้าย +16 เป็น -16 แล้วหารลบตลอด → ทรงเปิดตามแกน x!',
          hintEn: 'Move +16 and divide by -16 → One Sheet along x-axis!',
          variants: [
            {
              label: 'x = 2',
              kind: 'quadrics',
              quadrics: {
                mode: 'hyperboloid_1',
                symmetryAxis: 'x',
                a: 1,
                b: 1.33,
                c: 2,
                slicingEnabled: true,
                slicePlane: 'x',
                sliceK: 2,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 14,
    lecture: 1,
    kind: 'concept',
    tagTh: 'ไฮเพอร์โบลาเชิงวงรี 2 ชิ้น',
    tagEn: 'Hyperboloid of Two Sheets',
    badgeEn: 'Lecture 1 • Two Sheets',
    titleTh: 'ไฮเพอร์โบลาเชิงวงรีสองชิ้น (Hyperboloid of Two Sheets)',
    titleEn: 'Hyperboloid of Two Sheets',
    embed3D: 'ch2_hyperboloid2',
    embedHintTh: 'เลื่อนระนาบตัด k ผ่านตรงกลางเพื่อดูช่วง “ไม่มีรอยตัด” ระหว่างยอดทั้ง 2',
    embedHintEn: 'Slide k across the middle gap to see where no trace exists',
    cards: [
      {
        heading: 'สมการรูปมาตรฐาน (เทอมลบมี 2 ตัว)',
        formulas: [
          {
            label: 'แกน z (บวกที่ z)',
            latex: '-\\frac{x^2}{a^2} - \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1',
            tone: 'sky',
          },
          {
            label: 'แกน x / แกน y',
            latex: '\\frac{x^2}{a^2}-\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1, \\quad -\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1',
            tone: 'slate',
          },
        ],
        bullets: [
          'แกนของรูปทรงตรงกับ **ตัวแปรเดียวที่มีเครื่องหมายบวก**',
        ],
      },
      {
        heading: 'จุดตัดแกน & รอยตัด (กรณีแกน z)',
        bullets: [
          '**จุดตัดแกน:** ตัดเฉพาะแกน $z$ ที่ $(0, 0, c)$ และ $(0, 0, -c)$ (ไม่ตัดแกน $x, y$)',
          '**ระนาบ $xy$ ($z=0$):** $-\\frac{x^2}{a^2}-\\frac{y^2}{b^2}=1$ → **ไม่มีรอยตัด**',
          '**ระนาบ $xz$ และ $yz$:** ไฮเพอร์โบลา; ระนาบ $z=k$ มีรอยตัดเป็นวงรีเมื่อ $|k|>c$',
        ],
      },
    ],
    cardsEn: [
      {
        heading: 'Standard Forms (Exactly 2 Negative Squared Terms)',
        formulas: [
          {
            label: 'Along z-axis',
            latex: '-\\frac{x^2}{a^2} - \\frac{y^2}{b^2} + \\frac{z^2}{c^2} = 1',
            tone: 'sky',
          },
          {
            label: 'Along x-axis / y-axis',
            latex: '\\frac{x^2}{a^2}-\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1, \\quad -\\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1',
            tone: 'slate',
          },
        ],
        bullets: [
          'Opening axis corresponds to the **single positive squared variable**',
        ],
      },
      {
        heading: 'Intercepts & Traces (z-axis Case)',
        bullets: [
          '**Intercepts:** Only $(0, 0, \\pm c)$ on the $z$-axis (no $x$ or $y$ intercepts)',
          '**$xy$-trace ($z=0$):** impossible → **no trace** in the gap $|k| < c$',
          '**$xz$ & $yz$-traces:** hyperbolas; $z=k$ yields ellipses for $|k| > c$',
        ],
      },
    ],
  },

  {
    id: 15,
    lecture: 1,
    kind: 'example',
    tagTh: 'ตัวอย่างไฮเพอร์โบลาเชิงวงรี 2 ชิ้น (1)',
    tagEn: 'Two Sheets Example 1',
    badgeEn: 'Lecture 1 • Two Sheets',
    titleTh: 'ตัวอย่าง: ไฮเพอร์โบลาเชิงวงรีสองชิ้นแกน x (4x² - 16y² - 9z² = 25)',
    titleEn: 'Example: Two Sheets 4x² - 16y² - 9z² = 25',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 1 (แกน x)',
        labelEn: 'Example 1 (x-axis)',
        promptTh:
          'จากสมการ $4x^2 - 16y^2 - 9z^2 = 25$ จงจัดให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดตัดแกน รอยตัดระนาบพิกัด รอยตัดบนระนาบ $x = 2$ พร้อมทั้งเขียนกราฟอย่างคร่าวๆ',
        promptEn:
          'Rewrite $4x^2 - 16y^2 - 9z^2 = 25$ in standard form, classify, find intercepts, coordinate traces, trace at $x = 2$, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'จุดยอดอยู่ที่ (±2.5, 0, 0) ดังนั้น x=2 อยู่ตรงกลางช่องว่าง ไม่มีรอยตัด',
          hintEn: 'Vertices at (±2.5, 0, 0), so x=2 lies inside the empty gap',
          variants: [
            {
              label: 'x = 2 (ไม่มีรอยตัด)',
              labelEn: 'x = 2 (No Trace)',
              kind: 'quadrics',
              quadrics: {
                mode: 'hyperboloid_2',
                symmetryAxis: 'x',
                a: 1.25,
                b: 1.67,
                c: 2.5,
                slicingEnabled: true,
                slicePlane: 'x',
                sliceK: 2,
              },
            },
            {
              label: 'x = 3.5 (วงรี)',
              labelEn: 'x = 3.5 (Ellipse)',
              kind: 'quadrics',
              quadrics: {
                mode: 'hyperboloid_2',
                symmetryAxis: 'x',
                a: 1.25,
                b: 1.67,
                c: 2.5,
                slicingEnabled: true,
                slicePlane: 'x',
                sliceK: 3.5,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 16,
    lecture: 1,
    kind: 'example',
    tagTh: 'ตัวอย่างไฮเพอร์โบลาเชิงวงรี 2 ชิ้น (2)',
    tagEn: 'Two Sheets Example 2',
    badgeEn: 'Lecture 1 • Two Sheets',
    titleTh: 'ตัวอย่าง: ไฮเพอร์โบลาเชิงวงรีสองชิ้นแกน y (36x² - 16y² + 9z² + 144 = 0)',
    titleEn: 'Example: Two Sheets 36x² - 16y² + 9z² + 144 = 0',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 2 (แกน y)',
        labelEn: 'Example 2 (y-axis)',
        promptTh:
          'จากสมการ $36x^2 - 16y^2 + 9z^2 + 144 = 0$ จงจัดให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดตัดแกน รอยตัดระนาบพิกัด พร้อมทั้งเขียนกราฟของพื้นผิว',
        promptEn:
          'Rewrite $36x^2 - 16y^2 + 9z^2 + 144 = 0$ in standard form, classify the surface, find intercepts & coordinate traces, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'หารด้วย -144 ได้ -x²/4 + y²/9 - z²/16 = 1 (เปิดตามแกน y, ยอด ±3)',
          hintEn: 'Divide by -144 → -x²/4 + y²/9 - z²/16 = 1 (along y-axis)',
          variants: [
            {
              label: 'y = 3.5',
              kind: 'quadrics',
              quadrics: {
                mode: 'hyperboloid_2',
                symmetryAxis: 'y',
                a: 1.6,
                b: 3.2,
                c: 2.4,
                slicingEnabled: true,
                slicePlane: 'y',
                sliceK: 3.2,
              },
            },
          ],
        },
      },
    ],
  },

  // ==================== LECTURE 2 (Slides 17 - 35) ====================
  {
    id: 17,
    lecture: 2,
    kind: 'concept',
    tagTh: 'กรวยเชิงวงรี (Elliptic Cone)',
    tagEn: 'Elliptic Cone',
    badgeEn: 'Lecture 2 • Cone',
    titleTh: 'กรวยเชิงวงรี (Elliptic Cone)',
    titleEn: 'Elliptic Cone',
    embed3D: 'ch2_cone',
    embedHintTh: 'เลื่อนระนาบตัด k เพื่อดูคู่เส้นตรงตัดกันที่ (0,0,0) และวงรีเมื่อ k ≠ 0',
    embedHintEn: 'Slide k to see intersecting lines and ellipses for k != 0',
    cards: [
      {
        heading: 'สมการรูปมาตรฐาน (ฝั่งขวาเป็นเทอมกำลังสอง ไม่ใช่ 1)',
        formulas: [
          {
            label: 'แกน z',
            latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = \\frac{z^2}{c^2}',
            tone: 'sky',
          },
          {
            label: 'แกน y / แกน x',
            latex: '\\frac{x^2}{a^2}+\\frac{z^2}{c^2}=\\frac{y^2}{b^2}, \\quad \\frac{y^2}{b^2}+\\frac{z^2}{c^2}=\\frac{x^2}{a^2}',
            tone: 'slate',
          },
        ],
        bullets: [
          '**จุดตัดแกน:** มีจุดตัดเดียวคือจุดยอด $(0, 0, 0)$',
        ],
      },
      {
        heading: 'รอยตัดระนาบพิกัด (กรณีแกน z)',
        formulas: [
          {
            label: 'xz / yz-trace',
            latex: 'z = \\pm\\frac{c}{a}x \\quad \\text{และ} \\quad z = \\pm\\frac{c}{b}y \\quad (\\text{เส้นตรง } 2 \\text{ เส้นตัดกัน})',
            tone: 'rose',
          },
        ],
        bullets: [
          '**ระนาบ $xy$ ($z=0$):** จุด $(0, 0, 0)$; ระนาบ $z = k \\neq 0 \\Rightarrow$ **วงรี**',
        ],
      },
    ],
    cardsEn: [
      {
        heading: 'Standard Equations (Homogeneous Quadratic = 0)',
        formulas: [
          {
            label: 'Along z-axis',
            latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = \\frac{z^2}{c^2}',
            tone: 'sky',
          },
          {
            label: 'Along y-axis / x-axis',
            latex: '\\frac{x^2}{a^2}+\\frac{z^2}{c^2}=\\frac{y^2}{b^2}, \\quad \\frac{y^2}{b^2}+\\frac{z^2}{c^2}=\\frac{x^2}{a^2}',
            tone: 'slate',
          },
        ],
        bullets: [
          '**Intercepts:** Only the vertex at the origin $(0, 0, 0)$',
        ],
      },
      {
        heading: 'Coordinate Traces (z-axis Case)',
        formulas: [
          {
            label: 'xz & yz-traces',
            latex: 'z = \\pm\\frac{c}{a}x \\quad\\text{and}\\quad z = \\pm\\frac{c}{b}y \\quad (\\text{Pair of Lines})',
            tone: 'rose',
          },
        ],
        bullets: [
          '**$xy$-trace ($z=0$):** point $(0, 0, 0)$; parallel slices $z = k \\neq 0$ yield **ellipses**',
        ],
      },
    ],
  },

  {
    id: 18,
    lecture: 2,
    kind: 'example',
    tagTh: 'ตัวอย่างกรวย 1',
    tagEn: 'Elliptic Cone Example 1',
    badgeEn: 'Lecture 2 • Cone',
    titleTh: 'ตัวอย่าง: กรวยเชิงวงรีแกน x (16y² + 9z² = 36x²)',
    titleEn: 'Example: Elliptic Cone 16y² + 9z² = 36x²',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 1 (กรวยแกน x)',
        labelEn: 'Example 1 (x-axis Cone)',
        promptTh:
          'จากสมการ $16y^2 + 9z^2 = 36x^2$ จงจัดให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดตัดแกน รอยตัดระนาบพิกัด พร้อมทั้งเขียนกราฟของพื้นผิว',
        promptEn:
          'Rewrite $16y^2 + 9z^2 = 36x^2$ in standard form, classify, find intercepts & coordinate traces, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'กรวยแกน x: ที่ y=0 และ z=0 ได้คู่เส้นตรงตัดกัน; ตัด x=2 ได้วงรี',
          hintEn: 'Cone along x-axis; slice x=2 gives an ellipse',
          variants: [
            {
              label: 'x = 2',
              kind: 'quadrics',
              quadrics: {
                mode: 'cone',
                symmetryAxis: 'x',
                a: 1.5,
                b: 2,
                c: 1,
                slicingEnabled: true,
                slicePlane: 'x',
                sliceK: 2,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 19,
    lecture: 2,
    kind: 'example',
    tagTh: 'ตัวอย่างกรวย 2 (EP Drill)',
    tagEn: 'Elliptic Cone Example 2',
    badgeEn: 'Lecture 2 • Cone',
    titleTh: 'ตัวอย่าง: กรวยเชิงวงรีแกน y (2x² + 6z² = 12y²)',
    titleEn: 'Example: Classify & Sketch 2x² + 6z² = 12y²',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 2 (กรวยแกน y)',
        labelEn: 'Example 2 (y-axis Cone)',
        promptTh:
          'ให้ $2x^2 + 6z^2 = 12y^2$ จงทำให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดตัดแกนพิกัด รอยตัดระนาบพิกัด พร้อมทั้งเขียนกราฟของพื้นผิวโดยคร่าว',
        promptEn:
          'Classify and sketch the graph of $2x^2 + 6z^2 = 12y^2$. Also find the $x$-, $y$-, $z$-intercepts and the $xy$-, $xz$-, $yz$-traces.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'กรวยแกน y: x²/6 + z²/2 = y² (รอยตัด xz เป็นจุดกำเนิด)',
          hintEn: 'Cone along y-axis: x²/6 + z²/2 = y²',
          variants: [
            {
              label: 'y = 2',
              kind: 'quadrics',
              quadrics: {
                mode: 'cone',
                symmetryAxis: 'y',
                a: 2.45,
                b: 1.41,
                c: 1,
                slicingEnabled: true,
                slicePlane: 'y',
                sliceK: 2,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 20,
    lecture: 2,
    kind: 'concept',
    tagTh: 'พาราโบลาเชิงวงรี',
    tagEn: 'Elliptic Paraboloid',
    badgeEn: 'Lecture 2 • Paraboloid',
    titleTh: 'พาราโบลาเชิงวงรี (Elliptic Paraboloid)',
    titleEn: 'Elliptic Paraboloid',
    embed3D: 'ch2_paraboloid',
    embedHintTh: 'ลองสลับ c > 0 (หงาย) กับ c < 0 (คว่ำ) และเปลี่ยนแกนสมมาตร x / y / z',
    embedHintEn: 'Toggle c > 0 vs c < 0 and symmetry axes x / y / z',
    cards: [
      {
        heading: 'สมการรูปมาตรฐาน (1 ตัวแปรเป็นกำลังหนึ่ง)',
        formulas: [
          { label: 'แกน z', latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = cz', tone: 'sky' },
          {
            label: 'แกน x / แกน y',
            latex: '\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=ax, \\qquad \\frac{x^2}{a^2}+\\frac{z^2}{c^2}=by',
            tone: 'slate',
          },
        ],
        bullets: [
          'ชามเปิดไปตามแนวแกนของ **ตัวแปรกำลังหนึ่ง** (เช่น $c>0$ เปิดทาง $+z$, $c<0$ เปิดทาง $-z$)',
        ],
      },
      {
        heading: 'จุดตัดแกน & รอยตัด (กรณีแกน z, c > 0)',
        bullets: [
          '**จุดตัดแกน:** จุดยอด $(0, 0, 0)$',
          '**ระนาบ $xy$ ($z=0$):** จุด $(0, 0, 0)$; ระนาบ $z = k > 0$ ได้ **วงรี**, $z = k < 0$ ไม่มีรอยตัด',
          '**ระนาบ $xz$ และ $yz$:** **พาราโบลา** $x^2 = a^2 cz$ และ $y^2 = b^2 cz$',
        ],
      },
    ],
    cardsEn: [
      {
        heading: 'Standard Forms (One Linear Variable)',
        formulas: [
          { label: 'Along z-axis', latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = cz', tone: 'sky' },
          {
            label: 'Along x-axis / y-axis',
            latex: '\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=ax, \\qquad \\frac{x^2}{a^2}+\\frac{z^2}{c^2}=by',
            tone: 'slate',
          },
        ],
        bullets: [
          'Bowl opens along the **linear variable axis** ($c>0$: positive side, $c<0$: negative side)',
        ],
      },
      {
        heading: 'Intercepts & Traces (z-axis, c > 0)',
        bullets: [
          '**Intercepts:** Vertex at $(0, 0, 0)$',
          '**$xy$-trace ($z=0$):** point $(0, 0, 0)$; $z = k > 0 \\Rightarrow$ **ellipses**, $k < 0 \\Rightarrow$ **no trace**',
          '**$xz$ & $yz$-traces:** **parabolas** $x^2 = a^2 cz$ and $y^2 = b^2 cz$',
        ],
      },
    ],
  },

  {
    id: 21,
    lecture: 2,
    kind: 'example',
    tagTh: 'ตัวอย่าง Elliptic Paraboloid 1',
    tagEn: 'Elliptic Paraboloid Example 1',
    badgeEn: 'Lecture 2 • Paraboloid',
    titleTh: 'ตัวอย่าง: พาราโบลาเชิงวงรีแกน y (4x² - 9y + 16z² = 0)',
    titleEn: 'Example: Elliptic Paraboloid 4x² - 9y + 16z² = 0',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 1 (เปิดทาง +y)',
        labelEn: 'Example 1 (+y-axis)',
        promptTh:
          'ให้ $4x^2 - 9y + 16z^2 = 0$ จงทำให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดตัดแกนพิกัด รอยตัดระนาบพิกัด พร้อมทั้งเขียนกราฟของพื้นผิวโดยคร่าว',
        promptEn:
          'Rewrite $4x^2 - 9y + 16z^2 = 0$ in standard form, classify, find intercepts & coordinate traces, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'เฉลย 3D: ชามพาราโบลาเปิดไปทาง +y; รอยตัด xy และ yz เป็นพาราโบลา',
          hintEn: '3D Answer: opens toward +y; slice y=2 gives an ellipse',
          variants: [
            {
              label: 'y = 2 (วงรี)',
              labelEn: 'y = 2 (Ellipse)',
              kind: 'quadrics',
              quadrics: {
                mode: 'elliptic_paraboloid',
                symmetryAxis: 'y',
                paraboloidSign: 1,
                a: 1.5,
                b: 0.75,
                c: 1,
                slicingEnabled: true,
                slicePlane: 'y',
                sliceK: 2,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 22,
    lecture: 2,
    kind: 'example',
    tagTh: 'ตัวอย่างพาราโบลาเชิงวงรี 2',
    tagEn: 'Elliptic Paraboloid Example 2',
    badgeEn: 'Lecture 2 • Paraboloid',
    titleTh: 'ตัวอย่าง: พาราโบลาเชิงวงรีคว่ำทาง -z (4x² + 16y² + 9z = 0)',
    titleEn: 'Example: Downward Paraboloid 4x² + 16y² + 9z = 0',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 2 (คว่ำทาง -z)',
        labelEn: 'Example 2 (-z-axis)',
        promptTh:
          'ให้ $4x^2 + 16y^2 + 9z = 0$ จงจัดให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดตัดแกน รอยตัดระนาบพิกัด รอยตัดระนาบ $z = 2$ พร้อมทั้งเขียนกราฟโดยคร่าว',
        promptEn:
          'Rewrite $4x^2 + 16y^2 + 9z = 0$ in standard form, classify, find intercepts, traces, trace on $z = 2$, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'คว่ำลงตาม -z: ระนาบ z=2 อยู่ด้านบนจึงไม่มีรอยตัด; ลองเทียบ z=-2',
          hintEn: 'Opens downward (-z): z=2 has no trace; try z=-2',
          variants: [
            {
              label: 'z = 2 (ไม่มีรอยตัด)',
              labelEn: 'z = 2 (No Trace)',
              kind: 'quadrics',
              quadrics: {
                mode: 'elliptic_paraboloid',
                symmetryAxis: 'z',
                paraboloidSign: -1,
                a: 1.5,
                b: 0.75,
                c: 1,
                slicingEnabled: true,
                slicePlane: 'z',
                sliceK: 2,
              },
            },
            {
              label: 'z = -2 (วงรี)',
              labelEn: 'z = -2 (Ellipse)',
              kind: 'quadrics',
              quadrics: {
                mode: 'elliptic_paraboloid',
                symmetryAxis: 'z',
                paraboloidSign: -1,
                a: 1.5,
                b: 0.75,
                c: 1,
                slicingEnabled: true,
                slicePlane: 'z',
                sliceK: -2,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 23,
    lecture: 2,
    kind: 'concept',
    tagTh: 'รูปอานม้า (Saddle)',
    tagEn: 'Hyperbolic Paraboloid',
    badgeEn: 'Lecture 2 • Saddle',
    titleTh: 'ทรงพาราโบลาเชิงไฮเพอร์โบลา หรือ รูปอานม้า',
    titleEn: 'Hyperbolic Paraboloid (Saddle Surface)',
    embed3D: 'ch2_saddle',
    embedHintTh: 'เลื่อน z = k จากบวก → 0 → ลบ สังเกตไฮเพอร์โบลากลับแกนที่ z = 0!',
    embedHintEn: 'Scrub z = k from + to 0 to - to see the hyperbolas flip axes!',
    cards: [
      {
        heading: 'สมการรูปมาตรฐาน (เทอมกำลังสองต่างเครื่องหมาย)',
        formulas: [
          {
            label: 'แกน z (ตัวอย่างรูปอานม้า)',
            latex: '\\frac{y^2}{b^2} - \\frac{x^2}{a^2} = cz \\qquad (a, b, c > 0)',
            tone: 'sky',
          },
          {
            label: 'แกน x / แกน y',
            latex: '\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=ax, \\qquad \\frac{x^2}{a^2}-\\frac{z^2}{c^2}=by',
            tone: 'slate',
          },
        ],
      },
      {
        heading: 'จุดตัดแกน & รอยตัดสุดคลาสสิก',
        bullets: [
          '**จุดตัดแกน:** $(0, 0, 0)$ (จุดอานม้า / Saddle Point)',
          '**ระนาบ $xy$ ($z=0$):** $y = \\pm \\frac{b}{a}x$ (**เส้นตรง $2$ เส้นตัดกัน**)',
          '**ระนาบ $xz$:** $-\\frac{x^2}{a^2}=cz$ (**พาราโบลาคว่ำ**)   |   **ระนาบ $yz$:** $\\frac{y^2}{b^2}=cz$ (**พาราโบลาหงาย**)',
          '**ระนาบ $z=\\pm k$ ($k>0$):** ไฮเพอร์โบลา (ที่ $z=+k$ เปิดตามแกน $y$, ที่ $z=-k$ เปิดตามแกน $x$)',
        ],
      },
    ],
    cardsEn: [
      {
        heading: 'Standard Forms (Opposite-Sign Squared Terms = Linear Term)',
        formulas: [
          {
            label: 'Along z-axis',
            latex: '\\frac{y^2}{b^2} - \\frac{x^2}{a^2} = cz \\qquad (a, b, c > 0)',
            tone: 'sky',
          },
          {
            label: 'Along x-axis / y-axis',
            latex: '\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=ax, \\qquad \\frac{x^2}{a^2}-\\frac{z^2}{c^2}=by',
            tone: 'slate',
          },
        ],
      },
      {
        heading: 'Intercepts & Key Cross-Section Traces',
        bullets: [
          '**Intercepts:** Origin $(0, 0, 0)$ (saddle point)',
          '**$xy$-trace ($z=0$):** $y = \\pm\\frac{b}{a}x$ (**two intersecting lines**)',
          '**$xz$-trace:** parabola opening **down**   |   **$yz$-trace:** parabola opening **up**',
          '**$z=\\pm k$ ($k>0$):** hyperbolas opening along $y$ for $+k$ and along $x$ for $-k$',
        ],
      },
    ],
  },

  {
    id: 24,
    lecture: 2,
    kind: 'example',
    tagTh: 'ตัวอย่าง Saddle (เพิ่มใหม่)',
    tagEn: 'Hyperbolic Paraboloid Example',
    badgeEn: 'Lecture 2 • Saddle',
    titleTh: 'ตัวอย่าง: วิเคราะห์และสเก็ตช์รูปอานม้า 9y² - 4x² = 36z',
    titleEn: 'Example: Analyze & Sketch Saddle 9y² - 4x² = 36z',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างคำนวณ (Hyperbolic Paraboloid)',
        labelEn: 'Worked Example (Saddle)',
        promptTh:
          'ให้สมการ $9y^2 - 4x^2 = 36z$ จงทำให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดตัดแกน รอยตัดบนระนาบ $xy, xz, yz$ และรอยตัดบนระนาบ $z = 1$ กับ $z = -1$ พร้อมสเก็ตช์กราฟ',
        promptEn:
          'Rewrite $9y^2 - 4x^2 = 36z$ in standard form, classify the surface, find intercepts, $xy/xz/yz$-traces, and horizontal traces at $z = 1$ and $z = -1$, then sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'สังเกต z=+1 เปิดตามแกน y ส่วน z=-1 เปิดตามแกน x และ z=0 ได้เส้นตรงตัดกัน',
          hintEn: 'Compare z=+1 (opens y), z=-1 (opens x), and z=0 (cross lines)',
          variants: [
            {
              label: 'z = +1',
              kind: 'quadrics',
              quadrics: {
                mode: 'hyperbolic_paraboloid',
                symmetryAxis: 'z',
                paraboloidSign: -1,
                a: 3,
                b: 2,
                c: 1,
                slicingEnabled: true,
                slicePlane: 'z',
                sliceK: 1,
              },
            },
            {
              label: 'z = 0 (กากบาท)',
              labelEn: 'z = 0 (Lines)',
              kind: 'quadrics',
              quadrics: {
                mode: 'hyperbolic_paraboloid',
                symmetryAxis: 'z',
                paraboloidSign: -1,
                a: 3,
                b: 2,
                c: 1,
                slicingEnabled: true,
                slicePlane: 'z',
                sliceK: 0,
              },
            },
            {
              label: 'z = -1',
              kind: 'quadrics',
              quadrics: {
                mode: 'hyperbolic_paraboloid',
                symmetryAxis: 'z',
                paraboloidSign: -1,
                a: 3,
                b: 2,
                c: 1,
                slicingEnabled: true,
                slicePlane: 'z',
                sliceK: -1,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 25,
    lecture: 2,
    kind: 'concept',
    tagTh: 'ทรงกระบอก 3 ชนิด',
    tagEn: 'Cylinders Overview',
    badgeEn: 'Lecture 2 • Cylinders',
    titleTh: 'ทรงกระบอก (Cylinders): สูตรหลัก “ขาดตัวแปรใด ยืดตามแกนนั้น”',
    titleEn: 'Cylinders: Missing Variable Rule & 3 Types',
    embed3D: 'ch2_cylinder',
    embedHintTh: 'สลับดู ทรงกระบอกวงรี / พาราโบลา / ไฮเพอร์โบลา พร้อมเส้นกำเนิดขนานแกน',
    embedHintEn: 'Switch between Elliptic / Parabolic / Hyperbolic cylinders & rulings',
    cards: [
      {
        heading: '1. ทรงกระบอกเชิงวงรี & 2. ทรงกระบอกเชิงไฮเพอร์โบลา',
        formulas: [
          { label: 'Elliptic Cylinder', latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1', tone: 'sky' },
          { label: 'Hyperbolic Cylinder', latex: '\\frac{y^2}{b^2} - \\frac{x^2}{a^2} = 1', tone: 'rose' },
        ],
        formulaCols: 2,
      },
      {
        heading: '3. ทรงกระบอกเชิงพาราโบลา & กฎการวาดทรงกระบอก',
        formulas: [
          {
            label: 'Parabolic Cylinder',
            latex: 'x^2 = by \\quad \\text{หรือ} \\quad y^2 = cz \\quad \\text{หรือ} \\quad z^2 = ax',
            tone: 'amber',
          },
        ],
        bullets: [
          'ขั้นตอนวาด: **(1)** วาดเส้นโค้ง 2 มิติในระนาบที่มีตัวแปรนั้น **(2)** เลื่อนยืดขนานไปตามแกนของตัวแปรที่หายไป',
        ],
      },
    ],
    cardsEn: [
      {
        heading: '1. Elliptic Cylinder & 2. Hyperbolic Cylinder',
        formulas: [
          { label: 'Elliptic Cylinder', latex: '\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1', tone: 'sky' },
          { label: 'Hyperbolic Cylinder', latex: '\\frac{y^2}{b^2} - \\frac{x^2}{a^2} = 1', tone: 'rose' },
        ],
        formulaCols: 2,
      },
      {
        heading: '3. Parabolic Cylinder & Extrusion Rule',
        formulas: [
          {
            label: 'Parabolic Cylinder',
            latex: 'x^2 = by \\quad\\text{or}\\quad y^2 = cz \\quad\\text{or}\\quad z^2 = ax',
            tone: 'amber',
          },
        ],
        bullets: [
          'Sketch in 2 steps: **(1)** Draw the 2D base curve in its coordinate plane, **(2)** Extrude parallel to the missing variable axis.',
        ],
      },
    ],
  },

  {
    id: 26,
    lecture: 2,
    kind: 'example',
    tagTh: 'ตัวอย่างทรงกระบอก 1',
    tagEn: 'Cylinders Example 1',
    badgeEn: 'Lecture 2 • Cylinders',
    titleTh: 'ตัวอย่าง: ทรงกระบอกเชิงวงรี 4x² + 16y² = 9',
    titleEn: 'Example: Elliptic Cylinder 4x² + 16y² = 9',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่าง (Elliptic Cylinder)',
        labelEn: 'Example (Elliptic Cylinder)',
        promptTh:
          'ให้ $4x^2 + 16y^2 = 9$ จงจัดให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดตัดแกนพิกัด รอยตัดระนาบพิกัด รอยตัดบนระนาบ $z = 2$ พร้อมทั้งเขียนกราฟของพื้นผิวโดยคร่าว',
        promptEn:
          'Rewrite $4x^2 + 16y^2 = 9$ in standard form, classify, find intercepts, coordinate traces, trace at $z = 2$, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'ขาดตัวแปร z → ทรงกระบอกเชิงวงรียืดขนานแกน z (วงรีครึ่งแกน 3/2 และ 3/4)',
          hintEn: 'z is missing → elliptic cylinder extruded along z-axis',
          variants: [
            {
              label: '4x² + 16y² = 9',
              kind: 'cylinders',
              cylinders: { type: 'elliptic', missingAxis: 'z', a: 1.5, b: 0.75, c: 0, extrusionLength: 7 },
            },
          ],
        },
      },
    ],
  },

  {
    id: 27,
    lecture: 2,
    kind: 'example',
    tagTh: 'ตัวอย่างทรงกระบอก 2',
    tagEn: 'Cylinders Example 2',
    badgeEn: 'Lecture 2 • Cylinders',
    titleTh: 'ตัวอย่าง: ทรงกระบอกเชิงไฮเพอร์โบลา 9 + 4x² - 16y² = 0',
    titleEn: 'Example: Hyperbolic Cylinder 9 + 4x² - 16y² = 0',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่าง (Hyperbolic Cylinder)',
        labelEn: 'Example (Hyperbolic Cylinder)',
        promptTh:
          'ให้ $9 + 4x^2 - 16y^2 = 0$ จงจัดให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดตัดแกน รอยตัดระนาบพิกัด รอยตัดบนระนาบ $z = 2$ พร้อมทั้งเขียนกราฟของพื้นผิวโดยคร่าว',
        promptEn:
          'Rewrite $9 + 4x^2 - 16y^2 = 0$ in standard form, classify, find intercepts, coordinate traces, trace at $z = 2$, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'ย้ายข้างได้ 16y² - 4x² = 9 → เปิดตัดแกน y ที่ ±0.75 ยืดขนานแกน z',
          hintEn: '16y² - 4x² = 9 → two hyperbolic sheets opening along y, swept along z',
          variants: [
            {
              label: '16y² - 4x² = 9',
              kind: 'cylinders',
              cylinders: { type: 'hyperbolic', missingAxis: 'z', hyperbolicSign: -1, a: 1.5, b: 0.75, c: 0, extrusionLength: 7 },
            },
          ],
        },
      },
    ],
  },

  {
    id: 28,
    lecture: 2,
    kind: 'example',
    tagTh: 'ตัวอย่างทรงกระบอกพาราโบลา & ฝึกหัด',
    tagEn: 'Parabolic Cylinder & Mixed Drills',
    badgeEn: 'Lecture 2 • Cylinders',
    titleTh: 'ตัวอย่าง: ทรงกระบอกเชิงพาราโบลา & แบบฝึกหัดมีเงื่อนไขขอบเขต',
    titleEn: 'Examples: Parabolic Cylinder & Domain-Restricted Cylinders',
    examples: [
      {
        label: 'ตัวอย่างหลัก',
        labelEn: 'Main Example',
        promptTh:
          'ให้ $4x^2 = 9y$ จงจัดรูปมาตรฐาน ระบุชื่อรูปทรง จุดตัดแกน รอยตัดระนาบพิกัด พร้อมวาดกราฟ',
        promptEn:
          'Rewrite $4x^2 = 9y$ in standard form, classify, find intercepts & traces, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'เปรียบเทียบ 4x²=9y กับแบบฝึกหัด 1 (2x²+8y²=8) และข้อ 2 (4y²-9x²=36)',
          hintEn: 'Compare 4x²=9y with Drill 1 (2x²+8y²=8) and Drill 2 (4y²-9x²=36)',
          variants: [
            {
              label: '4x² = 9y',
              kind: 'cylinders',
              cylinders: { type: 'parabolic', missingAxis: 'z', a: 4 / 9, b: 1, c: 0, extrusionLength: 7 },
            },
            {
              label: '1) 2x²+8y²=8',
              kind: 'cylinders',
              cylinders: { type: 'elliptic', missingAxis: 'z', a: 2, b: 1, c: 0, extrusionLength: 7 },
            },
            {
              label: '2) 4y²-9x²=36',
              kind: 'cylinders',
              cylinders: { type: 'hyperbolic', missingAxis: 'z', hyperbolicSign: -1, a: 2, b: 3, c: 0, extrusionLength: 7 },
            },
          ],
        },
      },
      {
        label: 'แบบฝึกหัดผสม (3 ข้อ)',
        labelEn: 'Mixed Practice (3 Problems)',
        promptTh:
          'จงจัดรูปมาตรฐาน ระบุชื่อ หาจุดตัดแกน และวาดกราฟ:  **(1)** $2x^2 + 8y^2 = 8$ เมื่อ $z \\ge 0$   **(2)** $4y^2 - 9x^2 = 36$   **(3)** $z^2 + 4y = 0$ เมื่อ $x \\ge 0$',
        promptEn:
          'Classify and sketch each surface:  **(1)** $2x^2 + 8y^2 = 8$ for $z \\ge 0$   **(2)** $4y^2 - 9x^2 = 36$   **(3)** $z^2 + 4y = 0$ for $x \\ge 0$.',
      },
    ],
  },

  {
    id: 29,
    lecture: 2,
    kind: 'concept',
    tagTh: 'การเลื่อนแกนทางขนาน',
    tagEn: 'Translation of Axes',
    badgeEn: 'Lecture 2 • Translation',
    titleTh: 'การเลื่อนแกนทางขนาน (Translation of Axes)',
    titleEn: 'Translation of Axes in 3D Space',
    embed3D: 'ch2_translation',
    embedHintTh: 'ดูแกนใหม่ O′(2, 0, -3) เทียบกับรูปทรงเดิมที่จุดกำเนิด (เปิด/ปิด Ghost ได้)',
    embedHintEn: 'Inspect shifted axes at O′(2, 0, -3) and toggle the origin ghost',
    cards: [
      {
        heading: 'จุดกำเนิดใหม่ O′(h, k, l) และสมการแกนใหม่',
        formulas: [
          {
            label: 'ความสัมพันธ์พิกัด',
            latex: "x' = x - h,\\quad y' = y - k,\\quad z' = z - l",
            tone: 'sky',
          },
          {
            label: 'ตัวอย่างทรงกระบอกเลื่อนแกน',
            latex: '\\frac{(x-2)^2}{3^2} + \\frac{(z+3)^2}{3^2} = 1 \\;\\Rightarrow\\; O\'(2, 0, -3)',
            tone: 'emerald',
          },
        ],
      },
      {
        heading: 'ขั้นตอน 3 สเต็ป (ทำกำลังสองสมบูรณ์)',
        bullets: [
          '**1) จัดกลุ่ม:** รวมพจน์ $x$, พจน์ $y$, พจน์ $z$ ไว้ด้วยกัน แล้วดึงสัมประสิทธิ์หน้ากำลังสองออก',
          '**2) กำลังสองสมบูรณ์:** เติม $(b/2)^2$ เข้าไปทั้งสองข้างให้ครบกำลังสอง $(x-h)^2, (y-k)^2, (z-l)^2$',
          '**3) อ่านศูนย์กลาง & ชนิดรูปทรง:** ได้จุดกำเนิดใหม่ $O\'(h, k, l)$ แล้ววาดรูปทรงมาตรฐานบนแกน $x\'y\'z\'$',
        ],
      },
    ],
    cardsEn: [
      {
        heading: 'New Origin O′(h, k, l) & Shifted Axes',
        formulas: [
          {
            label: 'Coordinate Shift',
            latex: "x' = x - h,\\quad y' = y - k,\\quad z' = z - l",
            tone: 'sky',
          },
          {
            label: 'Shifted Cylinder Example',
            latex: '\\frac{(x-2)^2}{3^2} + \\frac{(z+3)^2}{3^2} = 1 \\;\\Rightarrow\\; O\'(2, 0, -3)',
            tone: 'emerald',
          },
        ],
      },
      {
        heading: '3-Step Completing-the-Square Workflow',
        bullets: [
          '**1) Group:** Separate $x$-, $y$-, and $z$-terms and factor out each leading squared coefficient.',
          '**2) Complete the Square:** Form $(x-h)^2, (y-k)^2, (z-l)^2$ while balancing constants carefully.',
          '**3) Identify Center & Sketch:** Read $O\'(h, k, l)$, classify the quadric/cylinder, and sketch relative to $x\'y\'z\'$.',
        ],
      },
    ],
  },

  {
    id: 30,
    lecture: 2,
    kind: 'example',
    tagTh: 'ตัวอย่างการเลื่อนแกน 1',
    tagEn: 'Translation Example 1',
    badgeEn: 'Lecture 2 • Translation',
    titleTh: 'ตัวอย่าง: จัดรูปและหาจุดกำเนิดใหม่ x² + z² - 4x + 6z + 4 = 0',
    titleEn: 'Example: Complete the Square x² + z² - 4x + 6z + 4 = 0',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 1 (ทรงกระบอกเลื่อนแกน)',
        labelEn: 'Example 1 (Shifted Cylinder)',
        promptTh:
          'ให้ $x^2 + z^2 - 4x + 6z + 4 = 0$ จงทำให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดกำเนิดใหม่ พร้อมวาดรูปโดยคร่าว',
        promptEn:
          'Rewrite $x^2 + z^2 - 4x + 6z + 4 = 0$ in standard form, classify the surface, find the new origin, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: 'เฉลย 3D: ทรงกระบอกวงกลมรัศมี 3 ศูนย์กลาง (2, 0, -3) ยืดตามแกน y',
          hintEn: '3D Answer: Circular cylinder centered at O′(2, 0, -3) along y',
          variants: [
            {
              label: "O'(2, 0, -3)",
              kind: 'translation',
              translation: {
                surfaceType: 'elliptic_cylinder',
                symmetryAxis: 'y',
                x0: 2,
                y0: 0,
                z0: -3,
                a: 1.8,
                b: 1.8,
                c: 1.8,
                showGhost: true,
                showShiftedAxes: true,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 31,
    lecture: 2,
    kind: 'example',
    tagTh: 'ตัวอย่างการเลื่อนแกน 2',
    tagEn: 'Translation Example 2',
    badgeEn: 'Lecture 2 • Translation',
    titleTh: 'ตัวอย่าง: การเลื่อนแกน 2x² - 3y² - z² + 4x + 6y + 4z - 11 = 0',
    titleEn: 'Example: Classify & Sketch 2x² - 3y² - z² + 4x + 6y + 4z - 11 = 0',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 2 (ไฮเพอร์โบลาเชิงวงรีสองชิ้นเลื่อนแกน)',
        labelEn: 'Example 2 (Shifted Two Sheets)',
        promptTh:
          'ให้ $2x^2 - 3y^2 - z^2 + 4x + 6y + 4z - 11 = 0$ จงทำให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดกำเนิดใหม่ พร้อมวาดรูปโดยคร่าว',
        promptEn:
          'Rewrite $2x^2 - 3y^2 - z^2 + 4x + 6y + 4z - 11 = 0$ in standard form, classify, find the new origin, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: "ระวังเครื่องหมายลบหน้า 3y² และ z²! ได้ O'(-1, 1, 2) เป็น Two Sheets แกน x",
          hintEn: "Watch negative signs! Center O'(-1, 1, 2), Two Sheets along x",
          variants: [
            {
              label: "O'(-1, 1, 2)",
              kind: 'translation',
              translation: {
                surfaceType: 'hyperboloid_2',
                symmetryAxis: 'x',
                x0: -1,
                y0: 1,
                z0: 2,
                a: 1.0,
                b: 1.7,
                c: 1.2,
                showGhost: true,
                showShiftedAxes: true,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 32,
    lecture: 2,
    kind: 'example',
    tagTh: 'ตัวอย่างการเลื่อนแกน 3',
    tagEn: 'Translation Example 3',
    badgeEn: 'Lecture 2 • Translation',
    titleTh: 'ตัวอย่าง: การเลื่อนแกน 3x² + 2y² + 4z² - 6x + 8y + 8z + 3 = 0',
    titleEn: 'Example: Classify & Sketch 3x² + 2y² + 4z² - 6x + 8y + 8z + 3 = 0',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 3 (ทรงรีเลื่อนแกน)',
        labelEn: 'Example 3 (Shifted Ellipsoid)',
        promptTh:
          'ให้ $3x^2 + 2y^2 + 4z^2 - 6x + 8y + 8z + 3 = 0$ จงทำให้อยู่ในรูปมาตรฐาน ระบุชื่อรูปทรง หาจุดกำเนิดใหม่ พร้อมวาดรูปโดยคร่าว',
        promptEn:
          'Rewrite $3x^2 + 2y^2 + 4z^2 - 6x + 8y + 8z + 3 = 0$ in standard form, classify, find the new origin, and sketch.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: "เฉลย 3D: ทรงรีจุดศูนย์กลาง O'(1, -2, -1) รัศมีแกน (2, √6, √3)",
          hintEn: "3D Answer: Ellipsoid centered at O'(1, -2, -1)",
          variants: [
            {
              label: "O'(1, -2, -1)",
              kind: 'translation',
              translation: {
                surfaceType: 'ellipsoid',
                symmetryAxis: 'z',
                x0: 1,
                y0: -2,
                z0: -1,
                a: 1.6,
                b: 2.0,
                c: 1.4,
                showGhost: true,
                showShiftedAxes: true,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 33,
    lecture: 2,
    kind: 'example',
    tagTh: 'ตัวอย่างการเลื่อนแกน 4 (EP)',
    tagEn: 'Translation Practice 4',
    badgeEn: 'Lecture 2 • Translation',
    titleTh: 'ตัวอย่าง: การเลื่อนแกนพาราโบลาเชิงวงรี 2x² + 4y² - 2x + 8y - 3z = 0',
    titleEn: 'Example: Classify & Sketch 2x² + 4y² - 2x + 8y - 3z = 0',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ตัวอย่างที่ 4',
        labelEn: 'Example 4',
        promptTh:
          'จงจำแนกชนิด หาจุดยอดใหม่ $O\'(h, k, l)$ และวาดกราฟของพื้นผิว $2x^2 + 4y^2 - 2x + 8y - 3z = 0$',
        promptEn:
          'Classify and sketch the surface $2x^2 + 4y^2 - 2x + 8y - 3z = 0$, finding its shifted vertex $O\'(h, k, l)$.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: "เฉลย 3D: Elliptic Paraboloid จุดยอด (1/2, -1, -3/2) เปิดขึ้นตาม +z",
          hintEn: '3D Answer: Elliptic Paraboloid with vertex (1/2, -1, -3/2)',
          variants: [
            {
              label: "O'(0.5, -1, -1.5)",
              kind: 'translation',
              translation: {
                surfaceType: 'elliptic_paraboloid',
                symmetryAxis: 'z',
                paraboloidSign: 1,
                x0: 0.5,
                y0: -1,
                z0: -1.5,
                a: 1.22,
                b: 0.87,
                c: 1,
                showGhost: true,
                showShiftedAxes: true,
              },
            },
          ],
        },
      },
    ],
  },

  {
    id: 34,
    lecture: 2,
    kind: 'example',
    tagTh: 'ตัวอย่างการเลื่อนแกน 5–6 (EP)',
    tagEn: 'Translation Practice 5 & 6',
    badgeEn: 'Lecture 2 • Translation',
    titleTh: 'ตัวอย่าง: การเลื่อนแกน (5) ไฮเพอร์โบลาเชิงวงรีหนึ่งชิ้น และ (6) กรวยเชิงวงรี',
    titleEn: 'Examples: Classify & Sketch Shifted One-Sheet & Cone',
    writeHeightHint: 'tall',
    examples: [
      {
        label: 'ข้อ 5 (One Sheet)',
        labelEn: 'Problem 5',
        promptTh: 'จงจำแนกชนิดและวาดกราฟของ $x^2 + y^2 - 2z^2 + 6x - 2y + 4z = 4$',
        promptEn: 'Classify and sketch the surface $x^2 + y^2 - 2z^2 + 6x - 2y + 4z = 4$.',
        sceneCh2: {
          defaultHidden: true,
          hintTh: "สลับดูเฉลย 3D ของข้อ 5: One Sheet (-3, 1, 1) และข้อ 6: Cone (2, 0, -1)",
          hintEn: 'Switch between Problem 5 (One Sheet at (-3,1,1)) & Problem 6 (Cone at (2,0,-1))',
          variants: [
            {
              label: "ข้อ 5: O'(-3, 1, 1)",
              labelEn: "5: O'(-3, 1, 1)",
              kind: 'translation',
              translation: {
                surfaceType: 'hyperboloid_1',
                symmetryAxis: 'z',
                x0: -2.2,
                y0: 1,
                z0: 1,
                a: 1.4,
                b: 1.4,
                c: 1.0,
                showGhost: true,
                showShiftedAxes: true,
              },
            },
            {
              label: "ข้อ 6: O'(2, 0, -1)",
              labelEn: "6: O'(2, 0, -1)",
              kind: 'translation',
              translation: {
                surfaceType: 'cone',
                symmetryAxis: 'y',
                x0: 2,
                y0: 0,
                z0: -1,
                a: 1.4,
                b: 0.81,
                c: 0.7,
                showGhost: true,
                showShiftedAxes: true,
              },
            },
          ],
        },
      },
      {
        label: 'ข้อ 6 (สังเกตค่าคงที่!)',
        labelEn: 'Problem 6',
        promptTh:
          'จงจำแนกชนิดและวาดกราฟของ $-x^2 + 4y^2 - 3z^2 + 4x - 6z - 7 = 0$ *(Hint: หลังจัดกำลังสองสมบูรณ์ ด้านขวาเป็น $0$!)*',
        promptEn:
          'Classify and sketch the surface $-x^2 + 4y^2 - 3z^2 + 4x - 6z - 7 = 0$.',
      },
    ],
  },

  {
    id: 35,
    lecture: 2,
    kind: 'summary',
    tagTh: 'สรุปสูตรบทที่ 2',
    tagEn: 'Chapter 2 Cheat Sheet',
    badgeEn: 'Lecture 2 • Summary',
    titleTh: 'สรุปสูตรบทที่ 2: พื้นผิวในปริภูมิ 3 มิติ (1-Page Cheat Sheet)',
    titleEn: 'Chapter 2 Formula Summary (1-Page Cheat Sheet)',
    cards: [
      {
        heading: 'ระนาบ & ทรงกระบอก (ขาดตัวแปร)',
        formulas: [
          { label: 'ระนาบ (Plane)', latex: 'Ax + By + Cz + D = 0, \\quad \\vec{n}=\\langle A,B,C\\rangle', tone: 'sky' },
          { label: 'Elliptic Cylinder', latex: '\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1', tone: 'emerald' },
          { label: 'Hyperbolic Cylinder', latex: '\\frac{y^2}{b^2}-\\frac{x^2}{a^2}=1', tone: 'rose' },
          { label: 'Parabolic Cylinder', latex: 'x^2 = by', tone: 'amber' },
        ],
      },
      {
        heading: '6 พื้นผิวกำลังสอง (Quadrics)',
        formulas: [
          {
            label: 'Ellipsoid / One Sheet / Two Sheets',
            latex: '\\begin{gathered} \\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1 \\\\ \\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1 \\quad\\text{vs}\\quad -\\frac{x^2}{a^2}-\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1 \\end{gathered}',
            tone: 'sky',
          },
          {
            label: 'Cone / Paraboloid / Saddle',
            latex: '\\begin{gathered} \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=\\frac{z^2}{c^2} \\\\ \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=cz \\quad\\text{vs}\\quad \\frac{y^2}{b^2}-\\frac{x^2}{a^2}=cz \\end{gathered}',
            tone: 'amber',
          },
        ],
        note: 'การเลื่อนแกน: จัดกำลังสองสมบูรณ์เพื่อหาศูนย์กลางใหม่ O′(h, k, l) แล้วอ่านชนิดรูปทรงตามเครื่องหมาย',
      },
    ],
    cardsEn: [
      {
        heading: 'Planes & Cylinders (Missing Variable)',
        formulas: [
          { label: 'Plane', latex: 'Ax + By + Cz + D = 0, \\quad \\vec{n}=\\langle A,B,C\\rangle', tone: 'sky' },
          { label: 'Elliptic Cylinder', latex: '\\frac{x^2}{a^2}+\\frac{y^2}{b^2}=1', tone: 'emerald' },
          { label: 'Hyperbolic Cylinder', latex: '\\frac{y^2}{b^2}-\\frac{x^2}{a^2}=1', tone: 'rose' },
          { label: 'Parabolic Cylinder', latex: 'x^2 = by', tone: 'amber' },
        ],
      },
      {
        heading: 'Six Quadric Surfaces',
        formulas: [
          {
            label: 'Ellipsoid / One Sheet / Two Sheets',
            latex: '\\begin{gathered} \\frac{x^2}{a^2}+\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1 \\\\ \\frac{x^2}{a^2}+\\frac{y^2}{b^2}-\\frac{z^2}{c^2}=1 \\quad\\text{vs}\\quad -\\frac{x^2}{a^2}-\\frac{y^2}{b^2}+\\frac{z^2}{c^2}=1 \\end{gathered}',
            tone: 'sky',
          },
          {
            label: 'Cone / Paraboloid / Saddle',
            latex: '\\begin{gathered} \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=\\frac{z^2}{c^2} \\\\ \\frac{x^2}{a^2}+\\frac{y^2}{b^2}=cz \\quad\\text{vs}\\quad \\frac{y^2}{b^2}-\\frac{x^2}{a^2}=cz \\end{gathered}',
            tone: 'amber',
          },
        ],
        note: 'Translation: complete the square to locate O′(h, k, l), then classify using the signs of the three terms.',
      },
    ],
  },
];

export const CH2_VISIBLE_SLIDES: SlideDef[] = CH2_SLIDES;

export function getCh2ConceptDashboardTarget(embed?: SlideEmbed3DKind): Ch2DashboardTarget | null {
  switch (embed) {
    case 'ch2_planes':
      return { tab: 'planes', patch: { a: 2, b: 3, c: 2, d: 6, showIntercepts: true, showCoordTraces: true, showNormal: true } };
    case 'ch2_quadric_gallery':
    case 'ch2_ellipsoid':
      return { tab: 'quadrics', patch: { mode: 'ellipsoid', symmetryAxis: 'z', a: 2, b: 1.5, c: 3, slicingEnabled: true, slicePlane: 'z', sliceK: 1.5 } };
    case 'ch2_hyperboloid1':
      return { tab: 'quadrics', patch: { mode: 'hyperboloid_1', symmetryAxis: 'z', a: 1.5, b: 1.5, c: 2, slicingEnabled: true, slicePlane: 'z', sliceK: 1.5 } };
    case 'ch2_hyperboloid2':
      return { tab: 'quadrics', patch: { mode: 'hyperboloid_2', symmetryAxis: 'z', a: 1.5, b: 1.5, c: 1.8, slicingEnabled: true, slicePlane: 'z', sliceK: 2.2 } };
    case 'ch2_cone':
      return { tab: 'quadrics', patch: { mode: 'cone', symmetryAxis: 'z', a: 1.5, b: 1.5, c: 2, slicingEnabled: true, slicePlane: 'z', sliceK: 2 } };
    case 'ch2_paraboloid':
      return { tab: 'quadrics', patch: { mode: 'elliptic_paraboloid', symmetryAxis: 'z', paraboloidSign: 1, a: 1.6, b: 1.2, c: 1, slicingEnabled: true, slicePlane: 'z', sliceK: 2 } };
    case 'ch2_saddle':
      return { tab: 'quadrics', patch: { mode: 'hyperbolic_paraboloid', symmetryAxis: 'z', paraboloidSign: -1, a: 2, b: 1.6, c: 1, slicingEnabled: true, slicePlane: 'z', sliceK: 1.2 } };
    case 'ch2_cylinder':
      return { tab: 'cylinders', patch: { type: 'elliptic', missingAxis: 'z', a: 2, b: 1.2, extrusionLength: 7, showGeneratingCurve: true, showRulings: true } };
    case 'ch2_translation':
      return { tab: 'translation', patch: { surfaceType: 'elliptic_cylinder', symmetryAxis: 'y', x0: 2, y0: 0, z0: -3, a: 1.8, b: 1.8, c: 1.8, showGhost: true, showShiftedAxes: true } };
    default:
      return null;
  }
}
