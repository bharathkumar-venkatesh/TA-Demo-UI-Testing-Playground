import type { Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class HomePage extends BasePage {
  protected readonly path = '/home';

  readonly title = this.page.locator('#title');
  readonly scenarioLinks = this.page.locator('#overview h3 a');
  readonly resourcesLink = this.page.getByRole('link', { name: 'Resources' });
  readonly resourcesHeading = this.page.getByRole('heading', { name: 'Resources' });

  scenarioLink(name: string): Locator {
    return this.page.locator('#overview').getByRole('link', { name, exact: true });
  }
}
