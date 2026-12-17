import { BasePage } from './base.page';

export class SampleAppPage extends BasePage {
  protected readonly path = '/sampleapp';

  // The ids of both inputs are generated on every page load, so the stable name attribute is used.
  readonly userNameInput = this.page.locator('input[name="UserName"]');
  readonly passwordInput = this.page.locator('input[name="Password"]');
  readonly loginButton = this.page.locator('#login');
  readonly status = this.page.locator('#loginstatus');

  async logIn(userName: string, password: string): Promise<void> {
    await this.userNameInput.fill(userName);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async logOut(): Promise<void> {
    await this.loginButton.click();
  }
}
