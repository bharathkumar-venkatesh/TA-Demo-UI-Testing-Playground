import { BasePage } from './base.page';

export class AjaxDataPage extends BasePage {
  protected readonly path = '/ajax';

  readonly triggerButton = this.page.getByRole('button', { name: 'Button Triggering AJAX Request' });
  readonly spinner = this.page.locator('#spinner');
  readonly loadedLabel = this.page.locator('#content .bg-success');
}
