import { BasePage } from './base.page';

export class ShadowDomPage extends BasePage {
  protected readonly path = '/shadowdom';

  readonly guidInput = this.page.locator('guid-generator #editField');
  readonly generateButton = this.page.locator('guid-generator #buttonGenerate');
  readonly copyButton = this.page.locator('guid-generator #buttonCopy');

  async allowClipboardAccess(): Promise<void> {
    await this.page.context().grantPermissions(['clipboard-read', 'clipboard-write']);
  }

  async getClipboardText(): Promise<string> {
    return this.page.evaluate(() => navigator.clipboard.readText());
  }
}
