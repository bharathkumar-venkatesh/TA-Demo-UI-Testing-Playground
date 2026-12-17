*** Settings ***
Documentation       Verifies that a button covered by another layer cannot be clicked.

Resource            ../resources/common.resource
Library             pages.hidden_layers_page.HiddenLayersPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Green Button Should Not Be Clickable Twice
    Log Step    Open the Hidden Layers page
    Open Page

    Log Step    Click the green button
    Click Green Button

    Log Step    Verify that a blue button now covers the green button
    Blue Button Should Be Visible

    Log Step    Verify that a second click on the green button is blocked
    Green Button Should Not Be Clickable
