import { BasePage } from './base.page';

export class ClientSideDelayPage extends BasePage {
  protected readonly path = '/clientdelay';

  readonly triggerButton = this.page.getByRole('button', { name: 'Button Triggering Client Side Logic' });
  readonly spinner = this.page.locator('#spinner');
  readonly calculatedLabel = this.page.locator('#content .bg-success');
}
