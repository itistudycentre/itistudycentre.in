/* =========================================================
   ITI STUDY CENTRE - ADSTERRA ADS (Fixed Position Version)
   File: /js/ads.js
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  const currentPath = window.location.pathname.toLowerCase();
  if (currentPath.indexOf("404") !== -1 || currentPath.indexOf("admin") !== -1) return;

  // 1. Popunder (24 घंटे में 1 बार)
  function loadPopunder() {
    try {
        const lastPopunder = localStorage.getItem('iti_popunder_time');
        const now = new Date().getTime();
        if (!lastPopunder || (now - lastPopunder > 24 * 60 * 60 * 1000)) {
            var popScript = document.createElement('script');
            popScript.id = 'adsterra-popunder';
            popScript.type = 'text/javascript';
            popScript.async = true;
            popScript.setAttribute('data-cfasync', 'false');
            popScript.src = "https://abscloud.org/1/c0e031d23f342e93626998235625765d"; 
            document.body.appendChild(popScript);
            localStorage.setItem('iti_popunder_time', now);
            console.log("ITI Ads: Popunder loaded.");
        }
    } catch (e) {}
  }

  // 2. Social Bar (स्क्रीन के नीचे)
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

  // 3. बैनर और नेटिव ऐड (पेज के कंटेंट के अंदर)
  function loadContentAds() {
    // पेज का मुख्य कंटेंट एरिया ढूंढें
    const contentArea = document.querySelector("main") || document.querySelector("article") || document.querySelector(".content") || document.body;
    
    // अगर पेज पर कंटेंट है, तो उसके अंदर 3 जगह ऐड लगाएं (Top, Middle, Bottom)
    
    // --- ऐड 1: टॉप (कंटेंट के शुरू में) -> Native ---
    const adTop = document.createElement("div");
    adTop.style.cssText = "margin: 20px auto; text-align: center; width: 100%;";
    adTop.innerHTML = `
        <div id="container-e8f0c51200fde95d17b1dd0e15b49280"></div>
        <script type="text/javascript">
            atOptions = { 'key' : 'e8f0c51200fde95d17b1dd0e15b49280', 'format' : 'iframe', 'height' : 250, 'width' : 300, 'params' : {} };
        </script>
        <script type="text/javascript" data-cfasync="false" src="https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280"></script>
    `;
    contentArea.insertBefore(adTop, contentArea.firstChild);

    // --- ऐड 2: बॉटम (कंटेंट के आखिर में) -> 468x60 Banner ---
    const adBottom = document.createElement("div");
    adBottom.style.cssText = "margin: 30px auto; text-align: center; width: 100%;";
    adBottom.innerHTML = `
        <script type="text/javascript">
            atOptions = { 'key' : '582732cf4b48898b0b8d9f51f5acb3aa', 'format' : 'iframe', 'height' : 60, 'width' : 468, 'params' : {} };
        </script>
        <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/582732cf4b48898b0b8d9f51f5acb3aa"></script>
    `;
    contentArea.appendChild(adBottom);
    
    console.log("ITI Ads: Banners injected at Top & Bottom.");
  }

  // 4. शुरू करें
  function initAds() {
    loadPopunder();   
    loadSocialBar();  
    loadContentAds(); 
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAds, { once: true });
  } else {
    initAds();
  }

})();
