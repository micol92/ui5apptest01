sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheConversationList.iSeeThisPage();
            Then.onTheConversationList.onTable().iCheckColumns(4, {"userID":{"header":"userID"},"creation_time":{"header":"creation_time"},"last_update_time":{"header":"last_update_time"},"title":{"header":"title"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheConversationList.onFilterBar().iExecuteSearch();
            
            Then.onTheConversationList.onTable().iCheckRows();

            When.onTheConversationList.onTable().iPressRow(0);
            Then.onTheConversationObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});