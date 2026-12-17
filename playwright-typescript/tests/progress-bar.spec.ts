import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Progress Bar', () => {
  test('Progress Bar Should Stop Close To Seventy Five Percent', async ({ progressBarPage }) => {
    const target = 75;
    // The page picks a random speed, so the bar can move a little further while Stop is clicked.
    const tolerance = 10;

    await step('Open the Progress Bar page', () => progressBarPage.open());

    await step('Click the Start button', () => progressBarPage.startButton.click());

    await step(`Wait for ${target}% and click the Stop button`, () => progressBarPage.stopAt(target));

    const progress = await step('Read the value of the stopped progress bar', () =>
      progressBarPage.getProgress());

    await step(`Verify that ${progress}% is within ${tolerance}% of ${target}%`, () => {
      expect(progress).toBeGreaterThanOrEqual(target);
      expect(progress).toBeLessThanOrEqual(target + tolerance);
    });

    await step('Verify that the result shows the difference from the target', () =>
      expect(progressBarPage.result).toContainText(`Result: ${progress - target},`));
  });
});
