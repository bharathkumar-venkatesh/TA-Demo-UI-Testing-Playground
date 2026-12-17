import re

from robot.api.deco import keyword

from pages.base_page import BasePage


class SelectPage(BasePage):
    PATH = "/select"

    # Every dropdown has a status label that shows its current selection.
    DROPDOWNS = {
        "Language": "id:selectLanguage",
        "City": "id:selectCity",
        "Product": "id:selectProduct",
        "Colors": "id:selectColors",
        "Fruits": "id:selectFruits",
    }
    STATUS_LABELS = {
        "Language": "id:statusLanguage",
        "City": "id:statusCity",
        "Product": "id:statusProduct",
        "Colors": "id:statusColors",
        "Fruits": "id:statusFruits",
    }

    @keyword
    def select_options_by_text(self, dropdown: str, *texts: str) -> None:
        self.selenium.select_from_list_by_label(self.DROPDOWNS[dropdown], *texts)

    @keyword
    def select_option_by_value(self, dropdown: str, value: str) -> None:
        self.selenium.select_from_list_by_value(self.DROPDOWNS[dropdown], value)

    @keyword
    def select_option_by_pattern(self, dropdown: str, pattern: str) -> None:
        """Selects the first option whose text matches the regular expression."""
        option_texts = self.selenium.get_list_items(self.DROPDOWNS[dropdown])
        index = next(i for i, text in enumerate(option_texts) if re.search(pattern, text))
        self.selenium.select_from_list_by_index(self.DROPDOWNS[dropdown], str(index))

    @keyword
    def deselect_options_by_text(self, dropdown: str, *texts: str) -> None:
        self.selenium.unselect_from_list_by_label(self.DROPDOWNS[dropdown], *texts)

    @keyword
    def clear_selection(self, dropdown: str) -> None:
        self.selenium.unselect_all_from_list(self.DROPDOWNS[dropdown])

    @keyword
    def selection_should_be(self, dropdown: str, selection: str) -> None:
        self.wait_for_text(self.STATUS_LABELS[dropdown], f"Selected: {selection}")
