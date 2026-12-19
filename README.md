# Gamma ERP Help

The help site of [Gamma ERP](https://github.com/Gamma-Wallet/GammaERP), live at **https://erphelp.gamma-wallet.com**.

- **Start here**: signing in, choosing where you work, finding your way.
- **General**: what every business shares: the chart of accounts and posting, documents and reversals, VAT, currencies, payments and banks, stock, fixed assets and depreciation, closing, reports, users and rights.
- **By activity**: step-by-step scenarios for each type of business (shops, wholesale, services and repair shops, ISP, hospitality, hotels and more), each with a "Do it with Claude" box.
- **Countries**: what differs by country, for example Albania's fiscalisation (Fiskalizimi).

Every scenario is run on a real Gamma ERP company before it is written, and the screenshots come from it.

## Work on it

Built with [Astro Starlight](https://starlight.astro.build). Pages are Markdown in `src/content/docs/`.

```sh
npm ci
npm run dev      # http://localhost:4321
npm run build    # into dist/
npm run deploy   # build and publish to Cloudflare (needs wrangler access)
```

Corrections are welcome: every page has an "Edit page" link.

## Licence

GNU Affero General Public License v3.0, like Gamma ERP. See [LICENSE](LICENSE).
