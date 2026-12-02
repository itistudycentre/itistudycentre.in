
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
  // ONLY NOTES PAGES - HOMEPAGE UNCHANGED
  // ---------------------------------------------------------

  const currentPath = window.location.pathname.toLowerCase();

  const isNotesPage =
    currentPath.startsWith("/notes/") ||
    document.querySelector(
      ".toc-card, #toc, #topics, #table-of-contents, .table-of-contents"
    );

  if (!isNotesPage) {
    console.log("ITI Ads: Not a notes page. Ads skipped.");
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
  // FIND TABLE OF CONTENTS
  // ---------------------------------------------------------

  function findTOC() {
    const selectors = [
      ".toc-card",
      "#toc",
      "#topics",
      "#table-of-contents",
      ".table-of-contents"
    ];

    for (const selector of selectors) {
      const element = document.querySelector(selector);
      if (element) return element;
    }

    return null;
  }

  // ---------------------------------------------------------
  // FIND CONTENT SECTIONS
  // ---------------------------------------------------------

  function findContentSections() {
    const selectors = [
      "main .content-section",
      "main .topic-section",
      "main .theory-section",
      "article .content-section",
      "article section",
      "main section",
      ".module-content section"
    ];

    let sections = [];

    for (const selector of selectors) {
      sections = [...document.querySelectorAll(selector)].filter(
        element =>
          !element.closest(".iti-ad-slot") &&
          element.offsetHeight > 0
      );

      if (sections.length >= 2) break;
    }

    // Fallback: use H2 sections if section containers are unavailable
    if (sections.length < 2) {
      sections = [...document.querySelectorAll("h2")].map(
        heading => heading.parentElement
      ).filter(
        (element, index, array) =>
          element &&
          array.indexOf(element) === index &&
          !element.closest(".iti-ad-slot")
      );
    }

    return sections;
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

  function insertNativeAd(toc) {
    if (!toc || document.getElementById("iti-native-ad-slot")) {
      return;
    }

    const slot = createSlot("iti-native-ad");
    slot.id = "iti-native-ad-slot";

    const container = document.createElement("div");
    container.id = "container-" + NATIVE_KEY;

    slot.appendChild(container);

    // Native ad script
    const script = document.createElement("script");
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    script.src = "https://bauval.org/21/" + NATIVE_KEY;

    slot.appendChild(script);

    // Insert immediately after TOC
    toc.insertAdjacentElement("afterend", slot);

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
  // INSERT BANNER AFTER CONTENT SECTION
  // ---------------------------------------------------------

  function insertBannerAfterSection(sections, sectionNumber, unitName) {
    const slotId = "iti-banner-" + unitName;

    if (document.getElementById(slotId)) return;

    const section = sections[sectionNumber];

    if (!section || !section.parentNode) {
      console.warn(
        "ITI Ads: Section not found for",
        unitName
      );
      return;
    }

    const slot = createBannerAd(unitName);

    if (!slot) return;

    slot.id = slotId;

    section.insertAdjacentElement("afterend", slot);

    console.log("ITI Ads: Banner inserted:", unitName);
  }

  // ---------------------------------------------------------
  // INITIALIZE ADS
  // ---------------------------------------------------------

  function initializeAds() {
    addAdStyles();

    const toc = findTOC();

    if (!toc) {
      console.warn("ITI Ads: Table of Contents not found.");
      return;
    }

    // Native Ad immediately after TOC
    insertNativeAd(toc);

    const sections = findContentSections();

    // First banner: 300 x 250 on both devices
    insertBannerAfterSection(sections, 1, "banner300");

    if (isMobile) {
      // Mobile: 320 x 50
      insertBannerAfterSection(sections, 3, "banner320");
    } else {
      // Desktop: 468 x 60 and 728 x 90
      insertBannerAfterSection(sections, 3, "banner468");
      insertBannerAfterSection(sections, 5, "banner728");
    }

    console.log("ITI Ads initialized.", {
      device: isMobile ? "Mobile" : "Desktop",
      native: 1,
      banners: isMobile
        ? ["300x250", "320x50"]
        : ["300x250", "468x60", "728x90"]
    });
  }

  // ---------------------------------------------------------
  // WAIT FOR DOM
  // ---------------------------------------------------------

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeAds, {
      once: true
    });
  } else {
    initializeAds();
  }

})();
