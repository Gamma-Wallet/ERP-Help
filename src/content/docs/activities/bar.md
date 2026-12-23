---
title: Bar (the counter, a tab at a table, pints from the keg by recipe)
description: A pub that serves at the counter and runs tabs at lounge tables, sells pints and measures of whiskey that come out of kegs and bottles by recipe, and pays by cash and card. Worked on the demo company The Lee Tap House.
sidebar:
  order: 13
---

The Lee Tap House is a pub in Cork with a bar counter and a lounge. At the counter a customer orders and pays at once. In the lounge a table **runs a tab**: round after round goes on the table, and it is paid at the end. What the pub buys is not what it sells: it buys **kegs and bottles** by the litre and sells **pints and measures**. A recipe links the two, so every pint poured takes 0.568 litres out of the keg. Every figure on this page is what the demo company posted.

## What the activity sets up

A company made with the activity **Bar** gets the same as a [Restaurant](/activities/restaurant/): the Restaurant / café point of sale, Halls, Tables and **Counters**, the Point-of-sale order and bill, Production and the till's money documents. A bar with no kitchen needs no production point and no routes: an order then waits for nothing, and the bill can be paid at once.

## Getting ready

| Code | Name | Type |
|------|------|------|
| BAR1 | The Lee Tap House bar | Restaurant / café, 21 Oliver Plunkett Street, Cork |
| CTR1 | Bar counter | Counter, inside the bar |
| HALL1 | Lounge | Hall, inside the bar |
| L1–L4 | Lounge 1 to Lounge 4 | Table, 4 seats each |
| CASH1 | Bar cash desk | Cash desk, account 2801 |
| BANK1 | Business current account | Bank, account 2803 |

**A unit for drinks.** The starting units include **Volume**: litre (**L**) and millilitre (**ML**, 1000 to the litre).

| Code | Product | Sold? | Unit | Price | Recipe |
|------|---------|-------|------|------:|--------|
| STOUTP | Pint of stout | Beer | piece | 5.80 | 0.568 L of stout keg |
| LAGERP | Pint of lager | Beer | piece | 6.20 | 0.568 L of lager keg |
| WHISKEY | Irish whiskey, 35.5 ml | Spirits | piece | 6.50 | 0.0355 L of whiskey bottle |
| CRISPS | Crisps, sea salt | Snacks | piece | 2.00 | none: sold as bought |
| STOUT, LAGER | Stout, keg; Lager, keg | no: cellar stock | L | | |
| WHISK | Irish whiskey, bottle | no: cellar stock | L | | |

All at VAT 23%. Prices are without VAT; the till shows them with it.

:::caution[Tick Composite]
A product sold by recipe must be marked **Composite** ("made of other products") in the products register. Only then does the bill take the recipe's ingredients out of stock. Without it, the bill looks for pints in stock and is refused: "the company holds 0 of Pint of lager, 2 are needed."
:::

- **Recipes** (Stock and production › Recipes): one per pint and measure, as in the table.
- **Point-of-sale settings** for the bar: the Bar cash desk.
- **Payment methods at the bar**: Cash into the cash desk; Credit card and Bank transfer (QR) into the bank.
- **Sale menu** *All day* with the tabs Beer, Spirits and Snacks.
- **Supplier** S001 Munster Drinks Distributors Ltd, 30 days.
- A bartender, **Conor Hayes**, with the role Cashier and the bar as his place.

## Stock in

On 19 December Munster Drinks delivers a 50-litre keg of stout at 3.20 a litre, a 50-litre keg of lager at 3.00, three 70 cl bottles of whiskey (2.1 L at 30.00 a litre) and 48 bags of crisps at 0.55. PINV0, into the bar, posts 6001 Purchases of goods 399.40 and 2401 Input VAT 91.86 against 4101 Trade creditors 491.26.

## At the counter

Conor opens his shift with **150.00**. The counter has no hall, so it is under the tab *Other places*. A customer asks for two pints of stout and a bag of crisps:

![The Bar counter: 2 Pint of stout 14.27 and 1 Crisps 2.46, this order 16.73](/screenshots/activities/bar/counter-order.png)

**Send**, then open the counter again and press **Pay 16.73**. The customer pays with 20.00:

![Pay: New bill, Bar counter, 16.73, cash, received 20, change 3.27](/screenshots/activities/bar/counter-cash.png)

The bill RCPT0 books 2201 Trade debtors 16.73 against 5001 Sales of goods 13.60 and 4401 Output VAT 3.13. The two pints take 1.136 L out of the stout keg and the crisps leave stock. POSR0 puts the 16.73 into 2801 Cash in hand.

## A tab in the lounge

At 8 o'clock Lounge 2 orders two pints of lager. Conor sends the round (PSO1) and leaves the tab open. At 9 they order the same again with two whiskeys. The first round is listed at the top of the table; the new one is below it:

![Lounge 2: the first round, sent, 15.25 with Cancel; the new round 2 Pint of lager 15.25 and 2 Irish whiskey 15.99, 31.24; Pay 15.25](/screenshots/activities/bar/tab-round2.png)

After **Send** the lounge shows the table's tab, 46.49. *Open* at the top is the total of every open place:

![The Lounge: Lounge 2 open 46.49 by Conor Hayes; Open 63.22 in all](/screenshots/activities/bar/lounge.png)

At closing time Lounge 2 pays the tab by card. **Pay 46.49** makes one bill from both rounds:

![Pay: New bill, Lounge 2, 46.49, credit card, received 46.49](/screenshots/activities/bar/tab-pay.png)

RCPT1 books 5001 37.80 and 4401 8.69 against 2201 46.49. The four pints take 2.272 L of lager and the two whiskeys 0.071 L from the bottle. POSR1 puts the 46.49 into 2803, the bank.

If the lounge table pays separately, **Split by items** bills each person's rounds on their own. See [Restaurant](/activities/restaurant/).

## Closing the shift

Conor counts **166.73**: 150.00 + 16.73. **Close the shift**: expected 166.73, difference **0.00**.

## Where things are now

| | |
|-|-|
| Stout keg | 48.864 L left: 156.36 at cost |
| Lager keg | 47.728 L left: 143.18 |
| Whiskey | 2.029 L left: 60.87 |
| Crisps | 47 bags: 25.85 |
| 2801 Cash in hand | 16.73 in |
| 2803 Bank | 46.49 in, by card |
| 4101 Trade creditors | 491.26 owed to Munster Drinks |

The stock report shows the kegs in litres, so a stocktake compares what is left in the keg with what the till says was poured.

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Add a unit litre, code L."* (`save_register_row` with register units)
- *"A pint of stout is 0.568 litres of the stout keg: add the recipe and mark it composite."* (`save_configuration_row` with model product-recipes, `save_register_row` with composite)
- *"What tabs are open?"* (`pos_orders`)
- *"How much lager is left in the keg?"* (`stock`)
:::
