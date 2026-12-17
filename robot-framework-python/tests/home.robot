*** Settings ***
Documentation       Verifies the list of scenarios and the navigation bar on the Home page.

Resource            ../resources/common.resource
Library             pages.home_page.HomePage
Variables           ../test_data/scenarios.py

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Setup          Open Home
Test Teardown       Close Test


*** Test Cases ***
Home Page Should List Every Scenario With The Correct Link
    Log Step    Verify the page title
    Page Title Should Contain    UI Test Automation

    ${count}    Get Length    ${SCENARIOS}
    Log Step    Verify that ${count} scenarios are listed
    Number Of Scenarios Should Be    ${count}

    FOR    ${name}    ${path}    IN    &{SCENARIOS}
        Log Step    Verify that the "${name}" link points to ${path}
        Scenario Link Should Point To    ${name}    ${path}
    END

Resources Link Should Open The Resources Page
    Log Step    Click the Resources link in the navigation bar
    Click Resources Link

    Log Step    Verify that the Resources page is displayed
    Resources Page Should Be Displayed


*** Keywords ***
Open Home
    Log Step    Open the Home page
    Open Page
