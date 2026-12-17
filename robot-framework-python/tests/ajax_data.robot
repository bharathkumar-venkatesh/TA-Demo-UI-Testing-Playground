*** Settings ***
Documentation       Verifies that a test can wait for data loaded by an AJAX request.

Resource            ../resources/common.resource
Library             pages.ajax_data_page.AjaxDataPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Label Should Appear After The Ajax Request Completes
    Log Step    Open the AJAX Data page
    Open Page

    Log Step    Click the button that sends the AJAX request
    Click Ajax Button

    Log Step    Verify that the loading spinner is displayed
    Spinner Should Be Visible

    Log Step    Wait up to 30 seconds for the label and verify its text
    Wait For Loaded Label    Data loaded with AJAX get request.    timeout=30

    Log Step    Click the label
    Click Loaded Label

    Log Step    Verify that the loading spinner is hidden
    Spinner Should Be Hidden
