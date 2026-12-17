from robot.api.deco import keyword

from pages.base_page import BasePage


class TextInputPage(BasePage):
    PATH = "/textinput"

    NAME_INPUT = "id:newButtonName"
    UPDATING_BUTTON = "id:updatingButton"

    @keyword
    def enter_button_name(self, name: str) -> None:
        self.selenium.input_text(self.NAME_INPUT, name)

    @keyword
    def click_updating_button(self) -> None:
        self.selenium.click_element(self.UPDATING_BUTTON)

    @keyword
    def button_name_should_be(self, name: str) -> None:
        self.wait_for_text(self.UPDATING_BUTTON, name)
