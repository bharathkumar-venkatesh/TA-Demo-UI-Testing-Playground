import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Load Delay', () => {
  test('Button Should Appear After The Delayed Page Loads', async ({ homePage, loadDelayPage }) => {
    await step('Open the Home page', () => homePage.open());

    await step('Click the Load Delay link', () => homePage.scenarioLink('Load Delay').click());

    await step('Wait for the slow page to load and show the button', () =>
      expect(loadDelayPage.delayedButton).toBeVisible({ timeout: 30_000 }));

    await step('Click the button', () => loadDelayPage.delayedButton.click());
  });
});
