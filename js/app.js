/* ==========================================================================
   PIXEL UI - MAIN APPLICATION CONTROLLER
   Router, UI Renderers, Event Handlers, Demo Simulation
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Elements
  const deviceShell = document.getElementById("mobileDeviceShell");
  const toggleFrameBtn = document.getElementById("toggleFrameBtn");
  const toggleSoundBtn = document.getElementById("toggleSoundBtn");
  const navItems = document.querySelectorAll(".nav-item");
  const viewSections = document.querySelectorAll(".view-section");
  const toastContainer = document.getElementById("toastContainer");

  // Modals
  const demoModal = document.getElementById("demoModal");
  const itemDetailModal = document.getElementById("itemDetailModal");
  const closeDemoModalBtn = document.getElementById("closeDemoModalBtn");
  const ackDemoModalBtn = document.getElementById("ackDemoModalBtn");
  const closeDetailModalBtn = document.getElementById("closeDetailModalBtn");

  // Form Elements
  const createItemForm = document.getElementById("createItemForm");
  const inputTitle = document.getElementById("inputTitle");
  const inputCategory = document.getElementById("inputCategory");
  const inputOwner = document.getElementById("inputOwner");
  const inputContact = document.getElementById("inputContact");
  const inputDueDate = document.getElementById("inputDueDate");
  const inputDesc = document.getElementById("inputDesc");
  const titleCharCount = document.getElementById("titleCharCount");
  const descCharCount = document.getElementById("descCharCount");

  // Search & Filter
  const searchInput = document.getElementById("itemSearchInput");
  const filterPills = document.querySelectorAll(".pixel-pill");
  const itemsContainer = document.getElementById("itemsListContainer");
  const featuredContainer = document.getElementById("featuredItemsContainer");
  const logsContainer = document.getElementById("activityLogsContainer");

  // State
  let currentView = "home";
  let activeFilter = "all";
  let searchQuery = "";
  let tempSubmittedItem = null;

  // Initialize
  initApp();

  function initApp() {
    updateClock();
    setInterval(updateClock, 1000);

    setupNavigation();
    setupFormValidation();
    setupSimulatorControls();
    setupAudioControls();

    renderDashboard();
    renderItemsList();
    renderStatsView();
    renderProfileView();
  }

  // --- CLOCK ---
  function updateClock() {
    const clockEl = document.getElementById("statusBarClock");
    if (!clockEl) return;
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    clockEl.textContent = `${hours}:${minutes}`;
  }

  // --- NAVIGATION & ROUTER ---
  function setupNavigation() {
    navItems.forEach(item => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const targetView = item.getAttribute("data-view");
        switchView(targetView);
      });
    });

    // Quick action buttons
    document.querySelectorAll("[data-navigate]").forEach(btn => {
      btn.addEventListener("click", (e) => {
        e.preventDefault();
        const target = btn.getAttribute("data-navigate");
        switchView(target);
      });
    });
  }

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

    // Scroll viewport to top
    const viewport = document.querySelector(".app-main-viewport");
    if (viewport) viewport.scrollTop = 0;

    // Refresh contents
    if (viewName === "home") renderDashboard();
    if (viewName === "items") renderItemsList();
    if (viewName === "stats") renderStatsView();
    if (viewName === "profile") renderProfileView();
  }

  // --- RENDER DASHBOARD ---
  function renderDashboard() {
    const items = MockDataManager.getItems();
    const user = MockDataManager.getUser();

    // User details
    const userNameEl = document.getElementById("dashUserName");
    const userRoleEl = document.getElementById("dashUserRole");
    const xpTextEl = document.getElementById("dashXpText");
    const xpFillEl = document.getElementById("dashXpFill");
    const coinsTextEl = document.getElementById("dashCoinsText");

    if (userNameEl) userNameEl.textContent = user.name;
    if (userRoleEl) userRoleEl.textContent = `LVL ${user.level} • ${user.role}`;
    if (xpTextEl) xpTextEl.textContent = `${user.currentXp} / ${user.nextLevelXp} XP`;
    if (xpFillEl) {
      const pct = Math.min(100, Math.round((user.currentXp / user.nextLevelXp) * 100));
      xpFillEl.style.width = `${pct}%`;
    }
    if (coinsTextEl) coinsTextEl.textContent = `${user.coins} G`;

    // Counts
    const activeTasks = items.filter(i => i.status === "in-progress").length;
    const completedTasks = items.filter(i => i.status === "completed").length;
    const pendingTasks = items.filter(i => i.status === "pending").length;

    const countActiveEl = document.getElementById("dashCountActive");
    const countCompletedEl = document.getElementById("dashCountCompleted");
    const countTotalEl = document.getElementById("dashCountTotal");

    if (countActiveEl) countActiveEl.textContent = activeTasks;
    if (countCompletedEl) countCompletedEl.textContent = completedTasks;
    if (countTotalEl) countTotalEl.textContent = items.length;

    // Featured Items (first 3)
    if (featuredContainer) {
      featuredContainer.innerHTML = "";
      const featured = items.slice(0, 3);
      featured.forEach(item => {
        featuredContainer.appendChild(createItemCard(item));
      });
    }
  }

  // --- RENDER ITEMS LIST ---
  function renderItemsList() {
    if (!itemsContainer) return;
    const allItems = MockDataManager.getItems();

    // Filter
    let filtered = allItems.filter(item => {
      const matchFilter = activeFilter === "all" || item.status === activeFilter;
      const matchSearch = !searchQuery || 
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.owner.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase());
      return matchFilter && matchSearch;
    });

    itemsContainer.innerHTML = "";

    if (filtered.length === 0) {
      itemsContainer.innerHTML = `
        <div class="pixel-card text-center" style="text-align: center; padding: 30px 15px;">
          <div style="font-size: 32px; margin-bottom: 8px;">🔍</div>
          <div style="font-family: var(--font-pixel); font-size: 10px; color: var(--orange-neon); margin-bottom: 6px;">
            ไม่พบข้อมูลตามเงื่อนไข
          </div>
          <p style="color: var(--text-muted); font-size: 12px;">ลองเปลี่ยนคำค้นหา หรือเลือกหมวดหมู่อื่น</p>
        </div>
      `;
      return;
    }

    filtered.forEach(item => {
      itemsContainer.appendChild(createItemCard(item));
    });

    // Update list count badge
    const badgeEl = document.getElementById("itemsCountBadge");
    if (badgeEl) badgeEl.textContent = `${filtered.length} รายการ`;
  }

  // Helper: Create Pixel Item Card element
  function createItemCard(item) {
    const card = document.createElement("div");
    card.className = "pixel-card";
    
    // Status styling
    let statusBadge = "";
    if (item.status === "completed") {
      statusBadge = `<span class="pixel-badge badge-green">✓ สำเร็จ</span>`;
    } else if (item.status === "in-progress") {
      statusBadge = `<span class="pixel-badge badge-orange">⚡ กำลังทำ</span>`;
    } else {
      statusBadge = `<span class="pixel-badge badge-purple">⏳ รอทำ</span>`;
    }

    // Priority badge
    let priorityBadge = "";
    if (item.priority === "critical") {
      priorityBadge = `<span class="pixel-badge badge-red">CRITICAL</span>`;
    } else if (item.priority === "high") {
      priorityBadge = `<span class="pixel-badge badge-orange">HIGH</span>`;
    } else {
      priorityBadge = `<span class="pixel-badge badge-dark">${item.priority.toUpperCase()}</span>`;
    }

    card.innerHTML = `
      <div class="pixel-card-header">
        <span class="pixel-card-title">
          <span>${item.icon || "👾"}</span>
          <span>${item.id}</span>
        </span>
        <div style="display: flex; gap: 4px;">
          ${priorityBadge}
          ${statusBadge}
        </div>
      </div>
      <div style="font-weight: 600; font-size: 14px; margin-bottom: 6px; color: var(--text-main);">
        ${escapeHtml(item.title)}
      </div>
      <p style="font-size: 12px; color: var(--text-muted); margin-bottom: 12px; line-height: 1.4;">
        ${escapeHtml(item.desc.length > 70 ? item.desc.slice(0, 70) + "..." : item.desc)}
      </p>
      <div style="display: flex; justify-content: space-between; align-items: center; border-top: 1px dashed var(--pixel-border-light); padding-top: 8px;">
        <span style="font-size: 11px; color: var(--purple-light);">
          👤 ${escapeHtml(item.owner)}
        </span>
        <button class="pixel-btn pixel-btn-dark pixel-btn-sm view-detail-btn" data-id="${item.id}">
          รายละเอียด ➔
        </button>
      </div>
    `;

    // Click handler for details
    const detailBtn = card.querySelector(".view-detail-btn");
    detailBtn.addEventListener("click", () => {
      PixelAudio.playClick();
      openItemDetail(item);
    });

    return card;
  }

  // --- ITEM DETAIL MODAL ---
  function openItemDetail(item) {
    if (!itemDetailModal) return;

    document.getElementById("detailModalId").textContent = `${item.icon || "👾"} ${item.id}`;
    document.getElementById("detailModalTitle").textContent = item.title;
    document.getElementById("detailModalCategory").textContent = item.category;
    document.getElementById("detailModalOwner").textContent = item.owner;
    document.getElementById("detailModalContact").textContent = item.contact;
    document.getElementById("detailModalDueDate").textContent = item.dueDate;
    document.getElementById("detailModalStatus").textContent = item.status;
    document.getElementById("detailModalPriority").textContent = item.priority.toUpperCase();
    document.getElementById("detailModalDesc").textContent = item.desc;
    document.getElementById("detailModalXp").textContent = `+${item.xp || 100} XP`;

    itemDetailModal.classList.add("active-modal");
  }

  if (closeDetailModalBtn) {
    closeDetailModalBtn.addEventListener("click", () => {
      PixelAudio.playClick();
      itemDetailModal.classList.remove("active-modal");
    });
  }

  // Search & Filter listeners
  if (searchInput) {
    searchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim();
      renderItemsList();
    });
  }

  filterPills.forEach(pill => {
    pill.addEventListener("click", () => {
      PixelAudio.playClick();
      filterPills.forEach(p => p.classList.remove("active"));
      pill.classList.add("active");
      activeFilter = pill.getAttribute("data-filter");
      renderItemsList();
    });
  });

  // --- FORM VALIDATION & SUBMISSION ---
  function setupFormValidation() {
    if (!createItemForm) return;

    // Live character counts
    if (inputTitle && titleCharCount) {
      inputTitle.addEventListener("input", () => {
        const len = inputTitle.value.length;
        titleCharCount.textContent = `${len}/60`;
        const group = inputTitle.closest(".form-group");
        FormValidator.validateField("title", inputTitle.value, group);
      });
    }

    if (inputDesc && descCharCount) {
      inputDesc.addEventListener("input", () => {
        const len = inputDesc.value.length;
        descCharCount.textContent = `${len}/250`;
        const group = inputDesc.closest(".form-group");
        FormValidator.validateField("desc", inputDesc.value, group);
      });
    }

    // Input blur validation
    [
      { input: inputTitle, field: "title" },
      { input: inputCategory, field: "category" },
      { input: inputOwner, field: "owner" },
      { input: inputContact, field: "contact" },
      { input: inputDueDate, field: "dueDate" }
    ].forEach(({ input, field }) => {
      if (input) {
        input.addEventListener("blur", () => {
          const group = input.closest(".form-group");
          FormValidator.validateField(field, input.value, group);
        });
      }
    });

    // Priority radio labels
    const priorityRadios = document.querySelectorAll('input[name="priority"]');
    priorityRadios.forEach(radio => {
      radio.addEventListener("change", () => {
        PixelAudio.playClick();
        document.querySelectorAll(".pixel-radio-label").forEach(l => l.classList.remove("selected"));
        radio.closest(".pixel-radio-label").classList.add("selected");
        const group = radio.closest(".form-group");
        FormValidator.validateField("priority", radio.value, group);
      });
    });

    // Form Submit
    createItemForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const selectedPriority = document.querySelector('input[name="priority"]:checked');

      const formData = {
        title: inputTitle.value,
        category: inputCategory.value,
        owner: inputOwner.value,
        contact: inputContact.value,
        priority: selectedPriority ? selectedPriority.value : "",
        dueDate: inputDueDate.value,
        desc: inputDesc.value
      };

      const result = FormValidator.validateForm(formData, createItemForm);

      if (!result.isValid) {
        PixelAudio.playError();
        showToast("⚠️ กรุณากรอกข้อมูลให้ครบถ้วนและถูกต้องตามเงื่อนไข", "error");
        // Scroll to first error
        const firstError = createItemForm.querySelector(".has-error");
        if (firstError) {
          firstError.scrollIntoView({ behavior: "smooth", block: "center" });
        }
        return;
      }

      // PASSED VALIDATION!
      // Enforce the rule: "ห้ามสร้างฟังก์ชันที่แสดงว่าบันทึกข้อมูลสำเร็จจริงหากยังไม่มี Backend"
      PixelAudio.playChime();

      // Create item in local memory for demonstration only
      const newMockItem = {
        id: `PX-${Math.floor(100 + Math.random() * 900)}`,
        title: formData.title.trim(),
        category: formData.category,
        owner: formData.owner.trim(),
        contact: formData.contact.trim(),
        priority: formData.priority,
        status: "in-progress",
        dueDate: formData.dueDate,
        desc: formData.desc.trim(),
        xp: 100,
        icon: "🚀"
      };

      tempSubmittedItem = newMockItem;

      // Show the explicit Demo Warning / Simulation Modal
      openDemoModal(newMockItem);
    });

    // Reset Form button
    const resetBtn = document.getElementById("resetFormBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        PixelAudio.playClick();
        createItemForm.reset();
        document.querySelectorAll(".form-group").forEach(g => FormValidator.resetField(g));
        document.querySelectorAll(".pixel-radio-label").forEach(l => l.classList.remove("selected"));
        if (titleCharCount) titleCharCount.textContent = "0/60";
        if (descCharCount) descCharCount.textContent = "0/250";
        showToast("ล้างข้อมูลฟอร์มแล้ว", "purple");
      });
    }
  }

  // --- DEMO MODAL CONTROLS (STRICT REQUIREMENT HANDLING) ---
  function openDemoModal(item) {
    if (!demoModal) return;

    document.getElementById("demoPreviewTitle").textContent = item.title;
    document.getElementById("demoPreviewCategory").textContent = item.category;
    document.getElementById("demoPreviewOwner").textContent = item.owner;

    demoModal.classList.add("active-modal");
  }

  if (closeDemoModalBtn) {
    closeDemoModalBtn.addEventListener("click", () => {
      PixelAudio.playClick();
      demoModal.classList.remove("active-modal");
    });
  }

  if (ackDemoModalBtn) {
    ackDemoModalBtn.addEventListener("click", () => {
      PixelAudio.playClick();
      demoModal.classList.remove("active-modal");

      // Save to local state for UX demonstration
      if (tempSubmittedItem) {
        MockDataManager.addItem(tempSubmittedItem);
        showToast(`[จำลอง] เพิ่ม ${tempSubmittedItem.id} ใน In-Memory State สำเร็จ`, "orange");
        tempSubmittedItem = null;
      }

      // Reset form
      createItemForm.reset();
      document.querySelectorAll(".form-group").forEach(g => FormValidator.resetField(g));
      if (titleCharCount) titleCharCount.textContent = "0/60";
      if (descCharCount) descCharCount.textContent = "0/250";

      // Redirect to Items view to verify
      switchView("items");
    });
  }

  // --- STATS & LOGS VIEW ---
  function renderStatsView() {
    const items = MockDataManager.getItems();
    const logs = MockDataManager.getLogs();

    const total = items.length || 1;
    const completed = items.filter(i => i.status === "completed").length;
    const inProgress = items.filter(i => i.status === "in-progress").length;
    const pending = items.filter(i => i.status === "pending").length;

    const rate = Math.round((completed / total) * 100);

    const statSuccessRate = document.getElementById("statSuccessRate");
    const statRateBar = document.getElementById("statRateBar");
    const statActiveCount = document.getElementById("statActiveCount");
    const statCompletedCount = document.getElementById("statCompletedCount");
    const statPendingCount = document.getElementById("statPendingCount");

    if (statSuccessRate) statSuccessRate.textContent = `${rate}%`;
    if (statRateBar) statRateBar.style.width = `${rate}%`;
    if (statActiveCount) statActiveCount.textContent = inProgress;
    if (statCompletedCount) statCompletedCount.textContent = completed;
    if (statPendingCount) statPendingCount.textContent = pending;

    // Render Logs
    if (logsContainer) {
      logsContainer.innerHTML = "";
      logs.forEach(log => {
        const item = document.createElement("div");
        item.style.cssText = "display: flex; justify-content: space-between; padding: 8px 0; border-bottom: 1px dashed var(--pixel-border-light); font-size: 12px;";
        item.innerHTML = `
          <span style="color: var(--text-main);">🎮 ${escapeHtml(log.text)}</span>
          <span style="color: var(--text-muted); font-size: 10px; font-family: var(--font-pixel);">${log.time}</span>
        `;
        logsContainer.appendChild(item);
      });
    }
  }

  // --- PROFILE VIEW ---
  function renderProfileView() {
    const user = MockDataManager.getUser();
    const profName = document.getElementById("profName");
    const profStudentId = document.getElementById("profStudentId");
    const profLevel = document.getElementById("profLevel");
    const profReputation = document.getElementById("profReputation");
    const profCoins = document.getElementById("profCoins");

    if (profName) profName.textContent = user.name;
    if (profStudentId) profStudentId.textContent = user.studentId;
    if (profLevel) profLevel.textContent = `LVL ${user.level}`;
    if (profReputation) profReputation.textContent = user.reputation;
    if (profCoins) profCoins.textContent = `${user.coins} Gold Coins`;

    // Reset data button
    const resetDataBtn = document.getElementById("resetAllMockDataBtn");
    if (resetDataBtn) {
      resetDataBtn.onclick = () => {
        PixelAudio.playClick();
        if (confirm("คุณต้องการรีเซ็ตข้อมูลจำลองทั้งหมดกลับเป็นค่าเริ่มต้นหรือไม่?")) {
          MockDataManager.resetAllData();
          showToast("รีเซ็ตข้อมูลจำลองเรียบร้อยแล้ว", "orange");
          renderDashboard();
          renderItemsList();
          renderStatsView();
          renderProfileView();
        }
      };
    }
  }

  // --- TOAST NOTIFICATIONS ---
  function showToast(message, type = "orange") {
    if (!toastContainer) return;
    const toast = document.createElement("div");
    toast.className = `pixel-toast toast-${type}`;
    toast.innerHTML = `
      <span>${escapeHtml(message)}</span>
      <span style="cursor: pointer; margin-left: 8px; font-family: var(--font-pixel); font-size: 8px;">✕</span>
    `;

    toast.querySelector("span:last-child").addEventListener("click", () => {
      toast.remove();
    });

    toastContainer.appendChild(toast);
    setTimeout(() => {
      if (toast.parentElement) toast.remove();
    }, 3500);
  }

  // --- SIMULATOR & AUDIO CONTROLS ---
  function setupSimulatorControls() {
    if (!toggleFrameBtn || !deviceShell) return;
    toggleFrameBtn.addEventListener("click", () => {
      PixelAudio.playClick();
      deviceShell.classList.toggle("fullscreen-mode");
      const isFull = deviceShell.classList.contains("fullscreen-mode");
      toggleFrameBtn.textContent = isFull ? "📱 กรอบมือถือ" : "🖥️ เต็มจอ Desktop";
      showToast(isFull ? "โหมดแสดงผล: เต็มหน้าจอ Desktop" : "โหมดแสดงผล: กรอบมือถือ Mobile Frame", "purple");
    });
  }

  function setupAudioControls() {
    if (!toggleSoundBtn) return;
    updateSoundBtnText();

    toggleSoundBtn.addEventListener("click", () => {
      const state = PixelAudio.toggleSound();
      updateSoundBtnText();
      showToast(state ? "🔊 เปิดเสียง Retro SFX แล้ว" : "🔇 ปิดเสียงแล้ว", "orange");
    });

    function updateSoundBtnText() {
      toggleSoundBtn.textContent = PixelAudio.enabled ? "🔊 SFX: ON" : "🔇 SFX: OFF";
    }
  }

  // Utility: Escape HTML
  function escapeHtml(str) {
    if (!str) return "";
    return str.replace(/[&<>"']/g, (m) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[m]);
  }
});
