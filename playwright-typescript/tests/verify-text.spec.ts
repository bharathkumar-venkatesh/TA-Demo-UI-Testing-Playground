import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Verify Text', () => {
  test('Welcome Text Should Be Found Despite Extra Whitespace', async ({ verifyTextPage }) => {
    await step('Open the Verify Text page', () => verifyTextPage.open());

    await step('Verify that the text "Welcome UserName!" is displayed', () =>
      expect(verifyTextPage.welcomeText).toBeVisible());
  });
});
