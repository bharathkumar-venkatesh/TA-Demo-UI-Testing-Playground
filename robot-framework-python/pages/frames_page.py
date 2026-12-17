from robot.api.deco import keyword

from pages.base_page import BasePage


class FramesPage(BasePage):
    PATH = "/frames"

    OUTER_FRAME = "id:frame-outer"
    INNER_FRAME = "id:frame-inner"

    # Both frames contain the same buttons and the same result label.
    EDIT_BUTTON = "css:[data-action='edit']"
    SUBMIT_BUTTON = "xpath://button[text()='Submit']"
    CLICK_ME_BUTTON = "name:my-button"
    PRIMARY_BUTTON = "xpath://button[contains(@class, 'btn-class')]"
    RESULT = "id:result"

    def _enter_frame(self, locator: str) -> None:
        self.selenium.wait_until_page_contains_element(locator)
        self.selenium.select_frame(locator)
        self.selenium.wait_until_element_is_visible(self.EDIT_BUTTON)

    @keyword
    def switch_to_outer_frame(self) -> None:
        self.selenium.unselect_frame()
        self._enter_frame(self.OUTER_FRAME)

    @keyword
    def switch_to_inner_frame(self) -> None:
        self.switch_to_outer_frame()
        self._enter_frame(self.INNER_FRAME)

    @keyword
    def click_edit_button(self) -> None:
        self.selenium.click_element(self.EDIT_BUTTON)

    @keyword
    def click_submit_button(self) -> None:
        self.selenium.click_element(self.SUBMIT_BUTTON)

    @keyword
    def click_the_click_me_button(self) -> None:
        self.selenium.click_element(self.CLICK_ME_BUTTON)

    @keyword
    def click_primary_button(self) -> None:
        self.selenium.click_element(self.PRIMARY_BUTTON)

    @keyword
    def pressed_button_should_be(self, name: str) -> None:
        self.wait_for_text(self.RESULT, f"Button pressed: {name}")
