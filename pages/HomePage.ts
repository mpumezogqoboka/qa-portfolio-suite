import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly homePageHeader: Locator;
  readonly profilePicture: Locator;
  readonly homePageIntro: Locator;
  readonly viewExperienceButtonLink: Locator;
  readonly letsConnectButtonLink: Locator;

  constructor(page: Page) {
    super(page, '/');
    this.homePageHeader = page.getByRole('heading', { name: "Hi, I'm Mpumezo Gqoboka", exact: true });
    this.profilePicture = page.getByAltText('Mpumezo QA Portfolio Profile Picture');
    this.homePageIntro = page.getByText(
      'Expert Manual & Automation QA Engineer securing software quality from Cape Town. Specializing in functional robustness, cross-platform validation, and high-coverage automation pipelines.',
    );
    this.viewExperienceButtonLink = page.getByRole('link', { name: 'View Experience & CV' });
    this.letsConnectButtonLink = page.getByRole('link', { name: "Let's Connect" });
  }

  async expectHomePageHeading() {
    await expect(this.homePageHeader).toBeVisible();
  }

  async expectHomePageIntro() {
    await expect(this.homePageIntro).toBeVisible();
    await expect(this.homePageIntro).toContainText(
      'Expert Manual & Automation QA Engineer securing software quality from Cape Town. Specializing in functional robustness, cross-platform validation, and high-coverage automation pipelines.',
    );
  }

  async homePageProfilePicture() {
    await expect(this.profilePicture).toBeVisible();
  }

  async viewExperince() {
    await this.viewExperienceButtonLink.click();
  }

  async letsConnect() {
    await this.letsConnectButtonLink.click();
  }
}
