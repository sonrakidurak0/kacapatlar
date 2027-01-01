(function () {
  const dict = {
    tr: {
      title: "Kaça Patlar?",
      totalLabel: "Tahmini Toplam",
      toggle: "TR / EN"
    },
    en: {
      title: "Cost Estimator",
      totalLabel: "Estimated Total",
      toggle: "EN / TR"
    }
  };

  function getLang() {
    const saved = localStorage.getItem("lang");
    return saved === "en" ? "en" : "tr";
  }

  function applyLang(lang) {
    const t = dict[lang] || dict.tr;
    document.documentElement.lang = lang;
    document.title = t.title;

    const btn = document.getElementById("langToggle");
    if (btn) btn.textContent = t.toggle;

    // Sayfada data-i18n="..." olan tüm etiketleri çevir
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (t[key]) el.textContent = t[key];
    });

    // Etiket yoksa ana başlık ve "Tahmini Toplam" metinlerini yakala
    const h1 = document.querySelector("h1");
    if (h1 && !h1.hasAttribute("data-i18n")) {
      h1.firstChild && h1.firstChild.nodeType === 3
        ? (h1.firstChild.textContent = t.title + " ")
        : null;
    }

    document.querySelectorAll("*").forEach((el) => {
      if (el.children.length === 0) {
        const txt = el.textContent.trim();
        if (lang === "en" && txt === "Tahmini Toplam") el.textContent = t.totalLabel;
        if (lang === "tr" && txt === "Estimated Total") el.textContent = t.totalLabel;
      }
    });
  }

  window.toggleLang = function () {
    const next = getLang() === "en" ? "tr" : "en";
    localStorage.setItem("lang", next);
    applyLang(next);
  };

  document.addEventListener("DOMContentLoaded", () => applyLang(getLang()));
})();
