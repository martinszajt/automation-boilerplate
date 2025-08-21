exports.TopbarPage = class TopbarPage {
	constructor(page) {
		this.page = page;
		this.generic = {
			container: 'tagname[attribute="value"]',
		};
		this.topbarContainerSelector = page.locator(this.generic.container);
		this.avatarButton = this.topbarContainerSelector.locator(this.generic.container);
		this.allSections = this.topbarContainerSelector.locator(this.generic.container);
	};

	async selectSectionByType(section) {
		await this.allSections.filter({hasText: section}).click();
		await this.page.waitForLoadState('networkidle');
	};
};
