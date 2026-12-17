*** Settings ***
Documentation       Verifies a text that is surrounded by extra whitespace in the markup.

Resource            ../resources/common.resource
Library             pages.verify_text_page.VerifyTextPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Welcome Text Should Be Found Despite Extra Whitespace
    Log Step    Open the Verify Text page
    Open Page

    Log Step    Verify that the text "Welcome UserName!" is displayed
    Text Should Be Displayed    Welcome UserName!
