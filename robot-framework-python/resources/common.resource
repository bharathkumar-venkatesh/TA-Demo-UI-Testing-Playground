*** Settings ***
Documentation       Browser setup and step logging shared by every test suite.

Library             SeleniumLibrary    run_on_failure=NONE


*** Variables ***
# HTTPS is required because the clipboard and geolocation APIs only work in a secure context.
${BASE_URL}     https://uitestingplayground.com
${HEADLESS}     ${True}


*** Keywords ***
Start Browser
    [Documentation]    Opens Chrome. Certificate errors are ignored because the certificate of the site is not trusted.
    VAR    ${options}    accept_insecure_certs=True;add_argument("--window-size=1280,900")
    IF    ${HEADLESS}
        VAR    ${options}    ${options};add_argument("--headless=new")
    END
    Open Browser    browser=Chrome    options=${options}

Close Test
    [Documentation]    Takes a screenshot when the test has failed.
    Run Keyword If Test Failed    Capture Page Screenshot

Log Step
    [Documentation]    Writes a test step to the console and to the report.
    [Arguments]    ${description}
    Log    STEP: ${description}    console=${True}
