import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Class Attribute', () => {
  test('Primary Button Should Be Found By Its Class', async ({ classAttributePage }) => {
    await step('Open the Class Attribute page', () => classAttributePage.open());

    const alertMessage = await step('Click the blue primary button and accept the alert', () =>
      classAttributePage.clickPrimaryButtonAndAcceptAlert());

    await step('Verify the alert message', () => expect(alertMessage).toBe('Primary button pressed'));
  });
});
