import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Overlapped Element', () => {
  test('Text Should Be Entered After Scrolling To The Input', async ({ overlappedElementPage }) => {
    const name = 'Test Name';

    await step('Open the Overlapped Element page', () => overlappedElementPage.open());

    await step('Scroll the Name input away from the element that covers it', () =>
      overlappedElementPage.scrollToNameInput());

    await step(`Type "${name}" into the Name input`, () =>
      overlappedElementPage.nameInput.pressSequentially(name));

    await step(`Verify that the Name input contains "${name}"`, () =>
      expect(overlappedElementPage.nameInput).toHaveValue(name));
  });
});
