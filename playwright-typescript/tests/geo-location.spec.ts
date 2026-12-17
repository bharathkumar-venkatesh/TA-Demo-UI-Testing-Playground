import { expect, step, test } from '../fixtures/test-fixtures';

test.describe('Geo Location', () => {
  test('Coordinates Should Be Displayed When Access Is Allowed', async ({ geoLocationPage }) => {
    await step('Allow location access and set the location to London', () =>
      geoLocationPage.allowLocationAccess({ latitude: 51.507351, longitude: -0.127758 }));

    await step('Open the Geo Location page', () => geoLocationPage.open());

    await step('Click the Request Location button', () => geoLocationPage.requestLocationButton.click());

    await step('Verify that the coordinates of London are displayed', () =>
      expect(geoLocationPage.location).toHaveText('51.507351, -0.127758'));
  });

  test('Location Should Be Unavailable When Access Is Denied', async ({ geoLocationPage }) => {
    await step('Deny location access', () => geoLocationPage.denyLocationAccess());

    await step('Open the Geo Location page', () => geoLocationPage.open());

    await step('Click the Request Location button', () => geoLocationPage.requestLocationButton.click());

    await step('Verify that the location is unavailable', () =>
      expect(geoLocationPage.location).toHaveText('unavailable'));
  });
});
