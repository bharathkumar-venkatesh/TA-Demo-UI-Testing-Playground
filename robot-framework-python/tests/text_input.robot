*** Settings ***
Documentation       Verifies that text typed with the keyboard is accepted.

Resource            ../resources/common.resource
Library             pages.text_input_page.TextInputPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Button Name Should Change To The Entered Text
    VAR    ${new_name}    Renamed Button

    Log Step    Open the Text Input page
    Open Page

    Log Step    Type "${new_name}" into the input field
    Enter Button Name    ${new_name}

    Log Step    Click the button to apply the new name
    Click Updating Button

    Log Step    Verify that the button is named "${new_name}"
    Button Name Should Be    ${new_name}
