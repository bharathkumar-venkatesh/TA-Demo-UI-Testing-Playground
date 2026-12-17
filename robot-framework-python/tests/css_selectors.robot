*** Settings ***
Documentation       Verifies elements found with different kinds of CSS selectors.

Resource            ../resources/common.resource
Library             pages.css_selectors_page.CssSelectorsPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Setup          Open Css Selectors
Test Teardown       Close Test


*** Test Cases ***
Elements Should Be Found By Id And Class
    Log Step    Verify the button found by its id
    ${text}    Get Text Of    Primary Button
    Should Be Equal    ${text}    Primary Button

    Log Step    Verify the group of buttons found by a shared class
    VAR    @{expected_texts}    First    Second    Third
    ${texts}    Get Texts Of    Group Buttons
    Should Be Equal    ${texts}    ${expected_texts}

    Log Step    Verify the button found by two combined classes
    ${text}    Get Text Of    Highlighted Button
    Should Be Equal    ${text}    Third

Elements Should Be Found By Attribute
    Log Step    Enter a user name into the input found by its test id
    Enter User Name    TestUser

    Log Step    Verify the value of the user name input
    ${user_name}    Get User Name
    Should Be Equal    ${user_name}    TestUser

    Log Step    Verify the input found by its type
    ${placeholder}    Get Email Placeholder
    Should Be Equal    ${placeholder}    Email

    Log Step    Verify the link found by the start of its address
    ${text}    Get Text Of    External Link
    Should Be Equal    ${text}    External Link

    Log Step    Verify the badge found by its status
    ${text}    Get Text Of    Active Badge
    Should Be Equal    ${text}    Active

Elements Should Be Found By Combinators
    Log Step    Verify the list items found with the child combinator
    VAR    @{expected_texts}    Item 1    Item 2 (special)    Item 3
    ${texts}    Get Texts Of    List Items
    Should Be Equal    ${texts}    ${expected_texts}

    Log Step    Verify the special list item
    ${text}    Get Text Of    Special Item
    Should Be Equal    ${text}    Item 2 (special)

    Log Step    Verify the paragraph found with the adjacent sibling combinator
    ${text}    Get Text Of    Adjacent Sibling
    Should Be Equal    ${text}    Second paragraph (adjacent sibling)

    Log Step    Verify the span found with the general sibling combinator
    ${text}    Get Text Of    General Sibling
    Should Be Equal    ${text}    Following span (general sibling)

Table Cells Should Be Found By Position
    Log Step    Verify the second cell of the third row
    ${text}    Get Table Cell Text    row=3    column=2
    Should Be Equal    ${text}    Row 3, Cell 2

    Log Step    Verify the first cell of the fourth row
    ${text}    Get Table Cell Text    row=4    column=1
    Should Be Equal    ${text}    Row 4, Cell 1

Hidden Buttons Should Not Be Visible
    Log Step    Verify that the visible button can be seen
    Element Should Be Seen    Visible Button

    Log Step    Verify that the "display: none" button cannot be seen
    Element Should Not Be Seen    Display None Button

    Log Step    Verify that the "visibility: hidden" button cannot be seen
    Element Should Not Be Seen    Visibility Hidden Button

    Log Step    Verify that the button inside a zero-size parent cannot be seen
    Element Should Not Be Seen    Zero Size Parent Button

    Log Step    Verify that the "opacity: 0" button cannot be seen
    Element Should Not Be Seen    Transparent Button

    Log Step    Verify that the offscreen button cannot be seen
    Element Should Not Be Seen    Offscreen Button

Elements Should Be Found In Every Shadow Dom Level
    FOR    ${level}    IN    1    2    3
        Log Step    Verify the button in shadow DOM level ${level}
        ${button_text}    Get Shadow Button Text    ${level}
        Should Be Equal    ${button_text}    Level ${level} Button

        Log Step    Enter text into the input in shadow DOM level ${level}
        Enter Shadow Input Text    ${level}    Level ${level} Text

        Log Step    Verify the text of the input in shadow DOM level ${level}
        ${input_text}    Get Shadow Input Text    ${level}
        Should Be Equal    ${input_text}    Level ${level} Text
    END


*** Keywords ***
Open Css Selectors
    Log Step    Open the CSS Selectors page
    Open Page
