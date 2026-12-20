---
title: Fast food (pay at the counter, meals by recipe, stale stock)
description: A burger counter where the customer orders and pays at once at the till, burgers, chips and a meal deal take their ingredients out of stock by recipe, and stale buns are written off. Worked on the demo company Shannon Street Burgers.
sidebar:
  order: 14
---

Shannon Street Burgers is a takeaway counter in Limerick. The customer orders at the till and **pays at once**, and the kitchen behind the counter cooks. Nothing on the menu is bought as it is sold: a cheeseburger is a frozen patty, a bun and a slice of cheese, and a portion of chips is 200 g of frozen chips. A **recipe** says so, and every bill takes those ingredients out of stock. Every figure on this page is what the demo company posted.

## What the activity sets up

A company made with the activity **Fast food** gets the same as a [Restaurant](/activities/restaurant/): the Restaurant / café point of sale with halls, tables and counters, the kitchen's Production point, orders and the till's documents.

Choose the screen by how the customer pays:

| The customer pays | Use | Kitchen display |
|-------------------|-----|-----------------|
| **First**, at the counter | A **Point-of-sale shop** with a **Till**: the sale menu and Pay, as on this page | No: the cashier passes the order to the kitchen |
| **After eating**, at a table or a counter | A **Restaurant / café** with tables or counters: orders, then Pay | Yes: see [Restaurant](/activities/restaurant/). The bill waits until the kitchen has made everything |

The kitchen display shows **orders**, and a table is billed only once the kitchen has made what was routed to it. A counter where people pay first therefore uses the till, as here.

## Getting ready

| Code | Name | Type |
|------|------|------|
| SHOP1 | Shannon Street Burgers counter | Point-of-sale shop, 9 Shannon Street, Limerick |
| TILL1 | Till 1 | Till, inside the shop |
| CASH1 | Counter cash desk | Cash desk, account 2801 |
| BANK1 | Business current account | Bank, account 2803 |

| Code | Product | Tab | VAT | Price | Recipe |
|------|---------|-----|-----|------:|--------|
| MEAL | Cheeseburger meal: burger and chips | Meals | 13.5% | 8.00 | 1 patty, 1 bun, 1 cheese slice, 0.2 kg frozen chips |
| CHEESEB | Cheeseburger | Burgers | 13.5% | 6.00 | 1 patty, 1 bun, 1 cheese slice |
| CHIPS | Chips, regular | Sides | 13.5% | 3.00 | 0.2 kg frozen chips |
| COLA | Cola, 500 ml bottle | Drinks | 23% | 2.50 | none: sold as bought |

- The burgers, chips and the meal are marked **Composite** in the products register: a bill then takes their recipe's ingredients. The meal's recipe lists the ingredients themselves, not the burger and the chips.
- **Ingredients** in *Freezer and store*, at VAT 0%, no sale price: Beef patty 110 g, Burger bun, Cheese slice (pieces), Frozen chips (kg).
- **Sale menu** *All day* with the tabs Meals, Burgers, Sides and Drinks.
- **Point-of-sale settings** for the shop: the Counter cash desk. **Payment methods**: Cash into the cash desk; Credit card and Bank transfer (QR) into the bank.
- **Supplier** S001 Midwest Food Service Ltd, 14 days.
- A cashier, **Tara Kelly**, with the role Cashier and Till 1 as her place.

:::note
The till has to sit under a **Point-of-sale shop**. Add the shop first, then the till inside it.
:::

## Stock in

On 19 December Midwest Food Service delivers 60 patties at 0.90, 60 buns at 0.30, 60 cheese slices at 0.12 and 15 kg of frozen chips at 1.60 (PINV0, 103.20 at VAT 0%), and 48 colas at 0.70 (PINV1, 33.60 + VAT 7.73 = 41.33). Both go into the shop and post 6001 Purchases of goods against 4101 Trade creditors.

## Selling at the counter

Tara opens her shift with **100.00** and opens the point of sale.

**A meal and a cola, by card.** She taps the meal on Meals and the cola on Drinks. The tiles show prices with VAT, each at its own rate:

![The till: Cheeseburger meal 9.08 and Cola 3.08, to pay 12.16](/screenshots/activities/fast-food/till-meal.png)

**Pay**, **Credit card**, **Exact**, **Pay 12.16**. The bill RCPT0 books 2201 Trade debtors 12.16 against 5001 Sales of goods 10.50 and 4401 Output VAT 1.66. The meal takes a patty, a bun, a cheese slice and 0.2 kg of chips out of stock, and the cola leaves as itself. POSR0 puts the 12.16 into 2803, the bank.

**A family order, in cash.** Two cheeseburgers, two chips and two colas:

![The till: 2 Cheeseburger 13.62, 2 Chips 6.81, 2 Cola 6.15, to pay 26.58](/screenshots/activities/fast-food/till-family.png)

They pay with 30.00:

![Pay: cash, 30 received, change 3.42, Pay 26.58](/screenshots/activities/fast-food/till-cash.png)

RCPT1 books 5001 23.00 and 4401 3.58, and POSR1 puts 26.58 into 2801 Cash in hand. A third customer buys a meal and pays 9.08 in cash, exact (RCPT2).

## Stale buns

At closing four buns have gone stale. Documents › Goods transfers › New, **Stock write-off**, from the shop, one **Written off** line: *Burger bun*, 4, with the description *Buns gone stale, end of day*. WOF0 posts 7705 Inventory losses and waste 1.20 against 6001 Purchases of goods 1.20.

## Closing the shift

Tara counts **135.66**: 100.00 + 26.58 + 9.08. **Close the shift**: expected 135.66, difference **0.00**. The card payment went to the bank.

## What's left in the freezer

Reports › Stock and sales › Stock, **Show**:

![The stock report: 56 patties 50.40, 52 buns 15.60, 56 cheese slices 6.72, 45 colas 31.50, 14.2 kg frozen chips 22.72; 126.94 in all](/screenshots/activities/fast-food/stock.png)

Four burgers went out (two meals and two cheeseburgers): 4 patties, 4 buns and 4 cheese slices. Four portions of chips (two in the meals) took 0.8 kg. The buns are also down by the 4 written off. A count of the freezer that differs from this shows waste that wasn't written off.

## Where things are now

| | |
|-|-|
| Stock | 126.94 at cost, as in the report above |
| 2801 Cash in hand | 26.58 + 9.08 = 35.66 in |
| 2803 Bank | 12.16 in, by card |
| 4101 Trade creditors | 144.53 owed to Midwest Food Service |

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. Claude doesn't ring up sales at the till: that stays with the cashier. For example:

- *"A cheeseburger meal is a patty, a bun, a cheese slice and 200 g of frozen chips: add the recipe and mark it composite."* (`save_configuration_row` with model product-recipes, `save_register_row`)
- *"How many patties are left?"* (`stock`)
- *"Write off 4 stale buns."* (`save_draft_document` with a stock write-off, `post_document`)
- *"Open Till 1 with 100"*, and at night *"close it, I counted 135.66"* (`pos_shift`, signed in as the cashier)
:::
