import { expect, step, test } from '../fixtures/test-fixtures';

const frames = [
  { title: 'Buttons In The Outer Frame Should Be Clickable', frame: 'outerFrame' },
  { title: 'Buttons In The Inner Frame Should Be Clickable', frame: 'innerFrame' },
] as const;

test.describe('Frames', () => {
  for (const { title, frame } of frames) {
    test(title, async ({ framesPage }) => {
      const { editButton, submitButton, clickMeButton, primaryButton, result } = framesPage[frame];

      await step('Open the Frames page', () => framesPage.open());

      await step('Click the Edit button found by its data attribute', () => editButton.click());
      await step('Verify that the Edit button was pressed', () =>
        expect(result).toHaveText('Button pressed: Edit'));

      await step('Click the Submit button found by its text', () => submitButton.click());
      await step('Verify that the Submit button was pressed', () =>
        expect(result).toHaveText('Button pressed: Submit'));

      await step('Click the "Click me" button found by its name attribute', () => clickMeButton.click());
      await step('Verify that the "Click me" button was pressed', () =>
        expect(result).toHaveText('Button pressed: Click me'));

      await step('Click the Primary button found by its class', () => primaryButton.click());
      await step('Verify that the Primary button was pressed', () =>
        expect(result).toHaveText('Button pressed: Primary'));
    });
  }
});
