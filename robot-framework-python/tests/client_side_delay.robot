*** Settings ***
Documentation       Verifies that a test can wait for data calculated in the browser.

Resource            ../resources/common.resource
Library             pages.client_side_delay_page.ClientSideDelayPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Label Should Appear After The Client Side Calculation
    Log Step    Open the Client Side Delay page
    Open Page

    Log Step    Click the button that starts the calculation
    Click Calculate Button

    Log Step    Verify that the loading spinner is displayed
    Spinner Should Be Visible

    Log Step    Wait up to 30 seconds for the label and verify its text
    Wait For Calculated Label    Data calculated on the client side.    timeout=30

    Log Step    Click the label
    Click Calculated Label

    Log Step    Verify that the loading spinner is hidden
    Spinner Should Be Hidden
