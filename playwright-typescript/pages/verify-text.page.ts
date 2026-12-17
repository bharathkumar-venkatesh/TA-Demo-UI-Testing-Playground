import { BasePage } from './base.page';

export class VerifyTextPage extends BasePage {
  protected readonly path = '/verifytext';

  // normalize-space() ignores the line breaks and indentation stored in the markup.
  readonly welcomeText = this.page.locator("//span[normalize-space(.)='Welcome UserName!']");
}
