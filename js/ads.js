/* =========================================================
   ITI STUDY CENTRE - ADSTERRA ADS SYSTEM (5 Ads, No Iframe)
   File: /js/ads.js
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  // ---------------------------------------------------------
  // ADSTERRA KEYS (आपके 5 अलग-अलग कोड)
  // ---------------------------------------------------------
  const NATIVE_KEY = "e8f0c51200fde95d17b1dd0e15b49280";
  
  // बैनर कोड्स
  const BANNER_300 = "bcfe26bbe729db453c876e14b6385055";
  const BANNER_320 = "b0770bb4e968a8854041c665c015cbde";
  const BANNER_728 = "26854335c81b4dee2eacae4d2dbe8d74";
  const BANNER_468 = "582732cf4b48898b0b8d9f51f5acb3aa";

  const isMobile = window.matchMedia("(max-width: 767px)").matches;
  const currentPath = window.location.pathname.toLowerCase();

  if (currentPath.indexOf("404") !== -1 || currentPath.indexOf("admin") !== -1) return;

  // ---------------------------------------------------------
  // CSS
  // ---------------------------------------------------------
  function addAdStyles() {
    if (document.getElementById("iti-ads-styles")) return;
    const style = document.createElement("style");
    style.id = "iti-ads-styles";
    style.textContent = `
      .iti-ad-slot { display: block; width: 100%; margin: 30px auto; text-align: center; clear: both; overflow: hidden; }
      .iti-ad-slot iframe { display: block; margin: 0 auto; border: 0; max-width: 100%; }
    `;
    document.head.appendChild(style);
  }

  // ---------------------------------------------------------
  // HELPER: ऐड का कोड बनाना (सीधे स्क्रिप्ट इंजेक्ट)
  // ---------------------------------------------------------
  function createAdElement(key, width, height, format) {
    const container = document.createElement("div");
    container.className = "iti-ad-slot";
    
    // कॉन्फ़िगरेशन स्क्रिप्ट
    const configScript = document.createElement("script");
    configScript.type = "text/javascript";
    configScript.innerHTML = `
      atOptions = {
        'key' : '${key}',
        'format' : '${format || 'iframe'}',
        'height' : ${height},
        'width' : ${width},
        'params' : {}
      };
    `;
    
    // लोडर स्क्रिप्ट
    const loaderScript = document.createElement("script");
    loaderScript.type = "text/javascript";
    loaderScript.setAttribute("data-cfasync", "false");
    loaderScript.src = `https://bauval.org/22/${key}`;
    
    container.appendChild(configScript);
    container.appendChild(loaderScript);
    
    return container;
  }

  function createNativeElement() {
    const container = document.createElement("div");
    container.className = "iti-ad-slot";
    
    const innerDiv = document.createElement("div");
    innerDiv.id = `container-${NATIVE_KEY}`;
    
    const script = document.createElement("script");
    script.type = "text/javascript";
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    script.src = `https://bauval.org/21/${NATIVE_KEY}`;
    
    container.appendChild(innerDiv);
    container.appendChild(script);
    
    return container;
  }

  // ---------------------------------------------------------
  // INITIALIZE
  // ---------------------------------------------------------
  function initializeAds() {
    addAdStyles();
    
    const contentArea = document.querySelector("main") || document.querySelector("article") || document.querySelector(".content") || document.body;
    if (!contentArea) return;
    
    const elements = contentArea.querySelectorAll("p, h2, h3, ul, table");

    // ---------- होम/छोटे पेज: सिर्फ 1 ऐड (नीचे) ----------
    if (elements.length < 6) {
      const ad = createNativeElement();
      contentArea.appendChild(ad);
      return;
    }

    // ---------- नोट्स पेज: 5 ऐड ----------

    // 1. पहले पैराग्राफ के बाद -> Native
    if (elements.length > 1) {
      elements[0].parentNode.insertBefore(createNativeElement(), elements[0].nextSibling);
    }

    // 2. तीसरे पैराग्राफ के बाद -> 300x250
    if (elements.length > 3) {
      elements[2].parentNode.insertBefore(createAdElement(BANNER_300, 300, 250), elements[2].nextSibling);
    }

    // 3. पाँचवें पैराग्राफ के बाद -> 468x60
    if (elements.length > 5) {
      elements[4].parentNode.insertBefore(createAdElement(BANNER_468, 468, 60), elements[4].nextSibling);
    }

    // 4. सातवें पैराग्राफ के बाद -> मोबाइल पर 320x50, डेस्कटॉप पर 728x90
    if (elements.length > 7) {
      if (isMobile) {
        elements[6].parentNode.insertBefore(createAdElement(BANNER_320, 320, 50), elements[6].nextSibling);
      } else {
        elements[6].parentNode.insertBefore(createAdElement(BANNER_728, 728, 90), elements[6].nextSibling);
      }
    }

    // 5. नौवें पैराग्राफ के बाद -> Native (दूसरा)
    if (elements.length > 9) {
      elements[8].parentNode.insertBefore(createNativeElement(), elements[8].nextSibling);
    }

    console.log("ITI Ads: 5 ads initialized (notes page).");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initializeAds, { once: true });
  } else {
    initializeAds();
  }

})();
