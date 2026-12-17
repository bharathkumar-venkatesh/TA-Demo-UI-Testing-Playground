from robot.api.deco import keyword

from pages.base_page import BasePage


class AutoWaitPage(BasePage):
    PATH = "/autowait"

    ELEMENT_TYPE = "id:element-type"
    APPLY_FOR_3_SECONDS_BUTTON = "id:applyButton3"
    TARGET = "id:target"
    STATUS = "id:opstatus"

    def _is_target_ready(self) -> bool:
        target = self.selenium.get_webelement(self.TARGET)
        return (
            target.is_displayed()
            and target.is_enabled()
            and not target.get_property("readOnly")
            and self.is_reachable(target)
        )

    @keyword
    def choose_element_type(self, element_type: str) -> None:
        self.selenium.select_from_list_by_label(self.ELEMENT_TYPE, element_type)

    @keyword
    def turn_off_property(self, property_name: str) -> None:
        self.selenium.click_element(f"xpath://label[normalize-space()='{property_name}']")

    @keyword
    def apply_settings_for_3_seconds(self) -> None:
        self.selenium.click_element(self.APPLY_FOR_3_SECONDS_BUTTON)

    @keyword
    def target_should_not_be_ready(self) -> None:
        if self._is_target_ready():
            raise AssertionError("The target is ready although a property was turned off.")

    @keyword
    def wait_until_target_is_ready(self) -> None:
        self.wait_until(self._is_target_ready, "The target did not become ready.")

    @keyword
    def click_target(self) -> None:
        self.selenium.click_element(self.TARGET)

    @keyword
    def enter_text_in_target(self, text: str) -> None:
        self.selenium.input_text(self.TARGET, text)
        self.selenium.press_keys(self.TARGET, "TAB")

    @keyword
    def choose_target_option(self, option: str) -> None:
        self.selenium.select_from_list_by_label(self.TARGET, option)

    @keyword
    def chosen_target_option_should_be(self, option: str) -> None:
        self.selenium.list_selection_should_be(self.TARGET, option)

    @keyword
    def target_status_should_be(self, status: str) -> None:
        self.wait_for_text(self.STATUS, status)
