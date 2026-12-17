import { BasePage } from './base.page';

export class HiddenLayersPage extends BasePage {
  protected readonly path = '/hiddenlayers';

  readonly greenButton = this.page.locator('#greenButton');
  readonly blueButton = this.page.locator('#blueButton');
}
