// ads.js - ITI Study Centre (Increased Ad Frequency)

(function() {
    function loadAds() {
        
        // --- 1. Adsterra Native Banner Code ---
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

        // --- 2. Adsterra Static Banner 300x250 Code ---
        function createStaticAd() {
            const adDiv = document.createElement("div");
            adDiv.style.margin = "20px auto";
            adDiv.style.textAlign = "center";
            adDiv.style.minHeight = "250px";
            adDiv.style.overflow = "hidden"; 

            const scriptConfig = document.createElement("script");
            scriptConfig.type = "text/javascript";
            scriptConfig.innerHTML = `
                atOptions = {
                    'key' : 'bcfe26bbe729db453c876e14b6385055',
                    'format' : 'iframe',
                    'height' : 250,
                    'width' : 300,
                    'params' : {}
                };
            `;

            const scriptLoader = document.createElement("script");
            scriptLoader.type = "text/javascript";
            scriptLoader.setAttribute("data-cfasync", "false");
            scriptLoader.src = "https://bauval.org/22/bcfe26bbe729db453c876e14b6385055";

            adDiv.appendChild(scriptConfig);
            adDiv.appendChild(scriptLoader);
            return adDiv;
        }

        // --- 3. ऐड लगाने का नया लॉजिक ---
        const contentArea = document.querySelector("main") || document.querySelector("article") || document.querySelector(".content") || document.body;
        const elements = contentArea.querySelectorAll("p, h2, h3, ul, table");

        // अगर पेज बहुत छोटा है (होम/रिजल्ट पेज)
        if (elements.length < 5) {
            contentArea.appendChild(createNativeAd());
            return;
        }

        // अगर पेज बड़ा है (नोट्स पेज)
        
        // 1. पेज के शुरू में ऐड (दूसरे पैराग्राफ के बाद)
        if (elements.length > 2) {
            let topAd = createNativeAd();
            elements[1].parentNode.insertBefore(topAd, elements[1].nextSibling);
        }

        // 2. पेज के बीच में ऐड (हर 3 पैराग्राफ के बाद)
        let adCount = 0;
        const maxMidAds = 3; // बीच में ज्यादा से ज्यादा 3 ऐड

        for (let i = 2; i < elements.length; i++) {
            // हर तीसरे एलिमेंट पर ऐड
            if ((i + 1) % 3 === 0 && adCount < maxMidAds) {
                let adNode;
                if (adCount % 2 === 0) {
                    adNode = createStaticAd(); // स्टैटिक 300x250
                } else {
                    adNode = createNativeAd(); // नेटिव
                }
                elements[i].parentNode.insertBefore(adNode, elements[i].nextSibling);
                adCount++;
            }
        }

        // 3. पेज के आखिर में ऐड (सबसे नीचे)
        contentArea.appendChild(createStaticAd());
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadAds);
    } else {
        loadAds();
    }
})();
