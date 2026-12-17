import { BasePage } from './base.page';

export class ScrollbarsPage extends BasePage {
  protected readonly path = '/scrollbars';

  readonly hidingButton = this.page.getByRole('button', { name: 'Hiding Button' });
}
