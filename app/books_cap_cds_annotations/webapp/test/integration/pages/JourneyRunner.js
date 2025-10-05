sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"bookscapcdsannotations/test/integration/pages/BookSetsList",
	"bookscapcdsannotations/test/integration/pages/BookSetsObjectPage"
], function (JourneyRunner, BookSetsList, BookSetsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('bookscapcdsannotations') + '/test/flp.html#app-preview',
        pages: {
			onTheBookSetsList: BookSetsList,
			onTheBookSetsObjectPage: BookSetsObjectPage
        },
        async: true
    });

    return runner;
});

