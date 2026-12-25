
import { test, expect } from '@playwright/test';
import { PageManager } from '../pom/page_manager';
import { AllerSur, acceptCookies, detectHCaptcha,confirmIdentity } from '../utility/functions';
import userData from '../data/userData.json';

// Préparation commune
async function openWebsite(page: import('@playwright/test').Page) {
  await AllerSur(page, '/');
  await acceptCookies(page);
}

// Connexion commune
async function login(page: import('@playwright/test').Page, pages: PageManager) {
  await pages.home.header.loginLink.click();
  await pages.login.emailField.fill(userData.email);
  await pages.login.passwordField.fill(userData.password);
  await pages.login.loginButton.click();
}

// TEST 1 : INSCRIPTION
test('Inscription utilisateur @signup', async ({ page }) => {
  const pages = new PageManager(page);

  await test.step('Ouvrir le site', async () => {
    await openWebsite(page);
  });

  await test.step('Créer un compte', async () => {
    await pages.home.header.signUpLink.click();
    await pages.signUp.firstNameField.fill(userData.name);
    await pages.signUp.emailField.fill(userData.email);
    await pages.signUp.passwordField.fill(userData.password);
    await pages.signUp.signUpButton.click();
  });

  await test.step('Détecter un éventuel CAPTCHA', async () => {
    await detectHCaptcha(page);
  });
});

// TEST 2 : CONNEXION
test('Connexion utilisateur @login', async ({ page }) => {
  const pages = new PageManager(page);

  await test.step('Ouvrir le site', async () => {
    await openWebsite(page);
  });

  await test.step('Se connecter', async () => {
    await login(page, pages);
  });

  await test.step('Détecter un éventuel CAPTCHA', async () => {
    await detectHCaptcha(page);
  });
});

// TEST 3 : ACCÈS AU COMPTE
test('Accès aux informations du compte @account', async ({ page }) => {
  const pages = new PageManager(page);

  await test.step('Ouvrir le site', async () => {
    await openWebsite(page);
  });

  await test.step('Se connecter', async () => {
    await login(page, pages);
  });

  await test.step('Détecter un éventuel CAPTCHA', async () => {
    await detectHCaptcha(page);
  });
  await confirmIdentity(page);
  await test.step('Vérifier l’accès au compte', async () => {
    await expect(pages.myAccount.yourAccountTitle).toBeVisible();
  });
});
