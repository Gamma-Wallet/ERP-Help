---
title: Payments and open invoices
description: How a payment closes an invoice you name by hand, payments with no invoice, due dates, payment days and partner balances.
sidebar:
  order: 6
---

An invoice stays open until a payment covers it. You name the invoice on the payment yourself, and the payment must cover all that is open. Nothing is matched automatically: there is no first-in or oldest-first matching.

**Where:** Documents › Cash desk or Bank › a Payment or Receipt › the **Invoice number** column.
**Who:** as for saving and posting the document.

## What is open

An invoice is open when:

- its type holds open items (sales and purchase invoices in the starter configuration);
- it is posted and one of its sides is a client or supplier;
- its total, less the payments that cover it and less its reversals, is above 0.

**Direction matters.** Money **from** a partner (a Receipt) covers only what that partner owes the company. Money **to** a partner (a Payment) covers only what the company owes them.

## Pay one invoice

1. Start a **Receipt** (money in) or a **Payment** (money out).
2. Pick the cash desk or bank and the client or supplier.
3. Add a line and type the invoice's **Number** exactly as the invoice shows it.
4. Enter the whole open amount, VAT included.
5. Post.

![A receipt with one line naming an invoice number and its full open amount](/screenshots/general/documents/receipt-invoice-number.png)

The payment is linked to the invoice and shows on its Linked documents tab, and the invoice leaves the open list.

## Pay several invoices at once

Add one line per invoice, each with its number and its whole open amount, then post. Several lines may name the same invoice; together they must cover it. One wrong line refuses the whole payment.

## Take a payment with no invoice

Leave **Invoice number** empty and post. The money stays as credit on the payer's balance. It does not cover any invoice, now or later. Prepayments and advances have no invoice number column at all.

## Undo a payment

Reverse it. Its invoices are open again. See [Reversals](/general/documents/reversals/).

## Due dates and payment days

Each client and supplier has **Payment days** (Clients and suppliers › the partner › Details). Empty counts as 0.

On an invoice you can type the **Due date**, or leave it empty. Left empty, posting sets it to the document date plus the partner's payment days. Changing a partner's payment days affects invoices posted from then on only.

A due date never triggers anything. It only shows how late an invoice is in Reports › Financial › Open invoices and Ageing: not due, 1–30, 31–60, 61–90 and over 90 days.

## Partner balances

A partner's balance is what they owe the company, or the company owes them, in the company currency. It comes only from posted documents; nobody types it.

- Beside the client or supplier on a document you see their **Balance**. Click it to open their ledger.
- Reports › Financial › Client and supplier ledger shows the opening balance, then every posted document with a running balance.
- A balance is never edited. A mistake is corrected by a reversal.

![A client's ledger for this year, with the opening row, two invoices, one receipt and the running balance](/screenshots/general/documents/client-ledger.png)

## If it is refused

- **There is no open document {number} of this client or supplier.** The number is wrong, belongs to another partner, is already covered, is the wrong direction, or is dated after the payment.
- **A payment covers the whole document**: the invoice has x open, the payment gives y. Amounts are compared to the cent. Nothing closes in part.
- **Payment days can't be below zero.**

## Related

- [Reversals](/general/documents/reversals/)
- [The life of a document](/general/documents/life-cycle/)
- [Making one document from another](/general/documents/flows/)
