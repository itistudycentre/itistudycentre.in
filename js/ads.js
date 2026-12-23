/* =========================================================
   ITI STUDY CENTRE - FINAL ADS SYSTEM (v2 - FIXED)
   File: /js/ads.js
   Fix: innerHTML → createElement (scripts execute होते हैं)
        + sequential injection (atOptions race से बचाव)
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  const currentPath = window.location.pathname.toLowerCase();
  if (currentPath.indexOf("404") !== -1 || currentPath.indexOf("admin") !== -1) return;

  const isMobile = window.matchMedia("(max-width: 767px)").matches;

  /* ---------- Helper: एक ऐड inject करें, sequentially ---------- */
  function injectAd({ key, width, height, src, afterEl }) {
    return new Promise((resolve) => {
      const holder = document.createElement("div");
      holder.style.cssText =
        "margin:25px auto;text-align:center;clear:both;width:100%;";

      // 1) atOptions global set करें (script चलने से ठीक पहले)
      window.atOptions = {
        key: key,
        format: "iframe",
        height: height,
        width: width,
        params: {}
      };

      // 2) script element बनाएं (innerHTML नहीं!)
      const s = document.createElement("script");
      s.type = "text/javascript";
      s.async = false;                 // execution order guarantee
      s.setAttribute("data-cfasync", "false");
      s.src = src;

      let finished = false;
      const done = () => {
        if (finished) return;
        finished = true;
        resolve();
      };
      s.onload = done;
      s.onerror = done;

      holder.appendChild(s);

      // 3) page में सही जगह पर insert करें
      if (afterEl && afterEl.parentNode) {
        afterEl.parentNode.insertBefore(holder, afterEl.nextSibling);
      } else {
        document.body.appendChild(holder);
      }

      // 4) अगर onload fire न हो तो 2.5s बाद आगे बढ़ें
      setTimeout(done, 2500);
    });
  }

  /* ---------- 1. Social Bar (popup) ---------- */
  function loadSocialBar() {
    if (document.getElementById("adsterra-social-bar")) return;
    const s = document.createElement("script");
    s.id = "adsterra-social-bar";
    s.type = "text/javascript";
    s.setAttribute("data-cfasync", "false");
    s.src = "https://bauval.org/14/b6771219fd43f5d480fbd51dda216f13";
    document.body.appendChild(s);
    console.log("ITI Ads: Social Bar loaded.");
  }

  /* ---------- 2. Content Ads (बैनर / नेटिव) ---------- */
  async function loadContentAds() {
    // सेक्शन ढूंढें — अपने injected ऐड वाले div को बाहर रखें
    const sections = Array.from(
      document.querySelectorAll("section.container, .card, section")
    ).filter(
      (el) =>
        !el.id.startsWith("container-") &&
        !el.querySelector("script[src*='bauval.org']")
    );

    // कोई सेक्शन न मिले तो fallback
    if (sections.length === 0) {
      await injectAd({
        key: "e8f0c51200fde95d17b1dd0e15b49280",
        width: 300,
        height: 250,
        src: "https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280"
      });
      return;
    }

    // ऐड 1: पहले सेक्शन के बाद (300x250)
    if (sections.length >= 1) {
      await injectAd({
        key: "e8f0c51200fde95d17b1dd0e15b49280",
        width: 300,
        height: 250,
        src: "https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280",
        afterEl: sections[0]
      });
    }

    // ऐड 2: तीसरे सेक्शन के बाद (300x250)
    if (sections.length >= 3) {
      await injectAd({
        key: "bcfe26bbe729db453c876e14b6385055",
        width: 300,
        height: 250,
        src: "https://bauval.org/22/bcfe26bbe729db453c876e14b6385055",
        afterEl: sections[2]
      });
    }

    // ऐड 3: पांचवें सेक्शन के बाद (468x60)
    if (sections.length >= 5) {
      await injectAd({
        key: "582732cf4b48898b0b8d9f51f5acb3aa",
        width: 468,
        height: 60,
        src: "https://bauval.org/22/582732cf4b48898b0b8d9f51f5acb3aa",
        afterEl: sections[4]
      });
    }

    // ऐड 4: सातवें सेक्शन के बाद (मोबाइल/डेस्कटॉप)
    if (sections.length >= 7) {
      if (isMobile) {
        await injectAd({
          key: "b0770bb4e968a8854041c665c015cbde",
          width: 320,
          height: 50,
          src: "https://bauval.org/22/b0770bb4e968a8854041c665c015cbde",
          afterEl: sections[6]
        });
      } else {
        await injectAd({
          key: "26854335c81b4dee2eacae4d2dbe8d74",
          width: 728,
          height: 90,
          src: "https://bauval.org/22/26854335c81b4dee2eacae4d2dbe8d74",
          afterEl: sections[6]
        });
      }
    }
  }

  /* ---------- 3. शुरू करें ---------- */
  function initAds() {
    loadSocialBar();
    loadContentAds();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAds, { once: true });
  } else {
    initAds();
  }
})();
