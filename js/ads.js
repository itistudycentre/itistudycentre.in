/* =========================================================
   ITI STUDY CENTRE - ADSTERRA ADS SYSTEM (No Popunder, Direct Load)
   File: /js/ads.js
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  // ---------------------------------------------------------
  // ADSTERRA KEYS (आपके सभी बैनर कोड)
  // ---------------------------------------------------------
  const NATIVE_KEY = "e8f0c51200fde95d17b1dd0e15b49280";
  
  const BANNER_300 = "bcfe26bbe729db453c876e14b6385055";
  const BANNER_468 = "582732cf4b48898b0b8d9f51f5acb3aa";
  const BANNER_320 = "b0770bb4e968a8854041c665c015cbde";
  const BANNER_728 = "26854335c81b4dee2eacae4d2dbe8d74";

  const isMobile = window.matchMedia("(max-width: 767px)").matches;

  const currentPath = window.location.pathname.toLowerCase();
  if (currentPath.indexOf("404") !== -1 || currentPath.indexOf("admin") !== -1) return;

  // ---------------------------------------------------------
  // CSS जोड़ें
  // ---------------------------------------------------------
  function addAdStyles() {
    if (document.getElementById("iti-ads-styles")) return;
    const style = document.createElement("style");
    style.id = "iti-ads-styles";
    style.textContent = `
      .iti-ad-slot { display: block; width: 100%; margin: 25px auto; text-align: center; clear: both; overflow: hidden; }
      .iti-ad-slot iframe { display: block; margin: 0 auto; border: 0; max-width: 100%; }
    `;
    document.head.appendChild(style);
  }

  // ---------------------------------------------------------
  // ऐड बनाने वाले फंक्शन्स (सीधे लोड होंगे, कोई iframe नहीं)
  // ---------------------------------------------------------
  function createNativeAd() {
    const adDiv = document.createElement("div");
    adDiv.className = "iti-ad-slot";
    adDiv.innerHTML = `
        <div id="container-${NATIVE_KEY}"></div>
        <script type="text/javascript">
            atOptions = { 'key' : '${NATIVE_KEY}', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
        </script>
        <script type="text/javascript" data-cfasync="false" src="https://bauval.org/21/${NATIVE_KEY}"></script>
    `;
    return adDiv;
  }

  function createBannerAd(key, width, height) {
    const adDiv = document.createElement("div");
    adDiv.className = "iti-ad-slot";
    adDiv.innerHTML = `
        <script type="text/javascript">
            atOptions = { 'key' : '${key}', 'format' : 'iframe', 'height' : ${height}, 'width' : ${width}, 'params' : {} };
        </script>
        <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/${key}"></script>
    `;
    return adDiv;
  }

  // ---------------------------------------------------------
  // INITIALIZE (ऐड्स को पेज में लगाना)
  // ---------------------------------------------------------
  function initializeAds() {
    addAdStyles();
    
    // पेज का मुख्य कंटेंट ढूंढें
    const contentArea = document.querySelector("main") || document.querySelector("article") || document.querySelector(".content") || document.querySelector(".container") || document.body;
    if (!contentArea) return;

    // पेज के अंदर पैराग्राफ या सेक्शन ढूंढें
    const elements = contentArea.querySelectorAll("p, h2, h3, .card, section");

    // ---------- छोटे पेजों के लिए (होम/रिजल्ट) ----------
    if (elements.length < 6) {
        // नीचे 1 नेटिव और 1 बैनर लगाएं
        contentArea.appendChild(createNativeAd());
        contentArea.appendChild(createBannerAd(isMobile ? BANNER_320 : BANNER_728, isMobile ? 320 : 728, isMobile ? 50 : 90));
        return;
    }

    // ---------- बड़े पेजों के लिए (नोट्स) ----------

    // 1. टॉप ऐड (2nd पैराग्राफ के बाद)
    if (elements.length > 2) {
        elements[1].parentNode.insertBefore(createNativeAd(), elements[1].nextSibling);
    }

    // 2. मिडिल ऐड (6th पैराग्राफ के बाद)
    if (elements.length > 6) {
        elements[5].parentNode.insertBefore(createBannerAd(BANNER_300, 300, 250), elements[5].nextSibling);
    }

    // 3. बॉटम ऐड (10th पैराग्राफ के बाद)
    if (elements.length > 10) {
        elements[9].parentNode.insertBefore(createBannerAd(BANNER_468, 468, 60), elements[9].nextSibling);
    }

    // 4. मोबाइल/डेस्कटॉप स्पेसिफिक बैनर (14th पैराग्राफ के बाद)
    if (elements.length > 14) {
        if (isMobile) {
            elements[13].parentNode.insertBefore(createBannerAd(BANNER_320, 320, 50), elements[13].nextSibling);
        } else {
            elements[13].parentNode.insertBefore(createBannerAd(BANNER_728, 728, 90), elements[13].nextSibling);
        }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeAds, { once: true });
  } else {
    initializeAds();
  }

})();
