from robot.api.deco import keyword

from pages.base_page import BasePage


class AlertsPage(BasePage):
    PATH = "/alerts"

    ALERT_BUTTON = "id:alertButton"
    CONFIRM_BUTTON = "id:confirmButton"
    PROMPT_BUTTON = "id:promptButton"

    @keyword
    def click_alert_button(self) -> None:
        self.selenium.click_element(self.ALERT_BUTTON)

    @keyword
    def click_confirm_button(self) -> None:
        self.selenium.click_element(self.CONFIRM_BUTTON)

    @keyword
    def click_prompt_button(self) -> None:
        self.selenium.click_element(self.PROMPT_BUTTON)

    @keyword
    def accept_dialog(self) -> str:
        """Chooses OK and returns the message of the dialog."""
        return self.selenium.handle_alert("ACCEPT")

    @keyword
    def dismiss_dialog(self) -> str:
        """Chooses Cancel and returns the message of the dialog."""
        return self.selenium.handle_alert("DISMISS")

    @keyword
    def enter_text_into_prompt(self, text: str) -> None:
        self.selenium.input_text_into_alert(text, "LEAVE")
