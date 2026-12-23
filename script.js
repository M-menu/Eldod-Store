(() => {
  const ids = ["whatsapp", "instagram", "tiktok", "facebook", "location", "instapay", "phone"];
  const toast = document.getElementById("toast");
  let timer;

  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("show"), 2200);
  };

  const sheet = document.getElementById("sheet");
  const list = document.getElementById("sheet-list");
  const closeSheet = () => { sheet.hidden = true; };
  const openSheet = (phones) => {
    list.innerHTML = "";
    phones.forEach((p) => {
      const a = document.createElement("a");
      a.href = `tel:${p.replace(/[^\d+]/g, "")}`;
      a.textContent = p;
      a.dir = "ltr";
      list.appendChild(a);
    });
    sheet.hidden = false;
    list.firstChild.focus();
  };
  document.getElementById("sheet-close").addEventListener("click", closeSheet);
  sheet.addEventListener("click", (e) => { if (e.target === sheet) closeSheet(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });

  // لو config.js مش اتحمّل لأي سبب، الصفحة تكمل بالروابط اللي في index.html
  const cfg = (typeof PROFILE_LINKS !== "undefined" && PROFILE_LINKS) || {};

  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;

    if (id === "phone") {
      const phones = [].concat(cfg.phone || []).map((p) => String(p).trim()).filter(Boolean);
      if (phones.length === 1) {
        el.href = `tel:${phones[0].replace(/[^\d+]/g, "")}`;
        return;
      }
      if (phones.length > 1) {
        el.addEventListener("click", (e) => { e.preventDefault(); openSheet(phones); });
        return;
      }
    } else {
      const value = (cfg[id] || "").trim();
      if (value) el.href = value;
    }

    const current = el.getAttribute("href");
    if (current && current !== "#") return;

    // مفيش رابط لسه: نعلّم الأيقونة بـ "قريبًا"
    el.removeAttribute("target");
    el.classList.add("is-soon");
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("هتتوفر قريبًا");
    });
  });
})();
