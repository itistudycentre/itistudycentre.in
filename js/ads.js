
/* =========================================================
   ITI STUDY CENTRE - ADSTERRA ADS SYSTEM
   File: /js/ads.js
   ========================================================= */

(function () {
  "use strict";

  // Prevent duplicate execution
  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  // ---------------------------------------------------------
  // ADSTERRA KEYS
  // ---------------------------------------------------------

  const NATIVE_KEY = "e8f0c51200fde95d17b1dd0e15b49280";

  const AD_UNITS = {
    banner300: {
      key: "bcfe26bbe729db453c876e14b6385055",
      width: 300,
      height: 250
    },

    banner320: {
      key: "b0770bb4e968a8854041c665c015cbde",
      width: 320,
      height: 50
    },

    banner728: {
      key: "26854335c81b4dee2eacae4d2dbe8d74",
      width: 728,
      height: 90
    },

    banner468: {
      key: "582732cf4b48898b0b8d9f51f5acb3aa",
      width: 468,
      height: 60
    }
  };

  const AD_FRAME_URL = "/ad-frame.html";

  // ---------------------------------------------------------
  // DEVICE DETECTION
  // ---------------------------------------------------------

  const isMobile = window.matchMedia("(max-width: 767px)").matches;

  // ---------------------------------------------------------
  // PAGE TYPE DETECTION
  //   - Skip: ad-frame, 404, admin pages
  //   - Notes/content pages (3+ content sections): Native + banners
  //   - All other (main) pages: exactly ONE ad
  // ---------------------------------------------------------

  const currentPath = window.location.pathname.toLowerCase();

  if (
    currentPath.indexOf("ad-frame") !== -1 ||
    currentPath.indexOf("404") !== -1 ||
    currentPath.indexOf("admin") !== -1
  ) {
    return;
  }

  // ---------------------------------------------------------
  // ADD CSS
  // ---------------------------------------------------------

  function addAdStyles() {
    if (document.getElementById("iti-ads-styles")) return;

    const style = document.createElement("style");
    style.id = "iti-ads-styles";

    style.textContent = `
      .iti-ad-slot {
        display: block;
        width: 100%;
        max-width: 100%;
        margin: 22px auto;
        padding: 0;
        text-align: center;
        clear: both;
        box-sizing: border-box;
        overflow: hidden;
      }

      .iti-ad-slot iframe {
        display: block;
        border: 0;
        margin: 0 auto;
        padding: 0;
        max-width: 100%;
        background: transparent;
      }

      .iti-native-ad {
        min-height: 100px;
      }

      .iti-banner-ad {
        min-height: 50px;
      }

      @media (max-width: 767px) {
        .iti-ad-slot {
          margin: 18px auto;
        }
      }
    `;

    document.head.appendChild(style);
  }

  // ---------------------------------------------------------
  // HELPERS (TOC की ज़रूरत नहीं - सीधे content sections से काम)
  // ---------------------------------------------------------

  const SECTION_SELECTOR =
    ".content-section, .topic-section, .theory-section, .module-content section";

  function getContentSections() {
    return [...document.querySelectorAll(SECTION_SELECTOR)].filter(
      el => !el.closest(".iti-ad-slot")
    );
  }

  // Section के पूरे-चौड़ाई वाले wrapper (.container) को लौटाता है
  function anchorFor(section) {
    const parent = section.parentElement;
    if (
      parent &&
      parent.classList.contains("container") &&
      parent.children.length === 1
    ) {
      return parent;
    }
    return section;
  }

  function findMainPageAnchor() {
    const candidates = [
      ...document.querySelectorAll("body > section.container, main section.container, .container > .card")
    ].filter(
      el =>
        !el.classList.contains("search-section") &&
        !el.classList.contains("page-title") &&
        !el.closest(".iti-ad-slot")
    );

    if (candidates.length) {
      // पहले content block के बाद
      const first = candidates[0];
      return first.classList.contains("card") && first.parentElement
        ? first.parentElement
        : first;
    }

    return document.getElementById("footer-placeholder");
  }

  // ---------------------------------------------------------
  // CREATE AD SLOT
  // ---------------------------------------------------------

  function createSlot(className) {
    const slot = document.createElement("div");
    slot.className = "iti-ad-slot " + className;
    slot.setAttribute("aria-label", "Advertisement");
    return slot;
  }

  // ---------------------------------------------------------
  // NATIVE AD
  // ---------------------------------------------------------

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
    console.log("ITI Ads: Native ad inserted.");
  }

  // ---------------------------------------------------------
  // BANNER AD
  // ---------------------------------------------------------

  function createBannerAd(unitName) {
    const unit = AD_UNITS[unitName];

    if (!unit) {
      console.error("ITI Ads: Invalid ad unit:", unitName);
      return null;
    }

    const slot = createSlot("iti-banner-ad");
    slot.dataset.adUnit = unitName;

    const iframe = document.createElement("iframe");

    iframe.title = "Advertisement";
    iframe.loading = "eager";
    iframe.scrolling = "no";
    iframe.setAttribute("frameborder", "0");
    iframe.setAttribute("aria-label", "Advertisement");

    iframe.style.width = unit.width + "px";
    iframe.style.maxWidth = "100%";
    iframe.style.height = unit.height + "px";
    iframe.style.border = "0";
    iframe.style.display = "block";
    iframe.style.margin = "0 auto";
    iframe.style.overflow = "hidden";

    const params = new URLSearchParams({
      key: unit.key,
      w: String(unit.width),
      h: String(unit.height)
    });

    iframe.src = AD_FRAME_URL + "?" + params.toString();

    slot.appendChild(iframe);

    iframe.addEventListener("load", function () {
      console.log("ITI Ads: Banner frame loaded:", unitName);
    });

    iframe.addEventListener("error", function () {
      console.error("ITI Ads: Banner frame error:", unitName);
    });

    return slot;
  }

  // ---------------------------------------------------------
  // INSERT BANNER AFTER A SECTION
  // ---------------------------------------------------------

  function insertBannerAfter(anchor, unitName) {
    const slotId = "iti-banner-" + unitName;
    if (!anchor || document.getElementById(slotId)) return;

    const slot = createBannerAd(unitName);
    if (!slot) return;

    slot.id = slotId;
    anchor.insertAdjacentElement("afterend", slot);
    console.log("ITI Ads: Banner inserted:", unitName);
  }

  // ---------------------------------------------------------
  // INITIALIZE
  // ---------------------------------------------------------

  function initializeAds() {
    addAdStyles();

    const sections = getContentSections();

    // ---------- NOTES / CONTENT PAGE: कई ऐड ----------
    if (sections.length >= 3) {
      const last = sections.length - 1;
      const pick = n => anchorFor(sections[Math.min(n, last)]);

      // Native: पहले section से पहले (ऊपर)
      insertNativeAdBefore(anchorFor(sections[0]));

      // 300x250: दूसरे section के बाद
      insertBannerAfter(pick(1), "banner300");

      if (isMobile) {
        if (sections.length >= 5) insertBannerAfter(pick(3), "banner320");
      } else {
        if (sections.length >= 5) insertBannerAfter(pick(3), "banner468");
        if (sections.length >= 7) insertBannerAfter(pick(5), "banner728");
      }

      console.log("ITI Ads initialized: notes page,", sections.length, "sections");
      return;
    }

    // ---------- MAIN PAGE: सिर्फ़ 1 ऐड ----------
    const anchor = findMainPageAnchor();
    if (!anchor) {
      console.warn("ITI Ads: No place found for ad.");
      return;
    }

    insertBannerAfter(anchor, isMobile ? "banner300" : "banner728");
    console.log("ITI Ads initialized: main page, 1 ad");
  }

  // ---------------------------------------------------------
  // DEBUG MODE: पेज के URL के अंत में ?adsdebug=1 जोड़ें
  // (Console खोले बिना ऐड की स्थिति स्क्रीन पर दिखती है)
  // ---------------------------------------------------------

  function runDebugPanel() {
    if (window.location.search.indexOf("adsdebug=1") === -1) return;

    const box = document.createElement("div");
    box.style.cssText =
      "position:fixed;left:8px;right:8px;bottom:8px;z-index:2147483647;" +
      "background:#111;color:#0f0;font:12px/1.5 monospace;padding:10px;" +
      "border-radius:8px;max-height:45vh;overflow:auto;white-space:pre-wrap;";
    document.body.appendChild(box);

    const lines = [];
    const show = () => (box.textContent = lines.join("\n"));

    lines.push("ADS DEBUG | " + (isMobile ? "mobile" : "desktop"));
    lines.push("content sections: " + getContentSections().length);
    lines.push("ad slots on page: " + document.querySelectorAll(".iti-ad-slot").length);

    document.querySelectorAll(".iti-ad-slot").forEach(slot => {
      const r = slot.getBoundingClientRect();
      lines.push(" - " + (slot.dataset.adUnit || "native") + " height=" + Math.round(r.height));
    });

    // क्या Adsterra का सर्वर इस ब्राउज़र से पहुँच में है?
    const probe = document.createElement("script");
    probe.src = "https://bauval.org/22/" + AD_UNITS.banner300.key;
    probe.onload = () => { lines.push("bauval.org script: REACHABLE (ऐड सर्वर से जुड़ाव ठीक)"); show(); };
    probe.onerror = () => { lines.push("bauval.org script: BLOCKED/UNREACHABLE (AdBlock, DNS या नेटवर्क रोक)"); show(); };
    document.head.appendChild(probe);

    // ad-frame.html मिल रही है या नहीं
    fetch(AD_FRAME_URL, { cache: "no-store" })
      .then(r => { lines.push("ad-frame.html: HTTP " + r.status); show(); })
      .catch(() => { lines.push("ad-frame.html: fetch failed"); show(); });

    show();
    setTimeout(() => {
      document.querySelectorAll(".iti-ad-slot iframe").forEach(f => {
        try {
          const inner = f.contentDocument;
          const kids = inner ? inner.querySelectorAll("iframe, img, a, ins, div").length : -1;
          lines.push("frame " + f.parentElement.dataset.adUnit + ": inner elements=" + kids);
        } catch (e) { lines.push("frame: cannot inspect"); }
      });
      show();
    }, 4000);
  }

  // ---------------------------------------------------------
  // WAIT FOR DOM
  // ---------------------------------------------------------

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeAds, { once: true });
  } else {
    initializeAds();
  }

  window.addEventListener("load", runDebugPanel);

})();
