import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Hidden Layers', () => {
  test('Green Button Should Not Be Clickable Twice', async ({ hiddenLayersPage }) => {
    await step('Open the Hidden Layers page', () => hiddenLayersPage.open());

    await step('Click the green button', () => hiddenLayersPage.greenButton.click());

    await step('Verify that a blue button now covers the green button', () =>
      expect(hiddenLayersPage.blueButton).toBeVisible());

    await step('Verify that a second click on the green button is blocked', () =>
      expect(hiddenLayersPage.greenButton.click({ timeout: 2_000 })).rejects.toThrow(
        'intercepts pointer events',
      ));
  });
});
