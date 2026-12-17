from robot.api.deco import keyword

from pages.base_page import BasePage


class DynamicIdPage(BasePage):
    PATH = "/dynamicid"

    # Located by its visible text because the id changes on every page load.
    BUTTON = "xpath://button[text()='Button with Dynamic ID']"

    @keyword
    def get_dynamic_button_id(self) -> str:
        return self.selenium.get_webelement(self.BUTTON).get_dom_attribute("id")

    @keyword
    def click_dynamic_button(self) -> None:
        self.selenium.click_element(self.BUTTON)
