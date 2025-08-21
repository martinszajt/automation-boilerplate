exports.LoginManager = class LoginManager {
	constructor(apiContext, user, password) {
		this.apiContext = apiContext;
		this.user = user;
		this.password = password;
	};

	async emailLogin(testName, saveState = true) {
		try {
			await this.apiContext.post(`${globalEnvironment.api}/loginEnpoint`, {
				data: {
					user: this.user,
					password: this.password,
				}
			}).then(async response => {
				const responseJson = await response.json();
				if(!response.ok()) {
					throw new Error(`\nSomething went wrong, response:\n${JSON.stringify(responseJson, null, ' ')}`);
				} else if (saveState !== false) {
					await this.apiContext.storageState({path: `states/${testName}.json`});
				};
			});
		} catch (e) {
			throw new Error(`API login has failed, the environment might be unavailable.\nThis is the error: ${e}`);
		};
	};
};
