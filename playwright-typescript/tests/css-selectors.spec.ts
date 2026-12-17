import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Css Selectors', () => {
  test.beforeEach(async ({ cssSelectorsPage }) => {
    await step('Open the CSS Selectors page', () => cssSelectorsPage.open());
  });

  test('Elements Should Be Found By Id And Class', async ({ cssSelectorsPage }) => {
    await step('Verify the button found by its id', () =>
      expect(cssSelectorsPage.primaryButton).toHaveText('Primary Button'));

    await step('Verify the group of buttons found by a shared class', () =>
      expect(cssSelectorsPage.groupButtons).toHaveText(['First', 'Second', 'Third']));

    await step('Verify the button found by two combined classes', () =>
      expect(cssSelectorsPage.highlightedButton).toHaveText('Third'));
  });

  test('Elements Should Be Found By Attribute', async ({ cssSelectorsPage }) => {
    await step('Enter a user name into the input found by its test id', () =>
      cssSelectorsPage.userNameInput.fill('TestUser'));

    await step('Verify the value of the user name input', () =>
      expect(cssSelectorsPage.userNameInput).toHaveValue('TestUser'));

    await step('Verify the input found by its type', () =>
      expect(cssSelectorsPage.emailInput).toHaveAttribute('placeholder', 'Email'));

    await step('Verify the link found by the start of its address', () =>
      expect(cssSelectorsPage.externalLink).toHaveText('External Link'));

    await step('Verify the badge found by its status', () =>
      expect(cssSelectorsPage.activeBadge).toHaveText('Active'));
  });

  test('Elements Should Be Found By Combinators', async ({ cssSelectorsPage }) => {
    await step('Verify the list items found with the child combinator', () =>
      expect(cssSelectorsPage.listItems).toHaveText(['Item 1', 'Item 2 (special)', 'Item 3']));

    await step('Verify the special list item', () =>
      expect(cssSelectorsPage.specialItem).toHaveText('Item 2 (special)'));

    await step('Verify the paragraph found with the adjacent sibling combinator', () =>
      expect(cssSelectorsPage.adjacentSibling).toHaveText('Second paragraph (adjacent sibling)'));

    await step('Verify the span found with the general sibling combinator', () =>
      expect(cssSelectorsPage.generalSibling).toHaveText('Following span (general sibling)'));
  });

  test('Table Cells Should Be Found By Position', async ({ cssSelectorsPage }) => {
    await step('Verify the second cell of the third row', () =>
      expect(cssSelectorsPage.tableCell(3, 2)).toHaveText('Row 3, Cell 2'));

    await step('Verify the first cell of the fourth row', () =>
      expect(cssSelectorsPage.tableCell(4, 1)).toHaveText('Row 4, Cell 1'));
  });

  test('Hidden Buttons Should Not Be Visible', async ({ cssSelectorsPage }) => {
    await step('Verify that the visible button is visible', () =>
      expect(cssSelectorsPage.visibleButton).toBeVisible());

    await step('Verify that the "display: none" button is hidden', () =>
      expect(cssSelectorsPage.displayNoneButton).toBeHidden());

    await step('Verify that the "visibility: hidden" button is hidden', () =>
      expect(cssSelectorsPage.visibilityHiddenButton).toBeHidden());

    await step('Verify that the button inside a zero-size parent cannot be seen', () =>
      expect(cssSelectorsPage.zeroSizeParentButton).not.toBeInViewport());

    await step('Verify that the "opacity: 0" button is transparent', () =>
      expect(cssSelectorsPage.transparentButton).toHaveCSS('opacity', '0'));

    await step('Verify that the offscreen button cannot be seen', () =>
      expect(cssSelectorsPage.offscreenButton).not.toBeInViewport());
  });

  test('Elements Should Be Found In Every Shadow Dom Level', async ({ cssSelectorsPage }) => {
    for (const level of [1, 2, 3]) {
      await step(`Verify the button in shadow DOM level ${level}`, () =>
        expect(cssSelectorsPage.shadowButton(level)).toHaveText(`Level ${level} Button`));

      await step(`Enter text into the input in shadow DOM level ${level}`, () =>
        cssSelectorsPage.shadowInput(level).fill(`Level ${level} Text`));

      await step(`Verify the text of the input in shadow DOM level ${level}`, () =>
        expect(cssSelectorsPage.shadowInput(level)).toHaveValue(`Level ${level} Text`));
    }
  });
});
