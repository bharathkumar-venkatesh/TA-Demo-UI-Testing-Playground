import { expect, step, test } from '../fixtures/test-fixtures';
import { scenarios } from '../test-data/scenarios';

test.describe('Home', () => {
  test.beforeEach(async ({ homePage }) => {
    await step('Open the Home page', () => homePage.open());
  });

  test('Home Page Should List Every Scenario With The Correct Link', async ({ homePage }) => {
    await step('Verify the page title', () => expect(homePage.title).toContainText('UI Test Automation'));

    await step(`Verify that ${scenarios.length} scenarios are listed`, () =>
      expect(homePage.scenarioLinks).toHaveCount(scenarios.length));

    for (const { name, path } of scenarios) {
      await step(`Verify that the "${name}" link points to ${path}`, () =>
        expect(homePage.scenarioLink(name)).toHaveAttribute('href', path));
    }
  });

  test('Resources Link Should Open The Resources Page', async ({ homePage }) => {
    await step('Click the Resources link in the navigation bar', () => homePage.resourcesLink.click());

    await step('Verify that the Resources page is displayed', () =>
      expect(homePage.resourcesHeading).toBeVisible());
  });
});
