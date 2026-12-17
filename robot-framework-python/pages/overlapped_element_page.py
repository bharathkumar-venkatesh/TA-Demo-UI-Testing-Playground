from robot.api.deco import keyword

from pages.base_page import BasePage


class OverlappedElementPage(BasePage):
    PATH = "/overlapped"

    NAME_INPUT = "id:name"

    @keyword
    def scroll_to_name_input(self) -> None:
        """Scrolls the input to the top of its container, away from the element that covers it."""
        name_input = self.selenium.get_webelement(self.NAME_INPUT)
        self.driver.execute_script("arguments[0].scrollIntoView();", name_input)

    @keyword
    def enter_name(self, name: str) -> None:
        self.selenium.input_text(self.NAME_INPUT, name)

    @keyword
    def name_should_be(self, name: str) -> None:
        self.selenium.textfield_value_should_be(self.NAME_INPUT, name)
