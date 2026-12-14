# 🎮 PixelQuest Mobile Application (Pixel UI Theme)

> **Frontend Web Application สำหรับอุปกรณ์มือถือ (Mobile-first Responsive)**  
> พัฒนาด้วย **HTML5, CSS3 และ Vanilla JavaScript (No Frameworks, No React, No PHP, No Database)**  
> สไตล์การออกแบบ: **Retro Cyberpunk Pixel UI** โทนสี **ดำ (`#0c0a14`) - ส้ม (`#ff6b00`) - ม่วง (`#9d4edd`)**  
> ผู้พัฒนา / เจ้าของผลงาน (จากข้อมูลโปรไฟล์ในระบบ): **เบญญาภา ไหมบุญแก้ว (`Benyabha`)** — `17-Nakhon-Vocational`

---

## 📋 1. การวิเคราะห์และออกแบบ (UI/UX Analysis & Wireframe)

### 🎨 แนวคิดการออกแบบสไตล์ Pixel UI
- **Color Palette (โทนดำ-ส้ม-ม่วง):**
  - **พื้นหลังหลัก (Dark Surfaces):** `#0c0a14` (`--bg-dark`), `#161224` (`--bg-card`), `#221b38` (`--bg-surface`)
  - **สีส้มสะท้อนแสง (Neon Orange):** `#ff6b00` (`--orange-neon`), `#ff8c1a` (`--orange-bright`), `#ffaa4d` (`--orange-light`)
  - **สีม่วงนีออน (Electric Purple):** `#9d4edd` (`--purple-neon`), `#c77dff` (`--purple-light`), `#5a189a` (`--purple-dark`)
  - **สถานะระบบ:** `#00f076` (Success), `#ff3366` (Error), `#ffcc00` (Warning), `#00d2ff` (Info)
- **Pixel Art Elements:**
  - เงาและขอบแบบ Pixel 3D (`--pixel-shadow-sm: 2px 2px 0 #000000`, `--pixel-shadow: 4px 4px 0 #000000`, `--pixel-shadow-lg: 6px 6px 0 #000000`)
  - ฟอนต์ผสมผสาน: `'Press Start 2P'` และ `'Silkscreen'` สำหรับหัวข้อ/ป้ายสถิติ + ฟอนต์ภาษาไทย `'Kanit'` สำหรับเนื้อหาและฟอร์ม
  - แถบหลอดค่าพลัง/ความคืบหน้า (`EXP PROGRESS`, อัตราความสำเร็จ)
  - เอฟเฟกต์ CRT Scanline และภาพเคลื่อนไหวสไตล์ Retro
  - ระบบเสียงซินธิไซเซอร์ 8-bit Retro SFX ผ่าน **Web Audio API** (สังเคราะห์คลื่นเสียงบนเบราว์เซอร์โดยไม่ต้องใช้ไฟล์เสียงภายนอก)

### 📱 โครงสร้างหน้าจอ Wireframe (5 Core Views)
```text
+------------------------------------------+
|  [13:12]  5G ⚡ [Battery]                | <- Mobile Status Bar
+------------------------------------------+
|  [🎮] PIXEL QUEST          [DEMO MODE]   | <- App Header
+------------------------------------------+
|  [VIEWPORT: สลับหน้าจออัตโนมัติ (SPA)]  |
|                                          |
|  1. หน้าแรก (view-home)                  |
|     - บัตรข้อมูลผู้ใช้ + หลอด EXP        |
|     - ปุ่มลัดบันทึกข้อมูล / คลังข้อมูล     |
|     - สถิติสรุปงาน & รายการเด่น          |
|                                          |
|  2. คลังข้อมูล (view-items)               |
|     - ช่องค้นหา Real-time Search         |
|     - ปุ่มกรองสถานะ (ทั้งหมด/กำลังทำ/    |
|       สำเร็จแล้ว/รอทำ)                   |
|     - รายการการ์ด + Modal ดูรายละเอียด   |
|                                          |
|  3. แบบฟอร์มบันทึก (view-create)          |
|     - ตรวจสอบฟอร์ม Real-time Validation  |
|     - แจ้งเตือนกรอบเขียว/แดงแบบ Inline   |
|     - Demo Simulation Modal (ไม่มี DB)   |
|                                          |
|  4. สถิติและประวัติ (view-stats)          |
|     - อัตราความสำเร็จ & ชุดสี Pixel Theme |
|     - บันทึกกิจกรรมระบบ (Activity Log)   |
|                                          |
|  5. โปรไฟล์ผู้ใช้ (view-profile)         |
|     - ข้อมูลผู้ใช้, เลเวล, Coins, สถานะ |
|     - ปุ่มรีเซ็ตข้อมูลจำลองใน LocalStorage|
+------------------------------------------+
| [🏠 หน้าแรก] [📦 คลังข้อมูล] [➕ บันทึก] [📊 สถิติ] [👤 โปรไฟล์] | <- Bottom Nav
+------------------------------------------+
```

---

## 📂 2. โครงสร้างไฟล์ในโปรเจกต์ปัจจุบัน

```text
MobileApp/
│
├── index.html                  # หน้าหลักของแอปพลิเคชัน (Semantic HTML5, 5 Views & 2 Modals)
├── server.js                   # Node.js Static HTTP Server สำหรับรันทดสอบที่ localhost:3000
├── README.md                   # เอกสารอธิบายระบบ คู่มือการรันทดสอบ และการใช้งาน Git
│
├── css/                        # ไฟล์สไตล์ต้นฉบับ (Pixel UI Design System)
│   ├── pixel-base.css          # Design Tokens, CSS Variables, Typography, Base Reset
│   ├── pixel-components.css    # Buttons, Cards, Inputs, Validation States, Bottom Nav, Modals, Toasts
│   └── responsive.css          # Mobile Frame Simulator และ Media Queries (Mobile/Tablet/Desktop)
│
├── js/                         # โมดูล JavaScript (Vanilla ES6+)
│   ├── mockData.js             # ข้อมูลจำลองเริ่มต้น (INITIAL_MOCK_ITEMS/USER/LOGS) และ LocalStorage Sync
│   ├── audio.js                # 8-bit Retro Audio Synthesizer (Web Audio API)
│   ├── validation.js           # กฎตรวจสอบฟอร์ม Real-time (FormValidator)
│   └── app.js                  # SPA View Router, UI Renderers, Event Listeners & Demo Simulation
│
├── index_files/                # ชุดไฟล์ Asset ที่หน้า index.html ปัจจุบันอ้างอิงใช้งานโดยตรง
│   ├── css2                    # สไตล์ชีตฟอนต์ Google Fonts ที่บันทึกไว้ใช้งานแบบออฟไลน์
│   ├── pixel-base.css          # สำเนาไฟล์ CSS (เนื้อหาตรงกับ css/pixel-base.css)
│   ├── pixel-components.css    # สำเนาไฟล์ CSS (เนื้อหาตรงกับ css/pixel-components.css)
│   ├── responsive.css          # สำเนาไฟล์ CSS (เนื้อหาตรงกับ css/responsive.css)
│   ├── mockData.js             # สำเนาไฟล์ JS (เนื้อหาตรงกับ js/mockData.js)
│   ├── audio.js                # สำเนาไฟล์ JS (เนื้อหาตรงกับ js/audio.js)
│   ├── validation.js           # สำเนาไฟล์ JS (เนื้อหาตรงกับ js/validation.js)
│   └── app.js                  # สำเนาไฟล์ JS (เนื้อหาตรงกับ js/app.js)
│
└── docs/                       # เอกสารประกอบโปรเจกต์
    ├── เบญญาภา Requirement.md
    └── เบญญาภา Design.md
```

> **หมายเหตุเกี่ยวกับ `index_files/` และ `css/` / `js/`:**  
> ปัจจุบัน `index.html` โหลดไฟล์สไตล์และสคริปต์จาก `./index_files/` (ซึ่งเนื้อหาของไฟล์ CSS และ JS ตรงกับในโฟลเดอร์ `css/` และ `js/`) หากแก้ไขโค้ดใน `css/` หรือ `js/` ควรอัปเดตให้ตรงกัน หรือปรับ `<link>` / `<script>` ใน `index.html` ให้ชี้ไปที่ `./css/` และ `./js/` ตามต้องการ

---

## 🛡️ 3. ข้อกำหนดสำคัญของระบบ (Strict Constraints)

1. **ห้ามแสดงว่าบันทึกข้อมูลลงฐานข้อมูลจริงเมื่อยังไม่มี Backend:**
   - เมื่อกรอกแบบฟอร์มในหน้า **บันทึก** ครบถ้วนและกดปุ่ม `🚀 ตรวจสอบและบันทึก` ระบบจะเปิด **Demo Simulation Modal** (`#demoModal`) พร้อมข้อความแจ้งเตือนชัดเจน:
     > `[DEMO MODE / จำลอง]`  
     > `✓ VALIDATION PASSED` | `NO BACKEND`  
     > **"ระบบได้ตรวจสอบความถูกต้องของข้อมูล (Form Validation) ครบถ้วนแล้ว!"**  
     > **"คำเตือนข้อกำหนด: ยังไม่มีการบันทึกข้อมูลลงฐานข้อมูลจริง (Database/PHP) เนื่องจากระบบอยู่ในขั้นพัฒนา Frontend Client-only"**
   - ผู้ใช้สามารถกด `รับทราบ / ดูข้อมูลในคลัง (Demo) ➔` เพื่อดูตัวอย่างข้อมูลที่จำลองเพิ่มเข้า State ชั่วคราว/LocalStorage
2. **ไม่ใช้ Frontend Frameworks (React, Vue, Tailwind ฯลฯ):**
   - พัฒนาด้วย Pure HTML5, CSS3 และ Vanilla JavaScript (ES6+)
3. **ไม่ใช้ PHP และ Database จริง:**
   - จัดการข้อมูลจำลองทั้งหมดผ่าน `MockDataManager` ใน `mockData.js` พร้อมปุ่ม `🗑️ รีเซ็ตข้อมูลจำลองทั้งหมด` ในหน้าโปรไฟล์

---

## 💻 4. สถาปัตยกรรมโค้ดส่วนสำคัญ (Code Architecture)

### 4.1 การสลับหน้าจอ SPA View Router (`app.js`)
```javascript
function switchView(viewName) {
  if (viewName === currentView) return;
  PixelAudio.playNavSweep();

  currentView = viewName;

  // Update bottom nav active state
  navItems.forEach(item => {
    if (item.getAttribute("data-view") === viewName) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });

  // Update views visibility
  viewSections.forEach(section => {
    if (section.id === `view-${viewName}`) {
      section.classList.add("active-view");
    } else {
      section.classList.remove("active-view");
    }
  });

  // Scroll viewport to top & refresh target view
  const viewport = document.querySelector(".app-main-viewport");
  if (viewport) viewport.scrollTop = 0;

  if (viewName === "home") renderDashboard();
  if (viewName === "items") renderItemsList();
  if (viewName === "stats") renderStatsView();
  if (viewName === "profile") renderProfileView();
}
```

### 4.2 ระบบตรวจสอบฟอร์ม Real-time (`validation.js`)
- ตรวจสอบค่าทุกครั้งเมื่อพิมพ์ (`input`) และเมื่อออกจากช่องกรอก (`blur`) ผ่าน `FormValidator.validateField()` และตรวจสอบทั้งฟอร์มผ่าน `FormValidator.validateForm()`
- ตรวจเช็กความยาวตัวอักษร, ช่องบังคับกรอก (`required`), และรูปแบบ Regex สำหรับอีเมลหรือเบอร์โทรศัพท์:
```javascript
contact: {
  required: true,
  validate(val) {
    if (!val || !val.trim()) return "กรุณากรอกอีเมลหรือเบอร์โทรศัพท์";
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9\-+()]{9,15}$/;
    const cleaned = val.trim();
    if (!emailRegex.test(cleaned) && !phoneRegex.test(cleaned)) {
      return "รูปแบบไม่ถูกต้อง (กรุณากรอกอีเมลที่ถูกต้อง หรือเบอร์โทร 9-10 หลัก)";
    }
    return null;
  }
}
```

### 4.3 ระบบเสียงสังเคราะห์ 8-bit Web Audio (`audio.js`)
สร้างคลื่นเสียง `square`, `triangle` และ `sawtooth` ผ่าน `AudioContext` โดยตรง (มี `playClick()`, `playNavSweep()`, `playChime()`, `playError()`) และบันทึกสถานะปิดเสียงใน `localStorage` (`pixel_audio_muted`):
```javascript
playClick() {
  if (!this.enabled) return;
  try {
    const ctx = this.getContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "square";
    osc.frequency.setValueAtTime(440, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.06);
    // ...
  } catch (e) {}
}
```

---

## 🧪 5. วิธีติดตั้งและรันทดสอบบน Browser

### สิ่งที่ต้องมี (Prerequisites)
- เว็บเบราว์เซอร์สมัยใหม่ (เช่น Google Chrome, Microsoft Edge)
- **Node.js** (สำหรับรัน `server.js` — ใช้โมดูลมาตรฐาน `http`, `fs`, `path` จึงไม่ต้องรัน `npm install`)
- **Git** (สำหรับจัดการเวอร์ชันโค้ด)

### วิธีที่ 1: เปิดผ่าน Local Server (`server.js`) — แนะนำ
เปิด Terminal / PowerShell ในโฟลเดอร์โปรเจกต์ แล้วรันคำสั่ง:
```bash
node server.js
```
จากนั้นเปิดเบราว์เซอร์ไปที่:
- **`http://localhost:3000`**

### วิธีที่ 2: เปิดไฟล์ `index.html` โดยตรง
- ดับเบิลคลิกที่ไฟล์ `index.html` เพื่อเปิดผ่าน Google Chrome หรือ Microsoft Edge

### ขั้นตอนการทดสอบฟังก์ชันสำคัญ
1. **สลับโหมดหน้าจอ Simulator:** กดปุ่ม **`🖥️ เต็มจอ Desktop`** ที่แถบควบคุมด้านบนเพื่อสลับระหว่างกรอบจำลองมือถือ (`#mobileDeviceShell`) กับโหมดเต็มจอ
2. **สลับหน้าจอ 5 Views:** กดแถบนำทางด้านล่าง (**หน้าแรก**, **คลังข้อมูล**, **บันทึก**, **สถิติ**, **โปรไฟล์**) เพื่อทดสอบ Router และเสียง Sweep
3. **ค้นหาและกรองรายการ:** ในหน้า **คลังข้อมูล** พิมพ์ค้นหาในช่อง `#itemSearchInput` หรือเลือกปุ่มกรองสถานะ (`ทั้งหมด`, `กำลังทำ`, `สำเร็จแล้ว`, `รอทำ`) และกดดูรายละเอียด Modal
4. **ทดสอบ Form Validation & Demo Modal:**
   - ในหน้า **บันทึก** กด **`🚀 ตรวจสอบและบันทึก`** โดยเว้นว่างเพื่อดูข้อความแจ้งเตือนสีแดงและเสียง Error Buzz
   - กรอกข้อมูลให้ถูกต้องครบทุกช่อง แล้วกดส่งเพื่อตรวจสอบกล่องแจ้งเตือน **Demo Simulation Warning Modal**
5. **ทดสอบเสียง SFX และรีเซ็ตข้อมูล:** กด **`🔊 SFX: ON`** ด้านบนเพื่อเปิด/ปิดเสียง และกด **`🗑️ รีเซ็ตข้อมูลจำลองทั้งหมด`** ในหน้า **โปรไฟล์** เพื่อคืนค่าเริ่มต้น

---

## 🔧 6. การติดตั้ง Git และคำสั่งใช้งานพื้นฐาน (Git Workflow)

โปรเจกต์นี้เริ่มต้นใช้งาน Git Repository ภายในโฟลเดอร์โปรเจกต์ด้วยขั้นตอนดังนี้:

```bash
# 1. สร้าง Git Repository ใหม่ในโฟลเดอร์โปรเจกต์
git init

# 2. ตั้งค่าชื่อและอีเมลผู้พัฒนาเฉพาะโปรเจกต์นี้ (Local Git Config)
git config user.name "เบญญาภา ไหมบุญแก้ว"
git config user.email "benyabhaim@gmail.com"

# 3. ตรวจสอบสถานะไฟล์ทั้งหมด
git status

# 4. เพิ่มไฟล์ทั้งหมดเข้า Staging Area และสร้าง Commit แรก
git add .
git commit -m "Initial commit: PixelQuest Mobile App with updated README.md"
```

### คำสั่ง Git ที่ใช้บ่อยในการพัฒนาต่อ
```bash
# ตรวจสอบสถานะไฟล์ที่มีการแก้ไข
git status

# ดูประวัติการ Commit
git log --oneline

# บันทึกการเปลี่ยนแปลงรอบถัดไป
git add .
git commit -m "Update: อธิบายสิ่งที่แก้ไข"

# เชื่อมต่อ Remote Repository (เช่น GitHub) และอัปโหลดโค้ด
git remote add origin <URL-ของ-Repository>
git push -u origin master
```
