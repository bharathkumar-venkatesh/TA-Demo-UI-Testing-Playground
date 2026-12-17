*** Settings ***
Documentation       Verifies that a moving button is clicked only after it stops.

Resource            ../resources/common.resource
Library             pages.animated_button_page.AnimatedButtonPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Moving Target Should Be Clicked After The Animation Ends
    Log Step    Open the Animated Button page
    Open Page

    Log Step    Click the Start Animation button
    Click Start Animation Button

    Log Step    Verify that the target is moving
    Moving Target Should Be Spinning

    Log Step    Wait for the animation to finish
    Animation Status Should Be    Animation done

    Log Step    Click the Moving Target button
    Click Moving Target

    Log Step    Verify that the target was not spinning when it was clicked
    Animation Status Should Be    Moving Target clicked. It's class name is 'btn btn-primary'
