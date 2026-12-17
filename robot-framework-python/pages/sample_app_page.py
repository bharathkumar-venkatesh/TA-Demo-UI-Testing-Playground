from robot.api.deco import keyword

from pages.base_page import BasePage


class SampleAppPage(BasePage):
    PATH = "/sampleapp"

    # The ids of both inputs are generated on every page load, so the stable name attribute is used.
    USER_NAME_INPUT = "name:UserName"
    PASSWORD_INPUT = "name:Password"
    LOGIN_BUTTON = "id:login"
    STATUS = "id:loginstatus"

    @keyword
    def log_in(self, user_name: str, password: str) -> None:
        self.selenium.input_text(self.USER_NAME_INPUT, user_name)
        self.selenium.input_password(self.PASSWORD_INPUT, password)
        self.selenium.click_element(self.LOGIN_BUTTON)

    @keyword
    def log_out(self) -> None:
        self.selenium.click_element(self.LOGIN_BUTTON)

    @keyword
    def login_status_should_be(self, status: str) -> None:
        self.wait_for_text(self.STATUS, status)
