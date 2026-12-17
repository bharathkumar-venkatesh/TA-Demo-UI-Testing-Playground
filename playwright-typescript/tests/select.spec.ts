import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Select', () => {
  test.beforeEach(async ({ selectPage }) => {
    await step('Open the Select page', () => selectPage.open());
  });

  test('Language Should Be Selected By Text', async ({ selectPage }) => {
    await step('Select "Python" by its text', () =>
      selectPage.selectByText(selectPage.languageSelect, 'Python'));

    await step('Verify that Python is selected', () =>
      expect(selectPage.languageStatus).toHaveText('Selected: Python (value: py)'));
  });

  test('Product Should Be Selected By Value', async ({ selectPage }) => {
    await step('Select the product version with the value "v2.1"', () =>
      selectPage.selectByValue(selectPage.productSelect, 'v2.1'));

    await step('Verify that Release 2.1 is selected', () =>
      expect(selectPage.productStatus).toHaveText('Selected: Release 2.1 (value: v2.1)'));
  });

  test('Product Should Be Selected By Pattern', async ({ selectPage }) => {
    await step('Select the product version that ends with "Beta"', () =>
      selectPage.selectByPattern(selectPage.productSelect, /Beta$/));

    await step('Verify that Release 3.0 Beta is selected', () =>
      expect(selectPage.productStatus).toHaveText('Selected: Release 3.0 Beta (value: v3.0-beta)'));
  });

  test('City With Non Breaking Spaces Should Be Selected', async ({ selectPage }) => {
    await step('Select "Salt Lake City", whose text contains non-breaking spaces', () =>
      selectPage.selectByPattern(selectPage.citySelect, /^Salt\sLake\sCity$/));

    await step('Verify that Salt Lake City is selected', () =>
      expect(selectPage.cityStatus).toHaveText('Selected: Salt Lake City (value: slc)'));
  });

  test('Multiple Colors Should Be Selected And Cleared', async ({ selectPage }) => {
    await step('Select Red, Blue and Orange', () =>
      selectPage.selectByText(selectPage.colorsSelect, 'Red', 'Blue', 'Orange'));

    await step('Verify that the three colors are selected', () =>
      expect(selectPage.colorsStatus).toHaveText('Selected: Red, Blue, Orange'));

    await step('Clear the selection', () => selectPage.clearSelection(selectPage.colorsSelect));

    await step('Verify that no color is selected', () =>
      expect(selectPage.colorsStatus).toHaveText('Selected: none'));
  });

  test('Preselected Fruits Should Be Changed', async ({ selectPage }) => {
    await step('Verify that Apple, Cherry and Grape are preselected', () =>
      expect(selectPage.fruitsStatus).toHaveText('Selected: Apple, Cherry, Grape'));

    await step('Remove Cherry from the selection and add Fig', () =>
      selectPage.selectByText(selectPage.fruitsSelect, 'Apple', 'Fig', 'Grape'));

    await step('Verify that Apple, Fig and Grape are selected', () =>
      expect(selectPage.fruitsStatus).toHaveText('Selected: Apple, Fig, Grape'));
  });
});
