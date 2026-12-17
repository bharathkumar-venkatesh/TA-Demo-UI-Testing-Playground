*** Settings ***
Documentation       Verifies that a button can be found by one of its many classes.

Resource            ../resources/common.resource
Library             pages.class_attribute_page.ClassAttributePage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Primary Button Should Be Found By Its Class
    Log Step    Open the Class Attribute page
    Open Page

    Log Step    Click the blue primary button
    Click Primary Button

    Log Step    Accept the alert and verify its message
    ${message}    Accept Primary Button Alert
    Should Be Equal    ${message}    Primary button pressed
