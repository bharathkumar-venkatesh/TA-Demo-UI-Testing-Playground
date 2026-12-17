import { BasePage } from './base.page';

export class DynamicIdPage extends BasePage {
  protected readonly path = '/dynamicid';

  // Located by its visible name because the id changes on every page load.
  readonly button = this.page.getByRole('button', { name: 'Button with Dynamic ID' });

  async getButtonId(): Promise<string | null> {
    return this.button.getAttribute('id');
  }
}
