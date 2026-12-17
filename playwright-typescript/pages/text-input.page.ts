import { BasePage } from './base.page';

export class TextInputPage extends BasePage {
  protected readonly path = '/textinput';

  readonly nameInput = this.page.getByLabel('Set New Button Name');
  readonly updatingButton = this.page.locator('#updatingButton');

  /** Types one key at a time, the way a physical keyboard does. */
  async typeButtonName(name: string): Promise<void> {
    await this.nameInput.pressSequentially(name);
  }
}
