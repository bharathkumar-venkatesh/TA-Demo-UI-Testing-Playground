*** Settings ***
Documentation       Verifies single-select and multi-select dropdowns.

Resource            ../resources/common.resource
Library             pages.select_page.SelectPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Setup          Open Select
Test Teardown       Close Test


*** Test Cases ***
Language Should Be Selected By Text
    Log Step    Select "Python" by its text
    Select Options By Text    Language    Python

    Log Step    Verify that Python is selected
    Selection Should Be    Language    Python (value: py)

Product Should Be Selected By Value
    Log Step    Select the product version with the value "v2.1"
    Select Option By Value    Product    v2.1

    Log Step    Verify that Release 2.1 is selected
    Selection Should Be    Product    Release 2.1 (value: v2.1)

Product Should Be Selected By Pattern
    Log Step    Select the product version that ends with "Beta"
    Select Option By Pattern    Product    Beta$

    Log Step    Verify that Release 3.0 Beta is selected
    Selection Should Be    Product    Release 3.0 Beta (value: v3.0-beta)

City With Non Breaking Spaces Should Be Selected
    Log Step    Select "Salt Lake City", whose text contains non-breaking spaces
    Select Option By Pattern    City    ^Salt\\sLake\\sCity$

    Log Step    Verify that Salt Lake City is selected
    Selection Should Be    City    Salt Lake City (value: slc)

Multiple Colors Should Be Selected And Cleared
    Log Step    Select Red, Blue and Orange
    Select Options By Text    Colors    Red    Blue    Orange

    Log Step    Verify that the three colors are selected
    Selection Should Be    Colors    Red, Blue, Orange

    Log Step    Clear the selection
    Clear Selection    Colors

    Log Step    Verify that no color is selected
    Selection Should Be    Colors    none

Preselected Fruits Should Be Changed
    Log Step    Verify that Apple, Cherry and Grape are preselected
    Selection Should Be    Fruits    Apple, Cherry, Grape

    Log Step    Remove Cherry from the selection
    Deselect Options By Text    Fruits    Cherry

    Log Step    Add Fig to the selection
    Select Options By Text    Fruits    Fig

    Log Step    Verify that Apple, Fig and Grape are selected
    Selection Should Be    Fruits    Apple, Fig, Grape


*** Keywords ***
Open Select
    Log Step    Open the Select page
    Open Page
