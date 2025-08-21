exports.LoginPage = class LoginPage {
	constructor(page) {
		this.page = page;
		this.email = {
			emailField: page.locator('tagname[attribute="value"]'),
			passwordField: page.locator('tagname[attribute="value"]'),
			loginButton: page.locator('tagname[attribute="value"]', {hasText: 'text'}),
		};
		this.forgotPassword = page.locator('tagname[attribute="value"]');
		this.ssoOptions = page.locator('tagname[attribute="value"]');
	};

	async completeLogin(email, password) {
		await this.email.emailField.fill(email);
		await this.email.passwordField.fill(password);
		await this.email.loginButton.click();
	};
};
