*** Settings ***
Documentation       Verifies the page when location access is allowed and when it is denied.

Resource            ../resources/common.resource
Library             pages.geo_location_page.GeoLocationPage

Suite Setup         Start Browser
Suite Teardown      Close Browser
Test Teardown       Close Test


*** Test Cases ***
Coordinates Should Be Displayed When Access Is Allowed
    Log Step    Allow location access and set the location to London
    Allow Location Access    latitude=51.507351    longitude=-0.127758

    Log Step    Open the Geo Location page
    Open Page

    Log Step    Click the Request Location button
    Click Request Location Button

    Log Step    Verify that the coordinates of London are displayed
    Displayed Location Should Be    51.507351, -0.127758

Location Should Be Unavailable When Access Is Denied
    Log Step    Deny location access
    Deny Location Access

    Log Step    Open the Geo Location page
    Open Page

    Log Step    Click the Request Location button
    Click Request Location Button

    Log Step    Verify that the location is unavailable
    Displayed Location Should Be    unavailable
