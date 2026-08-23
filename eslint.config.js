import js from '@eslint/js';
import astro from 'eslint-plugin-astro';
import tseslint from 'typescript-eslint';

export default tseslint.config(
	js.configs.recommended,
	...tseslint.configs.recommended,
	...astro.configs.recommended,
	{
		ignores: ['dist/', '.astro/', '.vercel/'],
	},
);
