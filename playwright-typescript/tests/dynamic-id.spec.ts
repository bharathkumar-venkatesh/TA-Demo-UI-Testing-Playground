import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Dynamic Id', () => {
  test('Button Should Be Clickable After Its Id Changes', async ({ dynamicIdPage }) => {
    await step('Open the Dynamic ID page', () => dynamicIdPage.open());

    const firstId = await step('Read the current id of the button', () => dynamicIdPage.getButtonId());

    await step('Open the page again to generate a new id', () => dynamicIdPage.open());

    await step('Verify that the id of the button has changed', async () =>
      expect(await dynamicIdPage.getButtonId()).not.toBe(firstId));

    await step('Click the button using its name instead of its id', () => dynamicIdPage.button.click());
  });
});
