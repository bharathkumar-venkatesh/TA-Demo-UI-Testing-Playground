*** Settings ***
Documentation       Verifies a button that reacts to mouse clicks only.

Resource            ../resources/common.resource
Library             pages.click_page.ClickPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Setup          Open Click
Test Teardown       Close Test


*** Test Cases ***
Button Should Turn Green After A Mouse Click
    Log Step    Click the button with the mouse
    Click Button With Mouse

    Log Step    Verify that the button is green
    Button Should Be Green

Button Should Ignore A Dom Click Event
    Log Step    Click the button with a DOM event
    Click Button With Dom Event

    Log Step    Verify that the button is still blue
    Button Should Be Blue


*** Keywords ***
Open Click
    Log Step    Open the Click page
    Open Page
