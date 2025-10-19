sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/logaligroup/booksxmlcdsannotations/test/integration/pages/BookSetsList",
	"com/logaligroup/booksxmlcdsannotations/test/integration/pages/BookSetsObjectPage"
], function (JourneyRunner, BookSetsList, BookSetsObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/logaligroup/booksxmlcdsannotations') + '/test/flp.html#app-preview',
        pages: {
			onTheBookSetsList: BookSetsList,
			onTheBookSetsObjectPage: BookSetsObjectPage
        },
        async: true
    });

    return runner;
});

