*** Settings ***
Documentation       Verifies buttons that must be scrolled to or revealed before they can be clicked.

Resource            ../resources/common.resource
Library             pages.scroll_to_click_page.ScrollToClickPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Every Hidden Button Should Be Clicked
    Log Step    Open the Scroll to Click page
    Open Page

    Log Step    Scroll down the page and click Button 1
    Scroll Page And Click Button

    Log Step    Scroll inside the container and click Button 2
    Scroll Container And Click Button

    Log Step    Scroll both nested containers and click Button 3
    Scroll Nested Containers And Click Button

    Log Step    Verify that 3 of 4 buttons are clicked
    Click Progress Should Be    Buttons clicked: 3 / 4

    Log Step    Hover over the "Weekly status report" row to reveal the Flag button
    Hover Over Report Row

    Log Step    Click the Flag button
    Click Flag Button

    Log Step    Verify that all buttons are clicked
    Click Progress Should Be    All buttons clicked!
