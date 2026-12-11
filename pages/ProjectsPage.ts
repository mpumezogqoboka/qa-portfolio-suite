import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { projectCardData } from '../test-data/projectPage';

export class ProjectsPage extends BasePage {
  readonly projectPageHeading: Locator;
  readonly projectPageIntro: Locator;
  readonly portfolioProjectCard: Locator;
  readonly portfolioCardTitle: Locator;
  readonly viewCodeLink: Locator;
  readonly liveDemoLink: Locator;

  constructor(page: Page) {
    super(page, '/projects');

    this.projectPageHeading = page.getByRole('heading', { name: 'QA Engineering Projects', exact: true });
    this.projectPageIntro = page.getByText(
      'A targeted directory displaying active automation code frameworks, integration configurations, and strategic testing structures implemented to protect application health.',
    );
    this.portfolioProjectCard = page.getByTestId('project-card-0');
    this.portfolioCardTitle = this.portfolioProjectCard.getByRole('heading');
    this.viewCodeLink = page.getByTestId('project-github-0');
    this.liveDemoLink = page.getByTestId('project-live-0');
  }

  async expectProjectPageHeading() {
    await expect(this.projectPageHeading).toBeVisible();
  }
  async expectProjectPageIntro() {
    await expect(this.projectPageIntro).toBeVisible();
  }

  async expectPortfolioCardDetails(project: projectCardData): Promise<void> {
    await expect(this.portfolioProjectCard).toBeVisible();
    await expect(this.portfolioCardTitle).toHaveText(project.title);
    await expect(this.portfolioProjectCard.getByText(project.subtitle)).toBeVisible();
    for (const tag of project.tags) {
      await expect(this.portfolioProjectCard.getByText(tag, { exact: true })).toBeVisible();
    }
  }

  async expectViewCodeLink(expectedHref: string) {
    await expect(this.viewCodeLink).toBeVisible();
    await expect(this.viewCodeLink).toHaveAttribute('href', expectedHref);
    await expect(this.viewCodeLink).toHaveAttribute('target', '_blank');
    await expect(this.viewCodeLink).toHaveAttribute('rel', /noopener/);
  }

  async expectLiveDemoLink(expectedHref: string) {
    await expect(this.liveDemoLink).toBeVisible();
    await expect(this.liveDemoLink).toHaveAttribute('href', expectedHref);
  }

  async openLiveDemo() {
    await this.liveDemoLink.click();
  }
}
