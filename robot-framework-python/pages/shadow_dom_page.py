from robot.api.deco import keyword
from selenium.webdriver.common.by import By
from selenium.webdriver.remote.webelement import WebElement

from pages.base_page import BasePage


class ShadowDomPage(BasePage):
    PATH = "/shadowdom"

    SHADOW_HOST = "tag:guid-generator"
    GUID_INPUT = "#editField"
    GENERATE_BUTTON = "#buttonGenerate"
    COPY_BUTTON = "#buttonCopy"

    def _find_in_shadow_dom(self, css_selector: str) -> WebElement:
        shadow_root = self.selenium.get_webelement(self.SHADOW_HOST).shadow_root
        return shadow_root.find_element(By.CSS_SELECTOR, css_selector)

    def _read_clipboard(self) -> str:
        return self.driver.execute_async_script(
            """
            const done = arguments[0];
            navigator.clipboard.readText().then(done, (error) => done(String(error)));
            """
        )

    @keyword
    def allow_clipboard_access(self) -> None:
        self.set_browser_permission("clipboard-read", "granted")
        self.set_browser_permission("clipboard-write", "granted")

    @keyword
    def click_generate_button(self) -> None:
        self._find_in_shadow_dom(self.GENERATE_BUTTON).click()

    @keyword
    def click_copy_button(self) -> None:
        self._find_in_shadow_dom(self.COPY_BUTTON).click()

    @keyword
    def get_generated_guid(self) -> str:
        return self._find_in_shadow_dom(self.GUID_INPUT).get_property("value")

    @keyword
    def clipboard_should_contain(self, text: str) -> None:
        self.wait_until(
            lambda: self._read_clipboard() == text,
            f"The clipboard does not contain '{text}'.",
        )
