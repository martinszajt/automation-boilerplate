const { test, expect } = require('$/fixtures/GUI.js');
const users = require('$/test-data/dataDriven/users.js').users;

test.describe('User login', async () => {
	for (const user in users) {
		test(`@smoke - Should be able to login using ${user}`, async ({ landingPage, loginPage, topbarPage }) => {
			await landingPage.goToLogin();
			await loginPage.completeLogin(users[user].email, users[user].password);
			await expect(topbarPage.avatarButton).toBeVisible();
		});
	};
});
