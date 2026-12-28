---
title: Setting up a company, step by step
description: The order to set up a new company in - from its details and charts of accounts to VAT, cost centres, points of sale, document types, money, users and your data - with the page for each step.
sidebar:
  order: 1
---

A new company already holds its country's starter pack: a statutory chart of accounts, posting groups, VAT groups, document types, payment methods, a menu and two roles. Most companies change only a part of it. This is the order that works, with the page for each step. Each step needs the ones above it.

| # | Step | What you do | Page |
|---|---|---|---|
| 1 | The company | It is made on the server, with its country and type of business. The first administrator signs in and changes the password. | [A new company](/start-here/new-company/) |
| 2 | Company settings | Tax number, trade name, address and logo for the printouts; negative stock, back-dated stock, fiscal year, draft holds; the skin. | [Company settings](/setup/company-settings/) |
| 3 | Charts of accounts | Check the statutory chart. Add an IFRS or other reporting chart and map it, or write some entries on the group's chart. | [Charts with different standards](/setup/charts-and-standards/), [Chart of accounts](/general/accounting/chart-of-accounts/) |
| 4 | Posting groups | Which accounts each kind of document line posts to, on which charts. Then check Unbalanced scenarios. | [Posting groups](/general/accounting/posting-groups/) |
| 5 | VAT | VAT groups and their rates, the VAT return boxes and their rules. | [VAT](/general/accounting/vat/) |
| 6 | Cost centres | Warehouses, cash desks and banks (each with its account and currency), offices. | [Cost centres](/general/registers/cost-centres/) |
| 7 | Points of sale | Shops, bars, restaurants, hotels, repair counters: their settings, places, sale menus, prices, payment methods, production points. | [Points of sale](/setup/points-of-sale/) |
| 8 | Document types | What each type does, who may use it, its sides, line types, VAT groups, payment methods, its own Properties tab, and the codes in the country's language. | [Document types](/general/setup/document-types/), [Document flows](/general/documents/flows/) |
| 9 | Registers | Types, categories and properties of products, clients and suppliers, staff. | [Products](/general/registers/products/), [Clients and suppliers](/general/registers/partners/) |
| 10 | Money | Payment methods, currencies and daily rates, bank statement formats (CSV or CAMT.053), open banking. | [Payment methods](/general/money/payment-methods/), [Currencies and rates](/general/money/currencies-and-rates/), [Bank statements](/general/money/bank-statements/), [Open banking](/integrations/open-banking/) |
| 11 | Users and rights | Users, roles, which menus and categories each may use, approval limits. | [Users and roles](/general/users/users-and-roles/), [Rights](/general/users/rights/), [Approval limits](/general/users/approval-limits/) |
| 12 | Payroll | Pay items, what each employee is paid, and who may see it. | [Pay settings](/general/payroll/pay-settings/), [Payslips](/general/payroll/payslips/) |
| 13 | Your data | Accounts, clients, products, prices, staff and opening balances from Excel. | [Bringing in your data](/general/setup/bringing-in-data/) |
| 14 | Later changes | New configuration of the country pack, applied when you choose. | [Configuration updates](/setup/configuration-updates/) |

:::note[Configuration, not code]
Everything on these pages is your company's configuration: rows you can read, change and switch off. The program only guarantees that a posting is all or nothing, that each chart balances, and that nothing is ever deleted. A starter pack only proposes rows. The same holds for AI assistants: they [change the configuration, not the code](/start-here/with-claude/#changing-how-the-erp-works-configuration-not-code).
:::

## A group of companies

A group (Corporate) keeps its own books and has companies under it. Adding a company to the group: Account menu › Change cost centre › **New company**, working at the group. Choose its country, its type of business and its starting configuration: the country's starter pack, or a copy of another company, with the parts you tick (chart of accounts, financial documents, posting groups, depreciation). The group and the company become each other's partners.

How a member's entries reach the group's chart: [Charts with different standards](/setup/charts-and-standards/#5-write-some-entries-on-another-chart).

## Do it with Claude

:::tip[Do it with Claude]
Claude can do every step of this list, one at a time, after your yes. A good start:

- *"What is still missing in our setup?"* (`register_setup`, `pos_info`, `pack_updates`)
- *"Add a company to the group: Liffey Retail Ltd, Ireland, retail, from the Irish starter pack."* (`add_company_to_group`)
:::
