(() => {
  "use strict";

  const translations = {
    en: {
      eyebrow: "PERSONAL SPACE",
      aka: "a.k.a. ZAZOR",
      proof: "Proofreader Lunar Client",
      info: "Learning GLua, HTML, CSS and JS."
    },
    ru: {
      eyebrow: "ЛИЧНАЯ СТРАНИЦА",
      aka: "он же ZAZOR",
      proof: "Переводчик Lunar Client",
      info: "Изучаю GLua, HTML, CSS и JS."
    },
    de: {
      eyebrow: "PERSÖNLICHE SEITE",
      aka: "a.k.a. ZAZOR",
      proof: "Übersetzer bei Lunar Client",
      info: "Ich lerne GLua, HTML, CSS und JS."
    }
  };

  const languages = {
    en: { label: "English", flag: "assets/icon/us.svg" },
    ru: { label: "Русский", flag: "assets/icon/ru.svg" },
    de: { label: "Deutsch", flag: "assets/icon/de.svg" }
  };

  const storage = {
    get(key, fallback) {
      try { return localStorage.getItem(key) || fallback; }
      catch (_) { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem(key, value); }
      catch (_) {}
    }
  };

  const $ = (selector) => document.querySelector(selector);
  const languageRoot = $("#language");
  const languageButton = $("#langBtn");
  const languageMenu = $("#languageMenu");
  const languageIcon = $("#langIcon");
  const languageLabel = $("#languageLabel");
  const themeButton = $("#themeBtn");
  const themeIcon = $("#tmIcon");
  const themeColor = $('meta[name="theme-color"]');
  const profileCard = $(".profile");

  if (profileCard && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
    let pointerFrame = 0;
    let pointerX = 0;
    let pointerY = 0;
    profileCard.addEventListener("pointermove", (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (pointerFrame) return;
      pointerFrame = window.requestAnimationFrame(() => {
        pointerFrame = 0;
        profileCard.classList.remove("is-pointer-returning");
        const bounds = profileCard.getBoundingClientRect();
        profileCard.style.setProperty("--pointer-x", `${pointerX - bounds.left}px`);
        profileCard.style.setProperty("--pointer-y", `${pointerY - bounds.top}px`);
      });
    }, { passive: true });

    profileCard.addEventListener("pointerleave", () => {
      if (pointerFrame) {
        window.cancelAnimationFrame(pointerFrame);
        pointerFrame = 0;
      }
      profileCard.classList.add("is-pointer-returning");
      profileCard.style.setProperty("--pointer-x", "50%");
      profileCard.style.setProperty("--pointer-y", "50%");
    }, { passive: true });
  }

  function setLanguage(locale) {
    const language = languages[locale] ? locale : "en";
    const content = translations[language];

    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (Object.prototype.hasOwnProperty.call(content, key)) {
        element.textContent = content[key];
      }
    });

    languageIcon.src = languages[language].flag;
    languageIcon.alt = "";
    languageLabel.textContent = languages[language].label;

    document.querySelectorAll(".language-option").forEach((option) => {
      const selected = option.dataset.language === language;
      option.setAttribute("aria-checked", String(selected));
    });

    storage.set("preferred-language", language);
  }

  function closeLanguageMenu({ returnFocus = false } = {}) {
    languageMenu.hidden = true;
    languageRoot.classList.remove("is-open");
    languageButton.setAttribute("aria-expanded", "false");
    if (returnFocus) languageButton.focus();
  }

  function toggleLanguageMenu() {
    const isOpen = !languageMenu.hidden;
    languageMenu.hidden = isOpen;
    languageRoot.classList.toggle("is-open", !isOpen);
    languageButton.setAttribute("aria-expanded", String(!isOpen));
  }

  function setTheme(theme) {
    const dark = theme === "dark";
    document.body.classList.toggle("dark-theme", dark);
    themeIcon.src = dark ? "assets/icon/white.svg" : "assets/icon/dark.svg";
    themeButton.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    if (themeColor) themeColor.content = dark ? "#090a16" : "#f3f1ff";
    storage.set("theme", dark ? "dark" : "light");
  }

  languageButton.addEventListener("click", toggleLanguageMenu);

  languageMenu.addEventListener("click", (event) => {
    const option = event.target.closest("[data-language]");
    if (!option) return;
    setLanguage(option.dataset.language);
    closeLanguageMenu();
    languageButton.focus();
  });

  document.addEventListener("click", (event) => {
    if (!languageRoot.contains(event.target)) closeLanguageMenu();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !languageMenu.hidden) {
      closeLanguageMenu({ returnFocus: true });
    }
  });

  themeButton.addEventListener("click", () => {
    setTheme(document.body.classList.contains("dark-theme") ? "light" : "dark");
  });

  setLanguage(storage.get("preferred-language", "en"));
  setTheme(storage.get("theme", "light") === "dark" ? "dark" : "light");

  const titleText = "🤍Wellett info🤍";
  let titleIndex = 0;
  let deleting = false;
  let titleTimer;
  function animateTitle() {
    titleIndex += deleting ? -1 : 1;
    document.title = titleText.slice(0, Math.max(1, titleIndex));
    if (titleIndex >= titleText.length) deleting = true;
    if (titleIndex <= 0) deleting = false;
    titleTimer = window.setTimeout(animateTitle, titleIndex === titleText.length ? 1100 : titleIndex === 0 ? 550 : 150);
  }
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    titleTimer = window.setTimeout(animateTitle, 150);
  }
  window.addEventListener("pagehide", () => window.clearTimeout(titleTimer), { once: true });
})();
