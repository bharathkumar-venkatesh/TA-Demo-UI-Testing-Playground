*** Settings ***
Documentation       Verifies links that are replaced when the mouse moves over them.

Resource            ../resources/common.resource
Library             pages.mouse_over_page.MouseOverPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Setup          Open Mouse Over
Test Teardown       Close Test


*** Test Cases ***
Click Me Link Should Count Two Clicks
    Log Step    Click the "Click me" link for the first time
    Click The Click Me Link

    Log Step    Click the "Click me" link for the second time
    Click The Click Me Link

    Log Step    Verify that 2 clicks were counted
    Click Me Count Should Be    2

Link Button Should Count Two Clicks
    Log Step    Click the "Link Button" link for the first time
    Click The Link Button

    Log Step    Click the "Link Button" link for the second time
    Click The Link Button

    Log Step    Verify that 2 clicks were counted
    Link Button Count Should Be    2


*** Keywords ***
Open Mouse Over
    Log Step    Open the Mouse Over page
    Open Page
