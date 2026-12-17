import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Scroll To Click', () => {
  test('Every Hidden Button Should Be Clicked', async ({ scrollToClickPage }) => {
    await step('Open the Scroll to Click page', () => scrollToClickPage.open());

    await step('Scroll down the page and click Button 1', () => scrollToClickPage.pageScrollButton.click());

    await step('Scroll inside the container and click Button 2', () =>
      scrollToClickPage.containerScrollButton.click());

    await step('Scroll both nested containers and click Button 3', () =>
      scrollToClickPage.nestedScrollButton.click());

    await step('Verify that 3 of 4 buttons are clicked', () =>
      expect(scrollToClickPage.progress).toHaveText('Buttons clicked: 3 / 4'));

    await step('Hover over the "Weekly status report" row to reveal the Flag button', () =>
      scrollToClickPage.hoverRow.hover());

    await step('Click the Flag button', () => scrollToClickPage.hoverButton.click());

    await step('Verify that all buttons are clicked', () =>
      expect(scrollToClickPage.progress).toHaveText('All buttons clicked!'));
  });
});
