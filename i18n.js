(function () {
  const trToEn = {
    "Kaça Patlar?": "Cost Estimator",
    "Şarm": "Sharm",
    "İlk şehir: Şarm El Şeyh. Fiyatlar tahmini, Aralık 2026. 1 $ ≈ 52 TL.": "First city: Sharm El Sheikh. Estimated prices, Dec 2026. $1 ≈ 52 TL.",
    "Bize kaça patlar?": "How much will it cost us?",
    "Kişi": "Guests",
    "Gün": "Days",
    "Uçak (gidiş dönüş)": "Flights (round trip)",
    "Çıkış harcı": "Exit tax",
    "Vize": "Visa",
    "Sigorta": "Insurance",
    "Yeme içme": "Food & drinks",
    "Turlar": "Tours",
    "Hediyelik": "Souvenirs",
    "Gez": "Sightsee",
    "Ye iç": "Eat",
    "Al": "Shop",
    "Rota": "Route",
    "Kaça?": "Cost?",
    "Tahmini Toplam": "Estimated Total"
  };

  const enToTr = {};
  Object.keys(trToEn).forEach((k) => { enToTr[trToEn[k]] = k; });

  function getLang() {
    return localStorage.getItem("lang") === "en" ? "en" : "tr";
  }

  function applyLang(lang) {
    document.documentElement.lang = lang;
    document.title = lang === "en" ? "Cost Estimator" : "Kaça Patlar?";

    const btn = document.getElementById("langToggle");
    if (btn) btn.textContent = lang === "en" ? "TR / EN" : "EN / TR";

    const map = lang === "en" ? trToEn : enToTr;

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const raw = node.nodeValue;
      if (!raw) continue;
      const t = raw.trim();
      if (!t) continue;

      if (map[t]) {
        node.nodeValue = raw.replace(t, map[t]);
      } else if (lang === "en" && /^Otel \(\d+ gece\)$/.test(t)) {
        node.nodeValue = raw.replace(t, t.replace("Otel (", "Hotel (").replace(" gece)", " nights)"));
      } else if (lang === "tr" && /^Hotel \(\d+ nights\)$/.test(t)) {
        node.nodeValue = raw.replace(t, t.replace("Hotel (", "Otel (").replace(" nights)", " gece)"));
      }
    }
  }

  window.toggleLang = function () {
    const next = getLang() === "en" ? "tr" : "en";
    localStorage.setItem("lang", next);
    applyLang(next);
  };

  function init() {
    applyLang(getLang());
    const observer = new MutationObserver(() => applyLang(getLang()));
    observer.observe(document.body, { childList: true, subtree: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
