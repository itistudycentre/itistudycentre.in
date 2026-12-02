
/* =========================================================
   ITI STUDY CENTRE — ADSTERRA ADS
   Notes pages: responsive ad placements
   Other pages: existing placement pattern retained
========================================================= */

(function () {
  "use strict";

  if (window.__itiAdsLoaded) return;
  window.__itiAdsLoaded = true;

  var NATIVE_KEY = "e8f0c51200fde95d17b1dd0e15b49280";

  var ADS = {
    banner300: "bcfe26bbe729db453c876e14b6385055",
    banner320: "b0770bb4e968a8854041c665c015cbde",
    banner728: "26854335c81b4dee2eacae4d2dbe8d74",
    banner468: "582732cf4b48898b0b8d9f51f5acb3aa"
  };

  /* ---------- Common Ad Container ---------- */

  function createAdShell(className, width, height) {
    var box = document.createElement("div");

    box.className = "iti-ad-slot " + className;
    box.setAttribute("aria-label", "Advertisement");

    box.style.cssText =
      "display:flex;" +
      "justify-content:center;" +
      "align-items:center;" +
      "width:100%;" +
      "max-width:" + width + "px;" +
      "min-height:" + height + "px;" +
      "margin:24px auto;" +
      "padding:0;" +
      "clear:both;" +
      "box-sizing:border-box;" +
      "text-align:center;" +
      "overflow:hidden;";

    return box;
  }

  /* ---------- Native Ad ---------- */

  function createNativeAd() {
    var box = createAdShell("iti-native-ad", 600, 250);

    var container = document.createElement("div");
    container.id = "container-" + NATIVE_KEY;
    container.style.cssText =
      "width:100%;max-width:600px;margin:0 auto;text-align:center;";

    // IMPORTANT: Container must exist before Native script is loaded.
    box.appendChild(container);

    var script = document.createElement("script");
    script.async = true;
    script.setAttribute("data-cfasync", "false");
    script.src = "https://bauval.org/21/" + NATIVE_KEY;

    box.appendChild(script);

    return box;
  }

  /* ---------- Banner Ad through ad-frame.html ---------- */

  function createBannerAd(key, width, height) {
    var box = createAdShell(
      "iti-banner-ad iti-banner-" + width + "x" + height,
      width,
      height
    );

    var frame = document.createElement("iframe");

    frame.title = "Advertisement";
    frame.loading = "lazy";
    frame.scrolling = "no";
    frame.setAttribute("frameborder", "0");
    frame.setAttribute("aria-label", "Advertisement");

    frame.style.cssText =
      "display:block;" +
      "border:0;" +
      "margin:0 auto;" +
      "padding:0;" +
      "width:" + width + "px;" +
      "max-width:100%;" +
      "height:" + height + "px;" +
      "overflow:hidden;";

    // Let the browser load the frame document before Adsterra executes.
    var params = new URLSearchParams({
      key: key,
      w: String(width),
      h: String(height)
    });

    frame.src = "/ad-frame.html?" + params.toString();

    box.appendChild(frame);

    return box;
  }

  /* ---------- Insert Ad After an Element ---------- */

  function insertAfter(reference, newElement) {
    if (!reference || !reference.parentNode) return false;

    reference.parentNode.insertBefore(
      newElement,
      reference.nextSibling
    );

    return true;
  }

  /* ---------- Find Notes Table of Contents ---------- */

  function getNotesTOC() {
    return document.querySelector(
      ".toc-card, #toc, #topics, #table-of-contents, " +
      ".table-of-contents, [aria-label='Table of contents']"
    );
  }

  /* ---------- Find Notes Content Sections ---------- */

  function getNotesSections() {
    var selectors = [
      "main.module-content > section.content-card",
      "main.module-content > section",
      "main article section.content-card",
      "main section[data-content]",
      "main .content-card",
      ".content-section",
      ".module-grid > .module-card",
      ".module-grid > article",
      ".grid > .module-card",
      ".grid > article.module-card",
      ".question-card"
    ];

    var result = [];

    selectors.forEach(function (selector) {
      document.querySelectorAll(selector).forEach(function (element) {

        if (result.indexOf(element) !== -1) return;

        // Do not place ads inside TOC, navigation or related links.
        if (
          element.closest(
            ".toc-card, #toc, #topics, .table-of-contents, " +
            ".related-content, .next-module, .module-navigation"
          )
        ) return;

        result.push(element);
      });
    });

    // Keep elements in their actual document order.
    result.sort(function (a, b) {
      if (a === b) return 0;

      var position = a.compareDocumentPosition(b);

      return position & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1;
    });

    return result;
  }

  /* ---------- Notes Page Ad Placement ---------- */

  function loadNotesAds() {
    var toc = getNotesTOC();
    var sections = getNotesSections();

    if (!sections.length) {
      console.warn("ITI Ads: No suitable Notes content sections found.");
      return;
    }

    // First ad: Native immediately after the TOC.
    if (toc) {
      insertAfter(toc, createNativeAd());
    } else {
      // Index pages without TOC: place Native before first content card.
      sections[0].parentNode.insertBefore(
        createNativeAd(),
        sections[0]
      );
    }

    var isMobile = window.matchMedia("(max-width: 767px)").matches;

    if (isMobile) {

      // MOBILE: Native + 300x250 + 320x50.
      var mobileAds = [
        {
          key: ADS.banner300,
          width: 300,
          height: 250,
          position: 0.38
        },
        {
          key: ADS.banner320,
          width: 320,
          height: 50,
          position: 0.72
        }
      ];

      mobileAds.forEach(function (ad) {
        var index = Math.min(
          sections.length - 1,
          Math.max(
            0,
            Math.floor((sections.length - 1) * ad.position)
          )
        );

        insertAfter(
          sections[index],
          createBannerAd(ad.key, ad.width, ad.height)
        );
      });

    } else {

      // DESKTOP: Native + all three suitable banner formats.
      var desktopAds = [
        {
          key: ADS.banner300,
          width: 300,
          height: 250,
          position: 0.22
        },
        {
          key: ADS.banner468,
          width: 468,
          height: 60,
          position: 0.48
        },
        {
          key: ADS.banner728,
          width: 728,
          height: 90,
          position: 0.74
        }
      ];

      desktopAds.forEach(function (ad) {
        var index = Math.min(
          sections.length - 1,
          Math.max(
            0,
            Math.floor((sections.length - 1) * ad.position)
          )
        );

        insertAfter(
          sections[index],
          createBannerAd(ad.key, ad.width, ad.height)
        );
      });
    }

    console.log(
      "ITI Notes Ads initialized:",
      isMobile ? "Mobile layout" : "Desktop layout"
    );
  }

  /* ---------- Other Pages / Existing Placement Pattern ---------- */

  function loadOtherPageAds() {
    var contentArea =
      document.querySelector("main") ||
      document.querySelector("article") ||
      document.querySelector(".content") ||
      document.body;

    var elements = contentArea.querySelectorAll("p, h2, h3, ul, table");

    if (elements.length < 6) {
      var nativeAd = createNativeAd();

      if (contentArea.firstChild) {
        contentArea.insertBefore(nativeAd, contentArea.firstChild);
      } else {
        contentArea.appendChild(nativeAd);
      }

      return;
    }

    if (elements.length > 1) {
      insertAfter(elements[0], createNativeAd());
    }

    if (elements.length > 5) {
      insertAfter(
        elements[4],
        createBannerAd(ADS.banner300, 300, 250)
      );
    }

    if (elements.length > 9) {
      insertAfter(
        elements[8],
        createBannerAd(ADS.banner468, 468, 60)
      );
    }

    if (elements.length > 13 && window.innerWidth <= 768) {
      insertAfter(
        elements[12],
        createBannerAd(ADS.banner320, 320, 50)
      );
    }

    if (elements.length > 17 && window.innerWidth > 768) {
      insertAfter(
        elements[16],
        createBannerAd(ADS.banner728, 728, 90)
      );
    }
  }

  /* ---------- Start ---------- */

  function runAds() {
    var path = window.location.pathname.toLowerCase();

    if (path.indexOf("/notes/") === 0) {
      loadNotesAds();
    } else {
      loadOtherPageAds();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runAds, {
      once: true
    });
  } else {
    runAds();
  }

})();

