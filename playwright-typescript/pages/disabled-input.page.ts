import { BasePage } from './base.page';

export class DisabledInputPage extends BasePage {
  protected readonly path = '/disabledinput';

  readonly inputField = this.page.locator('#inputField');
  readonly enableButton = this.page.locator('#enableButton');
  readonly status = this.page.locator('#opstatus');

  async enterText(text: string): Promise<void> {
    await this.inputField.fill(text);
    await this.inputField.press('Tab');
  }
}
