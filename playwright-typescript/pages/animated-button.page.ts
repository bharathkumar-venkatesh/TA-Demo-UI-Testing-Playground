import { BasePage } from './base.page';

export class AnimatedButtonPage extends BasePage {
  protected readonly path = '/animation';

  readonly startAnimationButton = this.page.getByRole('button', { name: 'Start Animation' });
  readonly movingTarget = this.page.getByRole('button', { name: 'Moving Target' });
  readonly status = this.page.locator('#opstatus');
}
