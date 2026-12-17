import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Visibility', () => {
  test('Every Button Should Be Hidden After Clicking Hide', async ({ visibilityPage }) => {
    await step('Open the Visibility page', () => visibilityPage.open());

    await step('Verify that all buttons are visible', async () => {
      for (const button of visibilityPage.allButtons) {
        await expect(button).toBeInViewport();
      }
    });

    await step('Click the Hide button', () => visibilityPage.hideButton.click());

    await step('Verify that the Removed button no longer exists', () =>
      expect(visibilityPage.removedButton).toHaveCount(0));

    await step('Verify that the Zero Width button has no width', () =>
      expect(visibilityPage.zeroWidthButton).toHaveCSS('width', '0px'));

    await step('Verify that the Overlapped button is covered by another element', async () =>
      expect(await visibilityPage.isOverlappedButtonCovered()).toBe(true));

    await step('Verify that the Opacity 0 button is transparent', () =>
      expect(visibilityPage.transparentButton).toHaveCSS('opacity', '0'));

    await step('Verify that the Visibility Hidden button is hidden', () =>
      expect(visibilityPage.invisibleButton).toBeHidden());

    await step('Verify that the Display None button is hidden', () =>
      expect(visibilityPage.notDisplayedButton).toBeHidden());

    await step('Verify that the Offscreen button is outside the visible area', () =>
      expect(visibilityPage.offscreenButton).not.toBeInViewport());
  });
});
