---
title: Close the year
description: Check that a fiscal year is finished and lock it, and optionally change the company's currency from the next year.
sidebar:
  order: 5
---

Closing the year checks that a fiscal year is finished and then locks it. It writes nothing to the books: balances run on from one year to the next, and the statements work out each period by themselves.

**Where:** Accounting setup › Close the year.
**Who:** the Close the year item in your menu. Administrators pass.

The fiscal year starts in the month set on the company's property "Fiscal year starts (month)". Empty means January.

![The Close the year screen for last year: no drafts left, debit equal to credit](/screenshots/general/accounting/year-closing.png)

## See where a year stands

1. Open the screen. It starts on 31 December of last year.
2. To look at another year, change **A day in the year**.

The screen shows:

- the year's first and last day;
- **Documents not posted**: drafts dated up to the year's end (offers, orders and contracts, which book nothing, are left out);
- the debit and credit totals of the year's trial balance;
- whether the year is already closed.

Nothing changes while you look.

## Close a year

1. Choose a day in the year.
2. Post or switch off any drafts still listed.
3. Press **Close the year**. The button is on only when no draft is left and debit equals credit.

The company's posting lock moves to the year's last day. It is a lock with no chart, so it closes every chart. Nothing can be posted on a day up to it, reversals included. If the year was already closed, nothing changes.

## Close a year and change the company's currency

A company can keep its books in another currency from the first day of the next fiscal year.

1. Under Currencies and exchange rates, enter the new currency's rate for the next year's first day.
2. Open Close the year and choose a day in the year to close.
3. In **Next year's currency**, choose the new currency. The hint shows the current one.
4. Press **Close the year**.

The year is locked as above. From the next year's first day the company currency is the new one. Still nothing is written to the books:

- What was posted up to the change stays as written. A report read for a day up to the change shows the old currency.
- A report read for a day after the change converts the older amounts at that rate. This applies to the trial balance, ledgers, balance sheet, profit and loss, partner and staff balances, open invoices, ageing, client statistics and the dashboard.
- What is still in stock keeps its value: its cost is converted once, here.
- Price lists are converted once.

:::caution
Enter the exchange rate for exactly the next year's first day before you close. Without it the closing is refused.
:::

## Open a closed year again

An administrator moves the lock back under Accounting setup › Closed periods. See [Closed periods](/general/accounting/closed-periods/).

## If it is refused

- **Documents are not posted yet in this year**: post them or switch them off first.
- **The books of this year do not agree**: debit is not equal to credit. Check the trial balance.
- **Choose one of the company's nodes**: you are working at the corporate level, not inside a company.
- **Enter the exchange rate of {currency} for {day} first.**
- **The next year's currency is not one of the company's.**

## Related

- [Closed periods](/general/accounting/closed-periods/)
- [The life of a document](/general/documents/life-cycle/)
- [Chart of accounts](/general/accounting/chart-of-accounts/)
