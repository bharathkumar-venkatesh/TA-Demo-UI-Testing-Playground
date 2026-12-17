*** Settings ***
Documentation       Verifies that a button can be scrolled into view and clicked.

Resource            ../resources/common.resource
Library             pages.scrollbars_page.ScrollbarsPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Hidden Button Should Be Clickable After Scrolling
    Log Step    Open the Scrollbars page
    Open Page

    Log Step    Verify that the button is outside the visible area
    Hiding Button Should Be Out Of View

    Log Step    Scroll the button into view
    Scroll To Hiding Button

    Log Step    Verify that the button is inside the visible area
    Hiding Button Should Be In View

    Log Step    Click the button
    Click Hiding Button
