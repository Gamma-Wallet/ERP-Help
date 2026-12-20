---
title: Minimarket (sale menu, card payments, cash-up)
description: A one-room corner shop that sells from a sale menu of tiles at the till, takes cash and cards, pays a cleaning bill out of the drawer, closes the shift 0.50 short, writes off stale bread and pays its bakery from the cash desk, worked on the demo company Corner Stop Minimarket.
sidebar:
  order: 3
---

Corner Stop Minimarket is a corner shop in Wexford with one room and one till. There is no stockroom: deliveries go straight onto the shelves. Its cashier **taps products on a sale menu** instead of scanning, takes **cash and cards**, pays small bills out of the drawer, and counts the drawer at night. Every figure on this page is what the demo company posted.

## What the activity sets up

A company made with the activity **Minimarket** (under Retail) gets the same starting setup as the [Supermarket](/activities/supermarket/):

| What | Used for |
|------|----------|
| Place types **Warehouse**, **Shop** with **Till**, **Cash desk**, **Bank** | Where stock and money are |
| Documents for purchases, sales, transfers, point-of-sale bills, money in and out, payments, stock write-offs and reversals | The work below |
| Role **Cashier** | Staff at the till |

A minimarket uses less of it: no warehouse, no lots.

## Getting ready

Corner Stop's places, made in Company › Cost centres (see [Cost centres](/general/registers/cost-centres/)):

| Code | Name | Type | Why |
|------|------|------|-----|
| SHOP1 | Corner Stop shop | Shop | Holds the stock and sells it |
| TILL1 | Till 1 | Till, under the shop | Where sales are rung up |
| CASH1 | Shop cash desk | Cash desk, account 2801 | The till's cash goes here |
| BANK1 | Business current account | Bank, account 2803 | Card payments |

On the shop's **Point of sale** tab, the **Cash desk** is *Shop cash desk*. In Currencies and payments › Payment methods by cost centre, three rows for the shop: Cash to the cash desk, Credit card and Bank transfer (QR) to the bank account.

### Products in menu categories

The till shows **product categories** as tabs. In System settings › Types and categories › Products and services, three categories that hold rows: **Bakery and dairy**, **Drinks** and **Snacks**. Each product is in its menu category **and** in **Products**, because the lines of purchases and bills take products from the Products category. (Make a new category under Products from the start; a category that already holds products can't be moved later.)

| Code | Product | Menu category | VAT | Sale price |
|------|---------|---------------|-----|-----------:|
| BREAD | White sliced pan 800 g | Bakery and dairy | 0% | 2.10 |
| MILK | Fresh milk 1 L | Bakery and dairy | 0% | 1.29 |
| WATER | Still water 500 ml | Drinks | 23% | 0.99 |
| ICED | Iced coffee 250 ml | Drinks | 23% | 1.89 |
| CRISP | Cheese and onion crisps 50 g | Snacks | 23% | 1.49 |
| CHOC | Milk chocolate bar 45 g | Snacks | 23% | 1.19 |

Sale prices (Products and services › Sale prices) are **before VAT**; the till adds the VAT of each product's group.

- **Suppliers** S001 Wexford Wholesale Foods Ltd (30 days) and S002 Morning Bakery Ltd (paid on delivery).
- A cashier, **Seán Walsh**, with the role Cashier and Till 1 as his place (Company › Users).
- Seán also as **staff**, so the till can pay money out to him: Company › Employees, E001 Seán Walsh, type Worker, category Staff, **made while working at the shop**. A till lists the people of its shop and of the places below it, not those made at the company, so staff who take money from a till are made at its shop.

### The sale menu

Products and services › **Sale menus**, **Add**: code ALLDAY, name *All day*, from 07:00 to 22:00, for every point of sale. Then Products and services › **Sale menu categories**, three rows for *All day*: Bakery and dairy (1), Drinks (2), Snacks (3).

![Sale menu categories: the All day menu shows Bakery and dairy, Drinks and Snacks](/screenshots/activities/minimarket/sale-menu.png)

Outside the menu's hours the till shows no tiles, only the barcode box. A shop with a breakfast and an evening range makes two menus with different hours.

## Deliveries straight to the shelf

Documents › Purchases › New, *Purchase invoice, goods*, from S001 **to the shop** (there is no stockroom), their number WWF-55120, 18 December:

| Product | Quantity | Price |
|---------|---------:|------:|
| Still water 500 ml | 48 | 0.35 |
| Iced coffee 250 ml | 24 | 0.90 |
| Cheese and onion crisps 50 g | 30 | 0.60 |
| Milk chocolate bar 45 g | 40 | 0.50 |
| Fresh milk 1 L | 24 | 0.62 |

PINV0 posts 6001 Purchases of goods 91.28 and 2401 Input VAT 17.57 against 4101 Trade creditors 108.85.

The bakery delivers every morning: PINV1 from S002, 20 loaves at 1.40, MB-1219, posts 6001 28.00 against 4101 28.00 (bread is zero-rated).

## Selling from the menu

The shift was opened in the morning with **100.00** in the drawer. Seán signs in, chooses **Till 1** and opens the point of sale. The categories of the open menu are tabs, and each product is a tile with its price **with VAT**:

![The till with the Drinks tab open: still water 1.22 and iced coffee 2.32](/screenshots/activities/minimarket/till-menu.png)

The first customer takes bread and milk: two taps on the **Bakery and dairy** tab, **Pay**, **Exact**, **Pay 3.39**. RCPT0 posts 2201 Trade debtors 3.39 against 5001 Sales of goods 3.39 (no VAT on bread and milk), and the payment POSR0 moves it to the cash desk, 2801.

### A card payment

The second takes an iced coffee and a chocolate bar. On the payment screen Seán picks **Credit card**:

![Paying 3.78 by credit card](/screenshots/activities/minimarket/till-card.png)

RCPT1 posts 2201 3.78 against 5001 3.08 and 4401 Output VAT 0.70. The payment POSR1 goes to the **bank account**, 2803, not the cash desk: the payment method's row for the shop says where each method's money goes (see [Payment methods](/general/money/payment-methods/)).

Each line's value and its VAT are rounded to the cent, as on a printed receipt, and the till adds them up the same way as the bill: 1.89 + 0.43 VAT and 1.19 + 0.27 VAT make 3.78.

The third customer takes two waters and crisps:

![The basket: 2 still water and crisps, 4.27 to pay](/screenshots/activities/minimarket/till-basket.png)

Cash, 4.27: RCPT2 posts 5001 3.47 and 4401 0.80.

## Money out for cleaning supplies

At lunchtime Seán buys cleaning supplies at the hardware shop next door with 6.50 from the drawer. On the **Money in / out** tab he picks **Money out**; the till proposes the only staff member of the shop, himself. He types the reason and the amount and presses **Record money out**:

![Money out: 6.50 to Seán Walsh for cleaning supplies from the hardware shop](/screenshots/activities/minimarket/till-money-out.png)

POSP0 posts 2303 Advances to employees 6.50 against 2801 Cash in hand 6.50: the money is out of the drawer and Seán owes the receipt. When he brings it, the owner books the expense against 2303 in the back office.

## Cashing up 0.50 short

At night the **Shift** tab shows 3 bills, 11.44 in sales, of which 7.66 in cash, and 6.50 money out. The card payment is not in the drawer, so it isn't counted.

![The Shift tab: 3 bills, sales 11.44, cash 7.66, money out 6.50, opening cash 100.00](/screenshots/activities/minimarket/till-shift.png)

Seán counts **100.66**, writes "Short 0.50" in **Note** and presses **Close the shift**. The till only now shows the expected cash, 100.00 + 7.66 − 6.50 = 101.16, and the difference, **−0.50**. A closed shift is final; Point of sale › **Shifts** keeps every one:

![The Shifts screen: Till 1, opening 100.00, expected 101.16, counted 100.66, difference −0.50](/screenshots/activities/minimarket/shift-closed.png)

## Writing off the stale bread

Two loaves didn't sell and are past their best. Documents › Transfers › New, **Stock write-off**, from the shop, a **Written-off goods** line of 2 White sliced pan. WOF0 takes them off the shelf at what they cost and posts 7705 Inventory losses and waste 2.80 against 6001 Purchases of goods 2.80. See the [Supermarket](/activities/supermarket/#writing-off-the-expired-milk) for a write-off with lots.

## Paying the bakery from the cash desk

The next morning the owner pays Morning Bakery from the cash desk. Documents › Cash desk › New, **Payment**, from the Shop cash desk to S002, one **Supplier** line that pays invoice PINV1, 28.00. PAY0 posts 4101 Trade creditors 28.00 against 2801 Cash in hand 28.00, and PINV1 is no longer open.

![The posted payment PAY0: 28.00 from the shop cash desk to Morning Bakery Ltd for PINV1](/screenshots/activities/minimarket/bakery-payment.png)

This is a back-office payment from the cash desk, not from the till: it is not part of any shift.

## Where things are now

| | |
|-|-|
| Shop stock | 17 bread, 23 milk, 46 water, 23 iced coffee, 29 crisps, 39 chocolate |
| 2801 Shop cash desk | 7.66 in from the till, 6.50 out to Seán, 28.00 out to the bakery |
| 2803 Bank | 3.78 from the card payment |
| 2303 Advances to employees | 6.50 until Seán brings the receipt |
| 4101 Trade creditors | 108.85 still owed to Wexford Wholesale Foods |

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Add product categories Bakery and dairy, Drinks and Snacks under Products."* (`save_register_category`)
- *"Make a sale menu All day from 7 to 22 with those three categories."* (`save_configuration_row` on sale-menus and sale-menu-categories)
- *"Open Till 1 with 100 in the drawer"*, and at night *"close it, I counted 107.16, note short 0.50"* (`pos_shift`)
- *"Write off 2 loaves of white sliced pan from the shop."* (`save_draft_document` with a stock write-off, `post_document`)
- *"Pay Morning Bakery's PINV1 from the shop cash desk."* (`open_items`, `save_draft_document` with a payment, `post_document`)

The basket and the money out are done on the till screen itself.
:::
