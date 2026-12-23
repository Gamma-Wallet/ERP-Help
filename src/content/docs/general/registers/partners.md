---
title: Clients and suppliers
description: One register for clients, suppliers and leads. How to add partners, set their payment days, read their balances and use the general client.
sidebar:
  order: 2
---

Partners are the clients, suppliers and leads your company deals with. One register holds them all; the categories say which is which. A partner can be both client and supplier: it is listed in each category it belongs to.

**Where:** Clients and suppliers. **Who:** the menu item in your menu, and the read or write right on the partner's category.

The screen has categories on the left, the category's partners in the middle and the open partner on the right. The starter pack gives the categories Clients, Suppliers and Leads, and the types Unknown, Person, SME, LTD and Company of the group.

![The Clients category open with a few demo partners, one partner open on the Details tab showing payment days and tax number](/screenshots/general/registers/partners-list.png)

## Find a partner

1. Press a category.
2. Type in **Search by code or name**, or press a type chip to narrow the list.

## Add a partner

1. Press the category, then **New**. The button shows only with the write right on that category.
2. On the **Details** tab fill in:
   - **Code.** Leave it empty to take the type's next code.
   - **Type**, and **Under** if it belongs under another partner.
   - **Name** and **Description**.
   - **Categories.** Add Suppliers as well for a partner that is both.
   - **Payment days** (see below).
   - The type's properties: in the starter pack, tax number, city, address, phone and e-mail. A supplier's **IBAN** and **BIC** are where a payment run's SEPA transfers go.
3. Press **Save**.

The partner can now be chosen on documents. No balance changes.

## Payment days

The days a partner has to pay. Type them in **Payment days** on the partner; empty counts as 0.

When you post an invoice and leave its **Due date** empty, the due date becomes the document date plus the partner's payment days. You can always type a due date on one invoice by hand. Changing a partner's payment days affects only invoices posted from then on.

## Turn a lead into a client

Open the partner and, in **Categories**, add Clients and remove Leads. Press **Save**. Nothing does this by itself, not even a won opportunity.

## Change, restrict or switch off a partner

- **Change:** press the row, change it, press **Save**. The old state is kept on the **History** tab. Documents already made keep the name they were saved with.
- **Access:** on the **Access** tab choose users and roles. Nobody chosen means everyone with the right to the category sees it. Otherwise users with only "read own" see it when they or their role are chosen.
- **Switch off:** press **Switch off…** and confirm. It leaves the lists and can no longer be chosen. Nothing is deleted, and its balance stays.

## Balances

A partner's balance is what it owes you, or you owe it. It comes only from posted documents: nobody types a balance.

- On a document, the balance shows beside the partner as "Balance …". Press it to open the ledger.
- Reports › Financial › Client and supplier ledger shows the balance before the period, then each posted document with its debit, credit and running balance.
- Reports › Financial › Open invoices and Ageing show what is due and how late: not due, 1–30, 31–60, 61–90 and over 90 days.
- Reports › Stock and sales › Client statistics ranks partners for a document category and a period.

A balance is never edited. A wrong document is corrected by a [reversal](/general/documents/reversals/), and payments cover open invoices by hand, by their number. See [Payments and open invoices](/general/documents/payments-and-open-invoices/).

![The client and supplier ledger of one demo client for a month](/screenshots/general/registers/partner-ledger.png)

## The general client

The general client always exists, for sales to a customer nobody identifies. It is in the Clients category with the code GENERAL. The point of sale never identifies a customer: its bills go to the general client named on its settings (Point of sale › Point-of-sale settings, **Walk in client**). Only an administrator changes which client is used.

You can rename it freely. You can't switch it off while a point of sale's settings still sell to it: choose another client there first.

## If it is refused

- A name is required, and the partner must be in at least one category.
- You have no write right on any of its categories.
- A partner of the same type and name already sits there in that category.
- The type does not fit the partner it goes under, or the type has used up its codes.
- A required property is empty, or a value does not fit.
- "Payment days can't be below zero."
- You switch off a partner that has partners under it.

## Related

- [Payments and open invoices](/general/documents/payments-and-open-invoices/)
- [Reversals](/general/documents/reversals/)
- [Units and prices](/general/registers/units-and-prices/), for prices by partner type and category
- [Cost centres](/general/registers/cost-centres/)
