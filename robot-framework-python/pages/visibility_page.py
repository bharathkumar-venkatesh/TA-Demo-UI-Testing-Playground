from robot.api.deco import keyword

from pages.base_page import BasePage


class VisibilityPage(BasePage):
    PATH = "/visibility"

    HIDE_BUTTON = "id:hideButton"
    REMOVED_BUTTON = "id:removedButton"
    ZERO_WIDTH_BUTTON = "id:zeroWidthButton"
    OVERLAPPED_BUTTON = "id:overlappedButton"
    TRANSPARENT_BUTTON = "id:transparentButton"
    INVISIBLE_BUTTON = "id:invisibleButton"
    NOT_DISPLAYED_BUTTON = "id:notdisplayedButton"
    OFFSCREEN_BUTTON = "id:offscreenButton"

    ALL_BUTTONS = (
        HIDE_BUTTON,
        REMOVED_BUTTON,
        ZERO_WIDTH_BUTTON,
        OVERLAPPED_BUTTON,
        TRANSPARENT_BUTTON,
        INVISIBLE_BUTTON,
        NOT_DISPLAYED_BUTTON,
        OFFSCREEN_BUTTON,
    )

    def _is_reachable(self, locator: str) -> bool:
        return self.is_reachable(self.selenium.get_webelement(locator))

    @keyword
    def all_buttons_should_be_visible(self) -> None:
        for button in self.ALL_BUTTONS:
            self.selenium.element_should_be_visible(button)

    @keyword
    def click_hide_button(self) -> None:
        self.selenium.click_element(self.HIDE_BUTTON)

    @keyword
    def removed_button_should_not_exist(self) -> None:
        self.selenium.wait_until_page_does_not_contain_element(self.REMOVED_BUTTON)

    @keyword
    def zero_width_button_should_have_no_width(self) -> None:
        width, _ = self.selenium.get_element_size(self.ZERO_WIDTH_BUTTON)
        if width != 0:
            raise AssertionError(f"The button is {width} pixels wide.")

    @keyword
    def overlapped_button_should_be_covered(self) -> None:
        if self._is_reachable(self.OVERLAPPED_BUTTON):
            raise AssertionError("The button is not covered by another element.")

    @keyword
    def transparent_button_should_have_no_opacity(self) -> None:
        opacity = self.selenium.get_webelement(self.TRANSPARENT_BUTTON).value_of_css_property("opacity")
        if opacity != "0":
            raise AssertionError(f"The opacity of the button is {opacity}.")

    @keyword
    def invisible_button_should_be_hidden(self) -> None:
        self.selenium.element_should_not_be_visible(self.INVISIBLE_BUTTON)

    @keyword
    def not_displayed_button_should_be_hidden(self) -> None:
        self.selenium.element_should_not_be_visible(self.NOT_DISPLAYED_BUTTON)

    @keyword
    def offscreen_button_should_be_out_of_view(self) -> None:
        if self._is_reachable(self.OFFSCREEN_BUTTON):
            raise AssertionError("The button is inside the visible area.")
