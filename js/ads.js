/* =========================================================
   ITI STUDY CENTRE - ADSTERRA ADS (Cloudflare Safe)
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
  // 1. Social Bar (स्क्रीन के कॉर्नर में)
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
  // 2. बैनर और नेटिव ऐड (सीधे लोड, Cloudflare Safe)
  // ==========================================
  function loadContentAds() {
    
    const contentArea = document.querySelector("main") || document.querySelector("article") || document.querySelector(".content") || document.body;
    if (!contentArea) return;
    
    const elements = contentArea.querySelectorAll("p, h2, h3, ul, table");

    // अगर पेज छोटा है (होम/रिजल्ट) -> सिर्फ 1 Native
    if (elements.length < 6) {
        (function() {
            var ad = document.createElement("div");
            ad.style.cssText = "margin: 30px auto; text-align: center; clear: both;";
            ad.innerHTML = `
                <div id="container-e8f0c51200fde95d17b1dd0e15b49280"></div>
                <script data-cfasync="false" type="text/javascript">
                    var atOptions = { 'key' : 'e8f0c51200fde95d17b1dd0e15b49280', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
                </script>
                <script data-cfasync="false" type="text/javascript" src="https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280"></script>
            `;
            contentArea.appendChild(ad);
        })();
        return;
    }

    // --- नोट्स पेज (बड़ा पेज) ---

    // 1. Native Banner (सिर्फ एक बार, 2nd पैराग्राफ के बाद)
    if (elements.length > 2) {
        (function() {
            var ad = document.createElement("div");
            ad.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
            ad.innerHTML = `
                <div id="container-e8f0c51200fde95d17b1dd0e15b49280"></div>
                <script data-cfasync="false" type="text/javascript">
                    var atOptions = { 'key' : 'e8f0c51200fde95d17b1dd0e15b49280', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
                </script>
                <script data-cfasync="false" type="text/javascript" src="https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280"></script>
            `;
            elements[1].parentNode.insertBefore(ad, elements[1].nextSibling);
        })();
    }

    // 2. 300x250 Banner (सिर्फ एक बार, 6th पैराग्राफ के बाद)
    if (elements.length > 6) {
        (function() {
            var ad = document.createElement("div");
            ad.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
            ad.innerHTML = `
                <script data-cfasync="false" type="text/javascript">
                    var atOptions = { 'key' : 'bcfe26bbe729db453c876e14b6385055', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
                </script>
                <script data-cfasync="false" type="text/javascript" src="https://bauval.org/22/bcfe26bbe729db453c876e14b6385055"></script>
            `;
            elements[5].parentNode.insertBefore(ad, elements[5].nextSibling);
        })();
    }

    // 3. 468x60 Banner (सिर्फ एक बार, 10th पैराग्राफ के बाद)
    if (elements.length > 10) {
        (function() {
            var ad = document.createElement("div");
            ad.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
            ad.innerHTML = `
                <script data-cfasync="false" type="text/javascript">
                    var atOptions = { 'key' : '582732cf4b48898b0b8d9f51f5acb3aa', 'format' : 'iframe', 'height' : 60, 'width' : 468, 'params' : {} };
                </script>
                <script data-cfasync="false" type="text/javascript" src="https://bauval.org/22/582732cf4b48898b0b8d9f51f5acb3aa"></script>
            `;
            elements[9].parentNode.insertBefore(ad, elements[9].nextSibling);
        })();
    }

    // 4. मोबाइल/डेस्कटॉप बैनर (सिर्फ एक बार, 14th पैराग्राफ के बाद)
    if (elements.length > 14) {
        (function() {
            var ad = document.createElement("div");
            ad.style.cssText = "margin: 25px auto; text-align: center; clear: both;";
            if (isMobile) {
                ad.innerHTML = `
                    <script data-cfasync="false" type="text/javascript">
                        var atOptions = { 'key' : 'b0770bb4e968a8854041c665c015cbde', 'format' : 'iframe', 'height' : 50, 'width' : 320, 'params' : {} };
                    </script>
                    <script data-cfasync="false" type="text/javascript" src="https://bauval.org/22/b0770bb4e968a8854041c665c015cbde"></script>
                `;
            } else {
                ad.innerHTML = `
                    <script data-cfasync="false" type="text/javascript">
                        var atOptions = { 'key' : '26854335c81b4dee2eacae4d2dbe8d74', 'format' : 'iframe', 'height' : 90, 'width' : 728, 'params' : {} };
                    </script>
                    <script data-cfasync="false" type="text/javascript" src="https://bauval.org/22/26854335c81b4dee2eacae4d2dbe8d74"></script>
                `;
            }
            elements[13].parentNode.insertBefore(ad, elements[13].nextSibling);
        })();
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
