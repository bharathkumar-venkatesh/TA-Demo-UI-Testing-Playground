import { BasePage } from './base.page';

export class NonBreakingSpacePage extends BasePage {
  protected readonly path = '/nbsp';

  readonly buttonWithRegularSpace = this.page.locator("//button[text()='My Button']");
  readonly buttonWithNonBreakingSpace = this.page.locator("//button[text()='My\u00a0Button']");
}
