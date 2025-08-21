module.exports = [
	{
		key: 'Suite',
		value: process.env.TESTING_SUITE,
	},
	{
		key: 'Environment',
		value: process.env.ENVIRONMENT_URL,
	},
	{
		key: 'Commit description',
		value: process.env.CI_COMMIT_TITLE,
	},
	{
		key: 'Pipeline view',
		value: process.env.CI_PIPELINE_URL,
	},
];
