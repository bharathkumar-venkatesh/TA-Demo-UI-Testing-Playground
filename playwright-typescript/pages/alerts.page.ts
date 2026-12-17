import { BasePage } from './base.page';

/** The message of a dialog and the message of the alert that reports the given answer. */
type DialogConversation = { question: string; reply: string };

export class AlertsPage extends BasePage {
  protected readonly path = '/alerts';

  readonly alertButton = this.page.locator('#alertButton');
  readonly confirmButton = this.page.locator('#confirmButton');
  readonly promptButton = this.page.locator('#promptButton');

  async acceptAlert(): Promise<string> {
    return this.answerDialog(() => this.alertButton.click());
  }

  async acceptConfirm(): Promise<DialogConversation> {
    const question = await this.answerDialog(() => this.confirmButton.click());
    return { question, reply: await this.nextDialog() };
  }

  async dismissConfirm(): Promise<DialogConversation> {
    const question = await this.answerDialog(
      () => this.confirmButton.click(),
      (dialog) => dialog.dismiss(),
    );
    return { question, reply: await this.nextDialog() };
  }

  async answerPrompt(answer: string): Promise<DialogConversation> {
    const question = await this.answerDialog(
      () => this.promptButton.click(),
      (dialog) => dialog.accept(answer),
    );
    return { question, reply: await this.nextDialog() };
  }

  async dismissPrompt(): Promise<DialogConversation> {
    const question = await this.answerDialog(
      () => this.promptButton.click(),
      (dialog) => dialog.dismiss(),
    );
    return { question, reply: await this.nextDialog() };
  }
}
