from robot.api.deco import keyword

from pages.base_page import BasePage


class ScrollToClickPage(BasePage):
    PATH = "/scrolltoclick"

    PAGE_SCROLL_BUTTON = "id:scrollTarget1"
    CONTAINER_SCROLL_BUTTON = "id:scrollTarget2"
    NESTED_SCROLL_BUTTON = "id:scrollTarget3"
    HOVER_ROW = "id:targetRow4"
    HOVER_BUTTON = "id:scrollTarget4"
    PROGRESS = "id:progressText"

    def _scroll_and_click(self, locator: str) -> None:
        self.scroll_into_view(locator)
        self.selenium.click_element(locator)

    @keyword
    def scroll_page_and_click_button(self) -> None:
        self._scroll_and_click(self.PAGE_SCROLL_BUTTON)

    @keyword
    def scroll_container_and_click_button(self) -> None:
        self._scroll_and_click(self.CONTAINER_SCROLL_BUTTON)

    @keyword
    def scroll_nested_containers_and_click_button(self) -> None:
        self._scroll_and_click(self.NESTED_SCROLL_BUTTON)

    @keyword
    def hover_over_report_row(self) -> None:
        self.scroll_into_view(self.HOVER_ROW)
        self.selenium.mouse_over(self.HOVER_ROW)
        self.selenium.wait_until_element_is_visible(self.HOVER_BUTTON)

    @keyword
    def click_flag_button(self) -> None:
        self.selenium.click_element(self.HOVER_BUTTON)

    @keyword
    def click_progress_should_be(self, progress: str) -> None:
        self.wait_for_text(self.PROGRESS, progress)
