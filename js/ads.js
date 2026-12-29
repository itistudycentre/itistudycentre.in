/* =========================================================
   ITI STUDY CENTRE - ADS SYSTEM v4 (MONETAG)
   File: /js/ads.js
   Zones: 12595848, 12595853, 12595856
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  const path = window.location.pathname.toLowerCase();
  if (path.indexOf("404") !== -1 || path.indexOf("admin") !== -1) return;

  const log = (...a) => console.log("[ITI Ads]", ...a);

  function getTargetParent() {
    return document.body || document.documentElement;
  }

  function appendScript({ id, src, zone, cfAsync = false, async = true }) {
    const parent = getTargetParent();
    if (!parent) {
      log("No DOM parent available for", id);
      return;
    }
    if (id && document.getElementById(id)) {
      log("Already present:", id);
      return;
    }

    const s = document.createElement("script");
    if (id) s.id = id;
    if (zone) s.dataset.zone = String(zone);
    if (cfAsync) s.setAttribute("data-cfasync", "false");
    s.async = async;
    s.src = src;

    s.onload = () => log("Loaded:", id || src);
    s.onerror = () => log("FAILED to load:", id || src);

    parent.appendChild(s);
    log("Appended:", id || src);
  }

  function initMonetagAds() {
    log("Init started (Monetag)");

    // 1. Tag script (zone 12595848)
    appendScript({
      id: "monetag-zone-12595848",
      src: "https://5gvci.com/act/files/tag.min.js?z=12595848",
      cfAsync: true,
      async: true
    });

    // 2. In-Page / Tag zone 12595853
    appendScript({
      id: "monetag-zone-12595853",
      src: "https://nap5k.com/tag.min.js",
      zone: "12595853",
      cfAsync: true,
      async: true
    });

    // 3. Vignette zone 12595856
    appendScript({
      id: "monetag-zone-12595856",
      src: "https://n6wxm.com/vignette.min.js",
      zone: "12595856",
      cfAsync: true,
      async: true
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMonetagAds, { once: true });
  } else {
    initMonetagAds();
  }
})();
