/* =========================================================
   ITI STUDY CENTRE - FINAL ADS (Anchor Fix for .card/section)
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
  // 1. Social Bar (स्क्रीन के नीचे कॉर्नर में)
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
  // 2. बैनर और नेटिव ऐड (सीधे .card या section के बाद)
  // ==========================================
  function loadContentAds() {
    
    // सबसे पहले .card ढूंढें (जो आपके पेजों के मुख्य कंटेंट में है)
    let containers = document.querySelectorAll(".card");
    
    // अगर .card न मिले, तो section.container ढूंढें
    if (containers.length === 0) {
        containers = document.querySelectorAll("section.container");
    }
    
    // अगर कुछ भी न मिले, तो body के आखिर में ऐड लगाएं
    if (containers.length === 0) {
        console.log("ITI Ads: No containers found, using body fallback.");
        const adFallback = document.createElement("div");
        adFallback.style.cssText = "margin: 30px auto; text-align: center; width: 100%;";
        adFallback.innerHTML = `
            <div id="container-e8f0c51200fde95d17b1dd0e15b49280"></div>
            <script type="text/javascript" data-cfasync="false">
                atOptions = { 'key' : 'e8f0c51200fde95d17b1dd0e15b49280', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
            </script>
            <script type="text/javascript" data-cfasync="false" src="https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280"></script>
        `;
        document.body.appendChild(adFallback);
        return;
    }

    // --- ऐड 1: पहले कंटेनर के बाद (Native) ---
    if (containers.length >= 1) {
        (function() {
            const ad1 = document.createElement("div");
            ad1.style.cssText = "margin: 25px auto; text-align: center; clear: both; width: 100%;";
            ad1.innerHTML = `
                <div id="container-e8f0c51200fde95d17b1dd0e15b49280"></div>
                <script type="text/javascript" data-cfasync="false">
                    atOptions = { 'key' : 'e8f0c51200fde95d17b1dd0e15b49280', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
                </script>
                <script type="text/javascript" data-cfasync="false" src="https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280"></script>
            `;
            containers[0].parentNode.insertBefore(ad1, containers[0].nextSibling);
        })();
    }

    // --- ऐड 2: तीसरे कंटेनर के बाद (300x250) ---
    if (containers.length >= 3) {
        (function() {
            const ad2 = document.createElement("div");
            ad2.style.cssText = "margin: 25px auto; text-align: center; clear: both; width: 100%;";
            ad2.innerHTML = `
                <script type="text/javascript" data-cfasync="false">
                    atOptions = { 'key' : 'bcfe26bbe729db453c876e14b6385055', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
                </script>
                <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/bcfe26bbe729db453c876e14b6385055"></script>
            `;
            containers[2].parentNode.insertBefore(ad2, containers[2].nextSibling);
        })();
    }

    // --- ऐड 3: पांचवें कंटेनर के बाद (468x60) ---
    if (containers.length >= 5) {
        (function() {
            const ad3 = document.createElement("div");
            ad3.style.cssText = "margin: 25px auto; text-align: center; clear: both; width: 100%;";
            ad3.innerHTML = `
                <script type="text/javascript" data-cfasync="false">
                    atOptions = { 'key' : '582732cf4b48898b0b8d9f51f5acb3aa', 'format' : 'iframe', 'height' : 60, 'width' : 468, 'params' : {} };
                </script>
                <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/582732cf4b48898b0b8d9f51f5acb3aa"></script>
            `;
            containers[4].parentNode.insertBefore(ad3, containers[4].nextSibling);
        })();
    }

    // --- ऐड 4: सातवें कंटेनर के बाद (मोबाइल/डेस्कटॉप) ---
    if (containers.length >= 7) {
        (function() {
            const ad4 = document.createElement("div");
            ad4.style.cssText = "margin: 25px auto; text-align: center; clear: both; width: 100%;";
            if (isMobile) {
                ad4.innerHTML = `
                    <script type="text/javascript" data-cfasync="false">
                        atOptions = { 'key' : 'b0770bb4e968a8854041c665c015cbde', 'format' : 'iframe', 'height' : 50, 'width' : 320, 'params' : {} };
                    </script>
                    <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/b0770bb4e968a8854041c665c015cbde"></script>
                `;
            } else {
                ad4.innerHTML = `
                    <script type="text/javascript" data-cfasync="false">
                        atOptions = { 'key' : '26854335c81b4dee2eacae4d2dbe8d74', 'format' : 'iframe', 'height' : 90, 'width' : 728, 'params' : {} };
                    </script>
                    <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/26854335c81b4dee2eacae4d2dbe8d74"></script>
                `;
            }
            containers[6].parentNode.insertBefore(ad4, containers[6].nextSibling);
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
