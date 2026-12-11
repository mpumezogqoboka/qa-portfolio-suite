import { test, expect } from '@playwright/test';
import { ContactPage } from '../pages/ContactPage';
import { validUser, invalidEmails } from '../test-data/contactPage';

test.describe('Portfolio Contact Form Regression Suite', () => {
  let contactPage: ContactPage;

  test.beforeEach(async ({ page }) => {
    contactPage = new ContactPage(page);
    await contactPage.goto();
  });

  test('CONTACT_TC_001: Should submit successfully with valid data', async () => {
    await contactPage.fillForm(validUser);
    await contactPage.submit();

    await expect(contactPage.successBanner).toBeVisible();
    await expect(contactPage.successBanner).toContainText('transmitted successfully');
  });

  test('CONTACT_TC_002: Should show error when name field is empty', async () => {
    await contactPage.fillForm({ ...validUser, name: '' });
    await contactPage.submit();

    await expect(contactPage.nameError).toContainText('This field is required.');
    await expect(contactPage.successBanner).not.toBeVisible();
  });

  for (const email of invalidEmails) {
    test(`CONTACT_TC_003: Should show error for invalid email "${email}"`, async () => {
      await contactPage.fillForm({ ...validUser, email });
      await contactPage.submit();

      await expect(contactPage.emailError).toContainText('Please enter a valid email address.');
      await expect(contactPage.successBanner).not.toBeVisible();
    });
  }

  test('CONTACT_TC_004: Should show error when email is empty', async () => {
    await contactPage.fillForm({ ...validUser, email: '' });
    await contactPage.submit();

    await expect(contactPage.emailError).toContainText('This field is required.');
    await expect(contactPage.successBanner).not.toBeVisible();
  });

  test('CONTACT_TC_005: Should show error when message is empty', async () => {
    await contactPage.fillForm({ ...validUser, message: '' });
    await contactPage.submit();

    await expect(contactPage.messageError).toContainText('This field is required.');
    await expect(contactPage.successBanner).not.toBeVisible();
  });

  test('CONTACT_TC_006: Should show all errors when the form is empty', async () => {
    await contactPage.submit();

    await expect(contactPage.nameError).toBeVisible();
    await expect(contactPage.emailError).toBeVisible();
    await expect(contactPage.messageError).toBeVisible();
  });

  test('CONTACT_TC_007: Should keep the name value after typing in the email field', async () => {
    await contactPage.nameInput.fill(validUser.name);
    await contactPage.emailInput.fill(validUser.email);

    await expect(contactPage.nameInput).toHaveValue(validUser.name);
  });
});
