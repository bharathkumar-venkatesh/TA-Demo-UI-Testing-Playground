import type { Locator } from '@playwright/test';
import { BasePage } from './base.page';

export class CssSelectorsPage extends BasePage {
  protected readonly path = '/cssselectors';

  // Id and class selectors
  readonly primaryButton = this.page.locator('#primary-btn');
  readonly groupButtons = this.page.locator('.css-btn-group .css-btn');
  readonly highlightedButton = this.page.locator('.css-btn.highlight');

  // Attribute selectors
  readonly userNameInput = this.page.locator('[data-testid="username-input"]');
  readonly emailInput = this.page.locator('input[type="email"]');
  readonly externalLink = this.page.locator('a[href^="https://"][target="_blank"]');
  readonly activeBadge = this.page.locator('[data-status="active"]');

  // Combinators
  readonly listItems = this.page.locator('#combo-container > .combo-list > .combo-item');
  readonly specialItem = this.page.locator('.combo-item.special');
  readonly adjacentSibling = this.page.locator('.first-para + p');
  readonly generalSibling = this.page.locator('.first-para ~ span');

  // Visibility states
  readonly visibleButton = this.page.locator('#visible-btn');
  readonly displayNoneButton = this.page.locator('#hidden-display');
  readonly visibilityHiddenButton = this.page.locator('#hidden-visibility');
  readonly zeroSizeParentButton = this.page.locator('#hidden-overflow');
  readonly transparentButton = this.page.locator('#hidden-opacity');
  readonly offscreenButton = this.page.locator('#hidden-offscreen');

  tableCell(row: number, column: number): Locator {
    return this.page.locator(`#selector-table tr:nth-child(${row}) td:nth-child(${column})`);
  }

  // Playwright CSS selectors pierce every open shadow root.
  shadowButton(level: number): Locator {
    return this.page.locator(`css-outer-component #shadow-btn-l${level}`);
  }

  shadowInput(level: number): Locator {
    return this.page.locator(`css-outer-component #shadow-input-l${level}`);
  }
}
