
    (function() {
      var cdnOrigin = "https://cdn.shopify.com";
      var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills-legacy.DgHYkVzi.js","/cdn/shopifycloud/checkout-web/assets/c1/app-legacy.Cotmjsqm.js","/cdn/shopifycloud/checkout-web/assets/c1/locale-en-legacy.Dko4lozy.js","/cdn/shopifycloud/checkout-web/assets/c1/page-Information-legacy.Cb_O-9dy.js","/cdn/shopifycloud/checkout-web/assets/c1/MarketsProDisclaimer-legacy.CmrGBbUg.js","/cdn/shopifycloud/checkout-web/assets/c1/ButtonWithRegisterWebPixel-legacy.lCiDDeET.js","/cdn/shopifycloud/checkout-web/assets/c1/OffsitePaymentFailed-legacy.Cah31Vfn.js","/cdn/shopifycloud/checkout-web/assets/c1/DeliveryMethodSelectorSection-legacy.DdTD7NR1.js","/cdn/shopifycloud/checkout-web/assets/c1/useEditorShopPayNavigation-legacy.B7-kcZf3.js","/cdn/shopifycloud/checkout-web/assets/c1/VaultedPayment-legacy.BnSQ5Bpe.js"];
      var styles = [];
      var fontPreconnectUrls = ["https://fonts.shopifycdn.com"];
      var fontPrefetchUrls = ["https://fonts.shopifycdn.com/outfit/outfit_n4.387c2e2715c484a1f1075eb90d64808f1b37ac58.woff2?h1=dHdlYWstYS1ib3dsLm15c2hvcGlmeS5jb20&hmac=6130a62873f5f07af7994332ac687c875ea09ff754f7901cbb9cdf1fd9a13ed4","https://fonts.shopifycdn.com/outfit/outfit_n7.bfc2ca767cd7c6962e82c320123933a7812146d6.woff2?h1=dHdlYWstYS1ib3dsLm15c2hvcGlmeS5jb20&hmac=08b37ecdb9f0aa5b162107b8d71769913a4d2eb25bc5067450068bee9bb339af"];
      var imgPrefetchUrls = [];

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
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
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
  