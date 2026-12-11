import { test, expect } from '@playwright/test';
import { AboutPage } from '../pages/AboutPage';
import { experinceTitles } from '../test-data/aboutPage';

test.describe('Portfolio About Page regression suite', () => {
  let aboutPage: AboutPage;

  test.beforeEach(async ({ page }) => {
    aboutPage = new AboutPage(page);
    await aboutPage.goto();
  });

  test('ABOUT_TC_001: Should successfully show the heading/title of the About page ', async () => {
    await aboutPage.expectAboutPageHeader();
  });

  test('ABOUT_TC_002: Should successfully show the About page intro ', async () => {
    await aboutPage.expectAboutPageIntro();
  });

  test('ABOUT_TC_003: Should successfully show the Technical skills section heading/title ', async () => {
    await aboutPage.expectTechnicalSkillsHeader();
  });

  test('ABOUT_TC_004: Should successfully show experince titles', async () => {
    await aboutPage.expecExperiencesTitles(experinceTitles);
  });

  test('ABOUT_TC_005: Should successfully download the CV/resume  ', async () => {
    const download = await aboutPage.downloadCv();

    expect(download.suggestedFilename()).toBe('Mpumezo_Gqoboka_QA_Engineer.pdf');
    expect(await download.failure()).toBeNull();
  });
});
