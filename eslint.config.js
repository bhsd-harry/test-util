import {jsDoc, node, reDoS, extend, getOxlintConfig} from '@bhsd/code-standard';

const config = getOxlintConfig(extend(
	'module',
	jsDoc,
	...node,
	...reDoS,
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
