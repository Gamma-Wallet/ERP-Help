---
title: The life of a document
description: What every document goes through, from new to draft to posted, what posting changes, and who may do what.
sidebar:
  order: 1
---

Every invoice, payment, transfer, offer, order, contract and journal works the same way. They share one list and one editor; their differences come from your company's configuration.

**Where:** Documents › a category, for example Documents › Sales.
**Who:** the category in your menu, the document type given to you or your role, and read or write rights on the category. Administrators pass.

## The states

| State | What it means | Can it change? |
|-------|---------------|----------------|
| **New** | On your screen only. Nothing is stored yet. | Yes |
| **Draft** | Saved, with its number. Stock and accounts have not moved. | Yes |
| **Posted** | Written to the books. Final. | Never |
| **Reversal of {number}** | A posted document that undoes another one. | Never |

## The steps

1. **Start** a document: on its list press **New {type}**, or **New** and pick the type. **New** in the top bar and the search (**Ctrl K**) offer the same.
2. **Fill in** the header and the lines, and press **Save** as often as you like. A new document gets its number at the first save.
3. **Look** at the posting: open the **Posting** tab, or press the arrow next to **Post** › **Preview posting**. A changed draft is saved first and stays a draft. You see one table for each chart the document writes to, each **Balanced** or **Not balanced**. Nothing is written yet.
4. **Post.** Everything happens together, or nothing does.
5. **Correct** a posted document only with a [reversal](/general/documents/reversals/).
6. **Make the next document** from it where your company allows it, for example an invoice from an order. See [flows](/general/documents/flows/).

## The document page

The top shows the number and type, the state as steps (**Draft**, **Posted**, then **Paid** when the document holds an open item), the previous and next arrows, **Save**, **Post** and **More**. Under it is a row of key facts: the client or supplier, the total, the due date, what is still open, their balance and the workplace. Below, the header card has two tabs: **Header**, and **Properties** when the type has its own fields. The tabs **Lines**, **Posting**, **History** and **Linked documents** follow. On a wide screen the **Activity** panel beside it shows who did what.

![The Sales list with the type chips, the Drafts / Posted filter and a mix of draft and posted invoices](/screenshots/general/documents/sales-list.png)

## The list

Each category shows 50 documents a page, newest first: number, posting date, From, To, their number, currency, net, VAT, total and state. Amounts are in the company currency.

- Click a type chip to see one type, or **Drafts** / **Posted** to see one state.
- Search by number or name, or by From, To and posting dates. **More filters** adds number, their number, document dates, totals and who wrote it.
- Click a column head to sort.
- Click a row to open the document.
- **Group** by posting date, From, To, currency or state, with counts and sums per group.
- **Columns** chooses the columns shown. **Comfortable / Compact** sets the density of every screen.
- **View** › **Save the current view…** keeps the filters, grouping and columns under a name, for you or shared with the company's users.
- Tick documents to **Print** them or **Post N drafts** at once. Each draft posts on its own: one that is refused stays a draft.
- The filters stay in the page address, so **Back** returns to the same list and the address can be shared.

## Drafts

In the header, fill in the **Posting date** and **Document date** (today by default), **Their number**, **From** and **To**, the **Payment method** and the **Currency**. A foreign currency shows a **Rate**: the day's rate, or one you type. Invoice types also show a **Due date**.

When the document type has its own fields (a delivery address, a contract number), fill them in on the **Properties** tab of the header card. A required one must be filled before the document saves.

While you have a draft open, you **hold** it: another user sees it read only until you leave it. This happens by itself when you open a draft; there is no button. A hold ends when you leave the document, sign out, post it, or after the company's timeout.

To throw a draft away, press **Switch off…** and confirm. It leaves the list with its lines, but nothing is deleted. A draft that another document was made from must wait until that document is switched off first.

## Posting

Press **Post** and confirm: "A posted document is final." An unsaved document is saved first. The arrow next to **Post** also offers **Post and print**. **Save** has the key **Ctrl S**. While a draft has unsaved changes the top shows **Not saved**, and leaving the page asks first.

Posting then, all at once:

- writes the entries to the accounts, using your [posting groups](/general/accounting/posting-groups/);
- moves the balances of the From and To sides;
- moves stock between places, and its cost (oldest first);
- moves serial numbers and lots to their new holder;
- sets the due date on an invoice if it is empty;
- links a payment to the invoices it names;
- ends any hold on the document.

![A saved sales invoice on its Posting tab, showing account, cost centre, debit and credit with equal totals](/screenshots/general/documents/posting-tab.png)

### Offers, orders and contracts

Some types book nothing: offers, orders and contracts. Posting one only makes it final. No entry is written, no stock moves and no invoice opens. An invoice can be made from it only once it is posted.

## What posted means

A posted document is read only, for good. It is never unposted, changed or deleted. Its print loses the "not posted" mark. If it is wrong, reverse it, then post the right one. The history keeps both.

## If it is refused

- **Choose a company node first**: documents are made in a company or one of its cost centres, never at the corporate level.
- **This document type has not been given to you**: ask an administrator.
- **Another user is editing the document**: wait until they close it.
- **The document is posted and final**: reverse it instead.
- **A document is posted on its posting date**: fill it in.
- **The period is closed**: see [Closed periods](/general/accounting/closed-periods/). This also covers a lock on one chart that the document writes to.
- **It waits for approval**: see [Approvals](/general/documents/approvals/).
- **Open a shift first**: the point of sale needs an open shift.
- **A foreign currency needs its exchange rate.**
- **Someone else changed this at the same moment**: nothing was saved. Open it again and repeat.
- **Another posting of the same products or partners is taking long**: nothing was saved. Try again in a moment.
- **{item} at {place} already moved on {date} with {number}**: a stock document can't be dated before the last movement of that product there. See [Stock and how it is valued](/general/stock/stock-and-valuation/).

Line, stock and posting group problems come as a full list.

## Related

- [Lines of a document](/general/documents/lines/)
- [Reversals](/general/documents/reversals/)
- [Posting groups: how documents reach the accounts](/general/accounting/posting-groups/)
- [Rules that hold everywhere](/start-here/rules/)
