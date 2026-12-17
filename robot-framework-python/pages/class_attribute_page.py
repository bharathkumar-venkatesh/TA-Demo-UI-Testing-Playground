from robot.api.deco import keyword

from pages.base_page import BasePage


class ClassAttributePage(BasePage):
    PATH = "/classattr"

    # Matches the whole class token, so it works wherever "btn-primary" sits in the class attribute.
    PRIMARY_BUTTON = "xpath://button[contains(concat(' ', normalize-space(@class), ' '), ' btn-primary ')]"

    @keyword
    def click_primary_button(self) -> None:
        self.selenium.click_element(self.PRIMARY_BUTTON)

    @keyword
    def accept_primary_button_alert(self) -> str:
        """Accepts the alert and returns its message."""
        return self.selenium.handle_alert("ACCEPT")
