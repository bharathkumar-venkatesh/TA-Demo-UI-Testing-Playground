*** Settings ***
Documentation       Verifies that a test can wait until an element is ready to be used.

Resource            ../resources/common.resource
Library             pages.auto_wait_page.AutoWaitPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Setup          Open Auto Wait
Test Teardown       Close Test


*** Test Cases ***
Button Should Be Clicked Once It Is Visible
    Element Should Be Clicked Once Ready    Button    Visible

Button Should Be Clicked Once It Is Enabled
    Element Should Be Clicked Once Ready    Button    Enabled

Button Should Be Clicked Once It Is On Top
    Element Should Be Clicked Once Ready    Button    On Top

Button Should Be Clicked Once It Has A Size
    Element Should Be Clicked Once Ready    Button    Non Zero Size

Label Should Be Clicked Once It Is Visible
    Element Should Be Clicked Once Ready    Label    Visible

Input Should Accept Text Once It Is Editable
    Element Should Accept Text Once Ready    Input    Editable

Textarea Should Accept Text Once It Is Enabled
    Element Should Accept Text Once Ready    Textarea    Enabled

Select Should Accept A Choice Once It Is Enabled
    Make Element Not Ready For 3 Seconds    Select    Enabled

    Log Step    Wait until the Select is ready
    Wait Until Target Is Ready

    Log Step    Choose "Item 2"
    Choose Target Option    Item 2

    Log Step    Verify that "Item 2" is chosen
    Chosen Target Option Should Be    Item 2


*** Keywords ***
Open Auto Wait
    Log Step    Open the Auto Wait page
    Open Page

Make Element Not Ready For 3 Seconds
    [Arguments]    ${element_type}    ${property}
    Log Step    Choose the ${element_type} element type
    Choose Element Type    ${element_type}

    Log Step    Turn off the "${property}" property
    Turn Off Property    ${property}

    Log Step    Apply the settings for 3 seconds
    Apply Settings For 3 Seconds

    Log Step    Verify that the ${element_type} is not ready
    Target Should Not Be Ready

Element Should Be Clicked Once Ready
    [Arguments]    ${element_type}    ${property}
    Make Element Not Ready For 3 Seconds    ${element_type}    ${property}

    Log Step    Wait until the ${element_type} is ready
    Wait Until Target Is Ready

    Log Step    Click the ${element_type}
    Click Target

    Log Step    Verify that the click was registered
    Target Status Should Be    Target clicked.

Element Should Accept Text Once Ready
    [Arguments]    ${element_type}    ${property}
    Make Element Not Ready For 3 Seconds    ${element_type}    ${property}

    Log Step    Wait until the ${element_type} is ready
    Wait Until Target Is Ready

    Log Step    Enter "Hello" into the ${element_type}
    Enter Text In Target    Hello

    Log Step    Verify that the text was registered
    Target Status Should Be    Text: Hello
