import { LoginPage } from "../pages/login.page";
import { test, expect } from "@playwright/test";
import { utils } from "../utils/utils";

test.describe("Login Tests", () => {
  let loginPage: LoginPage;
  const utilsInstance = new utils();
  const username = utilsInstance.username;
  const password = utilsInstance.password;
  const invalidUsername = utilsInstance.invalidUsername;
  const invalidPassword = utilsInstance.invalidPassword;
  
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await page.goto(utilsInstance.url);
  });

  test("Successful login with valid credentials", async ({ page }) => {
    await loginPage.login(utilsInstance.username, utilsInstance.password);
    await expect(page).toHaveURL(/inventory/);
  });

  test("Unsuccessful login with invalid credentials", async ({ page }) => {
    await loginPage.login(utilsInstance.invalidUsername, utilsInstance.invalidPassword);
    await expect(page.locator('[data-test="error"]')).toBeVisible();
  });
});