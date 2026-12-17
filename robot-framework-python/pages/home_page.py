from robot.api.deco import keyword

from pages.base_page import BasePage


class HomePage(BasePage):
    PATH = "/home"

    TITLE = "id:title"
    SCENARIO_LINKS = "css:#overview h3 a"
    RESOURCES_LINK = "link:Resources"
    RESOURCES_HEADING = "xpath://h3[text()='Resources']"

    @staticmethod
    def _scenario_link(name: str) -> str:
        return f"xpath://section[@id='overview']//a[normalize-space()='{name}']"

    @keyword
    def page_title_should_contain(self, text: str) -> None:
        self.selenium.element_should_contain(self.TITLE, text)

    @keyword
    def number_of_scenarios_should_be(self, count: int) -> None:
        self.selenium.page_should_contain_element(self.SCENARIO_LINKS, limit=count)

    @keyword
    def scenario_link_should_point_to(self, name: str, path: str) -> None:
        link = self.selenium.get_webelement(self._scenario_link(name))
        actual_path = link.get_dom_attribute("href")
        if actual_path != path:
            raise AssertionError(f"The '{name}' link points to '{actual_path}' instead of '{path}'.")

    @keyword
    def click_scenario_link(self, name: str) -> None:
        self.selenium.click_element(self._scenario_link(name))

    @keyword
    def click_resources_link(self) -> None:
        self.selenium.click_element(self.RESOURCES_LINK)

    @keyword
    def resources_page_should_be_displayed(self) -> None:
        self.selenium.wait_until_element_is_visible(self.RESOURCES_HEADING)
