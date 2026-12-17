*** Settings ***
Documentation       Verifies the login form, whose inputs have generated ids.

Resource            ../resources/common.resource
Library             pages.sample_app_page.SampleAppPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Setup          Open Sample App
Test Teardown       Close Test


*** Variables ***
${USER_NAME}            TestUser
${VALID_PASSWORD}       pwd


*** Test Cases ***
User Should Be Able To Log In And Log Out
    Log Step    Log in with a valid user name and password
    Log In    ${USER_NAME}    ${VALID_PASSWORD}

    Log Step    Verify that the welcome message is displayed
    Login Status Should Be    Welcome, ${USER_NAME}!

    Log Step    Click the Log Out button
    Log Out

    Log Step    Verify that the user is logged out
    Login Status Should Be    User logged out.

Login Should Fail With A Wrong Password
    Login Should Fail    ${USER_NAME}    wrong

Login Should Fail Without A User Name
    Login Should Fail    ${EMPTY}    ${VALID_PASSWORD}

Login Should Fail Without A Password
    Login Should Fail    ${USER_NAME}    ${EMPTY}


*** Keywords ***
Open Sample App
    Log Step    Open the Sample App page
    Open Page

Login Should Fail
    [Arguments]    ${user_name}    ${password}
    Log Step    Log in with user name "${user_name}" and password "${password}"
    Log In    ${user_name}    ${password}

    Log Step    Verify that the error message is displayed
    Login Status Should Be    Invalid username/password
