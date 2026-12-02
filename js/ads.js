// ads.js - ITI Study Centre (Final Version with Top Ad on Index)

(function() {
    
    // 1. बैनर ऐड्स के लिए फंक्शन (Iframe का उपयोग ताकि सभी ऐड एक साथ चलें)
    function createBannerAd(key, width, height) {
        const adContainer = document.createElement("div");
        adContainer.style.margin = "20px auto";
        adContainer.style.textAlign = "center";
        adContainer.style.width = "100%";
        adContainer.style.maxWidth = width + "px";
        adContainer.style.minHeight = height + "px";
        adContainer.style.overflow = "hidden";

        const iframe = document.createElement("iframe");
        iframe.style.border = "none";
        iframe.style.width = "100%";
        iframe.style.height = height + "px";
        iframe.style.overflow = "hidden";
        iframe.scrolling = "no";
        adContainer.appendChild(iframe);

        const iframeDoc = iframe.contentWindow.document;
        iframeDoc.open();
        iframeDoc.write(`
            <!DOCTYPE html>
            <html>
            <head><style>body { margin: 0; padding: 0; display: flex; justify-content: center; align-items: center; overflow: hidden; }</style></head>
            <body>
                <script type="text/javascript">
                    atOptions = { 'key' : '${key}', 'format' : 'iframe', 'height' : ${height}, 'width' : ${width}, 'params' : {} };
                </script>
                <script type="text/javascript" data-cfasync="false" src="https://bauval.org/22/${key}"></script>
            </body>
            </html>
        `);
        iframeDoc.close();
        return adContainer;
    }

    // 2. Native ऐड के लिए फंक्शन
    function createNativeAd() {
        const adDiv = document.createElement("div");
        adDiv.style.margin = "20px auto";
        adDiv.style.textAlign = "center";
        adDiv.style.width = "100%";
        adDiv.style.overflow = "hidden";
        adDiv.style.minHeight = "250px"; // ताकि लोड होने तक पेज न हिले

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

    // 3. मुख्य लॉजिक (कहाँ कौन सा ऐड लगाना है)
    function loadAds() {
        // पेज का मुख्य कंटेंट ढूंढें
        const contentArea = document.querySelector("main") || document.querySelector("article") || document.querySelector(".content") || document.body;
        const elements = contentArea.querySelectorAll("p, h2, h3, ul, table");

        // ==========================================
        // होम पेज / छोटे पेजों के लिए (ऐड सबसे ऊपर)
        // ==========================================
        if (elements.length < 6) {
            const topAd = createNativeAd();
            // कंटेंट के सबसे पहले एलिमेंट से पहले ऐड डालें
            if (contentArea.firstChild) {
                contentArea.insertBefore(topAd, contentArea.firstChild);
            } else {
                contentArea.appendChild(topAd);
            }
            return;
        }

        // ==========================================
        // नोट्स पेजों के लिए (5 ऐड बीच-बीच में)
        // ==========================================

        // ऐड 1: पेज के शुरू में (1st पैराग्राफ के बाद) -> Native
        if (elements.length > 1) {
            elements[0].parentNode.insertBefore(createNativeAd(), elements[0].nextSibling);
        }

        // ऐड 2: बीच में (5th पैराग्राफ के बाद) -> 300x250
        if (elements.length > 5) {
            elements[4].parentNode.insertBefore(createBannerAd('bcfe26bbe729db453c876e14b6385055', 300, 250), elements[4].nextSibling);
        }

        // ऐड 3: नीचे (9th पैराग्राफ के बाद) -> 468x60
        if (elements.length > 9) {
            elements[8].parentNode.insertBefore(createBannerAd('582732cf4b48898b0b8d9f51f5acb3aa', 468, 60), elements[8].nextSibling);
        }

        // ऐड 4: 13th पैराग्राफ के बाद -> 320x50 (सिर्फ मोबाइल के लिए)
        if (elements.length > 13 && window.innerWidth <= 768) {
            elements[12].parentNode.insertBefore(createBannerAd('b0770bb4e968a8854041c665c015cbde', 320, 50), elements[12].nextSibling);
        }

        // ऐड 5: 17th पैराग्राफ के बाद -> 728x90 (सिर्फ लैपटॉप/डेस्कटॉप के लिए)
        if (elements.length > 17 && window.innerWidth > 768) {
            elements[16].parentNode.insertBefore(createBannerAd('26854335c81b4dee2eacae4d2dbe8d74', 728, 90), elements[16].nextSibling);
        }
    }

    // पेज लोड होने का इंतजार करें
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadAds);
    } else {
        loadAds();
    }
})();
