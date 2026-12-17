import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Ajax Data', () => {
  test('Label Should Appear After The Ajax Request Completes', async ({ ajaxDataPage }) => {
    await step('Open the AJAX Data page', () => ajaxDataPage.open());

    await step('Click the button that sends the AJAX request', () => ajaxDataPage.triggerButton.click());

    await step('Verify that the loading spinner is displayed', () =>
      expect(ajaxDataPage.spinner).toBeVisible());

    await step('Wait up to 30 seconds for the label and verify its text', () =>
      expect(ajaxDataPage.loadedLabel).toHaveText('Data loaded with AJAX get request.', { timeout: 30_000 }));

    await step('Click the label', () => ajaxDataPage.loadedLabel.click());

    await step('Verify that the loading spinner is hidden', () => expect(ajaxDataPage.spinner).toBeHidden());
  });
});
