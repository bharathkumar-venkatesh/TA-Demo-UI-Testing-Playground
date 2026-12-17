from robot.api.deco import keyword

from pages.base_page import BasePage


class DisabledInputPage(BasePage):
    PATH = "/disabledinput"

    INPUT_FIELD = "id:inputField"
    ENABLE_BUTTON = "id:enableButton"
    STATUS = "id:opstatus"

    @keyword
    def click_enable_button(self) -> None:
        self.selenium.click_element(self.ENABLE_BUTTON)

    @keyword
    def input_should_be_disabled(self) -> None:
        self.selenium.element_should_be_disabled(self.INPUT_FIELD)

    @keyword
    def wait_until_input_is_enabled(self) -> None:
        self.selenium.wait_until_element_is_enabled(self.INPUT_FIELD, timeout=10)

    @keyword
    def enter_text(self, text: str) -> None:
        self.selenium.input_text(self.INPUT_FIELD, text)
        self.selenium.press_keys(self.INPUT_FIELD, "TAB")

    @keyword
    def input_status_should_be(self, status: str) -> None:
        self.wait_for_text(self.STATUS, status)
