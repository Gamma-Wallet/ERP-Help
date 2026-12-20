---
title: Flower shop (counter sales, event orders, wilted stock)
description: A florist that sells at the counter with change from cash, invoices a hotel for wedding flowers and arranging, takes one bank payment for both invoices and writes off wilted roses, worked on the demo company Bloom & Stem Florist.
sidebar:
  order: 4
---

Bloom & Stem Florist is a flower shop in Galway with one counter. Walk-in customers buy stems, plants and cards at the **till**. Hotels and event planners order flowers for weddings: those are **invoiced**, paid later by bank transfer. Cut flowers don't last, so what wilts is **written off**. Every figure on this page is what the demo company posted.

## What the activity sets up

A company made with the activity **Flower shop** (under Retail) gets the Retail starting setup, the same as the [Minimarket](/activities/minimarket/):

| What | Used for |
|------|----------|
| Place types **Warehouse**, **Shop** with **Till**, **Cash desk**, **Bank** | Where stock and money are |
| Documents for purchases, sales invoices (goods and services), receipts and payments, point-of-sale bills, money in and out, stock write-offs and reversals | The work below |
| Role **Cashier** | Staff at the till |

## Getting ready

Bloom & Stem's places, made in Company › Cost centres (see [Cost centres](/general/registers/cost-centres/)):

| Code | Name | Type | Why |
|------|------|------|-----|
| SHOP1 | Bloom & Stem shop | Shop | Holds the flowers and sells them |
| TILL1 | Till 1 | Till, under the shop | Counter sales |
| CASH1 | Shop cash desk | Cash desk, account 2801 | The till's cash |
| BANK1 | Business current account | Bank, account 2803 | Card payments and bank transfers |

On the shop's **Point of sale** tab, the **Cash desk** is *Shop cash desk*. In Currencies and payments › Payment methods by cost centre: Cash to the cash desk, Credit card and Bank transfer (QR) to the bank account.

### Products and services

Four categories that hold rows, in System settings › Types and categories › Products and services: **Cut flowers**, **Plants**, **Cards and wrapping** and **Floristry services**. Goods are also in **Products** and services also in **Services**, because each kind of line takes its items from one of those two: a goods line from Products, a service line from Services.

| Code | Product | Category | VAT | Sale price |
|------|---------|----------|-----|-----------:|
| ROSE | Red rose, long stem | Cut flowers | 13.5% | 3.50 |
| LILY | White lily, stem | Cut flowers | 13.5% | 4.20 |
| TULIP | Tulips, bunch of 10 | Cut flowers | 13.5% | 12.00 |
| ORCHID | Phalaenopsis orchid in pot | Plants | 13.5% | 29.00 |
| CARD | Greeting card | Cards and wrapping | 23% | 3.50 |
| WRAP | Gift wrap and ribbon | Cards and wrapping | 23% | 2.50 |
| ARRANGE | Event arranging, per hour (service, unit Hour) | Floristry services | 13.5% | 45.00 |
| DELIVER | Delivery in Galway (service) | Floristry services | 13.5% | 15.00 |

The VAT rates are those of the Irish pack's groups; check the rates that apply to your own goods. Sale prices are **before VAT**.

- **Supplier** S001 Dublin Flower Market Ltd, 14 days. **Client** C001 Seaview Hotel Galway Ltd, 14 days.
- A sale menu *All day*, 08:00 to 20:00, with the tabs Cut flowers, Plants and Cards and wrapping (see the [Minimarket](/activities/minimarket/#the-sale-menu) for how it is made). The services are not on the menu: they are invoiced.
- A cashier, **Niamh Burke**, with the role Cashier and Till 1 as her place.

## Buying from the flower market

Documents › Purchases › New, *Purchase invoice, goods*, from S001 to the shop, their number DFM-88412, 18 December:

| Product | Quantity | Price |
|---------|---------:|------:|
| Red rose, long stem | 100 | 1.10 |
| White lily, stem | 50 | 1.40 |
| Tulips, bunch of 10 | 20 | 4.50 |
| Phalaenopsis orchid in pot | 6 | 12.00 |
| Greeting card | 30 | 0.80 |
| Gift wrap and ribbon | 50 | 0.40 |

PINV0 posts 6001 Purchases of goods 386.00 and 2401 Input VAT 56.29 against 4101 Trade creditors 442.29.

## Invoicing the hotel for a wedding

Seaview Hotel orders flowers for a wedding on 20 December, with four hours of arranging on site and delivery. The flowers are goods and leave the shop's stock; the arranging and delivery are services. They go on two invoices, each of its own type.

Documents › Sales › New, **Sales invoice, goods**, from the shop to C001, 19 December: 40 White lily at 4.20 and 60 Red rose at 3.50.

![Sales invoice, goods INV0: 40 lilies and 60 roses for Seaview Hotel Galway Ltd, total 429.03, due 2 January](/screenshots/activities/flower-shop/hotel-invoice.png)

INV0 posts 2201 Trade debtors 429.03 against 5001 Sales of goods 378.00 and 4401 Output VAT 51.03. The due date, left empty, is the date plus the hotel's 14 payment days: 2 January.

Then **Sales invoice, services**, from the shop to C001, the same day, with two **Service** lines: Event arranging, 4 hours at 45.00, and Delivery in Galway, 1 at 15.00. INVS0 posts 2201 221.33 against 5002 Services rendered 195.00 and 4401 26.33 (24.30 + 2.03: each line's VAT to the cent). A service line moves no stock.

Reports › Financial › **Open invoices**, **At** 19 December, **Show**: both invoices are open, next to what the shop owes the flower market. The two figures above the list are kept apart: what clients owe and what is owed to suppliers.

![Open invoices at 19 December: clients owe 650.36, owed to suppliers 442.29; PINV0 to Dublin Flower Market, INV0 429.03 and INVS0 221.33 from Seaview Hotel](/screenshots/activities/flower-shop/open-invoices.png)

## Selling at the counter

The shift was opened with **80.00** in the drawer. Niamh opens the till; the tabs are the menu's categories, each tile with its price with VAT:

![The till with the Cut flowers tab: roses 3.97, lilies 4.77, tulips 13.62](/screenshots/activities/flower-shop/till-menu.png)

A customer wants six red roses, a card and gift wrap: six taps on the rose, then the card and the wrap on the **Cards and wrapping** tab. The basket shows each line with its VAT:

![The basket: 6 roses 23.84, greeting card 4.31, gift wrap 3.08, 31.23 to pay](/screenshots/activities/flower-shop/till-basket.png)

**Pay**, **Cash**, and Niamh types the 40.00 the customer hands over on the keypad. The till shows the change:

![Paying 31.23 in cash: received 40, change 8.77](/screenshots/activities/flower-shop/till-change.png)

**Pay 31.23**: RCPT0 posts 2201 31.23 against 5001 27.00 and 4401 4.23 (2.84 on the roses at 13.5%, 0.81 and 0.58 on the card and wrap at 23%), and the payment POSR0 moves it to the cash desk.

The next customer takes an orchid and pays by card, 32.92: RCPT1 posts 5001 29.00 and 4401 3.92, and its payment POSR1 goes to the bank account, 2803.

At closing the **Shift** tab shows 2 bills, 64.15 in sales, 31.23 of it in cash:

![The Shift tab: 2 bills, sales 64.15, cash 31.23, opening cash 80.00](/screenshots/activities/flower-shop/till-shift.png)

Niamh counts **111.23**: 80.00 + 31.23, no difference.

## The hotel pays both invoices

On 20 December the hotel's transfer of 650.36 arrives. Documents › Bank › New, **Receipt**, from C001 to the Business current account, their reference in **Their number**, and one **Client** line for each invoice with its **Invoice number** and its whole amount:

![Receipt REC0: 429.03 for INV0 and 221.33 for INVS0 from Seaview Hotel into the business current account](/screenshots/activities/flower-shop/hotel-receipt.png)

REC0 posts 2803 Bank 650.36 against 2201 Trade debtors 650.36, and both invoices leave the open list. A receipt covers each invoice it names in full; to pay only part of an invoice is refused (see [Payments and open invoices](/general/documents/payments-and-open-invoices/)).

## Writing off wilted roses

Eight roses have wilted. Documents › Transfers › New, **Stock write-off**, from the shop, a **Written-off goods** line of 8 Red rose. The line shows no amount: the value is the roses' cost, worked out on posting. The **Posting** tab shows it:

![Stock write-off WOF0, Posting tab: 7705 Inventory losses and waste 8.80 against 6001 Purchases of goods 8.80](/screenshots/activities/flower-shop/write-off.png)

WOF0 takes them off at what they cost, 8 × 1.10, and posts 7705 Inventory losses and waste 8.80 against 6001 Purchases of goods 8.80. A florist does this every few days; the losses show on their own account in the profit and loss.

## Where things are now

| | |
|-|-|
| Shop stock | 26 roses, 10 lilies, 20 tulip bunches, 5 orchids, 29 cards, 49 wraps |
| 2801 Shop cash desk | 31.23 in from the till |
| 2803 Bank | 32.92 from the card payment, 650.36 from the hotel |
| 2201 Trade debtors | 0.00: the hotel has paid |
| 4101 Trade creditors | 442.29 owed to Dublin Flower Market, due 1 January |

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Invoice Seaview Hotel for 40 lilies and 60 roses, and separately 4 hours of arranging and a delivery."* (`save_draft_document` with a sales invoice for goods and one for services, `post_document`)
- *"What does Seaview Hotel still owe us?"* (`open_items`)
- *"The hotel paid 650.36 into the bank for INV0 and INVS0, record it."* (`save_draft_document` with a receipt, `post_document`)
- *"Write off 8 wilted red roses from the shop."* (`save_draft_document` with a stock write-off, `post_document`)
- *"Close Till 1, I counted 111.23."* (`pos_shift`)

The counter sales are rung up on the till screen itself.
:::
