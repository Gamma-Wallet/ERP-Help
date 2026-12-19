---
title: Depreciation
description: Depreciation books, methods and scenarios, and how to run depreciation by hand each period, with a worked straight-line example.
sidebar:
  order: 2
---

Depreciation spreads an asset's value over its life. In Gamma ERP it is always started by a person: nothing runs at the end of the month by itself. Someone previews the run, records it and makes its journal, period after period.

**Where:** Fixed assets › Depreciation, **Run** and **Past runs** tabs.
**Who:** anyone with Depreciation in their menu. Administrators always can. Books, methods and scenarios are changed by an administrator.

## Books, methods and scenarios

These three lists decide how depreciation is worked out and where it is posted. They are the company's configuration, and the starter pack of your country fills them in.

### Books

A book keeps one set of asset values and depreciation. The starter pack has two:

- **Company book**: its journals are posted when they are made. It is also the book a sale of an asset reads.
- **Tax book**: its journals stay drafts.

Each book has a method and needs its own depreciation scenarios before it can make journals. You find them under Fixed assets › Depreciation books.

### Methods

A method is a formula. The starter pack has two:

- **Straight-line**: the initial value divided by the asset's total days, times the days of the period. The same amount every day of the life.
- **Remaining value** (declining): a yearly percentage of the value, which gets smaller as the full years since the start go by.

A formula may only use the initial value, the total days, the days of the period, the full years since the start and the two percentages. An administrator can change a formula under Fixed assets › Depreciation methods; the new formula applies to runs from then on, and past runs do not change.

### Scenarios: which accounts

A depreciation scenario does two things for the assets it fits in a book:

- at registration it proposes their life in months and their percentages;
- its lines give the accounts of the journal: each line is an account and a side (debit or credit), and takes the run's whole amount.

For example, a scenario can have a debit line on a depreciation expense account and a credit line on an accumulated depreciation account. A balanced scenario has as many debit lines as credit lines. Accounting setup › Unbalanced scenarios lists scenarios with missing or unequal lines, and a journal with unbalanced lines is refused when posted.

Gamma ERP picks the scenario that fits an asset best: one set on the product itself first, then one on its type, then one on its category (its own category before the one above it). They are kept under Fixed assets › Depreciation scenarios and Depreciation scenario lines. See also [Posting groups](/general/accounting/posting-groups/).

## Run depreciation for a period

A run has three separate steps. Do them each period, for example at the end of every month.

![The Run tab after Preview: depreciation total, book value before and after, and one row per asset with its period and days](/screenshots/general/fixed-assets/run-preview.png)

### 1. Preview

1. Choose the book and open the **Run** tab.
2. Set **Up to** to the last day of the period and press **Preview**.

Nothing is saved. You see the total depreciation, the book value before and after, and a row per asset with its period and days.

For each asset that is not sold or disposed, the period runs from its last depreciation (or its start) to the date you chose, or to its end date if that comes first. The amount is rounded to 2 decimals and never takes the book value below zero.

### 2. Run

1. After the preview, press **Run**.

The depreciation is recorded per asset and the book values drop. No account changes yet.

### 3. Make the journal

1. Keep **Up to** on the run's date. It can be a run recorded earlier.
2. Choose the **Journal type**, such as Depreciation journal, and **In category**.
3. Press **Make the journal**.

A journal is made with, per asset, the lines of its scenario. If the book posts, the journal is posted at once; otherwise it stays a draft. If posting is refused, nothing is kept: fix the cause and press **Make the journal** again.

:::note
An asset whose end date falls before the date you chose gets its depreciation on its end date. It shows as its own run in **Past runs**, and its journal needs that date in **Up to**.
:::

## A worked straight-line example

The demo company's delivery van has an initial value of **28,000**. It starts on 1 December 2026 with a life of **60 months**. Its end date is 1 December 2031, so its total life is **1,826 days** (2028 is a leap year).

- Depreciation per day: 28,000 ÷ 1,826 ≈ 15.33.
- The December run (1 to 31 December 2026) counts **30 days**: 28,000 ÷ 1,826 × 30 = **460.02**.
- The book value drops from 28,000.00 to 27,539.98.
- The journal debits and credits 460.02 on the accounts of the asset's scenario, for example depreciation expense (debit) and accumulated depreciation (credit).
- The next run starts where this one ended: up to 31 January 2027 the preview counts **31 days** and gives **475.36**, taking the book value to 27,064.62. That is the preview in the picture above.

The next run starts where this one ended. The preview always shows the exact days of each period, so check it before you press **Run**.

## See past runs, and undo the latest

1. Open the **Past runs** tab. The latest run is on top.
2. Click a run to see its assets, and press **Open journal** to open its journal.

Only the latest run of a book can be undone. Press **Undo** on it, read what will happen and confirm. The assets go back to their book value before the run. A posted journal is corrected by a reversal on the run's date; a journal not yet posted is removed. Reversing a depreciation journal from Documents also cancels its run. See [Reversals](/general/documents/reversals/).

## What an asset is still worth

Fixed assets › Remaining asset value shows the value an asset still has in one book: choose **Book**, **Asset (product)** and **Unit**, and press **Show**. A sold asset is not counted.

![Remaining asset value for one asset in the Company book](/screenshots/general/fixed-assets/remaining-value.png)

## If it is refused

- **The date is in a closed period.** Choose a date after the company's closed-period day.
- **The asset has no method, or its formula can't be worked out.** Ask an administrator to check the book's method.
- **No depreciation scenario of the book fits the product.** An administrator adds one for its category, type or product.
- **The book has no depreciation on this date that is not in a journal yet.** Run first, or set **Up to** to the run's date.
- **A later run stands on this one.** Undo the later run first.

## Related

- [Registering an asset](/general/fixed-assets/registering-an-asset/)
- [Selling and lending assets](/general/fixed-assets/selling-and-lending/)
- [Posting groups](/general/accounting/posting-groups/)
- [Year closing](/general/accounting/year-closing/)
- [Rules that hold everywhere](/start-here/rules/)
