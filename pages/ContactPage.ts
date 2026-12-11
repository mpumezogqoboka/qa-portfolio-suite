import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';
import type { ContactData } from '../test-data/contactPage';

export class ContactPage extends BasePage {
  readonly form: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly messageInput: Locator;
  readonly submitButton: Locator;
  readonly successBanner: Locator;
  readonly nameError: Locator;
  readonly emailError: Locator;
  readonly messageError: Locator;

  constructor(page: Page) {
    super(page, '/contact');
    this.form = page.getByTestId('contact-form');
    this.nameInput = page.getByTestId('input-name');
    this.emailInput = page.getByTestId('input-email');
    this.messageInput = page.getByTestId('input-message');
    this.submitButton = page.getByTestId('submit-btn');
    this.successBanner = page.getByTestId('success-banner');
    this.nameError = page.getByTestId('error-name');
    this.emailError = page.getByTestId('error-email');
    this.messageError = page.getByTestId('error-message');
  }

  async goto() {
    await super.goto();
    // Wait until React has hydrated, so the submit handler exists
    await expect(this.form).toHaveAttribute('data-hydrated', 'true');
  }

  async fillForm(data: ContactData) {
    await this.nameInput.fill(data.name);
    await this.emailInput.fill(data.email);
    await this.messageInput.fill(data.message);
  }

  async submit() {
    await this.submitButton.click();
  }
}
