*** Settings ***
Documentation       Verifies that a test can wait for an input to become enabled.

Resource            ../resources/common.resource
Library             pages.disabled_input_page.DisabledInputPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Text Should Be Entered Once The Input Is Enabled
    VAR    ${text}    New Value

    Log Step    Open the Disabled Input page
    Open Page

    Log Step    Click the button that enables the input after 5 seconds
    Click Enable Button

    Log Step    Verify that the input is disabled
    Input Should Be Disabled

    Log Step    Wait for the input to become enabled
    Wait Until Input Is Enabled

    Log Step    Enter "${text}" into the input
    Enter Text    ${text}

    Log Step    Verify that the status shows the new value
    Input Status Should Be    Value changed to: ${text}
