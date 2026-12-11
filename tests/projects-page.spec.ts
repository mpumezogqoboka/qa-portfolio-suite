import { test, expect } from '@playwright/test';
import { ProjectsPage } from '../pages/ProjectsPage';
import { projectCardData, projectsPageData } from '../test-data/projectPage';

test.describe('Projects page regression suite', () => {
  let projectsPage: ProjectsPage;

  test.beforeEach(async ({ page }) => {
    projectsPage = new ProjectsPage(page);
    await projectsPage.goto();
  });

  test('PROJ_TC_001: Should successfully show the projects page heading', async () => {
    await projectsPage.expectProjectPageHeading();
  });

  test('PROJ_TC_002: Should successfully show the projects page intro', async () => {
    await projectsPage.expectProjectPageIntro();
  });

  test('PROJ_TC_003: Should successfully show the portfolio card details', async () => {
    await projectsPage.expectPortfolioCardDetails(projectsPageData.portfolioProject);
  });

  test('PROJ_TC_004: View Code base link should point to the GitHub repository', async () => {
    await projectsPage.expectViewCodeLink(projectsPageData.portfolioProject.links.github);
  });

  test('PROJ_TC_005: Live App Demo should navigate to the home page', async ({ page }) => {
    await projectsPage.expectLiveDemoLink(projectsPageData.portfolioProject.links.liveApp);
    await projectsPage.openLiveDemo();
    await expect(page).toHaveURL('/');
  });
});
