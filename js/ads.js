/* =========================================================
   ITI STUDY CENTRE - ADSTERRA ADS (Popunder + Social Bar + Banners)
   File: /js/ads.js
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  const currentPath = window.location.pathname.toLowerCase();
  if (currentPath.indexOf("404") !== -1 || currentPath.indexOf("admin") !== -1) return;

  // ==========================================
  // 1. Popunder लोड करें (24 घंटे में सिर्फ 1 बार)
  // ==========================================
  function loadPopunder() {
    const lastPopunder = localStorage.getItem('iti_popunder_time');
    const now = new Date().getTime();
    
    // अगर 24 घंटे हो गए हैं या पहले कभी नहीं देखा
    if (!lastPopunder || (now - lastPopunder > 24 * 60 * 60 * 1000)) {
        var popScript = document.createElement('script');
        popScript.id = 'adsterra-popunder';
        popScript.type = 'text/javascript';
        popScript.async = true;
        popScript.setAttribute('data-cfasync', 'false');
        // आपका Popunder कोड
        popScript.src = "https://abscloud.org/1/c0e031d23f342e93626998235625765d"; 
        document.body.appendChild(popScript);
        localStorage.setItem('iti_popunder_time', now);
        console.log("ITI Ads: Popunder loaded (once per 24h).");
    }
  }

  // ==========================================
  // 2. Social Bar लोड करें (स्क्रीन के नीचे)
  // ==========================================
  function loadSocialBar() {
    if (!document.getElementById('adsterra-social-bar')) {
        var socialScript = document.createElement('script');
        socialScript.id = 'adsterra-social-bar';
        socialScript.type = 'text/javascript';
        socialScript.setAttribute('data-cfasync', 'false');
        // आपका Social Bar कोड
        socialScript.src = "https://bauval.org/14/b6771219fd43f5d480fbd51dda216f13";
        document.body.appendChild(socialScript);
        console.log("ITI Ads: Social Bar loaded.");
    }
  }

  // ==========================================
  // 3. बैनर और नेटिव ऐड लोड करें
  // ==========================================
  function loadContentAds() {
    const contentArea = document.querySelector("main") || document.querySelector("article") || document.querySelector(".content") || document.body;
    if (!contentArea) return;
    
    const elements = contentArea.querySelectorAll("p, h2, h3, ul, table");

    // अगर पेज छोटा है (होम/रिजल्ट पेज) -> सिर्फ 1 नेटिव ऐड नीचे
    if (elements.length < 6) {
        const topAd = document.createElement("div");
        topAd.style.cssText = "margin: 30px auto; text-align: center; clear: both;";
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

    // अगर नोट्स पेज है (बड़ा पेज) -> 3 ऐड बीच-बीच में

    // ऐड 1: (2nd पैराग्राफ के बाद) -> Native
    if (elements.length > 2) {
        (function() {
            const ad = document.createElement("div");
            ad.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
            ad.innerHTML = `
                <div id="container-e8f0c51200fde95d17b1dd0e15b49280"></div>
                <script type="text/javascript">
                    var atOptions = { 'key' : 'e8f0c51200fde95d17b1dd0e15b49280', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
                </script>
                <script type="text/javascript" data-cfasync="false" src="https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280"></script>
            `;
            elements[1].parentNode.insertBefore(ad, elements[1].nextSibling);
        })();
    }

    // ऐड 2: (6th पैराग्राफ के बाद) -> 468x60 Banner
    if (elements.length > 6) {
        (function() {
            const ad = document.createElement("div");
            ad.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
            ad.innerHTML = `
                <script type="text/javascript">
                    var atOptions = { 'key' : '582732cf4b48898b0b8d9f51f5acb3aa', 'format' : 'iframe', 'height' : 60, 'width' : 468, 'params' : {} };
                </script>
                <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/582732cf4b48898b0b8d9f51f5acb3aa"></script>
            `;
            elements[5].parentNode.insertBefore(ad, elements[5].nextSibling);
        })();
    }

    // ऐड 3: (10th पैराग्राफ के बाद) -> 300x250 Banner
    if (elements.length > 10) {
        (function() {
            const ad = document.createElement("div");
            ad.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
            ad.innerHTML = `
                <script type="text/javascript">
                    var atOptions = { 'key' : 'bcfe26bbe729db453c876e14b6385055', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
                </script>
                <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/bcfe26bbe729db453c876e14b6385055"></script>
            `;
            elements[9].parentNode.insertBefore(ad, elements[9].nextSibling);
        })();
    }
  }

  // ==========================================
  // 4. शुरू करें
  // ==========================================
  function initAds() {
    loadPopunder();    // 24 घंटे में 1 बार
    loadSocialBar();   // स्क्रीन के नीचे
    loadContentAds();  // बैनर और नेटिव
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAds, { once: true });
  } else {
    initAds();
  }

})();
