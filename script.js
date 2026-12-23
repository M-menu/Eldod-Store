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

  ids.forEach((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const value = ((window.PROFILE_LINKS || PROFILE_LINKS)[id] || "").trim();

    if (value) {
      el.href = id === "phone" ? `tel:${value.replace(/[^\d+]/g, "")}` : value;
      return;
    }

    // مفيش رابط لسه: نعلّم الأيقونة بـ "قريبًا" ونظهر رسالة بدل ما نفتح حاجة
    el.removeAttribute("target");
    el.href = "#";
    el.classList.add("is-soon");
    el.addEventListener("click", (e) => {
      e.preventDefault();
      showToast("هتتوفر قريبًا");
    });
  });
})();
