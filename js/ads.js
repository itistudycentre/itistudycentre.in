// ads.js - ITI Study Centre (sequential iframe ads + debug)

(function () {
    if (window.__itiAdsLoaded) return;
    window.__itiAdsLoaded = true;

    var STAGGER_MS = 1500;    // एक ऐड लोड होने के बाद अगले से पहले इंतज़ार
    var TIMEOUT_MS = 5000;    // किसी ऐड में देर हो तो आगे बढ़ जाएँ
    var queue = [];

    // 🟢 ऐड 1: Native Ad
    function createNativeAd() {
        var adDiv = document.createElement("div");
        adDiv.style.margin = "20px auto";
        adDiv.style.textAlign = "center";
        var innerDiv = document.createElement("div");
        innerDiv.id = "container-e8f0c51200fde95d17b1dd0e15b49280";
        var script = document.createElement("script");
        script.type = "text/javascript";
        script.async = true;
        script.setAttribute("data-cfasync", "false");
        script.src = "https://bauval.org/21/e8f0c51200fde95d17b1dd0e15b49280";
        adDiv.appendChild(innerDiv);
        adDiv.appendChild(script);
        return adDiv;
    }

    // 🟢 iframe ऐड: src बाद में queue से लगेगा
    function createIframeAd(key, w, h) {
        var wrap = document.createElement("div");
        wrap.style.cssText =
            "margin:20px auto;text-align:center;max-width:100%;overflow:hidden;min-height:" + h + "px;";

        var frame = document.createElement("iframe");
        frame.width = w;
        frame.height = h;
        frame.setAttribute("frameborder", "0");
        frame.setAttribute("scrolling", "no");
        frame.style.cssText = "border:0;max-width:100%;display:block;margin:0 auto;";

        wrap.appendChild(frame);
        queue.push({
            frame: frame,
            src: "/ad-frame.html?key=" + key + "&w=" + w + "&h=" + h
        });
        return wrap;
    }

    // queue को एक-एक करके चलाओ
    function runQueue() {
        if (!queue.length) {
            console.log("[ads] सारे ऐड लोड हो चुके");
            return;
        }
        var item = queue.shift();
        var done = false;

        function next() {
            if (done) return;
            done = true;
            setTimeout(runQueue, STAGGER_MS);
        }

        item.frame.addEventListener("load", next);
        setTimeout(next, TIMEOUT_MS);
        console.log("[ads] लोड हो रहा:", item.src);
        item.frame.src = item.src;
    }

    function create300x250Ad() { return createIframeAd("bcfe26bbe729db453c876e14b6385055", 300, 250); }
    function create320x50Ad()  { return createIframeAd("b0770bb4e968a8854041c665c015cbde", 320, 50); }
    function create728x90Ad()  { return createIframeAd("26854335c81b4dee2eacae4d2dbe8d74", 728, 90); }
    function create468x60Ad()  { return createIframeAd("582732cf4b48898b0b8d9f51f5acb3aa", 468, 60); }

    function loadAds() {
        var contentArea =
            document.querySelector("main") ||
            document.querySelector("article") ||
            document.querySelector(".content") ||
            document.body;

        var elements = contentArea.querySelectorAll("p, h2, h3, ul, table");
        var isDesktop = window.innerWidth > 768;

        console.log("[ads] content area:", contentArea.tagName, "| elements:", elements.length);

        if (elements.length < 5) {
            contentArea.appendChild(createNativeAd());
            console.log("[ads] कम elements, सिर्फ़ native ऐड लगा");
            return;
        }

        var placed = 0;

        if (elements.length > 2) {
            elements[1].parentNode.insertBefore(createNativeAd(), elements[1].nextSibling);
            placed++;
        }
        if (elements.length > 6) {
            elements[5].parentNode.insertBefore(create300x250Ad(), elements[5].nextSibling);
            placed++;
        }
        if (elements.length > 10) {
            var bannerAd = isDesktop ? create728x90Ad() : create320x50Ad();
            elements[9].parentNode.insertBefore(bannerAd, elements[9].nextSibling);
            placed++;
        }
        if (elements.length > 14) {
            elements[13].parentNode.insertBefore(create468x60Ad(), elements[13].nextSibling);
            placed++;
        }
        if (elements.length > 18) {
            var bottomAd = isDesktop ? create728x90Ad() : create320x50Ad();
            elements[17].parentNode.insertBefore(bottomAd, elements[17].nextSibling);
            placed++;
        }

        console.log("[ads] कुल जगहें भरी:", placed);
        runQueue();
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", loadAds);
    } else {
        loadAds();
    }
})();
