const base = require('@playwright/test');
const { TopbarPage } = require('$/page-objects/topbarPage.js');
const { LoginManager } = require('$/utils/API/loginManager.js');
const { SignUpManager } = require('$/utils/API/signUpManager.js');

exports.test = base.test.extend({
	/*
     * Contexts setup
    */
	emailLoginAPI: async ({request}, use, workerInfo) => {
		await use(async (email, password) => {
			const loginManager = new LoginManager(request, email, password);
			await loginManager.emailLogin(workerInfo.title);
		});
	},
	emailSignUpAPI : async ({request}, use) => {
		await use(async (firstName, lastName, email, password) => {
			const signUpManager = new SignUpManager(request, firstName, lastName, email, password);
			await signUpManager.emailSignup();
		});
	},
	userPage: async ({browser}, use, workerInfo) => {
		const userContext = await browser.newContext({storageState: `states/${workerInfo.title}.json`});
		const userPage = await userContext.newPage();
		await use(userPage);
	},
	/*
     * User pages
	*/
	topbarPage: async ({userPage}, use) => {
		await use(new TopbarPage(userPage));
	},
});
exports.expect = base.expect;
exports.request = base.request;
