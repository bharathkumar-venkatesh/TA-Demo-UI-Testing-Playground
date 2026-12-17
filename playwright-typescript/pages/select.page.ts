import type { Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class SelectPage extends BasePage {
  protected readonly path = '/select';

  readonly languageSelect = this.page.locator('#selectLanguage');
  readonly languageStatus = this.page.locator('#statusLanguage');
  readonly citySelect = this.page.locator('#selectCity');
  readonly cityStatus = this.page.locator('#statusCity');
  readonly productSelect = this.page.locator('#selectProduct');
  readonly productStatus = this.page.locator('#statusProduct');
  readonly colorsSelect = this.page.locator('#selectColors');
  readonly colorsStatus = this.page.locator('#statusColors');
  readonly fruitsSelect = this.page.locator('#selectFruits');
  readonly fruitsStatus = this.page.locator('#statusFruits');

  async selectByText(select: Locator, ...texts: string[]): Promise<void> {
    await select.selectOption(texts.map((label) => ({ label })));
  }

  async selectByValue(select: Locator, value: string): Promise<void> {
    await select.selectOption({ value });
  }

  /** Selects the first option whose text matches the pattern. */
  async selectByPattern(select: Locator, pattern: RegExp): Promise<void> {
    const optionTexts = await select.locator('option').allTextContents();
    await select.selectOption({ index: optionTexts.findIndex((text) => pattern.test(text)) });
  }

  async clearSelection(select: Locator): Promise<void> {
    await select.selectOption([]);
  }
}
