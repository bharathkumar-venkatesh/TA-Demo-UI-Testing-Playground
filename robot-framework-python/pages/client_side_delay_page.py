from robot.api.deco import keyword

from pages.base_page import BasePage


class ClientSideDelayPage(BasePage):
    PATH = "/clientdelay"

    TRIGGER_BUTTON = "id:ajaxButton"
    SPINNER = "id:spinner"
    CALCULATED_LABEL = "css:#content .bg-success"

    @keyword
    def click_calculate_button(self) -> None:
        self.selenium.click_element(self.TRIGGER_BUTTON)

    @keyword
    def spinner_should_be_visible(self) -> None:
        self.selenium.wait_until_element_is_visible(self.SPINNER)

    @keyword
    def spinner_should_be_hidden(self) -> None:
        self.selenium.wait_until_element_is_not_visible(self.SPINNER)

    @keyword
    def wait_for_calculated_label(self, text: str, timeout: int) -> None:
        self.wait_for_text(self.CALCULATED_LABEL, text, timeout)

    @keyword
    def click_calculated_label(self) -> None:
        self.selenium.click_element(self.CALCULATED_LABEL)
