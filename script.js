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

  // لو config.js مش اتحمّل لأي سبب، الصفحة تكمل بالروابط اللي في index.html
  const cfg = (typeof PROFILE_LINKS !== "undefined" && PROFILE_LINKS) || {};

  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;

    const value = (cfg[id] || "").trim();
    if (value) {
      el.href = id === "phone" ? `tel:${value.replace(/[^\d+]/g, "")}` : value;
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
