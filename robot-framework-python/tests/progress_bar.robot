*** Settings ***
Documentation       Verifies that a running progress bar can be stopped close to a target.

Resource            ../resources/common.resource
Library             pages.progress_bar_page.ProgressBarPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Variables ***
${TARGET}       ${75}
# The page picks a random speed, so the bar can move a little further while Stop is clicked.
${TOLERANCE}    ${10}


*** Test Cases ***
Progress Bar Should Stop Close To Seventy Five Percent
    Log Step    Open the Progress Bar page
    Open Page

    Log Step    Click the Start button
    Click Start Button

    Log Step    Wait for ${TARGET}% and click the Stop button
    Stop Progress Bar At    ${TARGET}

    Log Step    Read the value of the stopped progress bar
    ${progress}    Get Progress

    Log Step    Verify that ${progress}% is within ${TOLERANCE}% of ${TARGET}%
    Should Be True    ${TARGET} <= ${progress} <= ${TARGET} + ${TOLERANCE}

    Log Step    Verify that the result shows the difference from the target
    Result Should Show Difference    ${{ $progress - $TARGET }}
