/* =========================================================
   ITI STUDY CENTRE - ADSTERRA POPUNDER (1 per 24 hours)
   File: /js/ads.js
   ========================================================= */

(function () {
  "use strict";

  if (window.__ITI_ADS_INITIALIZED__) return;
  window.__ITI_ADS_INITIALIZED__ = true;

  const currentPath = window.location.pathname.toLowerCase();
  if (currentPath.indexOf("404") !== -1 || currentPath.indexOf("admin") !== -1) return;

  // ==========================================
  // Popunder लोड करें (24 घंटे में सिर्फ 1 बार)
  // ==========================================
  function loadPopunder() {
    
    // 1. ब्राउज़र से चेक करें कि यूजर ने पिछले 24 घंटे में इसे देखा है या नहीं
    const lastPopunder = localStorage.getItem('iti_popunder_time');
    const now = new Date().getTime();
    
    // अगर पहले कभी नहीं देखा (या 24 घंटे पूरे हो गए हैं)
    if (!lastPopunder || (now - lastPopunder > 24 * 60 * 60 * 1000)) {
        
        var popScript = document.createElement('script');
        popScript.id = 'adsterra-popunder';
        popScript.type = 'text/javascript';
        popScript.async = true;
        popScript.setAttribute('data-cfasync', 'false');
        
        // 🚨 यहाँ आपका Popunder कोड है
        popScript.src = "https://abscloud.org/1/c0e031d23f342e93626998235625765d"; 
        
        document.body.appendChild(popScript);
        
        // 2. अभी का समय सेव कर लें ताकि अगले 24 घंटे तक दोबारा न दिखे
        localStorage.setItem('iti_popunder_time', now);
        
        console.log("ITI Ads: Popunder loaded (once per 24h).");
    } else {
        console.log("ITI Ads: Popunder skipped (already shown in last 24h).");
    }
  }

  // ==========================================
  // शुरू करें
  // ==========================================
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadPopunder, { once: true });
  } else {
    loadPopunder();
  }

})();
