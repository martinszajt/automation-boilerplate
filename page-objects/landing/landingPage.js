exports.LandingPage = class LandingPage {
	constructor(page) {
		this.page = page;
		this.topbar = {
			loginButton: page.locator('tagname[attribute="value"]'),
			signupButton: page.locator('tagname[attribute="value"]'),
		};
	};

	async goToLogin() {
		await this.topbar.loginButton.click();
	};

	async goToSignup() {
		await this.topbar.signupButton.click();
	};
};
