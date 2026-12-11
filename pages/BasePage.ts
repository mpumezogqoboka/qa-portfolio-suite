import { Page } from '@playwright/test';

export class BasePage {
  constructor(
    protected page: Page,
    private path: string,
  ) {}

  async goto() {
    await this.page.goto(this.path);
  }
}
