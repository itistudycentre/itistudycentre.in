// ads.js - ITI Study Centre (separate-page iframe ads)

(function () {
    if (window.__itiAdsLoaded) return;   // दोबारा चलने से रोकता है
    window.__itiAdsLoaded = true;

    function loadAds() {

        // 🟢 ऐड 1: Native Ad
        function createNativeAd() {
            const adDiv = document.createElement("div");
            adDiv.style.margin = "20px auto";
            adDiv.style.textAlign = "center";
            const innerDiv = document.createElement("div");
            innerDiv.id = "container-e8f0c51200fde95d17b1dd0e15b49280";
            const script = document.createElement("script");
            script.type = "text/javascript";
            script.async = true;
            script.setAttribute("data-cfasync", "false");
            script.src = "https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280";
            adDiv.appendChild(innerDiv);
            adDiv.appendChild(script);
            return adDiv;
        }

        // 🟢 iframe ऐड: हर ऐड अपने अलग पेज (ad-frame.html) में लोड होता है
        function createIframeAd(key, w, h) {
            const wrap = document.createElement("div");
            wrap.style.cssText =
                "margin:20px auto;text-align:center;max-width:100%;overflow:hidden;min-height:" + h + "px;";

            const frame = document.createElement("iframe");
            frame.width = w;
            frame.height = h;
            frame.setAttribute("frameborder", "0");
            frame.setAttribute("scrolling", "no");
            frame.setAttribute("loading", "lazy");
            frame.style.cssText = "border:0;max-width:100%;display:block;margin:0 auto;";
            frame.src = "/ad-frame.html?key=" + key + "&w=" + w + "&h=" + h;

            wrap.appendChild(frame);
            return wrap;
        }

        function create300x250Ad() { return createIframeAd("bcfe26bbe729db453c876e14b6385055", 300, 250); }
        function create320x50Ad()  { return createIframeAd("b0770bb4e968a8854041c665c015cbde", 320, 50); }
        function create728x90Ad()  { return createIframeAd("26854335c81b4dee2eacae4d2dbe8d74", 728, 90); }
        function create468x60Ad()  { return createIframeAd("582732cf4b48898b0b8d9f51f5acb3aa", 468, 60); }

        // ==========================================
        // ऐड लगाने का लॉजिक (5 ऐड्स की स्ट्रैटेजी)
        // ==========================================
        const contentArea =
            document.querySelector("main") ||
            document.querySelector("article") ||
            document.querySelector(".content") ||
            document.body;

        const elements = contentArea.querySelectorAll("p, h2, h3, ul, table");
        const isDesktop = window.innerWidth > 768;

        if (elements.length < 5) {
            contentArea.appendChild(createNativeAd());
            return;
        }

        // Ad 1 - Native
        if (elements.length > 2) {
            elements[1].parentNode.insertBefore(createNativeAd(), elements[1].nextSibling);
        }

        // Ad 2 - 300x250
        if (elements.length > 6) {
            elements[5].parentNode.insertBefore(create300x250Ad(), elements[5].nextSibling);
        }

        // Ad 3 - Banner
        if (elements.length > 10) {
            const bannerAd = isDesktop ? create728x90Ad() : create320x50Ad();
            elements[9].parentNode.insertBefore(bannerAd, elements[9].nextSibling);
        }

        // Ad 4 - 468x60
        if (elements.length > 14) {
            elements[13].parentNode.insertBefore(create468x60Ad(), elements[13].nextSibling);
        }

        // Ad 5 - Bottom Banner
        if (elements.length > 18) {
            const bottomAd = isDesktop ? create728x90Ad() : create320x50Ad();
            elements[17].parentNode.insertBefore(bottomAd, elements[17].nextSibling);
        }
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", loadAds);
    } else {
        loadAds();
    }
})();

    
