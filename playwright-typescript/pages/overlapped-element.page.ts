import { BasePage } from './base.page';

export class OverlappedElementPage extends BasePage {
  protected readonly path = '/overlapped';

  readonly nameInput = this.page.getByPlaceholder('Name');

  /** Scrolls the input to the top of its container, away from the element that covers it. */
  async scrollToNameInput(): Promise<void> {
    await this.nameInput.evaluate((input) => input.scrollIntoView());
  }
}
