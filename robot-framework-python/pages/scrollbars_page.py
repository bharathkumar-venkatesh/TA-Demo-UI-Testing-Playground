from robot.api.deco import keyword

from pages.base_page import BasePage


class ScrollbarsPage(BasePage):
    PATH = "/scrollbars"

    HIDING_BUTTON = "id:hidingButton"

    def _is_button_in_view(self) -> bool:
        return self.is_reachable(self.selenium.get_webelement(self.HIDING_BUTTON))

    @keyword
    def hiding_button_should_be_out_of_view(self) -> None:
        if self._is_button_in_view():
            raise AssertionError("The button is already inside the visible area.")

    @keyword
    def scroll_to_hiding_button(self) -> None:
        self.scroll_into_view(self.HIDING_BUTTON)

    @keyword
    def hiding_button_should_be_in_view(self) -> None:
        self.wait_until(self._is_button_in_view, "The button is outside the visible area.")

    @keyword
    def click_hiding_button(self) -> None:
        self.selenium.click_element(self.HIDING_BUTTON)
