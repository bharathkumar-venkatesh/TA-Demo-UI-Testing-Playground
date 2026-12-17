from robot.api.deco import keyword

from pages.base_page import BasePage


class AnimatedButtonPage(BasePage):
    PATH = "/animation"

    START_ANIMATION_BUTTON = "id:animationButton"
    MOVING_TARGET = "id:movingTarget"
    STATUS = "id:opstatus"

    @keyword
    def click_start_animation_button(self) -> None:
        self.selenium.click_element(self.START_ANIMATION_BUTTON)

    @keyword
    def moving_target_should_be_spinning(self) -> None:
        self.wait_for_class(self.MOVING_TARGET, "spin")

    @keyword
    def click_moving_target(self) -> None:
        self.selenium.click_element(self.MOVING_TARGET)

    @keyword
    def animation_status_should_be(self, status: str) -> None:
        self.wait_for_text(self.STATUS, status)
