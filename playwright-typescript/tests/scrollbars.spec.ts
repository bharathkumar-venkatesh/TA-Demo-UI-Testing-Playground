import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Scrollbars', () => {
  test('Hidden Button Should Be Clickable After Scrolling', async ({ scrollbarsPage }) => {
    await step('Open the Scrollbars page', () => scrollbarsPage.open());

    await step('Verify that the button is outside the visible area', () =>
      expect(scrollbarsPage.hidingButton).not.toBeInViewport());

    await step('Scroll the button into view', () => scrollbarsPage.hidingButton.scrollIntoViewIfNeeded());

    await step('Verify that the button is inside the visible area', () =>
      expect(scrollbarsPage.hidingButton).toBeInViewport());

    await step('Click the button', () => scrollbarsPage.hidingButton.click());
  });
});
