import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { DashboardPage } from "../pages/DashboardPage";
import users from "../test-data/users.json";

test("@regression Verify Doctor Dashboard elements", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  await loginPage.goto();
  await loginPage.login(users.doctor.email, users.doctor.password);

  await expect(page.getByText(users.doctor.portal)).toBeVisible();
  await page.waitForLoadState("networkidle");
  await expect(page).toHaveURL(/dashboard/);

  await dashboard.verifyCommonLinks();
  await dashboard.verifyDoctorLinks();
});

test("@regression Verify Bay Admin Dashboard elements", async ({ page }) => {
  const loginPage = new LoginPage(page);
  const dashboard = new DashboardPage(page);

  await loginPage.goto();
  await loginPage.login(users.bayAdmin.email, users.bayAdmin.password);

  await expect(page.getByText(users.bayAdmin.portal)).toBeVisible();
  await expect(page).toHaveURL(/dashboard/);

  await dashboard.verifyCommonLinks();
  await dashboard.verifyBayAdminLinks();
});
