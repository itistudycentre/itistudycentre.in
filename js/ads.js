/* =========================================================
   ITI STUDY CENTRE - ADSTERRA ADS SYSTEM (Direct Load)
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  const NATIVE_KEY = "e8f0c51200fde95d17b1dd0e15b49280";

  const AD_UNITS = {
    banner300: { key: "bcfe26bbe729db453c876e14b6385055", width: 300, height: 250 },
    banner320: { key: "b0770bb4e968a8854041c665c015cbde", width: 320, height: 50 },
    banner728: { key: "26854335c81b4dee2eacae4d2dbe8d74", width: 728, height: 90 },
    banner468: { key: "582732cf4b48898b0b8d9f51f5acb3aa", width: 468, height: 60 }
  };

  const isMobile = window.matchMedia("(max-width: 767px)").matches;
  const currentPath = window.location.pathname.toLowerCase();

  if (currentPath.indexOf("ad-frame") !== -1 || currentPath.indexOf("404") !== -1 || currentPath.indexOf("admin") !== -1) return;

  // CSS जोड़ें
  function addAdStyles() {
    if (document.getElementById("iti-ads-styles")) return;
    const style = document.createElement("style");
    style.id = "iti-ads-styles";
    style.textContent = `
      .iti-ad-slot { display: block; width: 100%; max-width: 100%; margin: 25px auto; padding: 0; text-align: center; clear: both; overflow: hidden; }
      .iti-ad-slot iframe { display: block; border: 0; margin: 0 auto; padding: 0; max-width: 100%; background: transparent; }
      .iti-native-ad { min-height: 150px; }
    `;
    document.head.appendChild(style);
  }

  const SECTION_SELECTOR = ".content-section, .topic-section, .theory-section, .module-content section";
  function getContentSections() {
    return [...document.querySelectorAll(SECTION_SELECTOR)].filter(el => !el.closest(".iti-ad-slot"));
  }

  function anchorFor(section) {
    const parent = section.parentElement;
    if (parent && parent.classList.contains("container") && parent.children.length === 1) return parent;
    return section;
  }

  function findMainPageAnchor() {
    const candidates = [...document.querySelectorAll("body > section.container, main section.container, .container > .card")].filter(el => !el.classList.contains("search-section") && !el.classList.contains("page-title") && !el.closest(".iti-ad-slot"));
    if (candidates.length) {
      const first = candidates[0];
      return first.classList.contains("card") && first.parentElement ? first.parentElement : first;
    }
    return document.getElementById("footer-placeholder") || document.body;
  }

  function createSlot(className) {
    const slot = document.createElement("div");
    slot.className = "iti-ad-slot " + className;
    return slot;
  }

  // Native Ad सीधे इंजेक्ट करें
  function insertNativeAdBefore(anchor) {
    if (!anchor || document.getElementById("iti-native-ad-slot")) return;
    const slot = createSlot("iti-native-ad");
    slot.id = "iti-native-ad-slot";

    const container = document.createElement("div");
    container.id = "container-" + NATIVE_KEY;
    slot.appendChild(container);

    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    script.src = "https://bauval.org/21/" + NATIVE_KEY;
    slot.appendChild(script);

    anchor.insertAdjacentElement("beforebegin", slot);
  }

  // Banner Ad सीधे इंजेक्ट करें
  function createBannerAd(unitName) {
    const unit = AD_UNITS[unitName];
    if (!unit) return null;

    const slot = createSlot("iti-banner-ad");
    slot.dataset.adUnit = unitName;

    const iframe = document.createElement("iframe");
    iframe.scrolling = "no";
    iframe.style.width = unit.width + "px";
    iframe.style.maxWidth = "100%";
    iframe.style.height = unit.height + "px";
    iframe.style.border = "0";
    iframe.style.overflow = "hidden";

    const iframeDoc = iframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write(`
        <!DOCTYPE html><html><head><style>body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; }</style></head>
        <body>
            <script type="text/javascript">
                atOptions = { 'key' : '${unit.key}', 'format' : 'iframe', 'height' : ${unit.height}, 'width' : ${unit.width}, 'params' : {} };
            </script>
            <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/${unit.key}"></script>
        </body></html>
    `);
    iframeDoc.close();

    slot.appendChild(iframe);
    return slot;
  }

  function insertBannerAfter(anchor, unitName) {
    if (!anchor || document.getElementById("iti-banner-" + unitName)) return;
    const slot = createBannerAd(unitName);
    if (!slot) return;
    slot.id = "iti-banner-" + unitName;
    anchor.insertAdjacentElement("afterend", slot);
  }

  function initializeAds() {
    addAdStyles();
    const sections = getContentSections();

    if (sections.length >= 3) {
      const last = sections.length - 1;
      const pick = n => anchorFor(sections[Math.min(n, last)]);

      insertNativeAdBefore(anchorFor(sections[0]));
      insertBannerAfter(pick(1), "banner300");

      if (isMobile) {
        if (sections.length >= 5) insertBannerAfter(pick(3), "banner320");
      } else {
        if (sections.length >= 5) insertBannerAfter(pick(3), "banner468");
        if (sections.length >= 7) insertBannerAfter(pick(5), "banner728");
      }
      return;
    }

    const anchor = findMainPageAnchor();
    if (!anchor) return;
    insertBannerAfter(anchor, isMobile ? "banner300" : "banner728");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeAds, { once: true });
  } else {
    initializeAds();
  }

})();
