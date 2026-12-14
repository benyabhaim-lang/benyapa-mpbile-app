/* ==========================================================================
   PIXEL UI - MOCK DATA MODULE
   Data storage simulation with LocalStorage fallback
   ========================================================================== */

const INITIAL_MOCK_ITEMS = [
  {
    id: "PX-101",
    title: "เขียนเอกสารวิเคราะห์ UI/UX",
    category: "งานออกแบบ",
    owner: "เบญญาภา ไหมบุญแก้ว",
    contact: "benyabhaim@gmail.com",
    priority: "high",
    status: "in-progress",
    dueDate: "2026-12-05",
    desc: "สรุปโครงสร้างหน้าจอ Pixel UI สำหรับแอปพลิเคชันมือถือ พร้อมกำหนด Color Palette ดำ-ส้ม-ม่วง",
    xp: 120,
    icon: "👾"
  },
  {
    id: "PX-102",
    title: "ออกแบบ Pixel Sprite Icons",
    category: "กราฟิก",
    owner: "ทีมอาร์ตเวิร์ก",
    contact: "081-234-5678",
    priority: "medium",
    status: "completed",
    dueDate: "2026-11-28",
    desc: "สร้างชุดไอคอนแบบ 8-bit/16-bit ขนาด 24x24 และ 32x32 สำหรับปุ่ม Navigation",
    xp: 90,
    icon: "🎨"
  },
  {
    id: "PX-103",
    title: "ทดสอบ Form Validation บนมือถือ",
    category: "ทดสอบระบบ",
    owner: "เบญญาภา",
    contact: "089-987-6543",
    priority: "critical",
    status: "pending",
    dueDate: "2026-12-02",
    desc: "ตรวจสอบการแจ้งเตือน Error State เมื่อกรอกข้อมูลผิดพลาด และการแสดงผลกล่องเตือน Demo Mode",
    xp: 150,
    icon: "⚡"
  },
  {
    id: "PX-104",
    title: "ปรับแต่ง CSS Animation 8-bit",
    category: "งานพัฒนา",
    owner: "Frontend Dev",
    contact: "dev@mobilepixel.app",
    priority: "low",
    status: "in-progress",
    dueDate: "2026-12-10",
    desc: "เพิ่ม Transition และ Pulse Glow Effect ให้กับการ์ดและปุ่มกดเพื่อความสวยงาม",
    xp: 80,
    icon: "🕹️"
  },
  {
    id: "PX-105",
    title: "ตรวจสอบการรองรับ Responsive",
    category: "ทดสอบระบบ",
    owner: "QA Team",
    contact: "qa@mobilepixel.app",
    priority: "high",
    status: "pending",
    dueDate: "2026-12-08",
    desc: "ทดสอบการแสดงผลบนหน้าจอขนาด 360px, 390px (iPhone 14) และแท็บเล็ต 768px",
    xp: 110,
    icon: "📱"
  }
];

const INITIAL_MOCK_USER = {
  name: "เบญญาภา (Benyabha)",
  role: "Lead Frontend Designer",
  studentId: "17-Nakhon-Vocational",
  level: 18,
  currentXp: 1840,
  nextLevelXp: 2500,
  coins: 480,
  reputation: "S-Rank Creator",
  soundEnabled: true,
  avatarEmoji: "🦊"
};

const INITIAL_MOCK_LOGS = [
  { id: 1, text: "เข้าสู่ระบบในโหมด Offline Demo", time: "10 นาทีที่แล้ว", type: "system" },
  { id: 2, text: "โหลดชุดสี Pixel Theme (ดำ-ส้ม-ม่วง) สำเร็จ", time: "25 นาทีที่แล้ว", type: "theme" },
  { id: 3, text: "เตรียมระบบ Form Validation ประจำฟอร์ม", time: "1 ชั่วโมงที่แล้ว", type: "action" },
  { id: 4, text: "เพิ่มรายการ 'เขียนเอกสารวิเคราะห์ UI/UX' ลงคลังจำลอง", time: "เมื่อวานนี้", type: "data" }
];

// Mock Data Manager
const MockDataManager = {
  STORAGE_KEY_ITEMS: "pixel_mobile_mock_items_v1",
  STORAGE_KEY_USER: "pixel_mobile_mock_user_v1",
  STORAGE_KEY_LOGS: "pixel_mobile_mock_logs_v1",

  getItems() {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY_ITEMS);
      if (stored) return JSON.parse(stored);
    } catch (e) {
      console.warn("LocalStorage unavailable, using in-memory items:", e);
    }
    return [...INITIAL_MOCK_ITEMS];
  },

  saveItems(items) {
    try {
      localStorage.setItem(this.STORAGE_KEY_ITEMS, JSON.stringify(items));
    } catch (e) {
      console.warn("Could not save to localStorage:", e);
    }
  },

  addItem(newItem) {
    const items = this.getItems();
    // Prepend new item
    items.unshift(newItem);
    this.saveItems(items);
    this.addLog(`[จำลอง] เพิ่มรายการใหม่: ${newItem.title}`);
    return items;
  },

  getUser() {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY_USER);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return { ...INITIAL_MOCK_USER };
  },

  saveUser(user) {
    try {
      localStorage.setItem(this.STORAGE_KEY_USER, JSON.stringify(user));
    } catch (e) {}
  },

  getLogs() {
    try {
      const stored = localStorage.getItem(this.STORAGE_KEY_LOGS);
      if (stored) return JSON.parse(stored);
    } catch (e) {}
    return [...INITIAL_MOCK_LOGS];
  },

  addLog(message, type = "action") {
    const logs = this.getLogs();
    logs.unshift({
      id: Date.now(),
      text: message,
      time: "เมื่อสักครู่",
      type: type
    });
    try {
      localStorage.setItem(this.STORAGE_KEY_LOGS, JSON.stringify(logs.slice(0, 15)));
    } catch (e) {}
  },

  resetAllData() {
    try {
      localStorage.removeItem(this.STORAGE_KEY_ITEMS);
      localStorage.removeItem(this.STORAGE_KEY_USER);
      localStorage.removeItem(this.STORAGE_KEY_LOGS);
    } catch (e) {}
    return {
      items: [...INITIAL_MOCK_ITEMS],
      user: { ...INITIAL_MOCK_USER },
      logs: [...INITIAL_MOCK_LOGS]
    };
  }
};
