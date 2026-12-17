import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Alerts', () => {
  test.beforeEach(async ({ alertsPage }) => {
    await step('Open the Alerts page', () => alertsPage.open());
  });

  test('Alert Should Be Accepted', async ({ alertsPage }) => {
    const message = await step('Click the Alert button and accept the alert', () => alertsPage.acceptAlert());

    await step('Verify the alert message', () => expect(message).toContain('Today is a working day.'));
  });

  test('Confirm Should Reply Yes When Accepted', async ({ alertsPage }) => {
    const { question, reply } = await step('Click the Confirm button and choose OK', () =>
      alertsPage.acceptConfirm());

    await step('Verify the confirm message', () => expect(question).toContain('Do you agree?'));

    await step('Verify that the reply is "Yes"', () => expect(reply).toBe('Yes'));
  });

  test('Confirm Should Reply No When Dismissed', async ({ alertsPage }) => {
    const { reply } = await step('Click the Confirm button and choose Cancel', () =>
      alertsPage.dismissConfirm());

    await step('Verify that the reply is "No"', () => expect(reply).toBe('No'));
  });

  test('Prompt Should Return The Entered Value', async ({ alertsPage }) => {
    const { question, reply } = await step('Click the Prompt button and answer "dogs"', () =>
      alertsPage.answerPrompt('dogs'));

    await step('Verify the prompt message', () => expect(question).toContain('Enter your value:'));

    await step('Verify that the reply contains "dogs"', () => expect(reply).toBe('User value: dogs'));
  });

  test('Prompt Should Return No Answer When Dismissed', async ({ alertsPage }) => {
    const { reply } = await step('Click the Prompt button and choose Cancel', () =>
      alertsPage.dismissPrompt());

    await step('Verify that the reply is "no answer"', () => expect(reply).toBe('User value: no answer'));
  });
});
