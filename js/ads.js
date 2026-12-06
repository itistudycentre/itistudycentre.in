/* =========================================================
   ITI STUDY CENTRE - SMART ADS SYSTEM (No Popunder, Clean UX)
   File: /js/ads.js
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  const currentPath = window.location.pathname.toLowerCase();
  if (currentPath.indexOf("404") !== -1 || currentPath.indexOf("admin") !== -1) return;

  // ==========================================
  // 1. Social Bar (सिर्फ स्क्रीन के नीचे, इसे बंद किया जा सकता है)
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
  // 2. बैनर ऐड्स (कंटेंट के बीच में)
  // ==========================================
  function loadContentAds() {
    // पेज का मुख्य कंटेंट ढूंढें
    const contentArea = document.querySelector("main") || document.querySelector("article") || document.querySelector(".content") || document.body;
    if (!contentArea) return;

    // मुख्य कंटेंट के अंदर सारे पैराग्राफ या सेक्शन ढूंढें
    const elements = contentArea.querySelectorAll("p, h2, h3, .content-section");

    // --- ऐड 1: 300x250 (कंटेंट के शुरू में, 3-4 पैराग्राफ के बाद) ---
    if (elements.length > 3) {
        const ad1 = document.createElement("div");
        ad1.style.cssText = "margin: 25px auto; text-align: center; width: 100%; clear: both;";
        ad1.innerHTML = `
            <script type="text/javascript">
                atOptions = { 'key' : 'bcfe26bbe729db453c876e14b6385055', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
            </script>
            <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/bcfe26bbe729db453c876e14b6385055"></script>
        `;
        elements[3].parentNode.insertBefore(ad1, elements[3].nextSibling);
    }

    // --- ऐड 2: 468x60 (कंटेंट के बीच में) ---
    if (elements.length > 8) {
        const ad2 = document.createElement("div");
        ad2.style.cssText = "margin: 25px auto; text-align: center; width: 100%; clear: both;";
        ad2.innerHTML = `
            <script type="text/javascript">
                atOptions = { 'key' : '582732cf4b48898b0b8d9f51f5acb3aa', 'format' : 'iframe', 'height' : 60, 'width' : 468, 'params' : {} };
            </script>
            <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/582732cf4b48898b0b8d9f51f5acb3aa"></script>
        `;
        elements[8].parentNode.insertBefore(ad2, elements[8].nextSibling);
    }

    // --- ऐड 3: 300x250 (कंटेंट के नीचे) ---
    if (elements.length > 14) {
        const ad3 = document.createElement("div");
        ad3.style.cssText = "margin: 25px auto; text-align: center; width: 100%; clear: both;";
        ad3.innerHTML = `
            <script type="text/javascript">
                atOptions = { 'key' : 'bcfe26bbe729db453c876e14b6385055', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
            </script>
            <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/bcfe26bbe729db453c876e14b6385055"></script>
        `;
        elements[14].parentNode.insertBefore(ad3, elements[14].nextSibling);
    }

    console.log("ITI Ads: Banners inserted inside content.");
  }

  // ==========================================
  // 3. शुरू करें
  // ==========================================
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
