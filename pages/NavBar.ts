import { expect, type Locator, type Page } from '@playwright/test';

export class NavBar {
  readonly nameLink: Locator;
  readonly homeLink: Locator;
  readonly homePageHeader: Locator;
  readonly aboutLink: Locator;
  readonly aboutPageHeader: Locator;
  readonly projectsLink: Locator;
  readonly projectsPageHeader: Locator;
  readonly contactLink: Locator;
  readonly contactForm: Locator;

  constructor(private readonly page: Page) {
    this.nameLink = page.getByRole('link', { name: 'Mpumezo.QA' });
    this.homePageHeader = page.getByRole('heading', { name: "Hi, I'm Mpumezo Gqoboka" });
    this.homeLink = page.getByRole('link', { name: 'Home' });
    this.aboutLink = page.getByRole('link', { name: 'About' });
    this.aboutPageHeader = page.getByRole('heading', { name: 'Professional Experience' });
    this.projectsLink = page.getByRole('link', { name: 'Projects' });
    this.projectsPageHeader = page.getByRole('heading', { name: 'QA Engineering Projects' });
    this.contactLink = page.getByRole('link', { name: 'Contact' });
    this.contactForm = page.getByRole('heading', { name: "Let's Connect" });
  }

  async goto() {
    await this.page.goto('/');
  }

  async expectHomePageLoaded() {
    await expect(this.homePageHeader).toBeVisible();
  }

  async aboutPage() {
    await this.aboutLink.click();
    await expect(this.aboutPageHeader).toBeVisible();
  }

  async projectsPage() {
    await this.projectsLink.click();
    await expect(this.projectsPageHeader).toBeVisible();
  }

  async contactPage() {
    await this.contactLink.click();
    await expect(this.contactForm).toBeVisible();
  }

  async homePage() {
    await this.nameLink.click();
    await expect(this.homePageHeader).toBeVisible();
  }
}
