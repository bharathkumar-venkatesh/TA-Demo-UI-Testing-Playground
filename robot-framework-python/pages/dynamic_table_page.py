from robot.api.deco import keyword

from pages.base_page import BasePage


class DynamicTablePage(BasePage):
    PATH = "/dynamictable"

    COLUMN_HEADERS = "css:[role='columnheader']"
    CHROME_CPU_LABEL = "css:.bg-warning"

    @keyword
    def get_cell_value(self, process_name: str, column_name: str) -> str:
        """Finds a cell by process and column name because rows and columns change position."""
        column_names = [header.text for header in self.selenium.get_webelements(self.COLUMN_HEADERS)]
        cells = self.selenium.get_webelements(
            f"xpath://*[@role='row'][*[@role='cell' and text()='{process_name}']]/*[@role='cell']"
        )
        return cells[column_names.index(column_name)].text

    @keyword
    def chrome_cpu_label_should_show(self, value: str) -> None:
        self.wait_for_text(self.CHROME_CPU_LABEL, f"Chrome CPU: {value}")
