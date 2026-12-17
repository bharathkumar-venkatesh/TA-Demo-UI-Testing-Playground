*** Settings ***
Documentation       Verifies a cell in a table whose rows and columns change position.

Resource            ../resources/common.resource
Library             pages.dynamic_table_page.DynamicTablePage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Chrome Cpu Value Should Match The Yellow Label
    Log Step    Open the Dynamic Table page
    Open Page

    Log Step    Read the CPU value of the Chrome process
    ${cpu_value}    Get Cell Value    Chrome    CPU

    Log Step    Verify that the yellow label shows ${cpu_value}
    Chrome Cpu Label Should Show    ${cpu_value}
