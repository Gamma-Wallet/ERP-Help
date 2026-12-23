---
title: Bringing in your data
description: How to bring your accounts, clients, products, prices and opening balances in from Excel files, step by step, checked before anything is saved.
sidebar:
  order: 2
---

When you start with Gamma ERP, you bring your lists in from Excel files: the chart of accounts, clients and suppliers, products, prices, staff, and your opening balances. Each step exports what is already there, gives you an empty template, and imports a file. A file is checked first and saved only when you confirm: every row, or none.

**Where:** System settings › Migration.
**Who:** anyone with Migration in their menu.

## How to read the screen

Each step sits under the steps it needs and opens once everything above it holds data.

| Column | Meaning |
|---|---|
| Step | Its number and name |
| Needs | The steps it depends on |
| Rows | What it holds now |
| State | Waiting, Ready or Imported |
| Last import | When, who, and how many rows were added and updated |

![The Migration screen with the steps as a tree, some Imported, some Ready and the opening steps Waiting](/screenshots/general/setup/migration-tree.png)

## The order

The starter pack has these steps. A step stays closed while a step it needs is empty.

1. **Set-up lists:** chart of accounts, VAT groups, document categories and types, transaction types, VAT return boxes and rules, posting groups.
2. **Places and registers:** warehouses, banks, cash desks and places; client and supplier categories; product categories; units; clients and suppliers; products and services; sale prices; staff; exchange rates; next document numbers.
3. **Opening balances:** clients and suppliers; banks, cash desks and staff; stock; fixed assets; and last, the chart.

The opening fixed assets step brings assets in with the depreciation they already had, so the depreciation runs carry on from your opening day. See [Registering an asset](/general/fixed-assets/registering-an-asset/).

## Bring in one step

### 1. Get the template

Press **Template** on the step. You get an Excel file whose **Data** sheet has the columns. The **Allowed values** sheet says for each column whether it is required and what it takes, with the codes your company has.

To correct data that is already there, press **Export** instead: you get the step's rows in the template's columns, ready to be imported back.

### 2. Check the file

1. Fill in the **Data** sheet.
2. Press **Import** on the step. It stays off while the step is Waiting.
3. Choose the `.xlsx` file. It is checked at once, and nothing is saved.
4. Read the answer: how many rows will be added and updated, or the problems by row, column and problem.

The check runs every row through the same rules as the screens, so it finds exactly what an import would.

### 3. Confirm

If there are problems, fix the file and import again. If there are none, press **Confirm**, or **Cancel**.

Confirm saves every row; with any error it saves none. Rows are matched by code: an existing row is updated, a new one is added. In the opening balances of clients and suppliers a row may name the partner by its exact name instead of its code, when only one has that name. A code or name that several rows answer to is refused, with their codes. In the posting groups import, the **Chart** column holds the chart's code. Empty is the statutory chart. The step shows as **Imported**.

## Opening balances

Each opening step posts a journal, kept with the import. All five opening steps balance on one opening account (in the base pack, account 890). A line on top of the screen shows where that account stands. When every opening step is in, it must stand at **zero**.

:::caution
Opening balances are posted. A posted journal is final, so check the file well. To correct it, use a reversal. See [Reversals](/general/documents/reversals/).
:::

## The same buttons on other screens

**Export**, **Template** and **Import** also show, for those with Migration in their menu, on Accounting setup › Chart of accounts, Posting scenarios, VAT groups, VAT return boxes and VAT return box rules, and on System settings › Document types.

## Changing the steps

The steps and their order are themselves configuration, under System settings › Migration steps. An administrator can add or change a step there.

## If it is refused

- **First fill in: …** A step it needs is still empty.
- **The file is too large** (over 10 MB), or **holds more than 20,000 rows.** Split it.
- **The file is not an Excel workbook (.xlsx).**
- **This column is not in the template**, **appears twice**, or **a required column is missing.** Start again from the template.
- **A formula is not read.** Paste the value instead.
- **A row breaks a rule of its list.** The answer gives the row's own message.

## Related

- [A new company](/start-here/new-company/)
- [Chart of accounts](/general/accounting/chart-of-accounts/)
- [Posting groups](/general/accounting/posting-groups/)
- [Document types](/general/setup/document-types/)
