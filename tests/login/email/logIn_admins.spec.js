const { test, expect } = require('$/fixtures/GUI.js');
const admins = require('$/test-data/dataDriven/users.js').admins;

test.describe('Admin login', async () => {
	for (const admin in admins) {
		test(`@regression - Should be able to login using ${admin}`, async ({ landingPage, loginPage, topbarPage }) => {
			await landingPage.goToLogin();
			await loginPage.completeLogin(admins[admin].email, admins[admin].password);
			await expect(topbarPage.avatarButton).toBeVisible();
		});
	};
});
