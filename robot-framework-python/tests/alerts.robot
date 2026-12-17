*** Settings ***
Documentation       Verifies alert, confirm and prompt dialogs.

Resource            ../resources/common.resource
Library             pages.alerts_page.AlertsPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Setup          Open Alerts
Test Teardown       Close Test


*** Test Cases ***
Alert Should Be Accepted
    Log Step    Click the Alert button
    Click Alert Button

    Log Step    Accept the alert and verify its message
    ${message}    Accept Dialog
    Should Contain    ${message}    Today is a working day.

Confirm Should Reply Yes When Accepted
    Log Step    Click the Confirm button
    Click Confirm Button

    Log Step    Choose OK and verify the confirm message
    ${question}    Accept Dialog
    Should Contain    ${question}    Do you agree?

    Log Step    Verify that the reply is "Yes"
    ${reply}    Accept Dialog
    Should Be Equal    ${reply}    Yes

Confirm Should Reply No When Dismissed
    Log Step    Click the Confirm button
    Click Confirm Button

    Log Step    Choose Cancel
    Dismiss Dialog

    Log Step    Verify that the reply is "No"
    ${reply}    Accept Dialog
    Should Be Equal    ${reply}    No

Prompt Should Return The Entered Value
    Log Step    Click the Prompt button
    Click Prompt Button

    Log Step    Enter "dogs" into the prompt
    Enter Text Into Prompt    dogs

    Log Step    Choose OK and verify the prompt message
    ${question}    Accept Dialog
    Should Contain    ${question}    Enter your value:

    Log Step    Verify that the reply contains "dogs"
    ${reply}    Accept Dialog
    Should Be Equal    ${reply}    User value: dogs

Prompt Should Return No Answer When Dismissed
    Log Step    Click the Prompt button
    Click Prompt Button

    Log Step    Choose Cancel
    Dismiss Dialog

    Log Step    Verify that the reply is "no answer"
    ${reply}    Accept Dialog
    Should Be Equal    ${reply}    User value: no answer


*** Keywords ***
Open Alerts
    Log Step    Open the Alerts page
    Open Page
