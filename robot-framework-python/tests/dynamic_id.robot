*** Settings ***
Documentation       Verifies that a button can be used although its id changes on every page load.

Resource            ../resources/common.resource
Library             pages.dynamic_id_page.DynamicIdPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Button Should Be Clickable After Its Id Changes
    Log Step    Open the Dynamic ID page
    Open Page

    Log Step    Read the current id of the button
    ${first_id}    Get Dynamic Button Id

    Log Step    Open the page again to generate a new id
    Open Page

    Log Step    Verify that the id of the button has changed
    ${second_id}    Get Dynamic Button Id
    Should Not Be Equal    ${first_id}    ${second_id}

    Log Step    Click the button using its text instead of its id
    Click Dynamic Button
