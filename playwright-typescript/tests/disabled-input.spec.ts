import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Disabled Input', () => {
  test('Text Should Be Entered Once The Input Is Enabled', async ({ disabledInputPage }) => {
    const text = 'New Value';

    await step('Open the Disabled Input page', () => disabledInputPage.open());

    await step('Click the button that enables the input after 5 seconds', () =>
      disabledInputPage.enableButton.click());

    await step('Verify that the input is disabled', () =>
      expect(disabledInputPage.inputField).toBeDisabled());

    await step('Wait for the input to become enabled', () =>
      expect(disabledInputPage.inputField).toBeEnabled());

    await step(`Enter "${text}" into the input`, () => disabledInputPage.enterText(text));

    await step('Verify that the status shows the new value', () =>
      expect(disabledInputPage.status).toHaveText(`Value changed to: ${text}`));
  });
});
