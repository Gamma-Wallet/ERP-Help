---
title: Dashboard
description: The cards, charts and top lists your company configured, how their periods compare, and how to change what the dashboard shows.
sidebar:
  order: 2
---

The dashboard shows the cards, charts and top lists your company configured, and each one opens the report behind it. Its first five cards and its first monthly chart also show on Home. Amounts come from posted documents, net of VAT, with reversals subtracted, in the company's currency.

**Where:** **Dashboard**, from the **Modules** button or the search. Home shows its first cards.
**Who:** anyone given Dashboard in their menu. Administrators always can. What it shows is changed by an administrator under Reports › Dashboard items.

## See the dashboard

1. Open **Dashboard**. It loads at once for this month so far.
2. Change **From**, **Up to** or **Cost centre**. It reloads by itself.
3. Press **Refresh** to read it again.

![The dashboard with sales and purchases cards, a twelve-month chart and the top clients list](/screenshots/general/reports/dashboard.png)

What you see:

- A **total** card shows the change from the period before.
- A **balance** or **overdue** card shows the amount at the **Up to** day.
- A **drafts** card counts documents not posted yet.
- A **chart** shows the twelve months up to the end of the period. A chart with only zeros says "Nothing in this period." **Show as table** lists the same numbers.
- A **top list** shows up to ten rows.

**Cost centre** narrows the items read from document lines. Balance, drafts and overdue cards do not take it.

### The period before

When your period starts on the first of a month, the period before is the same stretch of months just before it. So "this month so far" is compared with last month up to the same day. Any other period is compared with the same number of days just before it.

## Open the report behind an item

Click a card, or **Open the report** under a chart or list. The report opens at once with the same period.

| Item | Opens |
|---|---|
| A total | Document totals, or Sales and purchases by line when a cost centre is chosen |
| A balance | Client statistics |
| Drafts | The list of documents of that category |
| Overdue | Open invoices |
| VAT by month | VAT books |
| Top partners | Sales and purchases by client |
| By cost centre, gross profit by cost centre | Sales and purchases by cost centre |
| Others | Sales and purchases by line |

## What the dashboard can show

The starter pack has sixteen items, such as Sales, Purchases, Clients owe us, We owe suppliers, Drafts waiting, Top clients and Gross profit. An administrator adds, changes or switches off items under Reports › Dashboard items. Each item has a kind:

| Kind | Shown as | What it shows |
|---|---|---|
| Total | Card | Net value of a document category in the period, against the period before |
| Balance | Card | Where a client or supplier category stood on the last day |
| Drafts | Card | Documents not posted yet |
| Overdue | Card | What clients owe past its due date, or what you owe suppliers |
| Gross profit | Card | Net value less the cost of the lines |
| Monthly | Chart | Net value by month for twelve months, with a second category beside it |
| Monthly VAT | Chart | VAT by month |
| Gross profit by cost centre | Chart | The top ten cost centres |
| Top partners, Top products, By cost centre, Top composite products | List | The top ten by net value |

An item can also be shown **the other way round**: a balance with the other sign, a total that counts a rise as bad, or overdue amounts owed to suppliers.

![The Dashboard items list with the starter pack's sixteen items](/screenshots/general/reports/dashboard-items.png)

A change shows on the dashboard from its next load. A switched-off item is left out; nothing is deleted.

## If it is refused

- **The dashboard is not in your menu.** Ask an administrator to give it to you or your role.
- **No item is configured.** The screen says so and points to Reports › Dashboard items.
- **This kind of item needs a document category**, or **a balance item needs a client and supplier category.** Fill in what the kind reads.

## Related

- [Reports](/general/reports/reports/)
- [Rights and menu access](/general/users/rights/)
- [Cost centres](/general/registers/cost-centres/)
