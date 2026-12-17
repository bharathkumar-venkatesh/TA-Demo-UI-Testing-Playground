import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Animated Button', () => {
  test('Moving Target Should Be Clicked After The Animation Ends', async ({ animatedButtonPage }) => {
    await step('Open the Animated Button page', () => animatedButtonPage.open());

    await step('Click the Start Animation button', () => animatedButtonPage.startAnimationButton.click());

    await step('Verify that the target is moving', () =>
      expect(animatedButtonPage.movingTarget).toContainClass('spin'));

    await step('Wait for the animation to finish', () =>
      expect(animatedButtonPage.status).toHaveText('Animation done'));

    await step('Click the Moving Target button', () => animatedButtonPage.movingTarget.click());

    await step('Verify that the target was not spinning when it was clicked', () =>
      expect(animatedButtonPage.status).toHaveText(
        "Moving Target clicked. It's class name is 'btn btn-primary'",
      ));
  });
});
