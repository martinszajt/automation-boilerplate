const { devices } = require('@playwright/test');
const slackMeta = require('$/utils/slackReporter.js');

/**
 * @see https://playwright.dev/docs/test-configuration
 * @type {import('@playwright/test').PlaywrightTestConfig}
 */
const config = {
	testDir: './tests',
	timeout: 180 * 1000,
	expect: {
		timeout: process.env.CI ? 12 * 1000 : 10 * 1000,
		toHaveScreenshot: {
			threshold: 0.5,
			maxDiffPixelRatio: 1,
			maxDiffPixels: 650,
			scale: 'css',
		},
	},
	retries: process.env.CI ? 1 : 0,
	workers: process.env.CI ? 4 : 1,
	reporter: process.env.CI ?
		[
			['dot'],
			['allure-playwright'],
			['junit', { outputFile: 'test-results/results.xml' }]
		]
		: [
			['list'],
			['html', { open: 'on-failure' }]
		],
	use: {
		actionTimeout: process.env.CI ? 50 * 1000 : 45 * 1000,
		navigationTimeout: process.env.CI ? 40 * 1000 : 35 * 1000,
		outputDir: 'test-results/',
		screenshot: 'only-on-failure',
		trace: process.env.CI ? 'on-first-retry' : 'retain-on-failure',
		...devices['Desktop Chrome'],
		launchOptions: {
			channel: 'chrome',
		},
		viewport: {
			width: 1920,
			height: 1080
		},
		baseURL: globalEnvironment.app
	},
	projects: [
		{
			name: 'smoke',
			grep: /@smoke/,
		},
		{
			name: 'regression',
			grep: /@regression/,
		},
		{
			testDir: './build',
			name: 'build',
			grep: /@build/,
		},
	],
};

module.exports = config;
