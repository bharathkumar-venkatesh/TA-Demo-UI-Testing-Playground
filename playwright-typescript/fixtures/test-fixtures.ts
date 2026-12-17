import { test as base, type Page } from '@playwright/test';
import { AjaxDataPage } from '../pages/ajax-data.page';
import { AlertsPage } from '../pages/alerts.page';
import { AnimatedButtonPage } from '../pages/animated-button.page';
import { AutoWaitPage } from '../pages/auto-wait.page';
import { ClassAttributePage } from '../pages/class-attribute.page';
import { ClearInputPage } from '../pages/clear-input.page';
import { ClickPage } from '../pages/click.page';
import { ClientSideDelayPage } from '../pages/client-side-delay.page';
import { CssSelectorsPage } from '../pages/css-selectors.page';
import { DisabledInputPage } from '../pages/disabled-input.page';
import { DynamicIdPage } from '../pages/dynamic-id.page';
import { DynamicTablePage } from '../pages/dynamic-table.page';
import { FileUploadPage } from '../pages/file-upload.page';
import { FramesPage } from '../pages/frames.page';
import { GeoLocationPage } from '../pages/geo-location.page';
import { HiddenLayersPage } from '../pages/hidden-layers.page';
import { HomePage } from '../pages/home.page';
import { LoadDelayPage } from '../pages/load-delay.page';
import { MouseOverPage } from '../pages/mouse-over.page';
import { NonBreakingSpacePage } from '../pages/non-breaking-space.page';
import { OverlappedElementPage } from '../pages/overlapped-element.page';
import { ProgressBarPage } from '../pages/progress-bar.page';
import { SampleAppPage } from '../pages/sample-app.page';
import { ScrollToClickPage } from '../pages/scroll-to-click.page';
import { ScrollbarsPage } from '../pages/scrollbars.page';
import { SelectPage } from '../pages/select.page';
import { ShadowDomPage } from '../pages/shadow-dom.page';
import { TextInputPage } from '../pages/text-input.page';
import { VerifyTextPage } from '../pages/verify-text.page';
import { VisibilityPage } from '../pages/visibility.page';

type PageObjects = {
  ajaxDataPage: AjaxDataPage;
  alertsPage: AlertsPage;
  animatedButtonPage: AnimatedButtonPage;
  autoWaitPage: AutoWaitPage;
  classAttributePage: ClassAttributePage;
  clearInputPage: ClearInputPage;
  clickPage: ClickPage;
  clientSideDelayPage: ClientSideDelayPage;
  cssSelectorsPage: CssSelectorsPage;
  disabledInputPage: DisabledInputPage;
  dynamicIdPage: DynamicIdPage;
  dynamicTablePage: DynamicTablePage;
  fileUploadPage: FileUploadPage;
  framesPage: FramesPage;
  geoLocationPage: GeoLocationPage;
  hiddenLayersPage: HiddenLayersPage;
  homePage: HomePage;
  loadDelayPage: LoadDelayPage;
  mouseOverPage: MouseOverPage;
  nonBreakingSpacePage: NonBreakingSpacePage;
  overlappedElementPage: OverlappedElementPage;
  progressBarPage: ProgressBarPage;
  sampleAppPage: SampleAppPage;
  scrollToClickPage: ScrollToClickPage;
  scrollbarsPage: ScrollbarsPage;
  selectPage: SelectPage;
  shadowDomPage: ShadowDomPage;
  textInputPage: TextInputPage;
  verifyTextPage: VerifyTextPage;
  visibilityPage: VisibilityPage;
};

/** Builds a fixture that gives a test a ready-to-use page object. */
function pageObject<T>(PageClass: new (page: Page) => T) {
  return async ({ page }: { page: Page }, use: (pageObject: T) => Promise<void>) => {
    await use(new PageClass(page));
  };
}

export const test = base.extend<PageObjects>({
  ajaxDataPage: pageObject(AjaxDataPage),
  alertsPage: pageObject(AlertsPage),
  animatedButtonPage: pageObject(AnimatedButtonPage),
  autoWaitPage: pageObject(AutoWaitPage),
  classAttributePage: pageObject(ClassAttributePage),
  clearInputPage: pageObject(ClearInputPage),
  clickPage: pageObject(ClickPage),
  clientSideDelayPage: pageObject(ClientSideDelayPage),
  cssSelectorsPage: pageObject(CssSelectorsPage),
  disabledInputPage: pageObject(DisabledInputPage),
  dynamicIdPage: pageObject(DynamicIdPage),
  dynamicTablePage: pageObject(DynamicTablePage),
  fileUploadPage: pageObject(FileUploadPage),
  framesPage: pageObject(FramesPage),
  geoLocationPage: pageObject(GeoLocationPage),
  hiddenLayersPage: pageObject(HiddenLayersPage),
  homePage: pageObject(HomePage),
  loadDelayPage: pageObject(LoadDelayPage),
  mouseOverPage: pageObject(MouseOverPage),
  nonBreakingSpacePage: pageObject(NonBreakingSpacePage),
  overlappedElementPage: pageObject(OverlappedElementPage),
  progressBarPage: pageObject(ProgressBarPage),
  sampleAppPage: pageObject(SampleAppPage),
  scrollToClickPage: pageObject(ScrollToClickPage),
  scrollbarsPage: pageObject(ScrollbarsPage),
  selectPage: pageObject(SelectPage),
  shadowDomPage: pageObject(ShadowDomPage),
  textInputPage: pageObject(TextInputPage),
  verifyTextPage: pageObject(VerifyTextPage),
  visibilityPage: pageObject(VisibilityPage),
});

export { expect } from '@playwright/test';
export { step } from '../utils/step';
