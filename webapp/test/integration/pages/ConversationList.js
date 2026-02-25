sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'ui5apptest01',
            componentId: 'ConversationList',
            contextPath: '/Conversation'
        },
        CustomPageDefinitions
    );
});