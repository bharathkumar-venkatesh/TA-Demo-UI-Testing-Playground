*** Settings ***
Documentation       Verifies a button whose text contains a non-breaking space.

Resource            ../resources/common.resource
Library             pages.non_breaking_space_page.NonBreakingSpacePage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Button Should Be Found Only With A Non Breaking Space
    Log Step    Open the Non-Breaking Space page
    Open Page

    Log Step    Verify that a regular space in the XPath does not find the button
    Button Should Not Be Found With Regular Space

    Log Step    Click the button using a non-breaking space in the XPath
    Click Button With Non Breaking Space
