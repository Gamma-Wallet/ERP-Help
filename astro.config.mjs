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
			logo: { light: './src/assets/logo-light.png', dark: './src/assets/logo-dark.png', alt: 'Gamma', replacesTitle: false },
			favicon: '/favicon.ico',
			customCss: ['./src/styles/brand.css'],
			social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/Gamma-Wallet/ERP-Help' }],
			editLink: { baseUrl: 'https://github.com/Gamma-Wallet/ERP-Help/edit/main/' },
			lastUpdated: true,
			sidebar: [
				{ label: 'Start here', items: [{ autogenerate: { directory: 'start-here' } }] },
			],
		}),
	],
});
