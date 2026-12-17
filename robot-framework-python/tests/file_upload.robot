*** Settings ***
Documentation       Verifies both ways of uploading a file.

Resource            ../resources/common.resource
Library             pages.file_upload_page.FileUploadPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Setup          Open File Upload
Test Teardown       Close Test


*** Variables ***
${FILE_NAME}    sample-upload.txt
${FILE_PATH}    ${CURDIR}/../test_data/${FILE_NAME}


*** Test Cases ***
File Should Be Uploaded With The Browse Button
    Log Step    Choose ${FILE_NAME} with the Browse files button
    Browse For File    ${FILE_PATH}

    Log Step    Verify that ${FILE_NAME} is listed
    Uploaded File Should Be    ${FILE_NAME}

    Log Step    Verify that 1 file is selected
    Number Of Selected Files Should Be    1

File Should Be Uploaded With Drag And Drop
    Log Step    Drag ${FILE_NAME} and drop it on the upload area
    Drag And Drop File    ${FILE_PATH}

    Log Step    Verify that ${FILE_NAME} is listed
    Uploaded File Should Be    ${FILE_NAME}

    Log Step    Verify that 1 file is selected
    Number Of Selected Files Should Be    1


*** Keywords ***
Open File Upload
    Log Step    Open the File Upload page
    Open Page
