import { BasePage } from './base.page';

export class VisibilityPage extends BasePage {
  protected readonly path = '/visibility';

  readonly hideButton = this.page.locator('#hideButton');
  readonly removedButton = this.page.locator('#removedButton');
  readonly zeroWidthButton = this.page.locator('#zeroWidthButton');
  readonly overlappedButton = this.page.locator('#overlappedButton');
  readonly transparentButton = this.page.locator('#transparentButton');
  readonly invisibleButton = this.page.locator('#invisibleButton');
  readonly notDisplayedButton = this.page.locator('#notdisplayedButton');
  readonly offscreenButton = this.page.locator('#offscreenButton');

  readonly allButtons = [
    this.hideButton,
    this.removedButton,
    this.zeroWidthButton,
    this.overlappedButton,
    this.transparentButton,
    this.invisibleButton,
    this.notDisplayedButton,
    this.offscreenButton,
  ];

  /** Checks whether another element is painted over the centre of the overlapped button. */
  async isOverlappedButtonCovered(): Promise<boolean> {
    return this.overlappedButton.evaluate((button) => {
      const { left, top, width, height } = button.getBoundingClientRect();
      return document.elementFromPoint(left + width / 2, top + height / 2) !== button;
    });
  }
}
