/* =========================================================
   ITI STUDY CENTRE - ADS SYSTEM (Popunder हटाया गया)
   File: /js/ads.js
   ---------------------------------------------------------
   समस्या: innerHTML से डाली गई <script> कभी नहीं चलती, और Adsterra का बैनर कोड
   document.write इस्तेमाल करता है जो पेज लोड के बाद JS से डाली script में नहीं चलता।
   हल: हर बैनर अपने अलग iframe (srcdoc) में चलता है। वहाँ कोड वैसे ही चलता है जैसा
   Adsterra ने दिया है, और हर बैनर की atOptions अलग रहती है (आपस में नहीं टकरातीं)।
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  const currentPath = window.location.pathname.toLowerCase();
  if (currentPath.indexOf("404") !== -1 || currentPath.indexOf("admin") !== -1) return;

  // ==========================================
  // 1. Social Bar (स्क्रीन के नीचे)
  // ==========================================
  function loadSocialBar() {
    if (!document.getElementById('adsterra-social-bar')) {
      var socialScript = document.createElement('script');
      socialScript.id = 'adsterra-social-bar';
      socialScript.type = 'text/javascript';
      socialScript.setAttribute('data-cfasync', 'false');
      socialScript.src = "https://bauval.org/14/b6771219fd43f5d480fbd51dda216f13";
      document.body.appendChild(socialScript);
      console.log("ITI Ads: Social Bar loaded.");
    }
  }

  // ==========================================
  // हर बैनर को उसके अपने iframe में चलाने वाला हेल्पर
  // ==========================================
  function makeBannerBox(key, w, h, src, withContainer) {
    var box = document.createElement("div");
    box.style.cssText = "margin: 10px auto; text-align: center; width: 100%; max-width: 100%; overflow: hidden;";

    var frame = document.createElement("iframe");
    frame.width = w;
    frame.height = h;
    frame.setAttribute("frameborder", "0");
    frame.setAttribute("scrolling", "no");
    frame.setAttribute("title", "Advertisement");
    frame.style.cssText = "border:0; display:block; margin:0 auto; max-width:100%;";

    var opts = JSON.stringify({ key: key, format: "iframe", height: h, width: w, params: {} });
    frame.srcdoc =
      '<!doctype html><html><head><meta charset="utf-8"></head>' +
      '<body style="margin:0;background:transparent;">' +
      (withContainer ? '<div id="container-' + key + '"></div>' : '') +
      '<script type="text/javascript">atOptions = ' + opts + ';<\/script>' +
      '<script type="text/javascript" data-cfasync="false" src="' + src + '"><\/script>' +
      '</body></html>';

    box.appendChild(frame);
    return box;
  }

  // ==========================================
  // 3. Native + 300x250 (ऊपर की तरफ)
  // ==========================================
  function loadTopAds() {
    var top = document.createElement("div");
    top.style.cssText = "margin: 20px auto; text-align: center; width: 100%; clear: both;";

    top.appendChild(makeBannerBox(
      "e8f0c51200fde95d17b1dd0e15b49280", 300, 250,
      "https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280", true));

    top.appendChild(makeBannerBox(
      "bcfe26bbe729db453c876e14b6385055", 300, 250,
      "https://bauval.org/22/bcfe26bbe729db453c876e14b6385055", false));

    var headerContainer = document.getElementById('header-container');
    if (headerContainer) {
      headerContainer.insertAdjacentElement('afterend', top);
    } else {
      document.body.insertBefore(top, document.body.firstChild);
    }
  }

  // ==========================================
  // 4. बाकी बैनर (नीचे की तरफ)
  // ==========================================
  function loadBottomAds() {
    var bottom = document.createElement("div");
    bottom.style.cssText = "margin: 30px auto; text-align: center; width: 100%; clear: both;";

    // 468x60
    bottom.appendChild(makeBannerBox(
      "582732cf4b48898b0b8d9f51f5acb3aa", 468, 60,
      "https://bauval.org/22/582732cf4b48898b0b8d9f51f5acb3aa", false));

    if (window.innerWidth <= 768) {
      // 320x50 (Mobile)
      bottom.appendChild(makeBannerBox(
        "b0770bb4e968a8854041c665c015cbde", 320, 50,
        "https://bauval.org/22/b0770bb4e968a8854041c665c015cbde", false));
    } else {
      // 728x90 (Desktop)
      bottom.appendChild(makeBannerBox(
        "26854335c81b4dee2eacae4d2dbe8d74", 728, 90,
        "https://bauval.org/22/26854335c81b4dee2eacae4d2dbe8d74", false));
    }

    document.body.appendChild(bottom);
  }

  // ==========================================
  // 5. सब कुछ शुरू करें
  // ==========================================
  function initAds() {
    loadSocialBar();
    loadTopAds();
    loadBottomAds();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAds, { once: true });
  } else {
    initAds();
  }

})();
