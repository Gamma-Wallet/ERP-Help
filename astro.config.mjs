// @ts-check
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

// Gamma ERP Help: erphelp.gamma-wallet.com (static, Cloudflare Workers assets; `npm run deploy`).
export default defineConfig({
	site: 'https://erphelp.gamma-wallet.com',
	integrations: [
		starlight({
			title: 'Gamma ERP',
			description: 'Help for Gamma ERP, the open-source ERP: the shared accounting setup, and step-by-step scenarios for every type of business.',
			logo: { light: './src/assets/logo-light.png', dark: './src/assets/logo-dark.png', alt: 'Gamma ERP', replacesTitle: true },
			favicon: '/favicon.ico',
			customCss: ['./src/styles/brand.css'],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Gamma-Wallet/ERP-Help' }],
			editLink: { baseUrl: 'https://github.com/Gamma-Wallet/ERP-Help/edit/main/' },
			lastUpdated: true,
			sidebar: [
				{ label: 'Start here', items: [{ autogenerate: { directory: 'start-here' } }] },
				{ label: 'Setup and configuration', items: [{ autogenerate: { directory: 'setup' } }] },
				{
					label: 'General (every business)',
					items: [
						{ label: 'Documents', collapsed: true, items: [{ autogenerate: { directory: 'general/documents' } }] },
						{ label: 'Accounting and VAT', collapsed: true, items: [{ autogenerate: { directory: 'general/accounting' } }] },
						{ label: 'Registers', collapsed: true, items: [{ autogenerate: { directory: 'general/registers' } }] },
						{ label: 'Money and banks', collapsed: true, items: [{ autogenerate: { directory: 'general/money' } }] },
						{ label: 'Payroll', collapsed: true, items: [{ autogenerate: { directory: 'general/payroll' } }] },
						{ label: 'Stock and production', collapsed: true, items: [{ autogenerate: { directory: 'general/stock' } }] },
						{ label: 'Fixed assets', collapsed: true, items: [{ autogenerate: { directory: 'general/fixed-assets' } }] },
						{ label: 'Reports', collapsed: true, items: [{ autogenerate: { directory: 'general/reports' } }] },
						{ label: 'Users and rights', collapsed: true, items: [{ autogenerate: { directory: 'general/users' } }] },
						{ label: 'Setup', collapsed: true, items: [{ autogenerate: { directory: 'general/setup' } }] },
					],
				},
				{ label: 'Scenarios by business', items: [{ autogenerate: { directory: 'activities' } }] },
				{ label: 'External integrations', items: [{ autogenerate: { directory: 'integrations' } }] },
				{ label: 'Country scenarios', items: [{ label: 'Albania', items: [{ autogenerate: { directory: 'countries/albania' } }] }] },
			],
		}),
	],
});
