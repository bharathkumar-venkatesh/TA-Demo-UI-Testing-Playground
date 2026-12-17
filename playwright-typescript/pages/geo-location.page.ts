import type { Geolocation } from '@playwright/test';
import { BasePage } from './base.page';

export class GeoLocationPage extends BasePage {
  protected readonly path = '/geolocation';

  readonly requestLocationButton = this.page.getByRole('button', { name: 'Request Location' });
  readonly location = this.page.locator('#location');

  async allowLocationAccess(geolocation: Geolocation): Promise<void> {
    await this.page.context().grantPermissions(['geolocation']);
    await this.page.context().setGeolocation(geolocation);
  }

  /** Without a granted permission the browser answers every location request with "denied". */
  async denyLocationAccess(): Promise<void> {
    await this.page.context().clearPermissions();
  }
}
