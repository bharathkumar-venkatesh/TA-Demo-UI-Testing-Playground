import { expect, step, test } from '../fixtures/test-fixtures';
import type { ElementProperty, ElementType } from '../pages/auto-wait.page';

const clickCases: { title: string; type: ElementType; property: ElementProperty }[] = [
  { title: 'Button Should Be Clicked Once It Is Visible', type: 'Button', property: 'Visible' },
  { title: 'Button Should Be Clicked Once It Is Enabled', type: 'Button', property: 'Enabled' },
  { title: 'Button Should Be Clicked Once It Is On Top', type: 'Button', property: 'On Top' },
  { title: 'Button Should Be Clicked Once It Has A Size', type: 'Button', property: 'Non Zero Size' },
  { title: 'Label Should Be Clicked Once It Is Visible', type: 'Label', property: 'Visible' },
];

const textCases: { title: string; type: ElementType; property: ElementProperty }[] = [
  { title: 'Input Should Accept Text Once It Is Editable', type: 'Input', property: 'Editable' },
  { title: 'Textarea Should Accept Text Once It Is Enabled', type: 'Textarea', property: 'Enabled' },
];

test.describe('Auto Wait', () => {
  test.beforeEach(async ({ autoWaitPage }) => {
    await step('Open the Auto Wait page', () => autoWaitPage.open());
  });

  for (const { title, type, property } of clickCases) {
    test(title, async ({ autoWaitPage }) => {
      await step(`Choose the ${type} element type`, () => autoWaitPage.selectElementType(type));

      await step(`Turn off the "${property}" property`, () => autoWaitPage.turnOffProperty(property));

      await step('Apply the settings for 3 seconds', () => autoWaitPage.applyFor3SecondsButton.click());

      await step(`Click the ${type} as soon as it is ready`, () => autoWaitPage.target.click());

      await step('Verify that the click was registered', () =>
        expect(autoWaitPage.status).toHaveText('Target clicked.'));
    });
  }

  for (const { title, type, property } of textCases) {
    test(title, async ({ autoWaitPage }) => {
      await step(`Choose the ${type} element type`, () => autoWaitPage.selectElementType(type));

      await step(`Turn off the "${property}" property`, () => autoWaitPage.turnOffProperty(property));

      await step('Apply the settings for 3 seconds', () => autoWaitPage.applyFor3SecondsButton.click());

      await step(`Enter "Hello" into the ${type} as soon as it is ready`, () =>
        autoWaitPage.enterTextInTarget('Hello'));

      await step('Verify that the text was registered', () =>
        expect(autoWaitPage.status).toHaveText('Text: Hello'));
    });
  }

  test('Select Should Accept A Choice Once It Is Enabled', async ({ autoWaitPage }) => {
    await step('Choose the Select element type', () => autoWaitPage.selectElementType('Select'));

    await step('Turn off the "Enabled" property', () => autoWaitPage.turnOffProperty('Enabled'));

    await step('Apply the settings for 3 seconds', () => autoWaitPage.applyFor3SecondsButton.click());

    await step('Choose "Item 2" as soon as the Select is ready', () =>
      autoWaitPage.target.selectOption('Item 2'));

    await step('Verify that the choice was registered', () =>
      expect(autoWaitPage.status).toHaveText('Selected: Item 2'));
  });
});
