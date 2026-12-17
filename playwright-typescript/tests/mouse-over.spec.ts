import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Mouse Over', () => {
  test.beforeEach(async ({ mouseOverPage }) => {
    await step('Open the Mouse Over page', () => mouseOverPage.open());
  });

  test('Click Me Link Should Count Two Clicks', async ({ mouseOverPage }) => {
    await step('Click the "Click me" link for the first time', () => mouseOverPage.clickMeLink.click());

    await step('Click the "Click me" link for the second time', () => mouseOverPage.clickMeLink.click());

    await step('Verify that 2 clicks were counted', () =>
      expect(mouseOverPage.clickMeCount).toHaveText('2'));
  });

  test('Link Button Should Count Two Clicks', async ({ mouseOverPage }) => {
    await step('Click the "Link Button" link for the first time', () => mouseOverPage.linkButton.click());

    await step('Click the "Link Button" link for the second time', () => mouseOverPage.linkButton.click());

    await step('Verify that 2 clicks were counted', () =>
      expect(mouseOverPage.linkButtonCount).toHaveText('2'));
  });
});
