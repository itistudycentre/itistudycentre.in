/* =========================================================
   ITI STUDY CENTRE - ADSTERRA ADS (Adsterra Rules Compliant)
   File: /js/ads.js
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  const currentPath = window.location.pathname.toLowerCase();
  if (currentPath.indexOf("404") !== -1 || currentPath.indexOf("admin") !== -1) return;

  const isMobile = window.matchMedia("(max-width: 767px)").matches;

  // ==========================================
  // 1. Social Bar (सिर्फ एक बार, </body> से पहले)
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
  // 2. बैनर और नेटिव ऐड (सिर्फ एक-एक बार)
  // ==========================================
  function loadContentAds() {
    
    const contentArea = document.querySelector("main") || document.querySelector("article") || document.querySelector(".content") || document.body;
    if (!contentArea) return;
    
    const elements = contentArea.querySelectorAll("p, h2, h3, ul, table");

    // --- अगर पेज छोटा है (होम/रिजल्ट) -> सिर्फ 1 नेटिव ---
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

    // --- नोट्स पेज (बड़ा पेज) -> हर कोड सिर्फ एक बार ---

    // 1. Native Banner (सिर्फ एक बार, 2nd पैराग्राफ के बाद)
    if (elements.length > 2) {
        const ad1 = document.createElement("div");
        ad1.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
        ad1.innerHTML = `
            <div id="container-e8f0c51200fde95d17b1dd0e15b49280"></div>
            <script type="text/javascript">
                atOptions = { 'key' : 'e8f0c51200fde95d17b1dd0e15b49280', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
            </script>
            <script type="text/javascript" data-cfasync="false" src="https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280"></script>
        `;
        elements[1].parentNode.insertBefore(ad1, elements[1].nextSibling);
    }

    // 2. 300x250 Banner (सिर्फ एक बार, 6th पैराग्राफ के बाद)
    if (elements.length > 6) {
        const ad2 = document.createElement("div");
        ad2.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
        ad2.innerHTML = `
            <script type="text/javascript">
                atOptions = { 'key' : 'bcfe26bbe729db453c876e14b6385055', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
            </script>
            <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/bcfe26bbe729db453c876e14b6385055"></script>
        `;
        elements[5].parentNode.insertBefore(ad2, elements[5].nextSibling);
    }

    // 3. 468x60 Banner (सिर्फ एक बार, 10th पैराग्राफ के बाद)
    if (elements.length > 10) {
        const ad3 = document.createElement("div");
        ad3.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
        ad3.innerHTML = `
            <script type="text/javascript">
                atOptions = { 'key' : '582732cf4b48898b0b8d9f51f5acb3aa', 'format' : 'iframe', 'height' : 60, 'width' : 468, 'params' : {} };
            </script>
            <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/582732cf4b48898b0b8d9f51f5acb3aa"></script>
        `;
        elements[9].parentNode.insertBefore(ad3, elements[9].nextSibling);
    }

    // 4. 320x50 (मोबाइल) / 728x90 (डेस्कटॉप) — सिर्फ एक बार, 14th पैराग्राफ के बाद
    if (elements.length > 14) {
        const ad4 = document.createElement("div");
        ad4.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
        if (isMobile) {
            ad4.innerHTML = `
                <script type="text/javascript">
                    atOptions = { 'key' : 'b0770bb4e968a8854041c665c015cbde', 'format' : 'iframe', 'height' : 50, 'width' : 320, 'params' : {} };
                </script>
                <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/b0770bb4e968a8854041c665c015cbde"></script>
            `;
        } else {
            ad4.innerHTML = `
                <script type="text/javascript">
                    atOptions = { 'key' : '26854335c81b4dee2eacae4d2dbe8d74', 'format' : 'iframe', 'height' : 90, 'width' : 728, 'params' : {} };
                </script>
                <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/26854335c81b4dee2eacae4d2dbe8d74"></script>
            `;
        }
        elements[13].parentNode.insertBefore(ad4, elements[13].nextSibling);
    }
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
