'use strict',
module.exports = {
	'env': {
		'browser': true,
		'commonjs': true,
		'es2021': true
	},
	'extends': [
		'plugin:playwright/playwright-test'
	],
	'plugins': [
		'no-only-tests',
		'import',
	],
	'parserOptions': {
		'ecmaVersion': 12,
		'sourceType': 'module',
	},
	'rules': {
		'camelcase': 'error',
		'max-len': ['error', { 'code': 170, 'ignoreStrings': true }],
		'indent': ['error', 'tab', {
			'SwitchCase': 1,
		}],
		'array-bracket-newline': ['error', 'consistent'],
		'arrow-body-style': ['error', 'as-needed'],
		'arrow-parens': ['error', 'as-needed'],
		'arrow-spacing': 'error',
		'brace-style': 'error',
		'comma-dangle': ['error', 'only-multiline'],
		'comma-spacing': 'error',
		'comma-style': 'error',
		'eol-last': 'error',
		'generator-star-spacing': 'error',
		'lines-between-class-members': ['error', 'always', { exceptAfterSingleLine: true }],
		'eqeqeq': ['error', 'always'],
		'object-shorthand': 'error',
		'import/extensions': [ 'error',	'ignorePackages'],
		'no-return-await': 'error',
		'no-duplicate-imports': 'error',
		'no-template-curly-in-string': 'warn',
		'no-unused-vars': ['error', {
			'vars': 'all',
			'args': 'after-used',
			'ignoreRestSiblings': false,
		}],
		'no-duplicate-imports': 'error',
		'no-multi-spaces': 'error',
		'no-trailing-spaces': 'error',
		'no-useless-concat': 'error',
		'no-whitespace-before-property': 'error',
		'no-var': 'error',
		'no-const-assign': 'error',
		'no-only-tests/no-only-tests': ['error', { 'block': ['test', 'test.describe'], 'fix': true}],
		'playwright/missing-playwright-await': 0,
		'playwright/no-conditional-in-test': 0,
		'playwright/no-skipped-test': 0,
		'playwright/no-focused-test': 0,
		'prefer-const': 'error',
		'prefer-spread': 'error',
		'prefer-template': 'error',
		'quotes': ['error', 'single', { 'avoidEscape': true }],
		'semi': ['error'],
		'space-before-blocks': 'error',
		'space-before-function-paren': ['error', {
			'anonymous': 'never',
			'named': 'never',
			'asyncArrow': 'always'
		}],
	}
};
