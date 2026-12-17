import { BasePage } from './base.page';

export class ProgressBarPage extends BasePage {
  protected readonly path = '/progressbar';

  readonly startButton = this.page.getByRole('button', { name: 'Start' });
  readonly stopButton = this.page.getByRole('button', { name: 'Stop' });
  readonly progressBar = this.page.getByRole('progressbar');
  readonly result = this.page.locator('#result');

  async stopAt(percentage: number): Promise<void> {
    // The mouse is placed on the Stop button first, so that stopping takes a single quick click.
    await this.stopButton.hover();
    await this.page.waitForFunction(
      (target) => Number(document.querySelector('#progressBar')?.getAttribute('aria-valuenow')) >= target,
      percentage,
    );
    await this.page.mouse.down();
    await this.page.mouse.up();
  }

  async getProgress(): Promise<number> {
    return Number(await this.progressBar.getAttribute('aria-valuenow'));
  }
}
