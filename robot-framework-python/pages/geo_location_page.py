from robot.api.deco import keyword

from pages.base_page import BasePage


class GeoLocationPage(BasePage):
    PATH = "/geolocation"

    REQUEST_LOCATION_BUTTON = "id:requestLocation"
    LOCATION = "id:location"

    @keyword
    def allow_location_access(self, latitude: float, longitude: float) -> None:
        self.set_browser_permission("geolocation", "granted")
        self.driver.execute_cdp_cmd(
            "Emulation.setGeolocationOverride",
            {"latitude": latitude, "longitude": longitude, "accuracy": 1},
        )

    @keyword
    def deny_location_access(self) -> None:
        self.set_browser_permission("geolocation", "denied")

    @keyword
    def click_request_location_button(self) -> None:
        self.selenium.click_element(self.REQUEST_LOCATION_BUTTON)

    @keyword
    def displayed_location_should_be(self, text: str) -> None:
        self.wait_for_text(self.LOCATION, text)
