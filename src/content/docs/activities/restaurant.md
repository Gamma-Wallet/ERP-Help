---
title: Restaurant (tables, waiters, the kitchen display and paying the table)
description: A restaurant with two halls of tables, where a waiter sends orders, the kitchen marks dishes made on its display (which takes the ingredients by recipe), and the table is paid by card or cash. Worked on the demo company The Quay Kitchen.
sidebar:
  order: 12
---

The Quay Kitchen is a seafood restaurant in Galway with a main room, a terrace and a kitchen. Waiters take orders at the tables on a tablet. The orders appear on a screen in the kitchen, the cook says when each dish is made, and the table pays at the end. The dishes are made from **recipes**: when the kitchen makes them, their ingredients leave the kitchen's stock. Every figure on this page is what the demo company posted.

## What the activity sets up

A company made with the activity **Restaurant** (also **Hospitality**, **Bar** and **Fast food**) gets:
- the place types **Restaurant / café** (the point of sale), **Hall**, **Table** (with *Seats* and its position on the plan), **Counter** and **Production point** (a kitchen or a bar that makes things);
- the documents **Point-of-sale order** (what the waiter sends), **Point-of-sale receipt** (the bill), **Production** (what the kitchen makes), and the money documents of the till;
- the roles **Waiter** and **Production point**.

A Restaurant / café point of sale is set to **send an order first and bill at payment**: the waiter's orders post nothing, and the table's bill is made when it is paid.

## Getting ready

| Code | Name | Type |
|------|------|------|
| REST1 | The Quay dining room | Restaurant / café, 4 Quay Street, Galway |
| HALL1, HALL2 | Main room, Terrace | Hall, inside the restaurant |
| T1–T6 | Table 1 to Table 6 | Table, in the Main room, 2 to 6 seats |
| T7, T8 | Table 7, Table 8 | Table, on the Terrace |
| KITCHEN | Kitchen | Production point |
| CASH1 | Restaurant cash desk | Cash desk, account 2801 |
| BANK1 | Business current account | Bank, account 2803 |

| Code | Product | Category | VAT | Price | Recipe |
|------|---------|----------|-----|------:|--------|
| CHOWDER | Seafood chowder | Starters | 13.5% | 9.50 | 0.15 kg seafood mix |
| FISH | Fish and chips | Mains | 13.5% | 18.50 | 0.2 kg cod, 0.3 kg potatoes |
| BURGER | Beef burger | Mains | 13.5% | 16.00 | 0.18 kg minced beef, 1 brioche bun |
| WATER | Sparkling water, 750 ml | Drinks | 23% | 4.50 | none: sold as bought |
| COLA | Cola, 330 ml bottle | Drinks | 23% | 3.50 | none |

The ingredients (cod, potatoes, minced beef, buns, seafood mix) are products in *Kitchen ingredients*, bought by the kilo or piece at VAT 0%, with no sale price. The recipes are in Stock and production › Recipes.

- **Production routes** (Point of sale › Production routes): *Starters* and *Mains* go to the Kitchen, late after 15 minutes. Drinks have no route: the waiter takes them from the bar.
- **Point-of-sale settings** for the restaurant: the Restaurant cash desk.
- **Payment methods at the restaurant**: Cash into the cash desk; Credit card and Bank transfer (QR) into the bank.
- **Sale menu** *All day* with the tabs Starters, Mains and Drinks.
- **Supplier** S001 Atlantic Catering Supplies Ltd, 30 days.
- **Users:** waiter **Darragh Quinn**, role Waiter, place the dining room; cook **Maeve Reilly**, role Production point, place the Kitchen.

:::note[One thing to set by hand]
The Waiter role gets the order, the bill, money in and money out of the till.

- **Table positions are in pixels** from the top left of the plan, a table every 150 or so. Or press **Arrange** on the plan and drag the tables.
:::

## Stock in

On 19 December Atlantic Catering Supplies delivers the ingredients **into the Kitchen** (PINV0: 5 kg cod at 14.00, 20 kg potatoes at 1.10, 4 kg minced beef at 9.50, 24 buns at 0.45, 3 kg seafood mix at 16.00; 188.80 at VAT 0%). The drinks go **into the dining room**, where the waiters take them (PINV1: 24 waters at 1.20 and 48 colas at 0.60; 57.60 + VAT 13.24 = 70.84). Both post 6001 Purchases of goods against 4101 Trade creditors.

## Orders at the tables

Darragh opens the shift with **200.00** in the drawer and opens the point of sale. Table 4, in the Main room, orders two fish and chips and two sparkling waters. He taps the table, then the tiles. The prices are with VAT, each at its own rate:

![Table 4's order: 2 Fish and chips 42.00 and 2 Sparkling water 11.07, this order 53.07, with Send](/screenshots/activities/restaurant/order.png)

**Send** saves the order PSO0. An order posts nothing: no stock, no balance, no bill. Then Table 7 on the Terrace orders a burger and a cola (PSO1), and Table 2 a cola (PSO2). The plan shows each open table, its amount and its waiter:

![The Main room: Table 2 open 4.31 and Table 4 open 53.07, both by Darragh Quinn; the others free with their seats; Open 79.85 in all](/screenshots/activities/restaurant/floor.png)

**Cancelling an order.** Table 2 changes its mind. Darragh taps the table, where each order is listed with **Cancel**:

![Table 2: the sent order, 4.31, with Cancel](/screenshots/activities/restaurant/cancel-order.png)

The order is switched off and leaves the table. Nothing was posted, so nothing is reversed.

## The kitchen

The kitchen has a screen (Point of sale › Production point display; **Full screen** for a wall-mounted one). Each order is a card with its table, its age in minutes, the waiter and the dishes to make. The drinks are listed under *Ordered with no production point*: they have no route, so they don't wait for the kitchen.

![The kitchen display: Table 4, its order, 2 Fish and chips; Table 7, its order, 1 Beef burger; each with Produced and All produced](/screenshots/activities/restaurant/kitchen.png)

**A bill waits for the kitchen.** Table 7 wants to pay before the burger is out. Darragh opens the table and presses Pay, but the bill is refused:

![Pay at Table 7 refused: not produced yet: Beef burger](/screenshots/activities/restaurant/not-produced.png)

Nothing is posted; the table stays open.

**Made.** When the plates go out, Maeve presses **All produced** on each card. Each press posts a **Production** document, which takes the recipe's ingredients out of the Kitchen and brings the dish into the dining room:

![The display after both cards: nothing to produce; Produced: 1 Beef burger, Table 7; 2 Fish and chips, Table 4; each with its production document](/screenshots/activities/restaurant/kitchen-produced.png)

- PRD0 takes 0.4 kg of cod (5.60) and 0.6 kg of potatoes (0.66) for the two fish and chips: 6.26.
- PRD1 takes 0.18 kg of minced beef (1.71) and a bun (0.45) for the burger: 2.16.

Each posts 6001 Purchases of goods and 2005 Work in progress both ways: the ingredients go out and the dish comes in at the same cost. A product with no recipe is only marked as produced, with no document.

## Paying the table

Table 4 pays by card. Darragh opens the table, presses **Pay 53.07**, **Credit card**, **Exact**:

![Pay: New bill, Table 4, 53.07, credit card, received 53.07](/screenshots/activities/restaurant/pay-card.png)

**Pay** makes one bill, RCPT0, from all the table's open orders, and pays it:
- **The bill** RCPT0: 2201 Trade debtors 53.07 against 5001 Sales of goods 46.00 and 4401 Output VAT 7.07 (5.00 on the food at 13.5%, 2.07 on the water at 23%).
- **Stock:** the two dishes made in the kitchen and the two waters leave the dining room.
- **The payment** POSR0 puts the 53.07 into 2803, the bank.

:::tip[Splitting the bill]
When the guests pay separately, press **Split by items** on Pay and pick each guest's items with **+** and **−**. Each guest gets their own bill and pays with their own method. Pay then opens again with what is left at the table.

To share one bill, press **Split 2**, **Split 3** or **Split 4**, or type a **Part to pay**. Each share is paid in turn, and the bill stays on the unpaid list until the parts add up. **Whole bill** goes back to paying everything.
:::

The table is free again.

Table 7's burger is out now. They pay **25.00** in cash for 22.47, change 2.53. RCPT1 books 5001 19.50 and 4401 2.97, and POSR1 puts 22.47 into 2801 Cash in hand.

## Closing the shift

![The Shift tab: opened by Darragh Quinn with 200.00, 2 bills, sales 75.54, cash 22.47](/screenshots/activities/restaurant/shift.png)

Darragh counts **222.47**: 200.00 + 22.47. **Close the shift**: expected 222.47, difference **0.00**. The card payment went to the bank.

## Where things are now

| | |
|-|-|
| Kitchen stock | 4.6 kg cod, 19.4 kg potatoes, 3.82 kg minced beef, 23 buns, 3 kg seafood mix: 180.38 at cost |
| Dining-room stock | 22 waters, 47 colas: 54.60 at cost |
| 2801 Cash in hand | 22.47 in |
| 2803 Bank | 53.07 in, by card |
| 4101 Trade creditors | 259.64 owed to Atlantic Catering Supplies |

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. Waiters take orders on the tablet, not with Claude. For example:

- *"What's open at the tables now?"* (`pos_orders`)
- *"What's waiting in the kitchen?"*, and as the cook, *"the burger for table 7 is out"* (`production_display`, `mark_produced`)
- *"Add a recipe: fish and chips takes 0.2 kg cod and 0.3 kg potatoes."* (`save_configuration_row` with model product-recipes)
- *"Send starters and mains to the kitchen."* (`save_configuration_row` with model production-routes)
- *"How much cod is left in the kitchen?"* (`stock`)
- *"Table 4 pays separately: the two fish for one, the waters for the other."* (`pos_orders` with items, `bill_pos_orders` with items, `pay_pos_bills`)
:::
