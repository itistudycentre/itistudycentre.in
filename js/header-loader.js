/* =========================================================
   ITI STUDY CENTRE — HEADER & ADS LOADER
   File: /js/header-loader.js
========================================================= */

(function () {
  "use strict";

  // अगर हम किसी iframe के अंदर हैं (जैसे Adsterra का iframe), तो यह स्क्रिप्ट न चले
  if (window.top !== window.self) return;

  // ==========================================
  // 1. ADS LOADER (ऐड को सबसे पहले लोड करें ताकि वह कभी न रुके)
  // ==========================================
  function loadAds() {
    if (!document.getElementById('global-ads-script')) {
        var adScript = document.createElement('script');
        adScript.id = 'global-ads-script';
        adScript.src = '/js/ads.js'; 
        adScript.async = true;
        document.body.appendChild(adScript);
    }
  }

  // ==========================================
  // 2. HEADER LOADER
  // ==========================================
  function loadHeader() {
    try {
      var container = document.getElementById("header-container");
      
      // अगर कंटेनर नहीं है, तो बनाएं
      if (!container) {
        container = document.createElement("div");
        container.id = "header-container";
        if (document.body) {
          document.body.insertBefore(container, document.body.firstChild);
        }
      }

      // ब्रांडिंग स्क्रिप्ट लोड करें
      if (!document.querySelector("script[data-iti-branding]")) {
        var script = document.createElement("script");
        script.id = "iti-branding-script";
        script.src = "/js/branding.js?v=24";
        script.dataset.itiBranding = "true";
        document.head.appendChild(script);
      }

      // हेडर HTML फाइल लोड करें
      if (container.dataset.headerLoaded !== "true") {
        fetch("/header.html", { cache: "no-cache" })
          .then(function (response) {
            if (!response.ok) throw new Error("Header HTTP " + response.status);
            return response.text();
          })
          .then(function (html) {
            container.innerHTML = html;
            container.dataset.headerLoaded = "true";
            console.log("Header loaded successfully.");
          })
          .catch(function (error) {
            console.warn("Header fetch failed, using fallback:", error);
            // अगर header.html लोड न हो, तो बेसिक हेडर दिखाएं
            if (!container.innerHTML.trim()) {
              container.innerHTML = '<header style="background:#0b1f35; color:white; padding:10px; text-align:center;"><a href="/" style="color:white; text-decoration:none; font-weight:bold; font-size:18px;">ITI Study Centre</a></header>';
            }
          });
      }
    } catch (err) {
      console.error("Header Loader Error:", err);
    }
  }

  // ==========================================
  // 3. INITIALIZE (सब कुछ शुरू करें)
  // ==========================================
  function startSystem() {
    loadAds();    // पहले ऐड लोड करो
    loadHeader(); // फिर हेडर लोड करो
  }

  // जब पेज पूरी तरह लोड हो जाए, तब सिस्टम चलाएं
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startSystem);
  } else {
    startSystem();
  }

})();
