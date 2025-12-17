export class LoginPage {
  constructor(page) {
    this.page = page;
    this.emailInput = page.getByPlaceholder("user@nuvacure.health");
    this.passwordInput = page.getByPlaceholder("••••••••••");
    this.loginButton = page.getByRole("button", { name: "Login" });
    this.forgotPassword = page.getByText("Forgot Password?");
  }

  async goto() {
    await this.page.goto("https://nuvacure.vercel.app/");
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState("networkidle");
  }
}
