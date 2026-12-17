import { BasePage } from './base.page';

export class ClickPage extends BasePage {
  protected readonly path = '/click';

  readonly button = this.page.locator('#badButton');

  /** Triggers the click from JavaScript instead of moving the mouse. */
  async clickButtonWithDomEvent(): Promise<void> {
    await this.button.dispatchEvent('click');
  }
}
