/* =====================================================================
   custom.js
   1) DATEN           -> hier pflegen
   2) PLATZHALTER     -> {{key}} im HTML (Text UND Attribute), kein Selektor nötig
   3) BINDINGS        -> nur für Fälle mit echter Logik (Selektor -> Funktion)
   4) VERHALTEN       -> Hero-Toggle, Service-Highlight, Formular
   ===================================================================== */

// ===== 1) DATEN ========================================================
const akuiEmail = "consulting@fits-digital.ch";
const contactEmail = "info@fits-digital.ch";
const businessName = "FITS Digital";
const heroswipepics = {
  slides: [
    { src: "assets/img/itsupp1.png", alt: "IT-Alltagshilfe beim Einscannen von Dokumenten mit Drucker-, WLAN- und E-Mail-Symbolen" },
    { src: "assets/img/itsupp2.png", alt: "Dokumentenscan mit Scanner, Laptop und Hinweisen auf Drucker- und WLAN-Probleme" },
    //{ src: "assets/img/itsupp3.png", alt: "Persönliche IT-Hilfe bei WLAN-Problemen und beim Einscannen von Dokumenten" },
    //{ src: "assets/img/itsupp4.png", alt: "Schreibtisch mit Dokumentenscanner, Laptop, Drucker-, WLAN- und Smartphone-Symbolen" }
  ],
  autoplayDelay: 2400 // 4s
};
const businessAbbreviation = "FITS"; // Abkürzung
const businessRegion = "Deutschschweiz"; // Rest nur Fernwartung
const websiteOrigin = "https://fits-digital.ch"; 
const ownerName = "Noël Jörg"; // Einzelpersonenfirma. 
const hourlyRate = 99; // Basic without Servicecontract.
const expensesPerKm = 0.75;
const emailRuleKey = `${businessAbbreviation}-WEBFORM`;
const businessTel = "";
// Erfolgskacheln (Reihenfolge = Nummer im HTML: data-erfolgname="1" usw.)
const erfolgsKacheln = [
  { name: "Zufriedene Kunden",           count: 0, icon: "bi-emoji-smile" },
  { name: "Pauschalaufträge & Projekte", count: 0, icon: "bi-journal-richtext" },
  { name: "Beratene Stunden",            count: 0, icon: "bi-headset" }
];

const foundingYear = 2026; 
const currentYear = new Date().getFullYear();
const copyrightYear = foundingYear === currentYear
  ? `${foundingYear}`
  : `${foundingYear} - ${currentYear}`;

const companyAddress = [ // Impressum only. 
  `${businessName}, Inh. ${ownerName}`,
  "c/o JL Consulting Group GmbH#3133",
  "Zürcherstrasse 84",
  "8852 Altendorf"
].join("\n");

// ===== 2) PLATZHALTER ({{key}} im HTML) ================================
// Neue Information: hier eintragen, im HTML {{key}} verwenden. Fertig.
const placeholders = {
  businessName,
  businessAbbreviation,
  businessRegion,
  ownerName,
  websiteOrigin,
  businessTel,
  contactEmail,
  akuiEmail,
  contactEmailEncoded: encodeURIComponent(contactEmail),
  akuiEmailEncoded: encodeURIComponent(akuiEmail),
  companyAddress,
  copyrightYear,
  hourlyRate: `CHF ${hourlyRate}`,
  expensesPerKm: `CHF ${expensesPerKm.toFixed(2)}`
};

// Variablen werden hier gesetzt + die {{ }} entfernt
const fillPlaceholders = (value) =>
  value.replace(/\{\{(\w+)\}\}/g, (match, key) =>
    key in placeholders ? String(placeholders[key]) : match);

// Textknoten
const textNodes = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_TEXT);
let textNode;
while ((textNode = textNodes.nextNode())) {
  if (textNode.nodeValue.includes("{{")) {
    textNode.nodeValue = fillPlaceholders(textNode.nodeValue);
  }
}

document.querySelectorAll("[data-business-tel-link]").forEach((link) => {
  if (!businessTel) {
    link.remove();
    return;
  }

  link.setAttribute("href", `tel:${businessTel.replace(/[^\d+]/g, "")}`);
});
document.querySelectorAll("[data-business-tel-pending]").forEach((note) => {
  note.hidden = Boolean(businessTel);
});

// Attribute
document.querySelectorAll("*").forEach((element) => {
  Array.from(element.attributes).forEach(({ name, value }) => {
    if (value.includes("{{")) element.setAttribute(name, fillPlaceholders(value));
  });
});

// ===== 3) BINDINGS (Selektor -> Funktion) ==============================
const setText = (value) => (el) => { el.textContent = value; };

const bindings = {};

// Erfolgskacheln erzeugen ihre Bindings automatisch aus dem Array
erfolgsKacheln.forEach(({ name, count, icon }, i) => {
  const n = i + 1;
  bindings[`[data-erfolgname="${n}"]`] = setText(name);
  bindings[`[data-erfolgcnt="${n}"]`]  = (el) => el.setAttribute("data-purecounter-end", count);
  bindings[`[data-erfolgicon="${n}"]`] = (el) => el.classList.add(icon);
});

Object.entries(bindings).forEach(([selector, apply]) => {
  document.querySelectorAll(selector).forEach(apply);
});

// ===== 4) VERHALTEN ====================================================

// --- Hero: Illustrationen automatisch wechseln ---
const heroSwiperElement = document.querySelector(".hero-swiper");
if (heroSwiperElement && heroswipepics.slides.length > 1) {
  if (typeof window.Swiper !== "function") {
    console.error("Der Hero-Bildwechsel konnte nicht gestartet werden: Swiper ist nicht geladen.");
  } else {
    const heroSwiperWrapper = heroSwiperElement.querySelector(".swiper-wrapper");
    const heroSwiperInitialSlide = heroSwiperWrapper?.querySelector(".swiper-slide");

    if (heroSwiperWrapper && heroSwiperInitialSlide) {
      heroswipepics.slides.slice(1).forEach(({ src, alt }) => {
        const slide = document.createElement("div");
        slide.className = "swiper-slide";

        const image = document.createElement("img");
        image.src = src;
        image.alt = alt;
        image.className = "hero-illustration";
        image.width = 1536;
        image.height = 1024;
        image.loading = "lazy";
        image.decoding = "async";

        slide.append(image);
        heroSwiperWrapper.append(slide);
      });

      const heroSwiper = new window.Swiper(heroSwiperElement, {
        loop: true,
        speed: 500,
        autoplay: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? false
          : {
              delay: heroswipepics.autoplayDelay,
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            },
        pagination: {
          el: heroSwiperElement.querySelector(".swiper-pagination"),
          clickable: true
        },
        navigation: {
          nextEl: heroSwiperElement.querySelector(".hero-swiper-button-next"),
          prevEl: heroSwiperElement.querySelector(".hero-swiper-button-prev")
        },
        keyboard: {
          enabled: true,
          onlyInViewport: true
        },
        a11y: {
          prevSlideMessage: "Vorherige Illustration",
          nextSlideMessage: "Nächste Illustration",
          paginationBulletMessage: "Zu Illustration {{index}}"
        }
      });

      const autoplayToggle = heroSwiperElement.querySelector(".hero-swiper-autoplay-toggle");
      if (autoplayToggle) {
        const updateAutoplayToggle = () => {
          const isRunning = heroSwiper.autoplay.running;
          const actionLabel = isRunning
            ? "Automatischen Bildwechsel anhalten"
            : "Automatischen Bildwechsel starten";

          autoplayToggle.setAttribute("aria-pressed", String(isRunning));
          autoplayToggle.setAttribute("title", actionLabel);
          autoplayToggle.querySelector("i")?.classList.replace(
            isRunning ? "bi-play-fill" : "bi-pause-fill",
            isRunning ? "bi-pause-fill" : "bi-play-fill"
          );
        };

        autoplayToggle.addEventListener("click", () => {
          if (heroSwiper.autoplay.running) {
            heroSwiper.autoplay.stop();
          } else {
            heroSwiper.autoplay.start();
          }
          updateAutoplayToggle();
        });

        updateAutoplayToggle();
      }
    }
  }
}

// --- Hero: Umschalter Gerätehilfe / Microsoft 365 ---
document.querySelectorAll("[data-hero-toggle]").forEach((toggle) => {
  const hero = toggle.closest(".hero");
  const panels = hero?.querySelectorAll("[data-hero-panel]");
  const callsToAction = hero?.querySelectorAll("[data-hero-cta]");
  if (!hero || !panels?.length || !callsToAction?.length) return;

  toggle.addEventListener("click", () => {
    const showM365 = toggle.getAttribute("aria-pressed") !== "true";
    const activePanel = showM365 ? "m365" : "support";

    panels.forEach((panel) => {
      panel.hidden = panel.dataset.heroPanel !== activePanel;
    });
    callsToAction.forEach((link) => {
      link.hidden = link.dataset.heroCta !== activePanel;
    });

    toggle.setAttribute("aria-pressed", String(showM365));
    toggle.textContent = showM365 ? "Zurück zur IT-Hilfe" : "Auch Unterstützung zu Microsoft 365";
  });
});

// --- Dienstleistungen: Auswahl merken + Highlight ---
let selectedService = "kein";

const highlightService = (serviceType) => {
  const cards = [...document.querySelectorAll("#services [data-service-choice]")];
  const serviceCard = cards.find((card) => card.dataset.serviceChoice === serviceType);
  if (!serviceCard) return;

  cards.forEach((card) => card.classList.remove("is-highlighted"));
  serviceCard.classList.add("is-highlighted");
};

const selectService = (serviceType) => {
  selectedService = serviceType;
  highlightService(serviceType);
};

document.querySelectorAll('a[href$="#services"][data-service-target]').forEach((link) => {
  link.addEventListener("click", () => {
    selectService(link.dataset.serviceTarget);
  });
});

const selectServiceFromHash = () => {
  const serviceCard = document.getElementById(window.location.hash.slice(1));
  if (serviceCard?.matches("#services [data-service-choice]")) {
    selectService(serviceCard.dataset.serviceChoice);
  }
};

window.addEventListener("hashchange", selectServiceFromHash);
selectServiceFromHash();

document.querySelectorAll("#services [data-service-choice]").forEach((serviceCard) => {
  serviceCard.addEventListener("click", (event) => {
    if (event.target.closest("a[href$='#contact']")) {
      selectedService = serviceCard.dataset.serviceChoice;
    }
  });
});

// --- RustDesk: neueste stabile Direktdownloads laden ---
const rustdeskDownloadLinks = document.querySelectorAll("[data-rustdesk-asset]");
if (rustdeskDownloadLinks.length) {
  const rustdeskLatestReleaseApi = "https://api.github.com/repos/rustdesk/rustdesk/releases/latest";
  const rustdeskLatestReleasePage = "https://github.com/rustdesk/rustdesk/releases/latest";
  const rustdeskAssetSuffixes = {
    "windows-x64": "-x86_64.exe",
    "macos-arm64": "-aarch64.dmg",
    "macos-x64": "-x86_64.dmg",
    "android-universal": "-universal-signed.apk"
  };
  const rustdeskReleaseStatus = document.querySelector("[data-rustdesk-release-status]");

  const updateRustdeskDownloadLinks = async () => {
    try {
      const response = await fetch(rustdeskLatestReleaseApi, {
        headers: { Accept: "application/vnd.github+json" }
      });
      if (!response.ok) {
        throw new Error(`GitHub API responded with status ${response.status}`);
      }

      const release = await response.json();
      if (typeof release.tag_name !== "string" || !Array.isArray(release.assets)) {
        throw new Error("GitHub API returned an unexpected release response");
      }

      const missingAssets = [];
      rustdeskDownloadLinks.forEach((link) => {
        const suffix = rustdeskAssetSuffixes[link.dataset.rustdeskAsset];
        const matches = release.assets.filter(({ name }) => typeof name === "string" && name.endsWith(suffix));
        if (!suffix || matches.length !== 1 || typeof matches[0].browser_download_url !== "string") {
          link.href = rustdeskLatestReleasePage;
          missingAssets.push(link.dataset.rustdeskAsset);
          return;
        }

        const assetUrl = new URL(matches[0].browser_download_url);
        if (assetUrl.origin !== "https://github.com" || !assetUrl.pathname.startsWith("/rustdesk/rustdesk/releases/download/")) {
          throw new Error(`Unexpected RustDesk download URL for ${link.dataset.rustdeskAsset}`);
        }
        link.href = assetUrl.href;
      });

      if (missingAssets.length) {
        console.error("RustDesk release is missing direct download assets:", missingAssets);
        if (rustdeskReleaseStatus) {
          rustdeskReleaseStatus.textContent = "Für einzelne Plattformen ist kein Direktdownload verfügbar; der Link führt zur offiziellen Release-Seite.";
        }
        return;
      }

      if (rustdeskReleaseStatus) {
        rustdeskReleaseStatus.textContent = `Direktdownloads führen zur neuesten stabilen RustDesk-Version ${release.tag_name}.`;
      }
    } catch (error) {
      console.error("RustDesk-Downloads konnten nicht aktualisiert werden.", error);
      rustdeskDownloadLinks.forEach((link) => {
        link.href = rustdeskLatestReleasePage;
      });
      if (rustdeskReleaseStatus) {
        rustdeskReleaseStatus.textContent = "Direktdownloads konnten nicht automatisch aktualisiert werden. Bitte wählen Sie Ihr System auf der offiziellen Release-Seite.";
      }
    }
  };

  updateRustdeskDownloadLinks();
}

// --- Kontaktformular: E-Mail-Entwurf ---
document.querySelectorAll('a[href$="#email-draft-card"]').forEach((link) => {
  link.addEventListener("click", () => {
    const formCard = document.getElementById("email-draft-card");
    formCard?.classList.add("is-highlighted");
    if (!link.hasAttribute("data-meeting-request")) return;

    const subject = document.getElementById("email-subject");
    const message = document.getElementById("email-message");
    if (subject instanceof HTMLInputElement && message instanceof HTMLTextAreaElement) {
      if (!subject.value.trim()) subject.value = "Anfrage für eine Teams-Besprechung";
      if (!message.value.trim()) {
        message.value = [
          "Guten Tag,",
          "",
          "ich möchte mein Anliegen gerne in einer Teams-Besprechung besprechen. Diese Zeitfenster passen mir:",
          "",
          "",
          "Freundliche Grüsse"
        ].join("\n");
      }
      selectedService = "Teams-Besprechung";
    }
  });
});

document.querySelectorAll("[data-email-draft]").forEach((form) => {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const formData = new FormData(form);
    const subject = formData.get("subject").trim();
    const message = formData.get("message").trim();
    const cc = formData.get("cc").trim();
    //const emailSubject = `[${emailRuleKey}] ${subject}`;
    const emailSubject = `${subject}`;
    const emailBody = [
      message,
      "",
      "<=========================================================>",
      `Interne Kennzeichnung: [${emailRuleKey}]`
    ].join("\n");

    const parameters = [
      `subject=${encodeURIComponent(emailSubject)}`,
      cc ? `cc=${encodeURIComponent(cc)}` : null,
      `body=${encodeURIComponent(emailBody)}`
    ].filter(Boolean);

    window.location.href = `mailto:${akuiEmail}?${parameters.join("&")}`;
    //window.location.href = `mailto:${contactEmail}?${parameters.join("&")}`;
  });
});
