import type { Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class ClearInputPage extends BasePage {
  protected readonly path = '/clearinput';

  readonly status = this.page.locator('#opstatus');
  readonly fields: { name: string; field: Locator }[] = [
    { name: 'Text', field: this.page.locator('#clearInput') },
    { name: 'Textarea', field: this.page.locator('#clearTextarea') },
    { name: 'Password', field: this.page.locator('#clearPassword') },
    { name: 'Email', field: this.page.locator('#clearEmail') },
    { name: 'Number', field: this.page.locator('#clearNumber') },
    { name: 'Search', field: this.page.locator('#clearSearch') },
    { name: 'Url', field: this.page.locator('#clearUrl') },
    { name: 'Telephone', field: this.page.locator('#clearTel') },
    { name: 'Content Editable', field: this.page.locator('#clearContentEditable') },
  ];
}
