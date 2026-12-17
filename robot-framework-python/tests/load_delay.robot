*** Settings ***
Documentation       Verifies that a test can wait for a page that loads slowly.

Resource            ../resources/common.resource
Library             pages.home_page.HomePage    AS    HomePage
Library             pages.load_delay_page.LoadDelayPage    AS    LoadDelayPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Button Should Appear After The Delayed Page Loads
    Log Step    Open the Home page
    HomePage.Open Page

    Log Step    Click the Load Delay link
    Click Scenario Link    Load Delay

    Log Step    Wait for the slow page to load and show the button
    Wait For Delayed Button    timeout=30

    Log Step    Click the button
    Click Delayed Button
