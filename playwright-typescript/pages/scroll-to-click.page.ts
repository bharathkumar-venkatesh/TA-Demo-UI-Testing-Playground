import { BasePage } from './base.page';

export class ScrollToClickPage extends BasePage {
  protected readonly path = '/scrolltoclick';

  readonly pageScrollButton = this.page.locator('#scrollTarget1');
  readonly containerScrollButton = this.page.locator('#scrollTarget2');
  readonly nestedScrollButton = this.page.locator('#scrollTarget3');
  readonly hoverRow = this.page.locator('#targetRow4');
  readonly hoverButton = this.page.locator('#scrollTarget4');
  readonly progress = this.page.locator('#progressText');
}
