*** Settings ***
Documentation       Verifies a GUID generator that is built inside a shadow DOM.

Resource            ../resources/common.resource
Library             pages.shadow_dom_page.ShadowDomPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Copied Guid Should Match The Generated Guid
    Log Step    Allow the page to use the clipboard
    Allow Clipboard Access

    Log Step    Open the Shadow DOM page
    Open Page

    Log Step    Click the generate button
    Click Generate Button

    Log Step    Verify that a GUID is generated
    ${guid}    Get Generated Guid
    Should Match Regexp    ${guid}    ^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$

    Log Step    Click the copy button
    Click Copy Button

    Log Step    Verify that the clipboard contains the generated GUID
    Clipboard Should Contain    ${guid}
