(function() {
    var cdnOrigin = "https://cdn.shopify.com";
    var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills.TiXrO7Ka.js", "/cdn/shopifycloud/checkout-web/assets/c1/app.Db_Dix6s.js", "/cdn/shopifycloud/checkout-web/assets/c1/en.09-FGzRM.js", "/cdn/shopifycloud/checkout-web/assets/c1/page-OnePage.CaxS1cRI.js", "/cdn/shopifycloud/checkout-web/assets/c1/DeliveryMethodSelectorSection.D6-Cq9EW.js", "/cdn/shopifycloud/checkout-web/assets/c1/useEditorShopPayNavigation.B983UCcQ.js", "/cdn/shopifycloud/checkout-web/assets/c1/VaultedPayment.BheimlRI.js", "/cdn/shopifycloud/checkout-web/assets/c1/LocalizationExtensionField.DlL7uQxj.js", "/cdn/shopifycloud/checkout-web/assets/c1/ShopPayOptInDisclaimer.BrPTDFk3.js", "/cdn/shopifycloud/checkout-web/assets/c1/SeparatePaymentsNotice.SyvtfRYd.js", "/cdn/shopifycloud/checkout-web/assets/c1/ShipmentBreakdown.CoKnDNGk.js", "/cdn/shopifycloud/checkout-web/assets/c1/MerchandiseModal.D9vUtG07.js", "/cdn/shopifycloud/checkout-web/assets/c1/StackedMerchandisePreview.Do5Wype7.js", "/cdn/shopifycloud/checkout-web/assets/c1/component-ShopPayVerificationSwitch.ClHgg9ow.js", "/cdn/shopifycloud/checkout-web/assets/c1/useSubscribeMessenger.Bkd0sb5T.js", "/cdn/shopifycloud/checkout-web/assets/c1/index.Th0YFdfW.js", "/cdn/shopifycloud/checkout-web/assets/c1/PayButtonSection.CFVmZXYx.js"];
    var styles = ["/cdn/shopifycloud/checkout-web/assets/c1/assets/app.DxIYCz1z.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/OnePage.PMX4OSBO.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/DeliveryMethodSelectorSection.BvrdqG-K.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/useEditorShopPayNavigation.CBpWLJzT.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/VaultedPayment.OxMVm7u-.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/StackedMerchandisePreview.CKAakmU8.css", "/cdn/shopifycloud/checkout-web/assets/c1/assets/ShopPayVerificationSwitch.DW7NMDXG.css"];
    var fontPreconnectUrls = ["https://fonts.shopifycdn.com"];
    var fontPrefetchUrls = ["https://fonts.shopifycdn.com/inter/inter_n4.b2a3f24c19b4de56e8871f609e73ca7f6d2e2bb9.woff2?h1=YXJjYWRlYmVsdHMuY29t&hmac=b49eedbad15b9289d395532cb37232c18e0a5d4128aaca4a48919cc163257500", "https://fonts.shopifycdn.com/inter/inter_n7.02711e6b374660cfc7915d1afc1c204e633421e4.woff2?h1=YXJjYWRlYmVsdHMuY29t&hmac=356bd3d207e2454efdcf2202c0d66a83e17a1c6ea0ef1a3acc99f2695c04be65", "https://fonts.shopifycdn.com/figtree/figtree_n4.3c0838aba1701047e60be6a99a1b0a40ce9b8419.woff2?h1=YXJjYWRlYmVsdHMuY29t&hmac=65d221a30f768a33b4fdc9b6753146e0743e57e39e982cb9d9516ebd9225ad40", "https://fonts.shopifycdn.com/figtree/figtree_n7.2fd9bfe01586148e644724096c9d75e8c7a90e55.woff2?h1=YXJjYWRlYmVsdHMuY29t&hmac=51e94e5cca9b82433a2581bdb18f3e3c6346ef60d8a76b41ff6c45f596cd008e"];
    var imgPrefetchUrls = ["https://cdn.shopify.com/s/files/1/0281/1170/0021/files/Arcade_Full_Logo_Black_400w_x320.png?v=1655999758"];

    function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
    }

    function preconnectAssets() {
        var resources = [cdnOrigin].concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
            var res = resources[index++];
            if (res) preconnect(res, next);
        })();
    }

    function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
            link.rel = 'prefetch';
            link.fetchPriority = 'low';
            link.as = as;
            if (as === 'font') link.type = 'font/woff2';
            link.href = url;
            link.crossOrigin = '';
            link.onload = link.onerror = callback;
            document.head.appendChild(link);
        } else {
            var xhr = new XMLHttpRequest();
            xhr.open('GET', url, true);
            xhr.onloadend = callback;
            xhr.send();
        }
    }

    function prefetchAssets() {
        var resources = [].concat(
            scripts.map(function(url) {
                return [url, 'script'];
            }),
            styles.map(function(url) {
                return [url, 'style'];
            }),
            fontPrefetchUrls.map(function(url) {
                return [url, 'font'];
            }),
            imgPrefetchUrls.map(function(url) {
                return [url, 'image'];
            })
        );
        var index = 0;

        function run() {
            var res = resources[index++];
            if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
    }

    function onLoaded() {
        try {
            if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
                preconnectAssets();
                prefetchAssets();
            }
        } catch (e) {}
    }

    if (document.readyState === 'complete') {
        onLoaded();
    } else {
        addEventListener('load', onLoaded);
    }
})();