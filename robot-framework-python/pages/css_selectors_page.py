from robot.api.deco import keyword
from selenium.webdriver.common.by import By
from selenium.webdriver.remote.webelement import WebElement

from pages.base_page import BasePage


class CssSelectorsPage(BasePage):
    PATH = "/cssselectors"

    ELEMENTS = {
        # Id and class selectors
        "Primary Button": "css:#primary-btn",
        "Group Buttons": "css:.css-btn-group .css-btn",
        "Highlighted Button": "css:.css-btn.highlight",
        # Attribute selectors
        "User Name Input": "css:[data-testid='username-input']",
        "Email Input": "css:input[type='email']",
        "External Link": "css:a[href^='https://'][target='_blank']",
        "Active Badge": "css:[data-status='active']",
        # Combinators
        "List Items": "css:#combo-container > .combo-list > .combo-item",
        "Special Item": "css:.combo-item.special",
        "Adjacent Sibling": "css:.first-para + p",
        "General Sibling": "css:.first-para ~ span",
        # Visibility states
        "Visible Button": "css:#visible-btn",
        "Display None Button": "css:#hidden-display",
        "Visibility Hidden Button": "css:#hidden-visibility",
        "Zero Size Parent Button": "css:#hidden-overflow",
        "Transparent Button": "css:#hidden-opacity",
        "Offscreen Button": "css:#hidden-offscreen",
    }
    SHADOW_HOSTS = ("css-outer-component", "css-inner-component", "css-deep-component")

    def _find_in_shadow_dom(self, level: int, css_selector: str) -> WebElement:
        """Opens one nested shadow root after the other until the given level is reached."""
        context = self.driver
        for host in self.SHADOW_HOSTS[:level]:
            context = context.find_element(By.CSS_SELECTOR, host).shadow_root
        return context.find_element(By.CSS_SELECTOR, css_selector)

    @keyword
    def get_texts_of(self, element_name: str) -> list[str]:
        """Returns the text of every element that matches the selector."""
        return [element.text for element in self.selenium.get_webelements(self.ELEMENTS[element_name])]

    @keyword
    def get_text_of(self, element_name: str) -> str:
        return self.selenium.get_text(self.ELEMENTS[element_name])

    @keyword
    def get_table_cell_text(self, row: int, column: int) -> str:
        return self.selenium.get_text(f"css:#selector-table tr:nth-child({row}) td:nth-child({column})")

    @keyword
    def enter_user_name(self, user_name: str) -> None:
        self.selenium.input_text(self.ELEMENTS["User Name Input"], user_name)

    @keyword
    def get_user_name(self) -> str:
        return self.selenium.get_value(self.ELEMENTS["User Name Input"])

    @keyword
    def get_email_placeholder(self) -> str:
        return self.selenium.get_webelement(self.ELEMENTS["Email Input"]).get_dom_attribute("placeholder")

    @keyword
    def element_should_be_seen(self, element_name: str) -> None:
        if not self._can_be_seen(element_name):
            raise AssertionError(f"The {element_name} cannot be seen.")

    @keyword
    def element_should_not_be_seen(self, element_name: str) -> None:
        if self._can_be_seen(element_name):
            raise AssertionError(f"The {element_name} can be seen.")

    def _can_be_seen(self, element_name: str) -> bool:
        locator = self.ELEMENTS[element_name]
        self.scroll_into_view(locator)
        element = self.selenium.get_webelement(locator)
        return element.is_displayed() and self.is_reachable(element)

    @keyword
    def get_shadow_button_text(self, level: int) -> str:
        return self._find_in_shadow_dom(level, f"#shadow-btn-l{level}").text

    @keyword
    def enter_shadow_input_text(self, level: int, text: str) -> None:
        self._find_in_shadow_dom(level, f"#shadow-input-l{level}").send_keys(text)

    @keyword
    def get_shadow_input_text(self, level: int) -> str:
        return self._find_in_shadow_dom(level, f"#shadow-input-l{level}").get_property("value")
