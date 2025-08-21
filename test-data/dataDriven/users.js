'use strict';
const userVariables = require('$/test-data/dataDriven/userVariables.js');
module.exports = {
	/**
	*	@important
	*	- Don't use these users for tests where data is modified.
	*	- Don't add new users to this object since it will affect the timing of login-logout suite.
	*	- Only new role/product types will be allowed.
	**/
	users : {
		mainUser: {
			email: 'user-email',
			password: 'password',
			role: userVariables.roles.user,
		},
		secondaryUser: {
			email: 'secondary-user-email',
			password: 'password',
			role: userVariables.roles.user,
		},
	},
	admins : {
		mainAdmin: {
			email: 'admin-email',
			password: 'password',
			role: userVariables.roles.admin,
		},
		secondaryAdmin: {
			email: 'secondary-admin-email',
			password: 'password',
			role: userVariables.roles.admin,
		},
	},
};
