// utility/functions_global.ts
import {  Page, Locator  } from '@playwright/test';

export async function AllerSur(page: Page, path: string): Promise<void> {
  await page.goto(path);
}


export async function acceptCookies(page: Page): Promise<void> {
  const acceptButton: Locator = page.getByRole('button', {
    name: /accept( all)? cookies|accept all/i,
  });

  if (await acceptButton.isVisible()) {
    await acceptButton.click();
  }
}


export async function detectHCaptcha(page: Page): Promise<void> {
  const hcaptchaFrame = page.frames().find(frame =>
    frame.url().includes('hcaptcha.com')
  );

  const hcaptchaText = page.getByText(/protected by hcaptcha/i);

  if (
    hcaptchaFrame ||
    await hcaptchaText.isVisible().catch(() => false)
  ) {
    throw new Error('TEST FAILED - Cause: hCaptcha detected');
  }
}


export async function confirmIdentity(page: Page): Promise<void> {
  const frame = page.frameLocator('iframe[data-testid="authorize-iframe"]');

  const confirmButton = frame.locator('button').filter({
    has: frame.getByText('Confirm it’s you', { exact: true })
  });

  await confirmButton.waitFor({
    state: 'visible',
    timeout: 15000
  });

  await confirmButton.click();

  console.log("Confirmation d'identité cliquée");
}