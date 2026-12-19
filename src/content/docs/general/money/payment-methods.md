---
title: Payment methods
description: The ways a document can be paid, which count as cash in the drawer, and how each cost centre offers its own methods and sends their money.
sidebar:
  order: 2
---

Payment methods are the ways a document can be paid. The starter pack has **Cash**, **Unpaid**, **Credit card** and **Bank transfer (QR)**. You can add your own, and decide per cost centre which methods are offered and where their money goes.

**Where:** Currencies and payments › Payment methods, and Currencies and payments › Payment methods by cost centre. **Who:** only an administrator changes them.

![The payment methods list: Cash with Is cash ticked, Unpaid, Credit card, and Bank transfer (QR) with Shows a bank QR ticked](/screenshots/general/money/payment-methods.png)

## What a method says

| Field | Meaning |
|---|---|
| Code, Name, Description | What people read. |
| Is cash | What it takes goes in the drawer and is counted when a shift closes. |
| Shows a bank QR | The till shows a payment QR code for a bank account, and a **Check bank** button. See [Open banking](/general/money/open-banking/#bank-payment-qr-at-the-till). |

### Is cash

When a point-of-sale shift closes, the expected cash is the opening cash, plus the payments of methods with **Is cash** ticked, plus money in, less money out. Payments by other methods are not counted in the drawer. A payment with no method counts as cash. In the starter pack only Cash has it ticked.

## Add or change a method

1. Press **Add**, or press a method.
2. Fill in the fields, tick **Is cash** if it fits, and press **Save**.

Documents can use it from then on. Shifts closed from then on count it by the new setting.

To stop offering a method, open it, press **Switch off…** and confirm. Nothing is deleted.

## Which methods a document offers

Each document type can name the methods it takes, on its **Payment methods** tab under System settings › Document types. A type that names none offers every method. A document with a method its type does not name is refused.

## Methods by cost centre

A link between a payment method and a cost centre does two things:

- The cost centre offers **only** its linked methods: at the point of sale, and in the document editor when the cost centre is the document's money side. A cost centre with no links offers every method.
- The link can name a **Cash bank**: the cash desk or bank where this method's money goes at that cost centre. Card payments at a shop can go straight to the bank account, for example. Empty sends it where the point of sale's settings say.

To link a method:

1. Open Payment methods by cost centre and press **Add**.
2. Choose the **Payment method** and the **Cost center**.
3. If its money goes elsewhere, choose the **Cash bank**.
4. Press **Save**.

![Links for a demo shop: Cash to the shop's cash desk, Credit card and Bank transfer (QR) to the company's bank account](/screenshots/general/money/payment-methods-by-cost-centre.png)

:::tip
For the bank payment QR at a till, link **Bank transfer (QR)** to that point of sale with the bank account as its **Cash bank**. The QR shows that account's IBAN.
:::

To remove a link, open it, press **Switch off…** and confirm.

## If it is refused

- "The document type does not take this payment method."
- You are not an administrator.
- A choice points at a row your company does not have.

## Related

- [Open banking](/general/money/open-banking/)
- [Bank statements](/general/money/bank-statements/)
- [Cost centres](/general/registers/cost-centres/)
- [Payments and open invoices](/general/documents/payments-and-open-invoices/)
