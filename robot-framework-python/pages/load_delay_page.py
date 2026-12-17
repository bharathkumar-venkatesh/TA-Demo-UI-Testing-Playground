from robot.api.deco import keyword

from pages.base_page import BasePage


class LoadDelayPage(BasePage):
    PATH = "/loaddelay"

    DELAYED_BUTTON = "xpath://button[text()='Button Appearing After Delay']"

    @keyword
    def wait_for_delayed_button(self, timeout: int) -> None:
        self.selenium.wait_until_element_is_visible(self.DELAYED_BUTTON, timeout)

    @keyword
    def click_delayed_button(self) -> None:
        self.selenium.click_element(self.DELAYED_BUTTON)
