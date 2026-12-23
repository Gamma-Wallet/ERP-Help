---
title: Wholesale (purchase orders, approvals, offers, client prices)
description: A drinks and catering-supplies wholesaler whose buyer's purchase order waits for the owner's approval, then becomes the supplier's invoice; a café group gets its own prices through an offer, an order and an invoice; the supplier is paid by bank. Worked on the demo company Atlantic Foods Distribution.
sidebar:
  order: 5
---

Atlantic Foods Distribution sells drinks, snacks and catering supplies by the case to cafés and village shops around Cork, from one warehouse. Its buyer orders from suppliers, but anything over 1,000 needs the owner's yes. Big clients get their own prices, and their orders go **offer → order → invoice**, each document made from the one before. Every figure on this page is what the demo company posted.

## What the activity sets up

A company made with the activity **Wholesale** gets:

| What | Used for |
|------|----------|
| Place types **Warehouse**, **Office**, **Cash desk**, **Bank** | Where stock and money are; no shops or tills |
| **Purchase requests, purchase orders, purchase offers and contracts** | Buying, with approval |
| **Sales offers, sales orders and sales contracts** | Selling to businesses |
| Purchase and sales invoices, receipts and payments, transfers (also to staff and clients), stock write-offs and reversals | The rest of the work |
| Approvals screen and approval limits | Who may commit how much |

## Getting ready

| Code | Name | Type |
|------|------|------|
| WH1 | Cork warehouse | Warehouse |
| CASH1 | Office cash desk | Cash desk, account 2801 |
| BANK1 | Business current account | Bank, account 2803 |

Products, in categories **Drinks**, **Snacks** and **Cleaning and paper** (and in **Products**, which the lines take items from), sold by the case:

| Code | Product | VAT | List price |
|------|---------|-----|-----------:|
| COLA24 | Cola 330 ml, case of 24 | 23% | 13.20 |
| WATER24 | Still water 500 ml, case of 24 | 23% | 7.20 |
| CRISP36 | Crisps 25 g, box of 36 | 23% | 15.50 |
| ROLL12 | Kitchen roll, pack of 12 | 23% | 11.40 |
| TABS100 | Dishwasher tablets, box of 100 | 23% | 16.50 |

- **Suppliers** S001 Munster Beverages Ltd and S002 Continental Catering Supplies Ltd, 30 days each.
- **Clients** C001 Harbour Café Group Ltd (30 days) and C002 Kinsale Village Stores (14 days).

### A buyer with a limit

The buyer, **Conor Murphy**, is a user with the role **Warehouse keeper**, working at the company. The role is set up in Users and rights (see [Rights](/general/users/rights/)):

- **Menu**: Dashboard, Documents, Orders and Purchases.
- **Rights**: read and write documents of the Orders category, read Purchases, read suppliers and products.
- The document type **Purchase order** is given to the role (System settings › Document types › Purchase order › Users).

Then Users and rights › **Approval limits**, **Add**: role Warehouse keeper, limit **1,000**. A company's first limit makes every role without a row count as 0 (see [Approvals](/general/documents/approvals/)).

## A purchase order that needs approval

Conor orders from Munster Beverages: Documents › Orders › New, **Purchase order**, from S001 to the Cork warehouse, 15 December, 60 cases of cola at 9.60 and 100 cases of water at 4.80. With VAT it comes to 1,298.88, over his 1,000.

![Purchase order POR0: 60 cola and 100 water from Munster Beverages, total 1,298.88](/screenshots/activities/wholesale/purchase-order.png)

When he presses **Post**, it is refused: **it waits for approval.** The owner presses the bell at the top (or opens Documents › **Approvals**), which shows who wrote it and the total:

![The Approvals list: POR0, Purchase order, Munster Beverages Ltd, written by Conor Murphy, 1,298.88, with Approve](/screenshots/activities/wholesale/approvals.png)

**Approve** records the owner's name and the time, and the list is empty:

![Approvals after approving: Nothing waits for approval, and the message POR0 approved](/screenshots/activities/wholesale/approved.png)

Now Conor can post POR0. Posting an order books nothing: it moves no stock and no account, it only makes the order final.

### The supplier's invoice from the order

The goods arrive on 17 December with the supplier's invoice MB-30871. On POR0, **More › Purchase invoice, goods** makes a draft with the order's lines; the owner sets the date and **Their number** and posts it. PINV0 posts 6001 Purchases of goods 1,056.00 and 2401 Input VAT 242.88 against 4101 Trade creditors 1,298.88, and the stock is in the warehouse.

Its **Linked documents** tab links back to the order it was made from (the row *Created from*, with the order's type and code) and, once paid, to the payment:

![PINV0, Linked documents: Created from the purchase order, and Payment PAY0](/screenshots/activities/wholesale/purchase-invoice-linked.png)

The catering supplies came the same day without an order: PINV1 from S002, CDG-2026-1142, 50 kitchen roll at 8.40, 30 dishwasher tablets at 12.00 and 40 crisps at 10.80, posts 6001 1,212.00 and 2401 278.76 against 4101 1,490.76.

## Prices for a café group

Harbour Café Group buys every week and pays less. In System settings › Types and categories, a partner category **Catering** that holds rows; C001 is put in **Clients** and **Catering**. Then Products and services › **Sale prices**, a row per product with **Partner category** Catering:

![Sale prices: list prices for all five products, and Catering prices 12.40 cola, 6.60 water, 10.80 kitchen roll](/screenshots/activities/wholesale/sale-prices.png)

A line for a client in Catering proposes the Catering price; every other client gets the list price. A price can still be typed on the line.

## Offer, order, invoice

**The offer.** On 18 December, Documents › Offers › New, **Sales offer, goods**, from the warehouse to C001: 30 cola, 40 water and 20 kitchen roll. The prices come in by themselves, 12.40, 6.60 and 10.80:

![Sales offer QUO0 to Harbour Café Group: Catering prices, total 1,047.96](/screenshots/activities/wholesale/sales-offer.png)

**Post** makes the offer final; it books nothing.

**The order.** The café group accepts with their order number HCG-PO-4471. On QUO0, **More › Sales order**; their number goes in **Their number**, and SOR0 is posted. Again nothing is booked.

**The invoice.** The goods leave on 19 December. On SOR0, **More** offers the next document under **Create**:

![Sales order SOR0 with the More menu open: under Create, INV Sales invoice, goods](/screenshots/activities/wholesale/sales-order-generate.png)

INV0 is made with the same lines and posted: 2201 Trade debtors 1,047.96 against 5001 Sales of goods 852.00 and 4401 Output VAT 195.96, due 18 January (30 days). The stock leaves the warehouse. An order makes one invoice: trying to make a second one from SOR0 is refused, "a document of this type was already made from it".

![INV0, Linked documents: Created from Sales order SOR0](/screenshots/activities/wholesale/sales-invoice-linked.png)

The same day Kinsale Village Stores, not in Catering, is invoiced straight away with no offer: INV1, 6 cola, 5 crisps and 4 dishwasher tablets at list prices, 222.70 and VAT 51.23 (18.22 + 17.83 + 15.18: each line's VAT to the cent), 273.93.

## Paying the supplier by bank

On 20 December the owner pays Munster Beverages: Documents › Bank › New, **Payment**, from the Business current account to S001, one **Supplier** line for invoice PINV0, 1,298.88. PAY0 posts 4101 Trade creditors 1,298.88 against 2803 Bank 1,298.88, and PINV0 is no longer open.

## Where things are now

| | |
|-|-|
| Cork warehouse | 24 cola, 60 water, 35 crisps, 30 kitchen roll, 26 dishwasher tablets: 1,460.40 at cost |
| 2201 Trade debtors | 1,047.96 from Harbour Café Group, 273.93 from Kinsale Village Stores |
| 4101 Trade creditors | 1,490.76 owed to Continental Catering Supplies |
| 2803 Bank | 1,298.88 paid out to Munster Beverages |

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. Each person uses their own Claude connection, so Claude works with their rights and limits. For example:

- Conor: *"Order 60 cases of cola at 9.60 and 100 of water at 4.80 from Munster Beverages into the Cork warehouse."* (`save_draft_document` with a purchase order; posting it is refused until it is approved)
- The owner: *"What waits for my approval?"* and *"Approve POR0."* (`approvals`, `approve_document`)
- *"Make the purchase invoice from POR0, their number MB-30871, dated 17 December, and post it."* (`next_documents`, `make_next_document`, `save_draft_document`, `post_document`)
- *"Offer Harbour Café Group 30 cola, 40 water and 20 kitchen roll"*, then *"turn QUO0 into an order with their number HCG-PO-4471"* and *"invoice it"*. (`make_next_document` at each step)
- *"Pay Munster Beverages' PINV0 from the bank."* (`open_items`, `save_draft_document` with a payment)
:::
