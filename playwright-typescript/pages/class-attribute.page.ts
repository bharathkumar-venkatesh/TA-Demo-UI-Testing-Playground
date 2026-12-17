import { BasePage } from './base.page';

export class ClassAttributePage extends BasePage {
  protected readonly path = '/classattr';

  // Matches the whole class token, so it works wherever "btn-primary" sits in the class attribute.
  readonly primaryButton = this.page.locator(
    "//button[contains(concat(' ', normalize-space(@class), ' '), ' btn-primary ')]",
  );

  async clickPrimaryButtonAndAcceptAlert(): Promise<string> {
    return this.answerDialog(() => this.primaryButton.click());
  }
}
