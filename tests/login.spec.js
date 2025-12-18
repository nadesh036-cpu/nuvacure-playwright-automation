import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import users from "../test-data/users.json";

test("@smoke Verify Login page UI elements", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();

  await expect(page.getByText("Welcome to Nuvacure")).toBeVisible();
  await expect(loginPage.emailInput).toBeVisible();
  await expect(loginPage.passwordInput).toBeVisible();
  await expect(loginPage.loginButton).toBeEnabled();

  await loginPage.forgotPassword.click();
  await expect(page).toHaveURL(/forgot-password/);
});

test("@smoke Verify invalid login shows error", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.goto();

  await loginPage.login(users.invalid.email, users.invalid.password);
  await expect(page.getByText("Invalid email or password").nth(1)).toBeVisible();
});
