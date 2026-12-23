---
title: "Posting groups: how documents reach the accounts"
description: How a document type, the kind of each line and the posting scenarios decide which accounts are debited and credited when you post.
sidebar:
  order: 2
---

When you post a document, Gamma ERP writes entries to the accounts. Which accounts, on which side and for which amount is not built into the program. It comes from three things your company configures: the **document type**, the **kind of each line** and the **posting scenarios**. This page explains how they fit together.

**Where:** Accounting setup › Posting scenarios, Accounting setup › Scenario lines, Accounting setup › Unbalanced scenarios.
**Who:** anyone with these items in their menu can read them. Only an administrator changes them.

## The three pieces

**1. The document type.** Every document has a type, such as "Sales invoice, goods". The type has a **From** side and a **To** side. For a sales invoice, From is your shop or warehouse (a cost centre) and To is the client. The type also says which kinds of line it may hold.

**2. The kind of line.** Each line of a document has a kind (also called a transaction type): Item, Service item, Account, Fixed asset, Cash desk account and so on. A line also points at something: a product, an account, a cash desk.

**3. The posting scenario.** A scenario belongs to one document type and one kind of line, with a **scope** that says which lines it fits, for example "products of type Goods", or all of them. A scenario has **scenario lines**. Each scenario line says:

- **Debit or credit.**
- **Which amount** of the document line it takes: the line's value without VAT, its VAT, its value with VAT, the stock cost it moved, and so on.
- **Which account.** Either an account named on the scenario line, or an account that the engine finds: the account held by the From side or the To side (for example a cash desk's or a bank's own account), or the line's own account on journal lines.
- **Which cost centre** the entry carries: the From side's, the To side's, or none.
- **Which chart.** Empty: the company's statutory chart, copied to the charts it maps to. Or another chart of the company, or the group's chart (marked ▲). A line that takes its account from the document writes the statutory chart only.

## How posting picks a scenario

For each line of the document you post:

1. Gamma ERP takes the scenarios of this document type and this kind of line.
2. It keeps those whose scope fits the line.
3. The most specific one wins. A scenario for "products of type Goods" beats one for "all products".
4. It works out every entry of every line and checks that debit equals credit in each chart.

It is all or nothing: if one line has no scenario, or the entries do not balance, nothing is written.

Each chart must balance on its own. The group's chart is kept in the group's currency: amounts are converted at the company's rate on the posting day, and with no rate the posting is refused. A chart the company fills by account mapping can't also take such lines.

![The posting scenarios list, with the scenarios of "Sales invoice, goods" visible and one opened](/screenshots/general/accounting/posting-scenarios.png)

## Worked example: a sales invoice of goods

You sell 2 units of a product at 50.00 each, without VAT, with a VAT group of 20%. Each unit cost you 30.00 when you bought it.

The line: value 100.00, VAT 20.00, value with VAT 120.00. At posting, the stock leaves your shop at its oldest cost, so the stock cost of the line is 60.00.

Your company's scenario for "Sales invoice, goods" × "Item" might have these lines. The account names are examples:

| Side | Account | Amount it takes |
|------|---------|-----------------|
| Debit | Trade receivables (the client) | Value with VAT |
| Credit | Sales of goods | Value |
| Credit | VAT payable | VAT |
| Debit | Cost of goods sold | Stock cost |
| Credit | Goods in stock | Stock cost |

Posting writes:

| Account | Debit | Credit |
|---------|------:|-------:|
| Trade receivables | 120.00 | |
| Sales of goods | | 100.00 |
| VAT payable | | 20.00 |
| Cost of goods sold | 60.00 | |
| Goods in stock | | 60.00 |
| **Total** | **180.00** | **180.00** |

Debit equals credit, so the posting goes through. A service item line on the same type would use a different scenario, with no stock lines.

:::tip
Before posting, open the document's **Posting** tab (or the arrow next to **Post** › **Preview posting**). It shows the entries the document would write, one table for each chart, each **Balanced** or **Not balanced**. A changed draft is saved first and stays a draft.
:::

## The client's balance is separate

The client's balance is not an account entry. Each side of the document type says which amount of each line goes into that side's balance. For a sales invoice, the value with VAT goes onto the client's balance. That is what the client ledger, open invoices and ageing read.

## Add or change a scenario

1. Open Accounting setup › Posting scenarios and press **Add**, or click a scenario.
2. Choose the document type × kind of line and the scope. Give it a name.
3. Press **Save**.
4. Under Accounting setup › Scenario lines, add its lines: side, amount, where the account comes from, and the account if it is named.
5. Open Accounting setup › Unbalanced scenarios: it checks every scenario as it opens (**Refresh** checks again).

Documents posted from now on use it. Entries already posted never change. Switching a scenario or a line off stops posting from using it; it is not deleted.

## Check that everything balances

Unbalanced scenarios tries every active scenario on two sample lines and lists the ones that cannot balance, or have no lines, and why. The samples include a sold asset's cost, depreciation and book value, so asset sale lines are checked too. A depreciation scenario of a book that does not post (the Tax book), or one that depreciates nothing (Land: no months, 0 %), needs no lines and is not listed. It changes nothing. An empty list says *Every scenario balances.*

![The Unbalanced scenarios check: Every scenario balances](/screenshots/general/accounting/unbalanced-scenarios.png)

## If posting is refused

- **No scenario fits the transaction**: add a scenario for this document type and kind of line, or widen a scope.
- **The scenario has no lines**, or a line has no account or no amount.
- **Debit is not equal to credit**: a scenario line is missing or on the wrong side. Run Unbalanced scenarios.
- **An entry would go to a group account**: name an account under it.
- **An account has no mapped account** in the company's second chart: see Account mapping.
- **In chart …, debit … ≠ credit …**: the lines of that chart don't balance.
- **The chart … is kept in …: the company has no rate of …**: enter the group currency's rate for the day.
- **The period is closed up to …**: also when the group's chart, or a lock on one of the charts, is closed.

An amount of 0 writes nothing. Scenario errors come as a full list, not one at a time.

## Related

- [Chart of accounts](/general/accounting/chart-of-accounts/)
- [VAT](/general/accounting/vat/)
- [The life of a document](/general/documents/life-cycle/)
- [Lines of a document](/general/documents/lines/)
- [Rules that hold everywhere](/start-here/rules/)
