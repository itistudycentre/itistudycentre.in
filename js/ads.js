/* =========================================================
   ITI STUDY CENTRE - ADSTERRA ADS SYSTEM (Error Free Version)
   File: /js/ads.js
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  const currentPath = window.location.pathname.toLowerCase();
  if (currentPath.indexOf("ad-frame") !== -1 || currentPath.indexOf("404") !== -1 || currentPath.indexOf("admin") !== -1) return;

  // CSS जोड़ें (ताकि ऐड्स बीच में सही दिखें)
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

  // नोट्स पेज पर ऐड लगाने का लॉजिक
  function loadAds() {
    addAdStyles();
    
    // पेज का मुख्य कंटेंट ढूंढें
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

    // अगर पेज बड़ा है (नोट्स पेज) -> 2 ऐड (बिना iframe के, सीधे लोड होंगे)

    // ऐड 1: पेज के बीच में (तीसरे पैराग्राफ के बाद)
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

    // ऐड 2: पेज के नीचे (7वें पैराग्राफ के बाद)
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

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadAds, { once: true });
  } else {
    loadAds();
  }

})();
