// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

const repo = 'https://github.com/ftuyama/cracking-the-tech-interview';

// https://astro.build/config
export default defineConfig({
	site: 'https://ftuyama.github.io',
	base: '/cracking-the-tech-interview',
	trailingSlash: 'always',
	prefetch: {
		prefetchAll: true,
		defaultStrategy: 'hover',
	},
	integrations: [
		starlight({
			title: 'Cracking the Tech Interview',
			description:
				'A free, open-source wiki to prepare for software engineering interviews: data structures, algorithms, system design, Ruby, Rails, JavaScript, SQL, DevOps, testing and behavioural questions.',
			logo: {
				src: './src/assets/logo.svg',
				alt: 'Cracking the Tech Interview',
			},
			favicon: '/favicon.svg',
			social: [{ icon: 'github', label: 'GitHub', href: repo }],
			editLink: { baseUrl: `${repo}/edit/main/` },
			lastUpdated: true,
			pagination: true,
			tableOfContents: { minHeadingLevel: 2, maxHeadingLevel: 3 },
			customCss: [
				'@fontsource-variable/inter',
				'@fontsource-variable/jetbrains-mono',
				'./src/styles/theme.css',
				'./src/styles/custom.css',
			],
			components: {
				Head: './src/components/Head.astro',
				ThemeProvider: './src/components/ThemeProvider.astro',
				ThemeSelect: './src/components/ThemeSelect.astro',
			},
			expressiveCode: {
				themes: ['github-dark-default', 'github-light-default'],
				styleOverrides: {
					borderRadius: '0.6rem',
					codeFontSize: '0.875rem',
				},
			},
			head: [
				{
					tag: 'meta',
					attrs: { name: 'theme-color', content: '#0b1020' },
				},
				{
					tag: 'meta',
					attrs: { property: 'og:type', content: 'website' },
				},
			],
			sidebar: [
				{
					label: 'Start here',
					items: [{ autogenerate: { directory: 'start' } }],
				},
				{
					label: 'Foundations',
					items: [{ autogenerate: { directory: 'foundations' } }],
				},
				{
					label: 'Languages',
					items: [
						{ label: 'Ruby', items: [{ autogenerate: { directory: 'languages/ruby' } }] },
						{ label: 'JavaScript', items: [{ autogenerate: { directory: 'languages/javascript' } }] },
						{ label: 'TypeScript', items: [{ autogenerate: { directory: 'languages/typescript' } }] },
						{ label: 'SQL', items: [{ autogenerate: { directory: 'languages/sql' } }] },
						{ label: 'Elixir', items: [{ autogenerate: { directory: 'languages/elixir' } }] },
					],
				},
				{
					label: 'Web & APIs',
					items: [{ autogenerate: { directory: 'web' } }],
				},
				{
					label: 'Architecture',
					items: [{ autogenerate: { directory: 'architecture' } }],
				},
				{
					label: 'DevOps',
					items: [{ autogenerate: { directory: 'devops' } }],
				},
				{
					label: 'Testing',
					items: [{ autogenerate: { directory: 'testing' } }],
				},
				{
					label: 'Interviewing',
					items: [{ autogenerate: { directory: 'interviewing' } }],
				},
				{
					label: 'Career & English',
					items: [{ autogenerate: { directory: 'career' } }],
				},
				{
					label: 'Cheatsheets',
					items: [{ autogenerate: { directory: 'cheatsheets' } }],
				},
				{ label: 'Glossary', link: '/glossary/' },
			],
		}),
	],
});
