from robot.api.deco import keyword
from selenium.webdriver.common.action_chains import ActionChains

from pages.base_page import BasePage


class ProgressBarPage(BasePage):
    PATH = "/progressbar"

    START_BUTTON = "id:startButton"
    STOP_BUTTON = "id:stopButton"
    PROGRESS_BAR = "id:progressBar"
    RESULT = "id:result"

    @keyword
    def click_start_button(self) -> None:
        self.selenium.click_element(self.START_BUTTON)

    @keyword
    def stop_progress_bar_at(self, percentage: int) -> None:
        # The mouse is placed on the Stop button first, so that stopping takes a single quick click.
        self.selenium.mouse_over(self.STOP_BUTTON)
        self.wait_until(
            lambda: self.get_progress() >= percentage,
            f"The progress bar did not reach {percentage}%.",
            timeout=40,
            poll_frequency=0.01,
        )
        ActionChains(self.driver).click().perform()

    @keyword
    def get_progress(self) -> int:
        return int(self.selenium.get_webelement(self.PROGRESS_BAR).get_dom_attribute("aria-valuenow"))

    @keyword
    def result_should_show_difference(self, difference: int) -> None:
        self.selenium.wait_until_element_contains(self.RESULT, f"Result: {difference},")
