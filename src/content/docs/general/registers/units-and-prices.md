---
title: Units and prices
description: Units of measure, the units each product uses, conversions between units, sale prices and the sale menus a point of sale shows.
sidebar:
  order: 4
---

A product is sold, bought and kept in one or more units. Each unit has its own stock and its own prices, so 1 kg and 1000 g of a product are two separate stocks until you convert them. Sale prices only **propose** a price on a line: the person can always change it.

## Units of measure

**Where:** Products and services › Units of measure. **Who:** the read or write right on the unit's category.

Units form trees: cm, mm and km sit under m. The starter pack gives Piece; kg with g under it; m with cm, mm and km; and Year with Month, Day and Hour below it.

To add a unit:

1. Press the category, then **New**.
2. Fill in **Code**, **Type**, **Under**, **Name** and **Description**.
3. To convert with another unit by a general conversion, choose **Under** so both share the same top unit.
4. Press **Save**.

Changing keeps the old state in **History**. **Switch off…** removes a unit from the lists; nothing is deleted.

## A product's units

**Where:** open a product, tab **Units**. **Who:** the write right on one of its categories.

1. Add a unit with **Add a unit…**, or press **Use the type's units** to copy the type's list.
2. Put them in order by dragging or with the arrows. The first one is the **Default** a document line proposes.
3. Remove a unit with the bin. The bin is off for a unit marked **In use**.
4. Press **Save the units**. The **Save** button at the bottom of the panel does not save this list.

A product with no units of its own is offered its type's units. An administrator sets a type's units in the type editor, section **Units**, and saves them with their own **Save the units** button.

![A product's Units tab with kg as the default unit](/screenshots/general/registers/product-units.png)

## Unit conversions

**Where:** Products and services › Unit conversions. **Who:** everyone signed in reads them; only an administrator changes them.

A conversion says how many of one unit make one of another, and works both ways. The starter pack gives kg to g, m to cm, m to mm, km to m, day to hour and year to month.

1. Press **Add**.
2. Fill in **From unit**, **To unit** and **Factor** (how many To units one From unit is).
3. Leave **Product** empty for every product, or choose one product.
4. Press **Save**.

A conversion for every product only works inside one tree of units (cm and m, not cm and kg). To convert across trees, name the product: for example From Bottle, To l, Factor 0.7, for one wine. To actually turn stock from one unit into another, see [Converting stock](/general/stock/production-and-recipes/#convert-stock-between-units).

## Sale prices

**Where:** Products and services › Sale prices, and Products and services › Sale prices by partner. **Who:** everyone signed in reads them; only an administrator changes them.

1. Open **Sale prices** and press **Add**.
2. Choose the **Product**, and optionally its unit, a partner category, a partner type and a currency. An empty field fits everything.
3. Type the **Value**: the price the line proposes.
4. Press **Save**.

New lines propose it; documents already made do not change. Changing a price keeps the old row as history. **Sale prices by partner** works the same way for a unit of a whole product type rather than one product.

![The Sale prices list with a general price for three products](/screenshots/general/registers/sale-prices.png)

### Which price a line proposes

- On a **sale**, the line reads the product's sale prices that fit the partner's type, one of its categories and the line's unit. The most particular row wins: partner type first, then category, then unit, then a row in the document's own currency. Among equals, the newest row wins. If nothing fits, the line reads sale prices by partner for the product's type.
- The price is always worked out at the exchange rates of the document's day. A price whose currency has no rate on that day is passed over. See [Currencies and exchange rates](/general/money/currencies-and-rates/).
- On a **purchase**, the line proposes the last price paid for that product and unit.
- A fixed asset proposes what is left of its value.
- The **point of sale** shows the latest price with no partner category and no partner type, in the company's currency at today's rates. It always sells to the general client.

## Sale menus

**Where:** Products and services › Sale menus, and Sale menu categories. **Who:** only an administrator changes them.

A sale menu says what the point of sale shows and when: a morning menu, an evening menu.

1. Open **Sale menus**, press **Add**, and fill in **Code**, **Name**, **Starts at**, **Ends at**, the **Point of sale** (empty: every point of sale) and **Sort order**. An end before the start runs past midnight. Press **Save**.
2. Open **Sale menu categories**, press **Add**, choose the sale menu, a product category and a sort order. Press **Save**.

While the menu is open, the point of sale shows those categories and their products, each with its latest sale price for everyone. A menu with no categories shows nothing.

## If it is refused

- "In use, so it stays": you removed a product unit that stock, a price, a balance or a document line uses.
- "A conversion is between two units, by a factor above 0."
- A conversion for every product joins two trees of units: name the product.
- "Only an administrator changes the configuration."
- A choice points at a row your company does not have.
- A unit still has units under it when you switch it off.

## Related

- [Products and services](/general/registers/products/)
- [Production and recipes](/general/stock/production-and-recipes/)
- [Currencies and exchange rates](/general/money/currencies-and-rates/)
- [Clients and suppliers](/general/registers/partners/)
