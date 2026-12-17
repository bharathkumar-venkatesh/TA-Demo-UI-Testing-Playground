from robot.api.deco import keyword

from pages.base_page import BasePage


class ClickPage(BasePage):
    PATH = "/click"

    BUTTON = "id:badButton"

    @keyword
    def click_button_with_mouse(self) -> None:
        self.selenium.click_element(self.BUTTON)

    @keyword
    def click_button_with_dom_event(self) -> None:
        """Triggers the click from JavaScript instead of moving the mouse."""
        self.driver.execute_script("arguments[0].click();", self.selenium.get_webelement(self.BUTTON))

    @keyword
    def button_should_be_green(self) -> None:
        self.wait_for_class(self.BUTTON, "btn-success")

    @keyword
    def button_should_be_blue(self) -> None:
        self.wait_for_class(self.BUTTON, "btn-primary")
