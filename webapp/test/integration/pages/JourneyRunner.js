sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ui5apptest01/test/integration/pages/ConversationList",
	"ui5apptest01/test/integration/pages/ConversationObjectPage"
], function (JourneyRunner, ConversationList, ConversationObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ui5apptest01') + '/test/flp.html#app-preview',
        pages: {
			onTheConversationList: ConversationList,
			onTheConversationObjectPage: ConversationObjectPage
        },
        async: true
    });

    return runner;
});

