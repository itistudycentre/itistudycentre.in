/* =========================================================
   ITI STUDY CENTRE - FINAL ADS SYSTEM (Iframe Isolation)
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
  // 2. iframe के अंदर बैनर लोड करने का फंक्शन
  // ==========================================
  function createBannerIframe(key, width, height) {
    const slot = document.createElement("div");
    slot.style.cssText = "margin: 25px auto; text-align: center; clear: both; width: 100%;";
    
    const iframe = document.createElement("iframe");
    iframe.scrolling = "no";
    iframe.style.width = width + "px";
    iframe.style.height = height + "px";
    iframe.style.border = "0";
    iframe.style.maxWidth = "100%";
    iframe.style.display = "block";
    iframe.style.margin = "0 auto";

    const iframeDoc = iframe.contentWindow.document;
    iframeDoc.open();
    iframeDoc.write(`
        <!DOCTYPE html>
        <html>
        <head><style>body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; }</style></head>
        <body>
            <script type="text/javascript" data-cfasync="false">
                atOptions = { 'key' : '${key}', 'format' : 'iframe', 'height' : ${height}, 'width' : ${width}, 'params' : {} };
            </script>
            <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/${key}"></script>
        </body>
        </html>
    `);
    iframeDoc.close();

    slot.appendChild(iframe);
    return slot;
  }

  // ==========================================
  // 3. बैनर और नेटिव ऐड लगाना
  // ==========================================
  function loadContentAds() {
    
    // पहले .card ढूंढें (होम पेज और नोट्स पेज)
    let containers = document.querySelectorAll(".card");
    
    // अगर .card न मिले, तो section.container ढूंढें
    if (containers.length === 0) {
        containers = document.querySelectorAll("section.container");
    }
    
    // अगर कुछ भी न मिले, तो body में लगाएं
    if (containers.length === 0) {
        document.body.appendChild(createBannerIframe('e8f0c51200fde95d17b1dd0e15b49280', 300, 250));
        return;
    }

    // --- ऐड 1: पहले कंटेनर के बाद (Native) ---
    if (containers.length >= 1) {
        containers[0].parentNode.insertBefore(
            createBannerIframe('e8f0c51200fde95d17b1dd0e15b49280', 300, 250),
            containers[0].nextSibling
        );
    }

    // --- ऐड 2: तीसरे कंटेनर के बाद (300x250) ---
    if (containers.length >= 3) {
        containers[2].parentNode.insertBefore(
            createBannerIframe('bcfe26bbe729db453c876e14b6385055', 300, 250),
            containers[2].nextSibling
        );
    }

    // --- ऐड 3: पांचवें कंटेनर के बाद (468x60) ---
    if (containers.length >= 5) {
        containers[4].parentNode.insertBefore(
            createBannerIframe('582732cf4b48898b0b8d9f51f5acb3aa', 468, 60),
            containers[4].nextSibling
        );
    }

    // --- ऐड 4: सातवें कंटेनर के बाद (मोबाइल/डेस्कटॉप) ---
    if (containers.length >= 7) {
        if (isMobile) {
            containers[6].parentNode.insertBefore(
                createBannerIframe('b0770bb4e968a8854041c665c015cbde', 320, 50),
                containers[6].nextSibling
            );
        } else {
            containers[6].parentNode.insertBefore(
                createBannerIframe('26854335c81b4dee2eacae4d2dbe8d74', 728, 90),
                containers[6].nextSibling
            );
        }
    }
  }

  // ==========================================
  // 4. शुरू करें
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
