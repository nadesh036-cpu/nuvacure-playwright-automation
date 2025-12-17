export class DashboardPage {
  constructor(page) {
    this.page = page;
  }

  async verifyCommonLinks() {
    await this.page.getByRole("link", { name: "Dashboard" }).isVisible();
    await this.page.getByRole("link", { name: "Appointments" }).isVisible();
  }

  async verifyDoctorLinks() {
    await this.page.getByRole("link", { name: "My Patients" }).isVisible();
    await this.page.getByRole("link", { name: "Availability" }).isVisible();
    await this.page.getByRole("link", { name: "Profile" }).isVisible();
  }

  async verifyBayAdminLinks() {
    await this.page.getByRole("link", { name: "All Patients" }).isVisible();
  }
}
