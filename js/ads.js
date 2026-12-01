// ads.js - ITI Study Centre (Multi-Ad Setup)

(function() {
    function loadAds() {
        
        // ==========================================
        // 1. ऐड्स बनाने के फंक्शन्स
        // ==========================================
        
        function createNativeAd() {
            const adDiv = document.createElement("div");
            adDiv.style.margin = "20px auto";
            adDiv.style.textAlign = "center";
            adDiv.style.overflow = "hidden";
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

        function create300x250Ad() {
            const adDiv = document.createElement("div");
            adDiv.style.margin = "20px auto";
            adDiv.style.textAlign = "center";
            adDiv.style.minHeight = "250px";
            const scriptConfig = document.createElement("script");
            scriptConfig.innerHTML = `atOptions = {'key' : 'bcfe26bbe729db453c876e14b6385055','format' : 'iframe','height' : 250,'width' : 300,'params' : {}};`;
            const scriptLoader = document.createElement("script");
            scriptLoader.setAttribute("data-cfasync", "false");
            scriptLoader.src = "https://bauval.org/22/bcfe26bbe729db453c876e14b6385055";
            adDiv.appendChild(scriptConfig);
            adDiv.appendChild(scriptLoader);
            return adDiv;
        }

        function create320x50Ad() {
            const adDiv = document.createElement("div");
            adDiv.style.margin = "20px auto";
            adDiv.style.textAlign = "center";
            const scriptConfig = document.createElement("script");
            scriptConfig.innerHTML = `atOptions = {'key' : 'b0770bb4e968a8854041c665c015cbde','format' : 'iframe','height' : 50,'width' : 320,'params' : {}};`;
            const scriptLoader = document.createElement("script");
            scriptLoader.setAttribute("data-cfasync", "false");
            scriptLoader.src = "https://bauval.org/22/b0770bb4e968a8854041c665c015cbde";
            adDiv.appendChild(scriptConfig);
            adDiv.appendChild(scriptLoader);
            return adDiv;
        }

        function create728x90Ad() {
            const adDiv = document.createElement("div");
            adDiv.style.margin = "20px auto";
            adDiv.style.textAlign = "center";
            adDiv.style.overflow = "hidden"; // मोबाइल पर बाहर न निकले
            const scriptConfig = document.createElement("script");
            scriptConfig.innerHTML = `atOptions = {'key' : '26854335c81b4dee2eacae4d2dbe8d74','format' : 'iframe','height' : 90,'width' : 728,'params' : {}};`;
            const scriptLoader = document.createElement("script");
            scriptLoader.setAttribute("data-cfasync", "false");
            scriptLoader.src = "https://bauval.org/22/26854335c81b4dee2eacae4d2dbe8d74";
            adDiv.appendChild(scriptConfig);
            adDiv.appendChild(scriptLoader);
            return adDiv;
        }

        // ==========================================
        // 2. ऐड लगाने का लॉजिक (कहाँ और कौन सा लगाना है)
        // ==========================================
        const contentArea = document.querySelector("main") || document.querySelector("article") || document.querySelector(".content") || document.body;
        const elements = contentArea.querySelectorAll("p, h2, h3, ul, table");

        // अगर पेज छोटा है (होम या रिजल्ट पेज)
        if (elements.length < 5) {
            contentArea.appendChild(createNativeAd());
            return;
        }

        // अगर पेज बड़ा है (नोट्स पेज) - 4 ऐड लगाएं

        // 1. पेज के शुरू में (2nd पैराग्राफ के बाद) -> Native
        if (elements.length > 2) {
            elements[1].parentNode.insertBefore(createNativeAd(), elements[1].nextSibling);
        }

        // 2. पेज के बीच में (6th पैराग्राफ के बाद) -> 300x250
        if (elements.length > 6) {
            elements[5].parentNode.insertBefore(create300x250Ad(), elements[5].nextSibling);
        }

        // 3. पेज के नीचे (10th पैराग्राफ के बाद) -> स्मार्ट बैनर (मोबाइल पर 320x50, डेस्कटॉप पर 728x90)
        if (elements.length > 10) {
            let bannerAd;
            if (window.innerWidth > 768) {
                bannerAd = create728x90Ad(); // डेस्कटॉप
            } else {
                bannerAd = create320x50Ad(); // मोबाइल
            }
            elements[9].parentNode.insertBefore(bannerAd, elements[9].nextSibling);
        }

        // 4. पेज के आखिर में (सबसे नीचे) -> स्मार्ट बैनर (मोबाइल पर 320x50, डेस्कटॉप पर 728x90)
        if (elements.length > 14) {
            let bottomAd;
            if (window.innerWidth > 768) {
                bottomAd = create728x90Ad(); 
            } else {
                bottomAd = create320x50Ad(); 
            }
            elements[13].parentNode.insertBefore(bottomAd, elements[13].nextSibling);
        }
    }

    // पेज लोड होने का इंतजार करें
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadAds);
    } else {
        loadAds();
    }
})();
