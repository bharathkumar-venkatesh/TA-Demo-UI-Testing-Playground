*** Settings ***
Documentation       Verifies an input that is partly covered by another element.

Resource            ../resources/common.resource
Library             pages.overlapped_element_page.OverlappedElementPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Text Should Be Entered After Scrolling To The Input
    VAR    ${name}    Test Name

    Log Step    Open the Overlapped Element page
    Open Page

    Log Step    Scroll the Name input away from the element that covers it
    Scroll To Name Input

    Log Step    Type "${name}" into the Name input
    Enter Name    ${name}

    Log Step    Verify that the Name input contains "${name}"
    Name Should Be    ${name}
