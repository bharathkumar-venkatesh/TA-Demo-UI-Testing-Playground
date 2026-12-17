import sys

from robot.api.deco import keyword
from selenium.webdriver.common.keys import Keys

from pages.base_page import BasePage

SELECT_ALL_MODIFIER = Keys.COMMAND if sys.platform == "darwin" else Keys.CONTROL


class ClearInputPage(BasePage):
    PATH = "/clearinput"

    STATUS = "id:opstatus"
    FIELDS = {
        "Text": "id:clearInput",
        "Textarea": "id:clearTextarea",
        "Password": "id:clearPassword",
        "Email": "id:clearEmail",
        "Number": "id:clearNumber",
        "Search": "id:clearSearch",
        "Url": "id:clearUrl",
        "Telephone": "id:clearTel",
        "Content Editable": "id:clearContentEditable",
    }

    @keyword
    def get_field_names(self) -> list[str]:
        return list(self.FIELDS)

    @keyword
    def clear_field(self, name: str) -> None:
        """Clears the field with the keyboard, because the page ignores Selenium's own clear command."""
        field = self.selenium.get_webelement(self.FIELDS[name])
        field.send_keys(SELECT_ALL_MODIFIER, "a", Keys.NULL, Keys.DELETE)

    @keyword
    def clear_status_should_be(self, status: str) -> None:
        self.wait_for_text(self.STATUS, status)
