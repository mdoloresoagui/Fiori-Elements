sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"productsapp/test/integration/pages/ProductsMain"
], function (JourneyRunner, ProductsMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('productsapp') + '/test/flp.html#app-preview',
        pages: {
			onTheProductsMain: ProductsMain
        },
        async: true
    });

    return runner;
});

