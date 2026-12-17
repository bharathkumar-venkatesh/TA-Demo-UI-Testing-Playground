from robot.api.deco import keyword

from pages.base_page import BasePage


class NonBreakingSpacePage(BasePage):
    PATH = "/nbsp"

    BUTTON_WITH_REGULAR_SPACE = "xpath://button[text()='My Button']"
    BUTTON_WITH_NON_BREAKING_SPACE = "xpath://button[text()='My\u00a0Button']"

    @keyword
    def button_should_not_be_found_with_regular_space(self) -> None:
        self.selenium.page_should_not_contain_element(self.BUTTON_WITH_REGULAR_SPACE)

    @keyword
    def click_button_with_non_breaking_space(self) -> None:
        self.selenium.click_element(self.BUTTON_WITH_NON_BREAKING_SPACE)
