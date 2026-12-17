import { readFile } from 'node:fs/promises';
import { basename } from 'node:path';
import { BasePage } from './base.page';

export class FileUploadPage extends BasePage {
  protected readonly path = '/upload';

  private readonly frame = this.page.frameLocator('iframe[src="/static/upload.html"]');
  readonly browseButton = this.frame.getByText('Browse files');
  readonly dropZone = this.frame.locator('.drag-drop .upload-box');
  readonly uploadedFileNames = this.frame.locator('.file-item .file-info p');
  readonly successMessage = this.frame.locator('.success-file p');

  async browseForFile(filePath: string): Promise<void> {
    const fileChooserPromise = this.page.waitForEvent('filechooser');
    await this.browseButton.click();
    const fileChooser = await fileChooserPromise;
    await fileChooser.setFiles(filePath);
  }

  async dragAndDropFile(filePath: string): Promise<void> {
    const file = { name: basename(filePath), content: await readFile(filePath, 'utf8') };
    const dataTransfer = await this.dropZone.evaluateHandle((_, { name, content }) => {
      const transfer = new DataTransfer();
      transfer.items.add(new File([content], name, { type: 'text/plain' }));
      return transfer;
    }, file);
    await this.dropZone.dispatchEvent('drop', { dataTransfer });
  }
}
