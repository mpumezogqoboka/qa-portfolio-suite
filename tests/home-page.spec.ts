import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ContactPage } from '../pages/ContactPage';

test.describe('Portfolio Home Page regression suite', () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.goto();
  });

  test('HOME_TC_001: Should succefully show the Heading/Title on the Home Page', async () => {
    await homePage.expectHomePageHeading();
  });

  test('HOME_TC_002: Should successfully show the intro on the Home Page', async () => {
    await homePage.expectHomePageIntro();
  });

  test('HOME_TC_003: Should successfully navigate to the About page', async () => {
    await homePage.viewExperince();
  });

  test('HOME_TC_004: Should successfully navigate to the Contact page', async ({ page }) => {
    await homePage.letsConnect();

    const contactPage = new ContactPage(page);
    await expect(page).toHaveURL('/contact');
    await expect(contactPage.form).toBeVisible();
  });
});
