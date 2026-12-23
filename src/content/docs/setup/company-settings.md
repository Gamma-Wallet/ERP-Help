---
title: Company settings
description: The company's details printed on every document, and the settings that change how it works - negative stock, back-dated stock documents, the fiscal year, how long a draft stays held, and the skin.
sidebar:
  order: 2
---

A company's settings are properties of the company itself, kept on its row in the cost centres. There is no separate settings screen: open the company and fill in its properties.

**Where:** Company › Cost centres, click the company.
**Who:** the write right on the company's cost centre category. Administrators pass.

![Cost centres with Liffey Trading Ltd open: code, type Company, name, categories, and the properties Activity, Country, Tax number and Trade name](/screenshots/general/setup/company-properties.png)

## What is printed

The company's name, then **Trade name**, **Tax number**, **Address**, **Phone** and **E-mail**, in that order, head every PDF the company prints. The **Logo** (a PNG or JPEG) goes above the name. A property left empty is not printed. Until the tax number, trade name and address are set, administrators see **Finish your company** on Home.

**Country** and **Activity** were set when the company was made. The country decides the posting rules, the fiscalisation and the date and number formats. Leave both as they are.

## What changes how it works

Scroll down the company's properties:

![The lower properties: Website, Logo, Hold timeout (minutes), Negative stock allowed for cost centres, partners and employees, Back-dated stock documents allowed, and Fiscal year starts (month)](/screenshots/general/setup/company-settings-lower.png)

| Property | Empty means | What it does |
|---|---|---|
| **Hold timeout (minutes)** | A held draft stays held until it is released | A draft is held while someone has it open, so two people never change it at once. After this many minutes without the editor open, the hold ends. |
| **Negative stock allowed (cost centres)** | Allowed | 0: a warehouse, shop or other cost centre may not go below zero. 1 or empty: it may. |
| **Negative stock allowed (partners)** | Allowed | The same, for stock held by clients and suppliers. |
| **Negative stock allowed (employees)** | Allowed | The same, for stock held by staff. |
| **Back-dated stock documents allowed** | Refused | 1: a stock document may be dated before the last movement of the same product at the same place. Costs of the later movements are then not worked out again. |
| **Fiscal year starts (month)** | January | 1 to 12. Year closing uses it. |

Press **Save**. The next document saved or posted reads the new values. Stock already below zero stays as it is.

:::note[Settings found by their code]
The program finds these settings by their code (for example `NEGATIVE_STOCK_COST_CENTERS` or `HOLD_TIMEOUT`), never by their name. You may rename or translate a property freely; its code can't be changed. A company made before 21 December 2026 gets some of them through [Configuration updates](/setup/configuration-updates/).
:::

Where a place may go below zero, the part it lacks is valued at the oldest cost the company holds elsewhere. What comes in next settles it. See [Stock and how it is valued](/general/stock/stock-and-valuation/).

## Two languages

Each company works in its own language and in English. Names you type (accounts, products, document types) are kept in both; the screen shows the one you read in. Printed documents use the company's language. See [Rules](/start-here/rules/).

## The skin

A skin sets the screens' colours, fonts, corners and density. It never changes the layout. One skin is in use for the ERP screens and one for the point of sale.

**Where:** System settings › Skins. **Who:** an administrator.

![Skins: Harbour (light) and Nightshift (dark) for the ERP, Harbour POS and Nightshift POS for the point of sale; Nightshift and Nightshift POS in use](/screenshots/general/setup/skins.png)

- **Use** puts a skin in use for the whole company.
- **Preview** (ERP skins only) shows it in your browser only, until you press **End the preview** or leave the screen. Nothing is saved.
- **Download** gives you the skin's file. Change its values and **Upload a skin** to add your own.
- **Use the built-in look** puts no skin in use for that kind: the screens show the built-in look, which is Harbour.
- **Switch off** hides a skin that is not in use.

The pictures in this help are taken with Nightshift and Nightshift POS.

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Don't let the warehouses go below zero."* (`save_register_row` with register cost-centres, property `NEGATIVE_STOCK_COST_CENTERS`)
- *"Our fiscal year starts in April."* (property `FISCAL_YEAR_START`)
- *"Release a draft hold after 30 minutes."* (property `HOLD_TIMEOUT`)
- *"Put the Nightshift skin in use."* (`use_skin`)
:::
