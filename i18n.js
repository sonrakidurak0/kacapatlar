(function () {
  const dict = {
    tr: {
      title: "Kaça Patlar?",
      toggle: "EN / TR",
      city: "Şarm",
      subtitle: "İlk şehir: Şarm El Şeyh. Fiyatlar tahmini, Aralık 2026. 1 $ ≈ 52 TL.",
      ask: "Bize kaça patlar?",
      person: "Kişi",
      day: "Gün",
      items: {
        "Uçak (gidiş dönüş)": "Uçak (gidiş dönüş)",
        "Çıkış harcı": "Çıkış harcı",
        "Vize": "Vize",
        "Sigorta": "Sigorta",
        "Yeme içme": "Yeme içme",
        "Turlar": "Turlar",
        "Hediyelik": "Hediyelik"
      },
      nav: {
        "Gez": "Gez",
        "Turlar": "Turlar",
        "Ye": "Ye",
        "Al": "Al",
        "Rota": "Rota",
        "Kaça?": "Kaça?"
      }
    },
    en: {
      title: "Cost Estimator",
      toggle: "TR / EN",
      city: "Sharm",
      subtitle: "First city: Sharm El Sheikh. Estimated prices, Dec 2026. $1 ≈ 52 TL.",
      ask: "How much will it cost us?",
      person: "Guests",
      day: "Days",
      items: {
        "Uçak (gidiş dönüş)": "Flights (round trip)",
        "Çıkış harcı": "Exit tax",
        "Vize": "Visa",
        "Sigorta": "Insurance",
        "Yeme içme": "Food & drinks",
        "Turlar": "Tours",
        "Hediyelik": "Souvenirs"
      },
      nav: {
        "Gez": "Sightsee",
        "Turlar": "Tours",
        "Ye": "Eat",
        "Al": "Shop",
        "Rota": "Route",
        "Kaça?": "Cost?"
      }
    }
  };

  function getLang() {
    return localStorage.getItem("lang") === "en" ? "en" : "tr";
  }

  function translateTextNodes(root, lang) {
    const t = dict[lang] || dict.tr;
    const other = lang === "en" ? dict.tr : dict.en;

    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const raw = node.nodeValue;
      if (!raw) continue;
      const trimmed = raw.trim();
      if (!trimmed) continue;

      if (trimmed === other.subtitle) node.nodeValue = raw.replace(trimmed, t.subtitle);
      else if (trimmed === other.ask) node.nodeValue = raw.replace(trimmed, t.ask);
      else if (trimmed === other.person) node.nodeValue = raw.replace(trimmed, t.person);
      else if (trimmed === other.day) node.nodeValue = raw.replace(trimmed, t.day);
      else if (trimmed === other.city) node.nodeValue = raw.replace(trimmed, t.city);
      else if (other.items[trimmed]) node.nodeValue = raw.replace(trimmed, t.items[trimmed]);
      else if (other.nav[trimmed]) node.nodeValue = raw.replace(trimmed, t.nav[trimmed]);
      else if (/^Otel \(\d+ gece\)$/.test(trimmed) && lang === "en") {
        node.nodeValue = raw.replace(trimmed, trimmed.replace("Otel (", "Hotel (").replace(" gece)", " nights)"));
      } else if (/^Hotel \(\d+ nights\)$/.test(trimmed) && lang === "tr") {
        node.nodeValue = raw.replace(trimmed, trimmed.replace("Hotel (", "Otel (").replace(" nights)", " gece)"));
      }
    }
  }

  function applyLang(lang) {
    const t = dict[lang] || dict.tr;
    document.documentElement.lang = lang;
    document.title = t.title;

    const btn = document.getElementById("langToggle");
    if (btn) btn.textContent = t.toggle;

    const h1 = document.querySelector("h1");
    if (h1 && h1.firstChild && h1.firstChild.nodeType === 3) {
      const current = h1.firstChild.textContent.trim();
      if (current === "Kaça Patlar?" || current === "Cost Estimator") {
        h1.firstChild.textContent = t.title + " ";
      }
    }

    translateTextNodes(document.body, lang);
  }

  window.toggleLang = function () {
    const next = getLang() === "en" ? "tr" : "en";
    localStorage.setItem("lang", next);
    applyLang(next);
  };

  document.addEventListener("DOMContentLoaded", () => {
    applyLang(getLang());
    const observer = new MutationObserver(() => applyLang(getLang()));
    observer.observe(document.body, { childList: true, subtree: true });
  });
})();
