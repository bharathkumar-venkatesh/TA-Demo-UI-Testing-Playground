import { BasePage } from './base.page';

export class LoadDelayPage extends BasePage {
  protected readonly path = '/loaddelay';

  readonly delayedButton = this.page.getByRole('button', { name: 'Button Appearing After Delay' });
}
