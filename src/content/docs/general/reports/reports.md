---
title: Reports
description: "The financial, VAT and stock and sales reports, and what they all share: posted data only, filters, drill-down and downloads."
sidebar:
  order: 1
---

Reports read **posted** documents. None of them changes anything, so you can open them as often as you like. A draft does not appear in a report until it is posted.

**Where:** Reports, with its folders Financial, VAT, and Stock and sales.
**Who:** anyone given the report in their menu. Giving a folder gives every report under it. Administrators see them all. See [Rights and menu access](/general/users/rights/).

## The reports

### Financial

| Report | What it shows |
|---|---|
| Balance sheet | The company's position at a day, beside the same day a year before |
| Profit and loss | The result of a period, beside the same period a year before |
| Trial balance | Per account: the balance before the period, its debit and credit, the balance at its end and the year to date. At the group, the **Company** filter shows one member's entries on the group's chart. |
| Account ledger | The entries of an account and the accounts under it, with a running balance |
| Ageing | What each client or supplier has open at a day, by how late it is |
| Open invoices | Posted invoices not yet covered at a day, for clients and suppliers, with the open amount in Lcu and in the invoice's own currency |
| Client and supplier ledger | One client's or supplier's documents, with a running balance |
| Staff ledger | The documents behind a member of staff's balance |
| Cost centre ledger | The posted documents behind a cost centre's balance |

### VAT

| Report | What it shows |
|---|---|
| VAT books | The sales book or the purchase book for a period |
| VAT return | The VAT per VAT group: sales against purchases, and what is owed |
| VAT return by boxes | Your country's VAT return form, box by box |

### Stock and sales

| Report | What it shows |
|---|---|
| Stock | What each holder has now, valued at its cost, including what clients hold |
| Item movements | A product's movements, from its purchase through transfers to its sale |
| Sales and purchases by line | The lines of posted documents of the categories you choose |
| Sales by waiter | Totals per user who wrote the documents |
| Sales and purchases by client | Totals per client or supplier |
| Sales and purchases by cost centre | Totals per cost centre |
| Transfers | Transfer lines, from where to where, at their stock cost |
| Purchase price history | What a product was bought at in a period |
| Document totals | Totals per document type of the categories you choose |
| Contracts | What each contract is worth, what was invoiced and what remains |
| Client statistics | Clients ranked by their posted documents, and one client's own figures |

## Show a report

1. Open the report from the menu. The period opens at this month so far; a report at one day opens at today.
2. Fill in the filters. Required filters are marked, and **Show** stays off until they are filled.
3. Press **Show**.

A report with no filters shows at once when it opens. **Refresh** reads it again.

You get the figures, a chart on some reports, and a table with its totals, 100 rows a page. A report opened from a link, such as a dashboard card or a row of another report, shows at once.

![The Trial balance for this month, with the filters on top and the totals row](/screenshots/general/reports/trial-balance.png)

## Open what stands behind a row

Click a row. A row with a document opens the document; a journal opens in its sheet. Some reports open another report instead. Other rows do nothing.

## Download Excel or PDF

Show the report first, then press **Excel** or **PDF**. The file holds what your filters give. A PDF is in the language chosen at the top of the screen.

These reports have the buttons: Trial balance, Account ledger, Client and supplier ledger, Cost centre ledger, VAT books, VAT return, Stock, Item movements, Sales and purchases by line and Client statistics. The others are read on screen.

## What every report shares

- **Posted data only.** Drafts are left out.
- **The company's currency.** Amounts are in the company's own currency (Lcu). Open invoices also shows each invoice's own currency. Reversals count negative where a report says so.
- **Two languages.** Reports show in the company's language or in English. The chart of accounts keeps its names in the country's language.
- **Read only.** To correct a figure, correct the document behind it with a reversal. See [Reversals](/general/documents/reversals/).

## If it is refused

- **This screen is not in your menu.** Ask an administrator to give you the report.
- **The period ends before it starts.** Fix the dates.

## Related

- [Dashboard](/general/reports/dashboard/)
- [Rights and menu access](/general/users/rights/)
- [Chart of accounts](/general/accounting/chart-of-accounts/)
- [Document life cycle](/general/documents/life-cycle/)
