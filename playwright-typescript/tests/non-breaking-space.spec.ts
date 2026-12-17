import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Non Breaking Space', () => {
  test('Button Should Be Found Only With A Non Breaking Space', async ({ nonBreakingSpacePage }) => {
    await step('Open the Non-Breaking Space page', () => nonBreakingSpacePage.open());

    await step('Verify that a regular space in the XPath does not find the button', () =>
      expect(nonBreakingSpacePage.buttonWithRegularSpace).toHaveCount(0));

    await step('Click the button using a non-breaking space in the XPath', () =>
      nonBreakingSpacePage.buttonWithNonBreakingSpace.click());
  });
});
