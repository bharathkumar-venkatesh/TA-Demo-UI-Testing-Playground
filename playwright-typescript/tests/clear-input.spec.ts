import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Clear Input', () => {
  test('Every Input Type Should Be Cleared', async ({ clearInputPage }) => {
    await step('Open the Clear Input page', () => clearInputPage.open());

    await step('Verify that all 9 fields contain text', () =>
      expect(clearInputPage.status).toHaveText('Non-empty fields remaining: 9'));

    for (const { name, field } of clearInputPage.fields) {
      await step(`Clear the ${name} field`, () => field.clear());
    }

    await step('Verify that all fields are empty', () =>
      expect(clearInputPage.status).toHaveText('All fields are cleared!'));
  });
});
