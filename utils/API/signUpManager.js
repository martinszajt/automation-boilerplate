exports.SignUpManager = class SignUpManager {
	constructor(apiContext, firstName, lastName, email, password) {
		this.apiContext = apiContext;
		this.firstName = firstName;
		this.lastName = lastName;
		this.email = email;
		this.password = password;
	};

	async emailSignup() {
		try {
			await this.apiContext.post(`${globalEnvironment.api}/signUpEndpoint`, {
				data: {
					firstName: this.firstName,
					lastName: this.lastName,
					email: this.email,
					password: this.password,
				}
			}).then(async response => {
				const responseJson = await response.json();
				if(!response.ok()) {
					throw new Error(`\nSomething went wrong, response:\n${JSON.stringify(responseJson, null, ' ')}`);
				};
			});
		} catch (e) {
			throw new Error(`API signup has failed, the environment might be unavailable.\nThis is the error: ${e}`);
		};
	};
};
