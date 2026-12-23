---
title: Beauty and barber salon (treatments at the till, products used, a return)
description: A hair and beauty salon that sells treatments and take-home products at the till, takes card and cash, writes off the colour it used on clients, and takes back a product with a reversal and a refund. Worked on the demo company Willow Beauty Rooms; a barber is set up the same way.
sidebar:
  order: 10
---

Willow Beauty Rooms is a hair and beauty salon in Sligo with one till at the reception desk. It sells two kinds of things: **treatments** (cuts, colour, nails, facials), which are services, and **products to take home**, which are goods kept in stock. It also keeps products that it **uses on clients**, like hair colour. Those are never sold on their own, so they leave stock with a write-off. Every figure on this page is what the demo company posted.

A barber works the same way: the activity **Barber / beauty salon (appointments)** gets the same setup as **Beauty**. Only the products and prices differ.

## What the activity sets up

A company made with the activity **Beauty** or **Barber / beauty salon (appointments)** gets the point-of-sale documents: the **Point-of-sale receipt** (the till bill), **Point-of-sale receipt of money**, **Point-of-sale refund** and **Point-of-sale reversal**. It also gets sales and purchase invoices, cash desk and bank documents, stock write-offs and the role **Cashier**.

:::note
The till has to sit under a **Point-of-sale shop**. Add the shop first, then the till inside it.
:::

## Getting ready

| Code | Name | Type |
|------|------|------|
| SHOP1 | Willow salon | Point-of-sale shop, 7 Wine Street, Sligo |
| TILL1 | Till 1 | Till, inside the salon |
| CASH1 | Salon cash desk | Cash desk, account 2801 |
| BANK1 | Business current account | Bank, account 2803 |

| Code | Product | Category | Kind | VAT | Price |
|------|---------|----------|------|-----|------:|
| CUT | Cut and blow-dry | Hair | Service | 13.5% | 45.00 |
| COLOUR | Full colour | Hair | Service | 13.5% | 85.00 |
| MANI | Gel manicure | Nails and skin | Service | 13.5% | 35.00 |
| FACIAL | Express facial | Nails and skin | Service | 13.5% | 50.00 |
| SHAMPOO | Argan shampoo, 250 ml | Products to take home | Goods | 23% | 18.00 |
| SERUM | Hair serum, 100 ml | Products to take home | Goods | 23% | 26.00 |
| TUBE | Hair colour, 60 ml tube | Used in treatments | Goods | 23% | no price: never sold |

- **Supplier** S001 Salon Supplies Ireland Ltd, 30 days.
- **Point-of-sale settings** for the salon: the Salon cash desk takes the till's cash.
- **Payment methods at the salon**: Cash into the Salon cash desk; Credit card and Bank transfer (QR) into the bank.
- **Sale menu** *All day*, 05:00 to 20:00, with the tabs Hair, Nails and skin, and Products to take home. *Used in treatments* is left out, so the colour tubes never show at the till.
- A cashier, **Sinéad Gallagher**, with the role Cashier and Till 1 as her place (Company › Users).

## Stock in

On 15 December Salon Supplies Ireland delivers 12 shampoos at 8.00, 6 serums at 12.00 and 24 colour tubes at 4.50, invoice SSI-3307. PINV0, into the Willow salon, posts 6001 Purchases of goods 276.00 and 2401 Input VAT 63.48 against 4101 Trade creditors 339.48.

## A day at the till

Sinéad opens her shift with **100.00** in the drawer, chooses **Till 1** and opens the point of sale.

**A cut and a shampoo, by card.** The first client has a cut and blow-dry and buys a shampoo. On the Hair tab Sinéad taps *Cut and blow-dry*, and on Products to take home *Argan shampoo, 250 ml*. The tiles show prices with VAT: the cut at 13.5%, the shampoo at 23%.

![The till: Cut and blow-dry 51.08 and Argan shampoo 22.14 on the bill, total 73.22](/screenshots/activities/beauty/till-basket.png)

**Pay**, **Credit card**, **Exact**:

![Pay: credit card chosen, 73.22 received, no change](/screenshots/activities/beauty/till-card.png)

The receipt RCPT0 books 2201 Trade debtors 73.22 against 5002 Services rendered 45.00, 5001 Sales of goods 18.00 and 4401 Output VAT 10.22 (6.08 on the cut, 4.14 on the shampoo). The payment POSR0 moves the 73.22 into 2803, the bank. The shampoo leaves the salon's stock.

**A full colour, in cash.** The next client pays 100.00 for a full colour at 96.48. Sinéad types 100 and the till shows the change, **3.52**:

![Pay: cash, 100 received, change 3.52, Pay 96.48](/screenshots/activities/beauty/till-cash.png)

RCPT1 books 5002 85.00 and 4401 11.48, and POSR1 puts 96.48 into 2801 Cash in hand.

Two more clients pay cash, exact: a gel manicure, 39.73 (RCPT2), and a hair serum bought on its own, 31.98 (RCPT3).

## The colour used on the client

The full colour used two tubes of colour. They were bought as stock, but no one buys them: the treatment price covers them. At the end of the day Documents › Goods transfers › New, **Stock write-off**, from the Willow salon, one **Written off** line: *Hair colour, 60 ml tube*, 2. The description says what they were for: *Colour used on the full colour, RCPT1*.

![Stock write-off WOF0: the entries 7705 Inventory losses and waste 9.00 debit and 6001 Purchases of goods 9.00 credit, Willow salon](/screenshots/activities/beauty/write-off-posting.png)

WOF0 posts 7705 Inventory losses and waste 9.00 against 6001 Purchases of goods 9.00, at the tubes' cost of 4.50.

## A product brought back

Later the client who bought the serum comes back. It's the wrong one for her hair, the bottle is unopened, and Willow gives her money back. The till has no return button. A return is two reversals in the back office, made by someone with the right to reverse:

1. **The sale.** Open RCPT3 in Documents › Sales, **More › Reverse…**, and reverse it whole. The **Point-of-sale reversal** RRET0 books 5001 26.00 and 4401 5.98 against 2201 31.98, and the serum goes back into the salon's stock.

   ![Point-of-sale reversal RRET0: Hair serum, 100 ml, 1 at 26.00, VAT 5.98, total 31.98, a reversal of RCPT3](/screenshots/activities/beauty/return-reversal.png)

2. **The money.** Open the payment POSR3 in Documents › Cash desk and reverse it too. The **Point-of-sale refund** POSREF0 takes 31.98 out of 2801 Cash in hand against 2201, so the client's balance is 0 again.

   ![Point-of-sale refund POSREF0: Salon cash desk 31.98, a reversal of POSR3](/screenshots/activities/beauty/return-refund.png)

:::tip[Only part of a bill]
When a client returns one thing from a bill with several, the receipt can be reversed in part: in the Reverse dialog, set each line's quantity to reverse, and 0 for every line that stays sold. A line left as it is reverses whole. One payment can't be split, though, so sell take-home products on their own bill when you can: reversing it is then simple. (A point of sale with **Split bills** turned on can bill items separately.)
:::

## Closing the shift

The refund came out of the drawer while the shift was open, so the shift counts it. Sinéad counts **236.21**: 100.00 + 96.48 + 39.73 + 31.98 in cash, − 31.98 refunded. **Close the shift**: expected 236.21, difference **0.00**. The card payment went to the bank and is not in the drawer.

## Where things are now

| | |
|-|-|
| Salon stock | 11 shampoos, 6 serums, 22 colour tubes: 259.00 at cost |
| 2201 Trade debtors | 0: every bill paid, the return refunded |
| 2801 Cash in hand | 96.48 + 39.73 + 31.98 − 31.98 = 136.21 in |
| 2803 Bank | 73.22 in, by card |
| 4101 Trade creditors | 339.48 owed to Salon Supplies Ireland |

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. Claude doesn't ring up sales at the till: that stays with the cashier. For example:

- *"Open Till 1 with 100 in the drawer"*, and at night *"close it, I counted 236.21"* (`pos_shift`, signed in as the cashier)
- *"Write off the 2 colour tubes used on today's full colour."* (`save_draft_document` with a stock write-off, `post_document`)
- *"The serum from RCPT3 came back: reverse the sale and refund her the cash."* (`reverse_document` on the receipt, then on its payment)
- *"Only the serum from a bill with a manicure came back."* (`reverse_document` with `quantities`: the serum line 1, the manicure line 0)
:::
