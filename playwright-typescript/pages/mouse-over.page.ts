import { BasePage } from './base.page';

export class MouseOverPage extends BasePage {
  protected readonly path = '/mouseover';

  // Located by text because hovering replaces the element and changes its title.
  readonly clickMeLink = this.page.getByText('Click me', { exact: true });
  readonly linkButton = this.page.getByText('Link Button', { exact: true });
  readonly clickMeCount = this.page.locator('#clickCount');
  readonly linkButtonCount = this.page.locator('#clickButtonCount');
}
