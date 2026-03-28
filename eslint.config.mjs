import tsParser from '@typescript-eslint/parser';
import tsPlugin from '@typescript-eslint/eslint-plugin';
import astroPlugin from 'eslint-plugin-astro';

export default [
	{
		ignores: ['.astro/**', 'dist/**', 'node_modules/**']
	},
	...astroPlugin.configs.recommended,
	{
		files: ['**/*.{js,mjs,cjs,ts,mts,cts,tsx}'],
		languageOptions: {
			parser: tsParser,
			ecmaVersion: 'latest',
			sourceType: 'module'
		},
		plugins: {
			'@typescript-eslint': tsPlugin
		},
		rules: {
			'no-unused-vars': 'off',
			'@typescript-eslint/no-unused-vars': [
				'error',
				{
					argsIgnorePattern: '^_',
					varsIgnorePattern: '^_',
					caughtErrorsIgnorePattern: '^_'
				}
			],
			quotes: ['error', 'single', { avoidEscape: true }],
			semi: ['error', 'always'],
			'comma-dangle': ['error', 'never'],
			'object-curly-spacing': ['error', 'always'],
			'no-trailing-spaces': 'error',
			'eol-last': ['error', 'always'],
			'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0 }]
		}
	},
	{
		files: ['**/*.astro'],
		rules: {
			quotes: ['error', 'single', { avoidEscape: true }],
			semi: ['error', 'always'],
			'comma-dangle': ['error', 'never'],
			'object-curly-spacing': ['error', 'always'],
			'no-trailing-spaces': 'error',
			'eol-last': ['error', 'always'],
			'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0 }]
		}
	}
];
