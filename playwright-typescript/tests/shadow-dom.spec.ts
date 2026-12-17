import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Shadow Dom', () => {
  test('Copied Guid Should Match The Generated Guid', async ({ shadowDomPage }) => {
    await step('Allow the page to use the clipboard', () => shadowDomPage.allowClipboardAccess());

    await step('Open the Shadow DOM page', () => shadowDomPage.open());

    await step('Click the generate button', () => shadowDomPage.generateButton.click());

    await step('Verify that a GUID is generated', () =>
      expect(shadowDomPage.guidInput).toHaveValue(/^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/));

    await step('Click the copy button', () => shadowDomPage.copyButton.click());

    await step('Verify that the clipboard contains the generated GUID', async () => {
      const guid = await shadowDomPage.guidInput.inputValue();
      await expect.poll(() => shadowDomPage.getClipboardText()).toBe(guid);
    });
  });
});
