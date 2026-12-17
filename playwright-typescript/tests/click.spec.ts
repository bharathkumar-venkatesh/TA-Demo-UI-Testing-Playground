import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Click', () => {
  test.beforeEach(async ({ clickPage }) => {
    await step('Open the Click page', () => clickPage.open());
  });

  test('Button Should Turn Green After A Mouse Click', async ({ clickPage }) => {
    await step('Click the button with the mouse', () => clickPage.button.click());

    await step('Verify that the button is green', () =>
      expect(clickPage.button).toHaveClass('btn btn-success'));
  });

  test('Button Should Ignore A Dom Click Event', async ({ clickPage }) => {
    await step('Click the button with a DOM event', () => clickPage.clickButtonWithDomEvent());

    await step('Verify that the button is still blue', () =>
      expect(clickPage.button).toHaveClass('btn btn-primary'));
  });
});
