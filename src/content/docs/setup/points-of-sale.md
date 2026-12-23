---
title: Points of sale
description: Set up a shop, bar, restaurant, hotel or repair counter - its kind, what it works with, its places, what is on sale, payment methods, shifts, split bills and production points.
sidebar:
  order: 5
---

A point of sale is a cost centre: a shop, a bar, a restaurant, a hotel reception or a repair counter. Its **kind** decides which screen it opens and which places it can have. Its **settings** say which documents it writes and where the money goes.

**Where:** Company › Cost centres (the point of sale and its places), Point of sale › Point-of-sale settings (the defaults), Products and services › Sale menus and Sale prices.
**Who:** an administrator for the settings. Adding a cost centre needs the write right on its category.

## The kinds

| Kind | Screen | Places under it |
|---|---|---|
| Restaurant / café | Tables | Hall, then Table; Counter |
| Shop | Shop | Till |
| Repair shop | Repairs | none |
| Cinema / theatre | Events | Auditorium, Row, Seat |
| Hotel | Stays | Floor, Room |

The bar in this example is a Restaurant / café: **The Lee Tap House bar**, with a counter and a lounge of four tables. See [Bar](/activities/bar/) for its whole day.

## 1. Add the point of sale

1. Open Company › **Cost centres** and press **New**.
2. Choose the **Type**: one of the kinds above. *Point of sale* itself is a folder and can't be chosen.
3. In **Under**, choose the company.
4. Fill in the **Name**, the **Address**, the **Phone** and the **E-mail**. They are printed on its receipts.
5. Press **Save**. The panel opens on its **Point of sale** tab.

The cash desk and the bank the money goes into are cost centres too (types Cash desk and Bank), each with its **Account** and **Currency**. Add them first.

## 2. Say what it works with

The **Point of sale** tab, part *What it works with*. A field left empty takes what its kind or the company sets, shown in grey.

![The Lee Tap House bar's Point of sale tab: Bill, Order sent first, Money in, Money out, Cash desk Bar cash desk, Client of a walk-in bill, Paid by default Cash, Screen Tables, Bills need an open shift Yes, Split bills Yes; below, its places Bar counter and Lounge with Lounge 1 to 4](/screenshots/general/setup/pos-settings.png)

| Field | What it decides |
|---|---|
| **Bill** | The document type of a bill. |
| **Order sent first, bill at payment** | The order a waiter sends to the table. Empty: the bill itself is sent. |
| **Money in** / **Money out** | The documents that take a bill's money into the cash desk, and pay money out of it. |
| **Cash desk** | The drawer this point of sale counts. Required. |
| **Client of a walk-in bill** | The client every bill goes to, General client in the packs. |
| **Paid by default** | The method proposed on the pay screen. |
| **Screen** | Tables, Shop, Cinema / theatre, Hotel or Repair shop. Empty takes its kind's. |
| **Bills need an open shift** | Yes: nothing is billed until a cashier opens a shift with the cash in the drawer. |
| **Split bills** | Yes: a table's bill can be split by items, in equal shares or in typed parts. The packs turn it on for restaurants and cafés. |
| **A night is sold as** | Hotels only: the product a night is billed as. |
| **Diagnosis service** | Repair shops only: what **Bill the diagnosis** bills when a client refuses the repair. |

Press **Save the settings**. The point of sale screen won't open while one of the required ones is missing (bill, money in, money out, cash desk, walk-in client); it names it.

### Three levels

A value is read from the first level that has it:

1. the point of sale's own settings (this tab);
2. its kind's settings;
3. the company's default settings.

Set the kind's and the company's in Point of sale › **Point-of-sale settings**: a row with no point of sale. A till under a shop works as the shop: its own row comes first. Give each till its own **Cash desk** when each has its own drawer; then its shift counts that drawer only.

## 3. Add its places

The same tab, part *Its places*:

1. In the first list choose what the new place goes under: the point of sale, or one of its places (a hall).
2. In the second list choose the kind of place. Only the kinds that fit there are offered.
3. Type the **Name** and press **Add**.

A table can have **Seats** and its position on the floor plan. Places are cost centres too.

## 4. Decide what is on sale

Products reach the screen through **sale menus**, never one by one.

1. Products and services › **Sale menus**: add a menu with its opening times. Times that end before they start run past midnight; no times means all day. A menu with no point of sale serves all of them.
2. Products and services › **Sale menu categories**: add the product categories the menu shows. Each becomes a tab on the screen (Beer, Spirits, Snacks).
3. Products and services › **Sale prices**: the price of each product. The till shows it with VAT.

## 5. Payment methods at this place

Currencies and payments › **Payment methods by cost centre** links a method to the point of sale: it then offers only its linked methods. **Cash bank** says where that method's money goes there: cash into the cash desk, card and bank QR into the bank account. Empty sends it where the point of sale's settings say.

## 6. Kitchens and bars that make things

A **production point** (a kitchen, a bar) gets the orders it makes on its own display, and someone presses **Produced**. Add it as a cost centre of type Production point, then say what it makes in Point of sale › **Production routes**:

- a route names a product or a product category, and the production point that makes it;
- a route for one product goes before one for its category;
- a route for one point of sale goes before one for all;
- **Warning minutes**: after how long a card shows late.

A bar with no kitchen needs no production point: an order waits for nothing. See [Restaurant](/activities/restaurant/) for a kitchen.

## 7. Who works there

A cashier needs the role with the point of sale screen in its menu, and the point of sale on their **Cost centres** tab, under Users and rights › Users (administrators only). See [Users and roles](/general/users/users-and-roles/).

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Add a bar called The Lee Tap House bar with a counter and a lounge of four tables."* (`add_cost_center`)
- *"The bar's money goes to the Bar cash desk."* (`save_configuration_row` with model point-of-sale-settings)
- *"Card payments at the bar go to the business current account."* (`save_configuration_row` with model payment-method-cost-centers)
- *"Is anything missing before the bar can open?"* (`pos_info` with what settings)
:::
