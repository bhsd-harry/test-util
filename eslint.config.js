import {jsDoc, node, extend, getOxlintConfig} from '@bhsd/code-standard';

const config = getOxlintConfig(extend(
	'module',
	jsDoc,
	...node,
	{
		ignores: ['parserTests.json'],
	},
	{
		files: ['src/bin.ts'],
		rules: {
			'n/hashbang': 0,
		},
	},
));

export default config;
