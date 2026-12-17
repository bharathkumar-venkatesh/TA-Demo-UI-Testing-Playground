from robot.api.deco import keyword

from pages.base_page import BasePage


class MouseOverPage(BasePage):
    PATH = "/mouseover"

    # Located by text because hovering replaces the element and changes its title.
    CLICK_ME_LINK = "xpath://a[text()='Click me']"
    LINK_BUTTON = "xpath://a[text()='Link Button']"
    CLICK_ME_COUNT = "id:clickCount"
    LINK_BUTTON_COUNT = "id:clickButtonCount"

    def _hover_and_click(self, locator: str) -> None:
        """Hovers first and then finds the link again, because hovering replaces the element."""
        self.selenium.mouse_over(locator)
        self.selenium.click_element(locator)

    @keyword
    def click_the_click_me_link(self) -> None:
        self._hover_and_click(self.CLICK_ME_LINK)

    @keyword
    def click_the_link_button(self) -> None:
        self._hover_and_click(self.LINK_BUTTON)

    @keyword
    def click_me_count_should_be(self, count: str) -> None:
        self.wait_for_text(self.CLICK_ME_COUNT, count)

    @keyword
    def link_button_count_should_be(self, count: str) -> None:
        self.wait_for_text(self.LINK_BUTTON_COUNT, count)
