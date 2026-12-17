*** Settings ***
Documentation       Verifies the different ways in which a button can be hidden.

Resource            ../resources/common.resource
Library             pages.visibility_page.VisibilityPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Every Button Should Be Hidden After Clicking Hide
    Log Step    Open the Visibility page
    Open Page

    Log Step    Verify that all buttons are visible
    All Buttons Should Be Visible

    Log Step    Click the Hide button
    Click Hide Button

    Log Step    Verify that the Removed button no longer exists
    Removed Button Should Not Exist

    Log Step    Verify that the Zero Width button has no width
    Zero Width Button Should Have No Width

    Log Step    Verify that the Overlapped button is covered by another element
    Overlapped Button Should Be Covered

    Log Step    Verify that the Opacity 0 button is transparent
    Transparent Button Should Have No Opacity

    Log Step    Verify that the Visibility Hidden button is hidden
    Invisible Button Should Be Hidden

    Log Step    Verify that the Display None button is hidden
    Not Displayed Button Should Be Hidden

    Log Step    Verify that the Offscreen button is outside the visible area
    Offscreen Button Should Be Out Of View
