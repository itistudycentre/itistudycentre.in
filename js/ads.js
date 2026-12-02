// ads.js - ITI Study Centre (auto content detection + sequential iframe ads)

(function () {
    if (window.__itiAdsLoaded) return;
    window.__itiAdsLoaded = true;

    var STAGGER_MS = 1500;   // एक ऐड के बाद अगले से पहले इंतज़ार
    var TIMEOUT_MS = 5000;   // देर होने पर आगे बढ़ जाएँ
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

    // 🟢 iframe ऐड (src बाद में queue से लगता है)
    function createIframeAd(key, w, h) {
        var wrap = document.createElement("div");
        wrap.className = "iti-ad";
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

    // header, footer, nav, comments वगैरह के अंदर के elements गिनती से बाहर
    var SKIP = "header, footer, nav, aside, form, #header-container, .iti-ad, " +
               "[id*='comment'], [class*='comment'], [id*='footer'], [class*='footer'], " +
               "[class*='related'], [class*='credit'], li, td, th, blockquote, button";

    function getBlocks() {
        var all = document.body.querySelectorAll("p, h2, h3, h4, ul, ol, table");
        var out = [];
        for (var i = 0; i < all.length; i++) {
            var el = all[i];
            if (el.closest(SKIP)) continue;               // इन जगहों के अंदर वाले छोड़ो
            if (el.parentElement && el.parentElement.closest("p, ul, ol, table")) continue; // nested छोड़ो
            if (el.offsetHeight === 0) continue;          // छिपे हुए छोड़ो
            out.push(el);
        }
        return out;
    }

    function place(el, adNode) {
        el.parentNode.insertBefore(adNode, el.nextSibling);
    }

    function loadAds() {
        var blocks = getBlocks();
        var n = blocks.length;
        var isDesktop = window.innerWidth > 768;

        console.log("[ads] content blocks:", n);

        if (n < 5) {
            var host = document.querySelector("main") || document.querySelector("article") ||
                       document.querySelector(".content") || document.body;
            host.appendChild(createNativeAd());
            console.log("[ads] कम content, सिर्फ़ native ऐड लगा");
            return;
        }

        // (पेज में कितना नीचे, कौन-सा ऐड)
        var slots = [
            { at: 0.10, make: createNativeAd },
            { at: 0.30, make: create300x250Ad },
            { at: 0.50, make: function () { return isDesktop ? create728x90Ad() : create320x50Ad(); } },
            { at: 0.70, make: function () { return window.innerWidth >= 500 ? create468x60Ad() : create320x50Ad(); } },
            { at: 0.90, make: function () { return isDesktop ? create728x90Ad() : create320x50Ad(); } }
        ];

        var lastIdx = -3;
        var placed = 0;
        // नीचे से ऊपर लगाओ ताकि index न खिसकें
        var plan = [];
        slots.forEach(function (s) {
            var idx = Math.min(n - 1, Math.max(1, Math.floor(n * s.at)));
            if (idx >= lastIdx + 2) {
                plan.push({ idx: idx, make: s.make });
                lastIdx = idx;
            }
        });

        plan.forEach(function (p) {
            place(blocks[p.idx], p.make());
            placed++;
        });

        console.log("[ads] कुल जगहें भरी:", placed);
        runQueue();
    }

    // branding.js आदि के DOM बदलने के बाद चलाओ
    function start() { setTimeout(loadAds, 800); }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", start);
    } else {
        start();
    }
})();
