import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Text Input', () => {
  test('Button Name Should Change To The Entered Text', async ({ textInputPage }) => {
    const newName = 'Renamed Button';

    await step('Open the Text Input page', () => textInputPage.open());

    await step(`Type "${newName}" into the input field`, () => textInputPage.typeButtonName(newName));

    await step('Click the button to apply the new name', () => textInputPage.updatingButton.click());

    await step(`Verify that the button is named "${newName}"`, () =>
      expect(textInputPage.updatingButton).toHaveText(newName));
  });
});
