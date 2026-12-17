from robot.api.deco import keyword
from selenium.common.exceptions import ElementClickInterceptedException

from pages.base_page import BasePage


class HiddenLayersPage(BasePage):
    PATH = "/hiddenlayers"

    GREEN_BUTTON = "id:greenButton"
    BLUE_BUTTON = "id:blueButton"

    @keyword
    def click_green_button(self) -> None:
        self.selenium.click_element(self.GREEN_BUTTON)

    @keyword
    def blue_button_should_be_visible(self) -> None:
        self.selenium.wait_until_element_is_visible(self.BLUE_BUTTON)

    @keyword
    def green_button_should_not_be_clickable(self) -> None:
        try:
            self.click_green_button()
        except ElementClickInterceptedException:
            return
        raise AssertionError("The green button was clicked although it should be covered.")
