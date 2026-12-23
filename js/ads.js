/* =========================================================
   ITI STUDY CENTRE - ADS SYSTEM v3 (FINAL)
   File: /js/ads.js
   - Social bar (popup) + Banner/Native ads
   - Scripts createElement se (innerHTML se nahi) => execute hote hain
   - Sequential injection => atOptions race khatam
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  const path = window.location.pathname.toLowerCase();
  if (path.indexOf("404") !== -1 || path.indexOf("admin") !== -1) return;

  const isMobile = window.matchMedia("(max-width: 767px)").matches;
  const log = (...a) => console.log("[ITI Ads]", ...a);

  /* ---------- 1. Social Bar (popup) ---------- */
  function loadSocialBar() {
    if (document.getElementById("adsterra-social-bar")) {
      log("Social bar already present");
      return;
    }
    const s = document.createElement("script");
    s.id = "adsterra-social-bar";
    s.type = "text/javascript";
    s.setAttribute("data-cfasync", "false");
    s.src = "https://bauval.org/14/b6771219fd43f5d480fbd51dda216f13";
    s.onload = () => log("Social bar script loaded");
    s.onerror = () => log("Social bar FAILED to load");
    document.body.appendChild(s);
    log("Social bar script appended");
  }

  /* ---------- 2. Banner injector ---------- */
  function injectBanner({ key, width, height, src, afterEl, name }) {
    return new Promise((resolve) => {
      try {
        const holder = document.createElement("div");
        holder.style.cssText =
          "margin:25px auto;text-align:center;clear:both;width:100%;";

        window.atOptions = {
          key: key,
          format: "iframe",
          height: height,
          width: width,
          params: {}
        };

        const s = document.createElement("script");
        s.type = "text/javascript";
        s.async = false;
        s.setAttribute("data-cfasync", "false");
        s.src = src;

        let finished = false;
        const done = () => {
          if (finished) return;
          finished = true;
          resolve();
        };
        s.onload = () => { log(name, "loaded"); done(); };
        s.onerror = () => { log(name, "FAILED"); done(); };

        holder.appendChild(s);

        if (afterEl && afterEl.parentNode) {
          afterEl.parentNode.insertBefore(holder, afterEl.nextSibling);
          log(name, "inserted");
        } else {
          document.body.appendChild(holder);
          log(name, "appended to body (fallback)");
        }

        setTimeout(done, 2500);
      } catch (err) {
        log("injectBanner error:", err);
        resolve();
      }
    });
  }

  /* ---------- 3. Content Ads ---------- */
  async function loadContentAds() {
    const sections = Array.from(
      document.querySelectorAll("section.container, .card, section")
    ).filter(
      (el) =>
        !el.id.startsWith("container-") &&
        !el.querySelector("script[src*='bauval.org']")
    );
    log("Found", sections.length, "sections");

    if (sections.length === 0) {
      await injectBanner({
        key: "e8f0c51200fde95d17b1dd0e15b49280",
        width: 300,
        height: 250,
        src: "https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280",
        name: "fallback-banner"
      });
      return;
    }

    if (sections.length >= 1) {
      await injectBanner({
        key: "e8f0c51200fde95d17b1dd0e15b49280",
        width: 300,
        height: 250,
        src: "https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280",
        afterEl: sections[0],
        name: "ad1"
      });
    }

    if (sections.length >= 3) {
      await injectBanner({
        key: "bcfe26bbe729db453c876e14b6385055",
        width: 300,
        height: 250,
        src: "https://bauval.org/22/bcfe26bbe729db453c876e14b6385055",
        afterEl: sections[2],
        name: "ad2"
      });
    }

    if (sections.length >= 5) {
      await injectBanner({
        key: "582732cf4b48898b0b8d9f51f5acb3aa",
        width: 468,
        height: 60,
        src: "https://bauval.org/22/582732cf4b48898b0b8d9f51f5acb3aa",
        afterEl: sections[4],
        name: "ad3"
      });
    }

    if (sections.length >= 7) {
      if (isMobile) {
        await injectBanner({
          key: "b0770bb4e968a8854041c665c015cbde",
          width: 320,
          height: 50,
          src: "https://bauval.org/22/b0770bb4e968a8854041c665c015cbde",
          afterEl: sections[6],
          name: "ad4-mobile"
        });
      } else {
        await injectBanner({
          key: "26854335c81b4dee2eacae4d2dbe8d74",
          width: 728,
          height: 90,
          src: "https://bauval.org/22/26854335c81b4dee2eacae4d2dbe8d74",
          afterEl: sections[6],
          name: "ad4-desktop"
        });
      }
    }
  }

  /* ---------- 4. Init ---------- */
  function initAds() {
    log("Init started");
    loadSocialBar();
    setTimeout(loadContentAds, 300);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAds, { once: true });
  } else {
    initAds();
  }
})();
