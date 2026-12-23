---
title: Charts with different standards
description: Keep the statutory chart of your country, an IFRS or other reporting chart, and the group's chart side by side, posted by the same documents at the same moment.
sidebar:
  order: 3
---

One company can keep its books on more than one chart of accounts. The usual reasons are a second accounting standard (the country's statutory chart for the tax office and the annual accounts, an IFRS chart for the group or the bank) and a group that wants every member's entries on its own chart. Gamma ERP posts all of them from the same document, in the same moment: one posting writes every chart or none.

**Where:** Accounting setup › Chart types and categories, Chart of accounts, Account mapping and Scenario lines.
**Who:** an administrator.

## How it fits together

| Chart | What it is | How it is filled |
|---|---|---|
| **Statutory chart** | The country's chart from the starter pack. The reports read it. A company has one. | By the posting groups, from every document. |
| **Mapped chart** (for example an IFRS chart) | A second chart of the company, with its own accounts. | Each statutory account is mapped to one of its accounts. Every statutory entry is copied there, in full. |
| **Chart on posting-group lines** | Another chart of the company, or the group's chart (marked ▲). | Only by the posting-group lines that name it. |

Each chart balances on its own: the debits of a document on that chart equal its credits. When one chart would not balance, the document is refused and nothing is written anywhere.

## The example: Liffey Group

Liffey Group is a group (Corporate) with one company under it, **Liffey Retail Ltd** in Dublin. Both were made with the Irish starter pack, so each has its own **Chart of accounts (IAS 1 captions)**, the Irish statutory chart, and the group's books are kept on the group's chart, renamed **Group chart (Liffey Group)**.

Liffey Retail also reports to the group under IFRS, so it keeps an **IFRS reporting chart** with seven accounts. On 19 December it sells 5 kg of espresso beans to Ormond Hotels Ltd for 120.00 plus 13.5% VAT. Invoice INV1 writes three charts at once:

![INV1's Posting tab: the statutory chart, the group chart and the IFRS reporting chart, each with 136.20 debit and credit and marked Balanced](/screenshots/general/setup/posting-three-charts.png)

| Chart | Debit | Credit |
|---|---|---|
| Chart of accounts (IAS 1 captions) | 2201 Trade debtors 136.20 | 5001 Sales of goods 120.00, 4401 Output VAT 16.20 |
| Group chart (Liffey Group) ▲ | 2201 Trade debtors 136.20 | 5001 Sales of goods 120.00, 4401 Output VAT 16.20 |
| IFRS reporting chart | I100 Trade and other receivables 136.20 | I300 Revenue 120.00, I210 VAT payable, net 16.20 |

The rest of this page shows how each chart was set up.

## 1. Add the second chart

A chart is a **category** of the chart register that holds accounts.

1. Open Accounting setup › **Chart types and categories**.
2. Press **Category**. Fill in the **Name** (*IFRS reporting chart*) and the **Code** (*IFRSR*). Leave **Under** empty and keep **Holds rows** ticked.
3. Press **Save**.
4. Press **Type** and add the kind of account the new chart holds (*IFRS reporting line*, code *IFRSL*), with the new chart as its category. The starter pack's account classes belong to the statutory chart only.

![Chart types and categories: the IFRS reporting chart and the statutory chart, each holding rows; the types list with the eight account classes and IFRS reporting line](/screenshots/general/setup/charts-categories.png)

## 2. Check which chart is statutory

The starter pack marks its chart as statutory. Only an administrator sees the box, on a saved chart.

1. Press **Edit** on the chart's row.
2. Check "Statutory chart: the one the reports read and the account mapping maps into".
3. Press **Save**. Ticking it on one chart takes it off the company's other charts.

![The statutory chart's form with Holds rows and Statutory chart ticked](/screenshots/general/setup/charts-statutory.png)

## 3. Add its accounts

1. Open Accounting setup › **Chart of accounts**.
2. Choose the chart on the left. The list then shows only that chart's accounts, so the IFRS chart and the statutory chart never mix.
3. Press **New** and add each account, or bring them in from Excel with **Import** (see [Bringing in your data](/general/setup/bringing-in-data/)).

![Chart of accounts with the IFRS reporting chart chosen: I100 to I400](/screenshots/general/setup/charts-list.png)

| Code | IFRS account |
|---|---|
| I100 | Trade and other receivables |
| I110 | Inventories |
| I120 | Cash and cash equivalents |
| I200 | Trade and other payables |
| I210 | VAT payable, net |
| I300 | Revenue |
| I400 | Cost of sales |

## 4. Map the statutory accounts

A mapped chart takes a copy of every statutory entry, on the account you map it to.

1. Open Accounting setup › **Account mapping**.
2. Press **New**. In **Chart1** choose the statutory account, in **Chart2** the account of the other chart.
3. Press **Save**, and repeat for each account.

Many statutory accounts may go to one account: Input VAT and Output VAT both go to I210.

![Account mapping: nine rows, from 2201 Trade debtors to I100 Trade and other receivables down to 6001 Purchases of goods to I400 Cost of sales](/screenshots/general/setup/account-mapping.png)

:::caution[Every account it touches]
Once a chart has its first mapping, every statutory account a posting touches must be mapped there exactly once. A document that touches an unmapped account is refused: "In chart IFRS reporting chart, 7705 has no account." Map the accounts of all the documents you use before you post them. Documents posted earlier don't change; to bring a period to a new mapping, see [Re-map a period](#re-map-a-period).
:::

## 5. Write some entries on another chart

Mapping copies everything. To write only certain entries on another chart, such as the group's chart, add posting-group lines that name that chart. See [Posting groups](/general/accounting/posting-groups/) for how posting groups work.

1. Open Accounting setup › **Scenario lines**.
2. Press **New**. Choose the **Scenario** (the posting group of the document type and line kind), then in **Chart of accounts** the chart. The group's charts are offered too, marked ▲.
3. Choose the **Account** of that chart, the **Side** and the **Value** the line takes.
4. Press **Save**. Add lines until the chart balances: the debits must equal the credits.

Liffey Retail's sales invoice lines got three lines on the group chart, the same as its statutory lines:

![Scenario lines searched for Group chart: three lines of the Items scenario, 2201 debit Line value with VAT, 5001 credit Line value, 4401 credit Line VAT, all on ▲ GROUP](/screenshots/general/setup/scenario-lines.png)

Rules for these lines:

- A line with a fixed account writes that account's chart. A line that takes the account from the document (the client's, the warehouse's) writes the statutory chart only.
- A chart filled by mapping can't also take lines.
- The group's chart is kept in the group's currency. A company with another currency is converted at the day's rate.
- After a change, open Accounting setup › **Unbalanced scenarios**: it lists posting groups that can't balance on one of their charts.

## A document type that posts to one chart only

Some entries belong to one chart only: an IFRS adjustment, a group consolidation entry. Give a journal type its own chart in System settings › **Document types** (General tab, the chart field). Its documents then post to that chart as they are, without mapping. See [Document types](/general/setup/document-types/).

## Re-map a period

When you change the mapping after documents were posted, Accounting setup › **Re-map a period** compares what today's mapping gives for the period with what the chart holds, account by account. Choose the chart and the period, check the differences, then press **Make the draft**. The draft is one sheet of the chart's group adjustment journal: post it under Documents. Entries are never changed; the differences are added.

The chart needs a group adjustment journal first (System settings › Document types). Claude can make one with `make_group_journal`.

## Close one chart's period

A closed period can lock every chart or one chart only. Close the statutory chart once the annual accounts are filed, and keep the IFRS chart open for the group's adjustments. See [Closed periods](/general/accounting/closed-periods/).

## Reports per chart

The trial balance and the balance sheet read one chart at a time: choose it in **Chart of accounts** (empty: the statutory chart). Working at the group, the trial balance's **Company** filter shows one member's entries on the group's chart. See [Reports](/general/reports/reports/).

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Add a chart called IFRS reporting chart, code IFRSR, with the accounts I100 to I400."* (`save_register_category`, `save_register_type`, `save_register_row` with register accounts)
- *"Map 2201 Trade debtors to I100."* (`save_configuration_row` with model chart-mappings)
- *"Which charts can a scenario line write to?"* (`configuration_choices` with model scenario-lines, column chartCategoryId)
- *"Show me the trial balance of the group chart for Liffey Retail only."* (`trial_balance` with company)
- *"What would re-mapping December on the IFRS chart change?"* (`remap_preview`)
:::
