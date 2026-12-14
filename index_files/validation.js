/* ==========================================================================
   PIXEL UI - FORM VALIDATION MODULE
   Interactive inline feedback & rules checking
   ========================================================================== */

const FormValidator = {
  rules: {
    title: {
      required: true,
      minLength: 3,
      maxLength: 60,
      validate(val) {
        if (!val || !val.trim()) return "กรุณากรอกชื่อรายการ / ภารกิจ";
        if (val.trim().length < 3) return "ชื่อรายการต้องมีความยาวอย่างน้อย 3 ตัวอักษร";
        if (val.trim().length > 60) return "ชื่อรายการต้องไม่เกิน 60 ตัวอักษร";
        return null;
      }
    },
    category: {
      required: true,
      validate(val) {
        if (!val || val === "") return "กรุณาเลือกหมวดหมู่รายการ";
        return null;
      }
    },
    owner: {
      required: true,
      minLength: 2,
      validate(val) {
        if (!val || !val.trim()) return "กรุณากรอกชื่อผู้รับผิดชอบ";
        if (val.trim().length < 2) return "ชื่อต้องมีความยาวอย่างน้อย 2 ตัวอักษร";
        return null;
      }
    },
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
    },
    priority: {
      required: true,
      validate(val) {
        if (!val) return "กรุณาเลือกระดับความสำคัญ";
        return null;
      }
    },
    dueDate: {
      required: true,
      validate(val) {
        if (!val) return "กรุณากำหนดวันที่ส่งมอบ / กำหนดเวลา";
        return null;
      }
    },
    desc: {
      required: true,
      minLength: 10,
      maxLength: 250,
      validate(val) {
        if (!val || !val.trim()) return "กรุณากรอกรายละเอียดข้อมูล";
        if (val.trim().length < 10) return "รายละเอียดต้องมีความยาวอย่างน้อย 10 ตัวอักษร";
        if (val.trim().length > 250) return "รายละเอียดต้องไม่เกิน 250 ตัวอักษร";
        return null;
      }
    }
  },

  // Validate a single field and update its UI state
  validateField(fieldName, value, formGroupEl) {
    const rule = this.rules[fieldName];
    if (!rule || !formGroupEl) return true;

    const errorMsg = rule.validate(value);
    const msgEl = formGroupEl.querySelector(".validation-msg");

    if (errorMsg) {
      formGroupEl.classList.remove("has-success");
      formGroupEl.classList.add("has-error");
      if (msgEl) {
        msgEl.innerHTML = `⚠️ ${errorMsg}`;
      }
      return false;
    } else {
      formGroupEl.classList.remove("has-error");
      formGroupEl.classList.add("has-success");
      if (msgEl) {
        msgEl.innerHTML = `✓ ผ่านการตรวจสอบ`;
      }
      return true;
    }
  },

  // Reset a field's validation UI
  resetField(formGroupEl) {
    if (!formGroupEl) return;
    formGroupEl.classList.remove("has-error", "has-success");
    const msgEl = formGroupEl.querySelector(".validation-msg");
    if (msgEl) msgEl.innerHTML = "";
  },

  // Validate entire form object
  validateForm(formData, formEl) {
    let isValid = true;
    const errors = {};

    for (const key in this.rules) {
      const val = formData[key];
      const err = this.rules[key].validate(val);
      const groupEl = formEl.querySelector(`[data-field="${key}"]`);
      
      if (err) {
        isValid = false;
        errors[key] = err;
        if (groupEl) {
          groupEl.classList.add("has-error");
          groupEl.classList.remove("has-success");
          const msgEl = groupEl.querySelector(".validation-msg");
          if (msgEl) msgEl.innerHTML = `⚠️ ${err}`;
        }
      } else {
        if (groupEl) {
          groupEl.classList.remove("has-error");
          groupEl.classList.add("has-success");
        }
      }
    }

    return { isValid, errors };
  }
};
