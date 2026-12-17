import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Client Side Delay', () => {
  test('Label Should Appear After The Client Side Calculation', async ({ clientSideDelayPage }) => {
    await step('Open the Client Side Delay page', () => clientSideDelayPage.open());

    await step('Click the button that starts the calculation', () =>
      clientSideDelayPage.triggerButton.click());

    await step('Verify that the loading spinner is displayed', () =>
      expect(clientSideDelayPage.spinner).toBeVisible());

    await step('Wait up to 30 seconds for the label and verify its text', () =>
      expect(clientSideDelayPage.calculatedLabel).toHaveText('Data calculated on the client side.', {
        timeout: 30_000,
      }));

    await step('Click the label', () => clientSideDelayPage.calculatedLabel.click());

    await step('Verify that the loading spinner is hidden', () =>
      expect(clientSideDelayPage.spinner).toBeHidden());
  });
});
