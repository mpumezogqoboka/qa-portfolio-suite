import { test } from '@playwright/test';
import { NavBar } from '../pages/NavBar';

test.describe('Portfolio NavBar Regression Suite', () => {
  let navBar: NavBar;

  test.beforeEach(async ({ page }) => {
    navBar = new NavBar(page);
    await navBar.goto();
  });

  test('NAV_TC_001: Should successfully navigate to the About page', async () => {
    await navBar.aboutPage();
  });

  test('NAV_TC_002: Should successfully navigate to the Projects page', async () => {
    await navBar.projectsPage();
  });

  test('NAV_TC_003: Should successfully navigate to the Contact page', async () => {
    await navBar.contactPage();
  });

  test('NAV_TC_004: Should successfully navigate to the Home page', async () => {
    await navBar.aboutPage();
    await navBar.homePage();
  });
});
