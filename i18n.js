<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Kaça Patlar</title>
  <style>
    .lang-switcher { display: flex; gap: 8px; margin-bottom: 16px; }
    .lang-btn {
      padding: 6px 12px;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      background: #fff;
      cursor: pointer;
      font-weight: 600;
    }
    .lang-btn.active { background: #0f172a; color: #fff; border-color: #0f172a; }
  </style>
</head>
<body>

  <!-- Dil Seçici -->
  <div class="lang-switcher">
    <button class="lang-btn" data-lang="tr">TR</button>
    <button class="lang-btn" data-lang="en">EN</button>
    <button class="lang-btn" data-lang="de">DE</button>
  </div>

  <!-- Çevrilecek Alanlar -->
  <h1 data-i18n="title"></h1>
  <p data-i18n="subtitle"></p>
  <input type="text" id="destinationInput" data-i18n-placeholder="searchPlaceholder" />
  <button id="calcBtn" data-i18n="calculate"></button>

  <script>
    const translations = {
      tr: {
        title: "Kaça Patlar?",
        subtitle: "Seyahat bütçeni saniyeler içinde hesapla.",
        searchPlaceholder: "Şehir veya ülke ara...",
        calculate: "Bütçeyi Hesapla"
      },
      en: {
        title: "How Much Does It Cost?",
        subtitle: "Calculate your travel budget in seconds.",
        searchPlaceholder: "Search city or country...",
        calculate: "Calculate Budget"
      },
      de: {
        title: "Was kostet es?",
        subtitle: "Berechne dein Reisebudget in Sekunden.",
        searchPlaceholder: "Stadt oder Land suchen...",
        calculate: "Budget berechnen"
      }
    };

    const langButtons = document.querySelectorAll(".lang-btn");

    function setLanguage(lang) {
      if (!translations[lang]) lang = "tr";

      // Metinleri güncelle
      document.querySelectorAll("[data-i18n]").forEach((el) => {
        const key = el.getAttribute("data-i18n");
        if (translations[lang][key]) {
          el.textContent = translations[lang][key];
        }
      });

      // Placeholder gibi attribute'ları güncelle
      document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        const key = el.getAttribute("data-i18n-placeholder");
        if (translations[lang][key]) {
          el.setAttribute("placeholder", translations[lang][key]);
        }
      });

      // HTML lang niteliği ve aktif buton görünümü
      document.documentElement.lang = lang;
      langButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.lang === lang);
      });

      // Seçimi kaydet
      localStorage.setItem("app_lang", lang);
    }

    // Buton tıklamaları
    langButtons.forEach((btn) => {
      btn.addEventListener("click", () => setLanguage(btn.dataset.lang));
    });

    // İlk yüklemede kayıtlı dili veya varsayılanı getir
    const savedLang = localStorage.getItem("app_lang") || "tr";
    setLanguage(savedLang);
  </script>
</body>
</html>
