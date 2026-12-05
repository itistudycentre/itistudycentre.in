/* =========================================================
   ITI STUDY CENTRE - ADSTERRA ADS SYSTEM (Final 6-Ad Fix)
   File: /js/ads.js
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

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
  // 2. पेज में ऐड लगाने का लॉजिक
  // ==========================================
  function loadContentAds() {
    const contentArea = document.querySelector("main") || document.querySelector("article") || document.querySelector(".content") || document.body;
    if (!contentArea) return;
    
    const elements = contentArea.querySelectorAll("p, h2, h3, ul, table");

    // अगर पेज बहुत छोटा है (होम/रिजल्ट पेज) -> सिर्फ 1 नेटिव ऐड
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

    // ==========================================
    // अगर पेज नोट्स वाला है (बड़ा है) -> 5 ऐड बीच-बीच में
    // ==========================================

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

    // ऐड 2: (5th पैराग्राफ के बाद) -> 300x250
    if (elements.length > 5) {
        (function() {
            const ad = document.createElement("div");
            ad.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
            ad.innerHTML = `
                <script type="text/javascript">
                    var atOptions = { 'key' : 'bcfe26bbe729db453c876e14b6385055', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
                </script>
                <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/bcfe26bbe729db453c876e14b6385055"></script>
            `;
            elements[4].parentNode.insertBefore(ad, elements[4].nextSibling);
        })();
    }

    // ऐड 3: (8th पैराग्राफ के बाद) -> 468x60
    if (elements.length > 8) {
        (function() {
            const ad = document.createElement("div");
            ad.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
            ad.innerHTML = `
                <script type="text/javascript">
                    var atOptions = { 'key' : '582732cf4b48898b0b8d9f51f5acb3aa', 'format' : 'iframe', 'height' : 60, 'width' : 468, 'params' : {} };
                </script>
                <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/582732cf4b48898b0b8d9f51f5acb3aa"></script>
            `;
            elements[7].parentNode.insertBefore(ad, elements[7].nextSibling);
        })();
    }

    // ऐड 4: (11th पैराग्राफ के बाद) -> 320x50 (मोबाइल)
    if (elements.length > 11 && window.innerWidth <= 768) {
        (function() {
            const ad = document.createElement("div");
            ad.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
            ad.innerHTML = `
                <script type="text/javascript">
                    var atOptions = { 'key' : 'b0770bb4e968a8854041c665c015cbde', 'format' : 'iframe', 'height' : 50, 'width' : 320, 'params' : {} };
                </script>
                <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/b0770bb4e968a8854041c665c015cbde"></script>
            `;
            elements[10].parentNode.insertBefore(ad, elements[10].nextSibling);
        })();
    }

    // ऐड 5: (14th पैराग्राफ के बाद) -> 728x90 (डेस्कटॉप)
    if (elements.length > 14 && window.innerWidth > 768) {
        (function() {
            const ad = document.createElement("div");
            ad.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
            ad.innerHTML = `
                <script type="text/javascript">
                    var atOptions = { 'key' : '26854335c81b4dee2eacae4d2dbe8d74', 'format' : 'iframe', 'height' : 90, 'width' : 728, 'params' : {} };
                </script>
                <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/26854335c81b4dee2eacae4d2dbe8d74"></script>
            `;
            elements[13].parentNode.insertBefore(ad, elements[13].nextSibling);
        })();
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
