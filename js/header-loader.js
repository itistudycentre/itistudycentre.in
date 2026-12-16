/* =========================================================
   ITI STUDY CENTRE — HEADER & ADS LOADER
   File: /js/header-loader.js
========================================================= */

(function () {
  "use strict";

  if (window.top !== window.self) return;

  function loadAds() {
    if (document.getElementById("global-ads-script")) return;

    var adScript = document.createElement("script");
    adScript.id = "global-ads-script";
    adScript.src = "/js/ads.js?v=20261216test";
    adScript.async = true;

    adScript.onload = function () {
      console.log("ITI Ads script loaded successfully.");
    };
    adScript.onerror = function () {
      console.error("ITI Ads script failed to load.");
    };

    document.body.appendChild(adScript);
  }

  function loadHeader() {
    try {
      var container = document.getElementById("header-container");
      if (!container) {
        container = document.createElement("div");
        container.id = "header-container";
        if (document.body) {
          document.body.insertBefore(container, document.body.firstChild);
        }
      }

      if (!document.querySelector("script[data-iti-branding]")) {
        var brandingScript = document.createElement("script");
        brandingScript.id = "iti-branding-script";
        brandingScript.src = "/js/branding.js?v=24";
        brandingScript.dataset.itiBranding = "true";
        document.head.appendChild(brandingScript);
      }

      if (container.dataset.headerLoaded !== "true") {
        fetch("/header.html", { cache: "no-cache" })
          .then(function (response) {
            if (!response.ok) throw new Error("Header HTTP " + response.status);
            return response.text();
          })
          .then(function (html) {
            container.innerHTML = html;
            container.dataset.headerLoaded = "true";
            console.log("Header loaded successfully.");
          })
          .catch(function (error) {
            console.warn("Header fetch failed:", error);
          });
      }
    } catch (error) {
      console.error("Header Loader Error:", error);
    }
  }

  function startSystem() {
    loadAds();
    loadHeader();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", startSystem, { once: true });
  } else {
    startSystem();
  }

})();
