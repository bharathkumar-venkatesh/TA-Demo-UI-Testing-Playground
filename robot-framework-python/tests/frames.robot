*** Settings ***
Documentation       Verifies identical buttons inside nested frames.

Resource            ../resources/common.resource
Library             pages.frames_page.FramesPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Setup          Open Frames
Test Teardown       Close Test


*** Test Cases ***
Buttons In The Outer Frame Should Be Clickable
    Log Step    Switch to the outer frame
    Switch To Outer Frame

    Every Button Should Be Clickable

Buttons In The Inner Frame Should Be Clickable
    Log Step    Switch to the inner frame inside the outer frame
    Switch To Inner Frame

    Every Button Should Be Clickable


*** Keywords ***
Open Frames
    Log Step    Open the Frames page
    Open Page

Every Button Should Be Clickable
    Log Step    Click the Edit button found by its data attribute
    Click Edit Button
    Log Step    Verify that the Edit button was pressed
    Pressed Button Should Be    Edit

    Log Step    Click the Submit button found by its text
    Click Submit Button
    Log Step    Verify that the Submit button was pressed
    Pressed Button Should Be    Submit

    Log Step    Click the "Click me" button found by its name attribute
    Click The Click Me Button
    Log Step    Verify that the "Click me" button was pressed
    Pressed Button Should Be    Click me

    Log Step    Click the Primary button found by its class
    Click Primary Button
    Log Step    Verify that the Primary button was pressed
    Pressed Button Should Be    Primary
