/* =========================================================
   ITI STUDY CENTRE - ADSTERRA ADS SYSTEM (With Social Bar)
   File: /js/ads.js
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  const currentPath = window.location.pathname.toLowerCase();
  if (currentPath.indexOf("404") !== -1 || currentPath.indexOf("admin") !== -1) return;

  // CSS जोड़ें (ताकि बैनर ऐड्स बीच में सही दिखें)
  function addAdStyles() {
    if (document.getElementById("iti-ads-styles")) return;
    const style = document.createElement("style");
    style.id = "iti-ads-styles";
    style.textContent = `
      .iti-ad-slot { display: block; width: 100%; margin: 25px auto; text-align: center; clear: both; }
      .iti-ad-slot iframe { display: block; margin: 0 auto; border: 0; max-width: 100%; }
    `;
    document.head.appendChild(style);
  }

  // ==========================================
  // 1. Social Bar लोड करें (स्क्रीन के नीचे)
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
  // 2. बैनर और नेटिव ऐड लोड करें (पेज के बीच में)
  // ==========================================
  function loadContentAds() {
    addAdStyles();
    
    const contentArea = document.querySelector("main") || document.querySelector("article") || document.querySelector(".content") || document.body;
    if (!contentArea) return;
    
    const elements = contentArea.querySelectorAll("p, h2, h3, ul, table");

    // अगर पेज छोटा है (होम/रिजल्ट पेज) -> सिर्फ 1 नेटिव ऐड नीचे
    if (elements.length < 6) {
        const topAd = document.createElement("div");
        topAd.className = "iti-ad-slot";
        topAd.style.marginTop = "30px";
        topAd.innerHTML = `
            <div id="container-e8f0c51200fde95d17b1dd0e15b49280"></div>
            <script type="text/javascript">
                atOptions = { 'key' : 'e8f0c51200fde95d17b1dd0e15b49280', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
            </script>
            <script type="text/javascript" data-cfasync="false" src="https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280"></script>
        `;
        contentArea.appendChild(topAd);
        return;
    }

    // अगर पेज बड़ा है (नोट्स पेज) -> 2 ऐड (सीधे लोड होंगे)

    // ऐड 1: पेज के बीच में (तीसरे पैराग्राफ के बाद) -> Native
    if (elements.length > 3) {
        const midAd = document.createElement("div");
        midAd.className = "iti-ad-slot";
        midAd.innerHTML = `
            <div id="container-e8f0c51200fde95d17b1dd0e15b49280"></div>
            <script type="text/javascript">
                atOptions = { 'key' : 'e8f0c51200fde95d17b1dd0e15b49280', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
            </script>
            <script type="text/javascript" data-cfasync="false" src="https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280"></script>
        `;
        elements[2].parentNode.insertBefore(midAd, elements[2].nextSibling);
    }

    // ऐड 2: पेज के नीचे (7वें पैराग्राफ के बाद) -> 468x60 बैनर
    if (elements.length > 7) {
        const botAd = document.createElement("div");
        botAd.className = "iti-ad-slot";
        botAd.innerHTML = `
            <script type="text/javascript">
                atOptions = { 'key' : '582732cf4b48898b0b8d9f51f5acb3aa', 'format' : 'iframe', 'height' : 60, 'width' : 468, 'params' : {} };
            </script>
            <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/582732cf4b48898b0b8d9f51f5acb3aa"></script>
        `;
        elements[6].parentNode.insertBefore(botAd, elements[6].nextSibling);
    }
  }

  // ==========================================
  // 3. सब कुछ शुरू करें
  // ==========================================
  function initAds() {
    loadSocialBar();   // नीचे वाला सोशल बार
    loadContentAds();  // बीच वाले बैनर/नेटिव ऐड
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAds, { once: true });
  } else {
    initAds();
  }

})();
