*** Settings ***
Documentation       Verifies that every type of text input can be cleared.

Resource            ../resources/common.resource
Library             pages.clear_input_page.ClearInputPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Every Input Type Should Be Cleared
    Log Step    Open the Clear Input page
    Open Page

    Log Step    Verify that all 9 fields contain text
    Clear Status Should Be    Non-empty fields remaining: 9

    ${field_names}    Get Field Names
    FOR    ${field_name}    IN    @{field_names}
        Log Step    Clear the ${field_name} field
        Clear Field    ${field_name}
    END

    Log Step    Verify that all fields are empty
    Clear Status Should Be    All fields are cleared!
