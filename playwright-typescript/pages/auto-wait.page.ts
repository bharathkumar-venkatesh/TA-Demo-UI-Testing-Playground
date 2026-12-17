import { BasePage } from './base.page';

export type ElementType = 'Button' | 'Input' | 'Textarea' | 'Select' | 'Label';
export type ElementProperty = 'Visible' | 'Enabled' | 'Editable' | 'On Top' | 'Non Zero Size';

export class AutoWaitPage extends BasePage {
  protected readonly path = '/autowait';

  readonly elementType = this.page.getByLabel('Choose an element type');
  readonly applyFor3SecondsButton = this.page.getByRole('button', { name: 'Apply 3s' });
  readonly target = this.page.locator('#target');
  readonly status = this.page.locator('#opstatus');

  async selectElementType(type: ElementType): Promise<void> {
    await this.elementType.selectOption({ label: type });
  }

  async turnOffProperty(property: ElementProperty): Promise<void> {
    await this.page.getByRole('checkbox', { name: property }).uncheck();
  }

  async enterTextInTarget(text: string): Promise<void> {
    await this.target.fill(text);
    await this.target.press('Tab');
  }
}
