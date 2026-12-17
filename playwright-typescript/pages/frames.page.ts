import type { FrameLocator, Locator } from '@playwright/test';
import { BasePage } from './base.page';

/** The buttons and result label that both frames contain. */
class FrameContent {
  readonly editButton: Locator;
  readonly submitButton: Locator;
  readonly clickMeButton: Locator;
  readonly primaryButton: Locator;
  readonly result: Locator;

  constructor(frame: FrameLocator) {
    this.editButton = frame.locator('[data-action="edit"]');
    this.submitButton = frame.getByText('Submit', { exact: true });
    this.clickMeButton = frame.locator('[name="my-button"]');
    this.primaryButton = frame.locator("//button[contains(@class, 'btn-class')]");
    this.result = frame.locator('#result');
  }
}

export class FramesPage extends BasePage {
  protected readonly path = '/frames';

  private readonly outerFrameLocator = this.page.frameLocator('#frame-outer');
  readonly outerFrame = new FrameContent(this.outerFrameLocator);
  readonly innerFrame = new FrameContent(this.outerFrameLocator.frameLocator('#frame-inner'));
}
