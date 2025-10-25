sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/logaligroup/booksflexibleprogrammingmodel/test/integration/pages/BookSetsMain"
], function (JourneyRunner, BookSetsMain) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/logaligroup/booksflexibleprogrammingmodel') + '/test/flp.html#app-preview',
        pages: {
			onTheBookSetsMain: BookSetsMain
        },
        async: true
    });

    return runner;
});

