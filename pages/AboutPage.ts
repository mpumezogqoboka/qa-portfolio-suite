import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AboutPage extends BasePage {
  readonly aboutPageHeader: Locator;
  readonly aboutPageIntro: Locator;
  readonly downloadCvLink: Locator;
  readonly technicalSkillsHeader: Locator;

  constructor(page: Page) {
    super(page, '/about');
    this.aboutPageHeader = page.getByRole('heading', { name: 'Professional Experience', exact: true });
    this.aboutPageIntro = page.getByText(
      'QA Engineer with 4+ years of experience testing web and mobile applications across manual and automated environments.',
    );
    this.downloadCvLink = page.getByRole('link', { name: 'Download Full CV (PDF)' });
    this.technicalSkillsHeader = page.getByRole('heading', { name: 'Technical Skills Core Matrix' });
  }

  async expectAboutPageHeader() {
    await expect(this.aboutPageHeader).toBeVisible();
  }

  async expectAboutPageIntro() {
    await expect(this.aboutPageIntro).toBeVisible();
  }

  async expectTechnicalSkillsHeader() {
    await expect(this.technicalSkillsHeader).toBeVisible();
  }

  async expecExperiencesTitles(titles: string[]) {
    for (const title of titles) {
      await expect(this.page.getByText(title, { exact: true })).toBeVisible();
    }
  }
  async downloadCv() {
    const [download] = await Promise.all([this.page.waitForEvent('download'), this.downloadCvLink.click()]);
    return download;
  }
}
