import type { Dialog, Page } from '@playwright/test';

/** Behaviour shared by every page object. */
export abstract class BasePage {
  protected abstract readonly path: string;

  constructor(protected readonly page: Page) {}

  async open(): Promise<void> {
    await this.page.goto(this.path);
  }

  /** Runs an action that opens a browser dialog, answers the dialog and returns its message. */
  protected async answerDialog(
    action: () => Promise<void>,
    answer: (dialog: Dialog) => Promise<void> = (dialog) => dialog.accept(),
  ): Promise<string> {
    const [message] = await Promise.all([this.nextDialog(answer), action()]);
    return message;
  }

  /** Waits for the next browser dialog, answers it and returns its message. */
  protected async nextDialog(
    answer: (dialog: Dialog) => Promise<void> = (dialog) => dialog.accept(),
  ): Promise<string> {
    const dialog = await this.page.waitForEvent('dialog');
    const message = dialog.message();
    await answer(dialog);
    return message;
  }
}
