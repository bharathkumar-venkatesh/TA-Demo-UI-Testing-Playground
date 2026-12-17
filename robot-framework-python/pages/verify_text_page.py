from robot.api.deco import keyword

from pages.base_page import BasePage


class VerifyTextPage(BasePage):
    PATH = "/verifytext"

    @keyword
    def text_should_be_displayed(self, text: str) -> None:
        # normalize-space() ignores the line breaks and indentation stored in the markup.
        self.selenium.wait_until_element_is_visible(f"xpath://span[normalize-space(.)='{text}']")
