from collections.abc import Iterator
from contextlib import contextmanager
from pathlib import Path

from robot.api.deco import keyword

from pages.base_page import BasePage


class FileUploadPage(BasePage):
    PATH = "/upload"

    UPLOAD_FRAME = "css:iframe[src='/static/upload.html']"
    FILE_INPUT = "id:browse"
    DROP_ZONE = "css:.drag-drop .upload-box"
    UPLOADED_FILE_NAME = "css:.file-item .file-info p"
    SUCCESS_MESSAGE = "css:.success-file p"

    @contextmanager
    def _upload_frame(self) -> Iterator[None]:
        """Runs a block of code inside the frame that contains the upload area."""
        self.selenium.select_frame(self.UPLOAD_FRAME)
        try:
            self.selenium.wait_until_page_contains_element(self.FILE_INPUT)
            yield
        finally:
            self.selenium.unselect_frame()

    @keyword
    def browse_for_file(self, file_path: Path) -> None:
        with self._upload_frame():
            self.selenium.choose_file(self.FILE_INPUT, str(file_path.resolve()))

    @keyword
    def drag_and_drop_file(self, file_path: Path) -> None:
        with self._upload_frame():
            self.driver.execute_script(
                """
                const [dropZone, name, content] = arguments;
                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(new File([content], name, { type: 'text/plain' }));
                dropZone.dispatchEvent(new DragEvent('drop', { dataTransfer, bubbles: true }));
                """,
                self.selenium.get_webelement(self.DROP_ZONE),
                file_path.name,
                file_path.read_text(encoding="utf-8"),
            )

    @keyword
    def uploaded_file_should_be(self, file_name: str) -> None:
        with self._upload_frame():
            self.wait_for_text(self.UPLOADED_FILE_NAME, file_name)

    @keyword
    def number_of_selected_files_should_be(self, count: int) -> None:
        with self._upload_frame():
            self.wait_for_text(self.SUCCESS_MESSAGE, f"{count} file(s) selected")
