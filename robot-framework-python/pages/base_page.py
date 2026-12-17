"""Behaviour shared by every page object."""

from collections.abc import Callable

from robot.api.deco import keyword, library
from robot.libraries.BuiltIn import BuiltIn
from selenium.common.exceptions import StaleElementReferenceException, TimeoutException
from selenium.webdriver.remote.webdriver import WebDriver
from selenium.webdriver.remote.webelement import WebElement
from selenium.webdriver.support.ui import WebDriverWait
from SeleniumLibrary import SeleniumLibrary

DEFAULT_TIMEOUT = 10


@library(scope="GLOBAL")
class BasePage:
    """Only methods marked with @keyword can be used in the test suites."""

    PATH = ""

    @property
    def selenium(self) -> SeleniumLibrary:
        return BuiltIn().get_library_instance("SeleniumLibrary")

    @property
    def driver(self) -> WebDriver:
        return self.selenium.driver

    @property
    def base_url(self) -> str:
        return BuiltIn().get_variable_value("${BASE_URL}")

    @keyword
    def open_page(self) -> None:
        self.selenium.go_to(f"{self.base_url}{self.PATH}")

    def wait_until(
        self,
        condition: Callable[[], bool],
        error: str,
        timeout: float = DEFAULT_TIMEOUT,
        poll_frequency: float = 0.2,
    ) -> None:
        """Waits until the condition is true and fails with the given error otherwise."""
        WebDriverWait(
            self.driver,
            timeout,
            poll_frequency=poll_frequency,
            ignored_exceptions=[StaleElementReferenceException],
        ).until(lambda _: condition(), error)

    def wait_for_text(self, locator: str, text: str, timeout: float = DEFAULT_TIMEOUT) -> None:
        self.selenium.wait_until_element_is_visible(locator, timeout)
        try:
            self.wait_until(lambda: self.selenium.get_text(locator) == text, "Unexpected text.")
        except TimeoutException:
            actual_text = self.selenium.get_text(locator)
            raise AssertionError(f"The text of '{locator}' is '{actual_text}' instead of '{text}'.") from None

    def wait_for_class(self, locator: str, class_name: str) -> None:
        self.wait_until(
            lambda: class_name in self.get_classes(locator),
            f"'{locator}' did not get the class '{class_name}'.",
        )

    def get_classes(self, locator: str) -> list[str]:
        return self.selenium.get_webelement(locator).get_dom_attribute("class").split()

    def scroll_into_view(self, locator: str) -> None:
        element = self.selenium.get_webelement(locator)
        self.driver.execute_script("arguments[0].scrollIntoView({block: 'center'});", element)

    def is_reachable(self, element: WebElement) -> bool:
        """Checks that the centre of an element is on screen and not covered by another element."""
        return self.driver.execute_script(
            """
            const element = arguments[0];
            const { left, top, width, height } = element.getBoundingClientRect();
            const topElement = document.elementFromPoint(left + width / 2, top + height / 2);
            return element.contains(topElement);
            """,
            element,
        )

    def set_browser_permission(self, name: str, setting: str) -> None:
        """Sets a browser permission, such as geolocation, to "granted" or "denied"."""
        self.driver.execute_cdp_cmd(
            "Browser.setPermission",
            {"permission": {"name": name}, "setting": setting, "origin": self.base_url},
        )
