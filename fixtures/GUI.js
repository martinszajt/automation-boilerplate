const base = require('@playwright/test');
const { LoginPage } = require('$/page-objects/login/loginPage.js');
const { LandingPage } = require('$/page-objects/login/landingPage.js');
const { TopbarPage } = require('$/page-objects/topbarPage.js');;

exports.test = base.test.extend({
	landingPage: async ({page}, use) => {
		await use(new LandingPage(page));
	},
	loginPage: async ({page}, use) => {
		await use(new LoginPage(page));
	},
	topbarPage: async ({page}, use) => {
		await use(new TopbarPage(page));
	},
});

exports.expect = base.expect;
