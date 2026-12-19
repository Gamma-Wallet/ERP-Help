---
title: Production and recipes
description: Recipes, producing goods, taking a product apart, composite products sold from their recipe, and converting stock between units.
sidebar:
  order: 3
---

A **recipe** says what one of a product is made of. The same recipe is used three ways: to **produce** the product, to **take it apart** (disassembly, the recipe read backwards), and to sell a **composite** product that gives up its ingredients when sold. Production, disassembly and unit conversion are documents like any other: numbered, checked and posted, so stock and the books move together.

**Where:** Stock and production › Recipes, Stock and production › Orders to produce (tabs **Produce**, **Orders to produce**, **Disassemble**), and Stock and production › Convert stock between units. The documents are listed under Documents › Production. **Who:** the screen in your menu and the document type given to you. Only an administrator changes recipes.

## Recipes

1. Open Recipes and press **Add**.
2. Fill in:
   - **Product**: what is made, and its **Unit** (empty: any unit).
   - **Component**: the ingredient, and its **Component unit**.
   - **Quantity**: how much of it one of the product takes, before waste.
   - **Waste percent**: the share lost in making it. 10 takes 1.1 times the quantity.
   - **Recovered percent**: the share that comes back when the product is taken apart, 0 to 100. Default 100.
   - **Sort order**.
3. Press **Save**. Add one row per ingredient.

Later productions and sales use it; documents already made do not change. Changing a row keeps the old one as history. Recipes go one level deep: an ingredient that is itself made here is produced first.

<!-- shot: general/stock/recipe | /config/product-recipes | The recipe of a desktop computer: case, motherboard, processor, memory and disk, one piece each, recovered percent 100 -->

## Produce

1. On the **Produce** tab, choose **Product**, **Unit** and **Quantity**, and **Made at**, the place.
2. Press **Work out ingredients**. A table shows each ingredient's quantity (waste included), its waste and what the place holds. A row is marked "short" when the place holds too little. Nothing is saved yet.
3. Change a row's quantity or waste if the real use differed. Add an ingredient with **Ingredient**, **Unit**, **Quantity** and **Add ingredient**, or remove one with the bin. A product with no recipe can be produced this way too.
4. Choose the **Date** (empty: today) and press **Produce**.

A Production document is made, numbered and posted. Ingredients leave the place at their cost, oldest layers first. The product comes in at the same place at what the raw materials cost. Waste goes out of stock as an expense.

<!-- shot: general/stock/produce | /production | The Produce tab after Work out ingredients for 2 desktop computers at the workshop, one ingredient marked short -->

### Produce for a customer's order

On the **Orders to produce** tab, choose the **Order type** (the starter packs list Sales order). The orders show with what is still left to make per product. Choose **Made at** and press **Produce** on an order. One posted Production document is made per product that has a recipe, all or none, linked to the order.

### A production is never reversed

Making a product cannot be undone, so a production has no reversal and the **Reverse** button does not show. If you produced by mistake, take the product apart again with a disassembly.

## Disassemble

There is no separate disassembly recipe: the product's recipe is read backwards. Each ingredient comes back for its quantity × **Recovered percent**; the rest is lost. Waste percent is not used here.

1. On the **Disassemble** tab, choose **Product**, **Unit**, **Quantity**, **Taken apart at** and the **Date**.
2. Press **Work out what comes back**. The table shows what comes back, what is lost and what the place holds.
3. Change **Comes back** or **Lost (waste)** if the real result differed.
4. Press **Disassemble**.

The product leaves the place at its cost. That cost is shared among what comes back and what is lost, by quantity × each ingredient's average cost. What comes back enters stock as a new layer; what is lost moves no stock and goes to the waste expense.

*Example:* a shelf is 2 boards (100 % recovered, 10 each) and 8 screws (50 % recovered, 1 each), and cost 28. Taking it apart returns 2 boards worth 20 and 4 screws worth 4; 4 screws worth 4 go to waste.

A disassembly is not reversed either. If you took a product apart by mistake, produce it again.

## Composite products

Tick **Composite** on a product (see [Products and services](/general/registers/products/)) and give it a recipe. When a line sells or moves it, its ingredients leave stock instead of the product, each for the quantity × its recipe quantity, plus waste. The line's cost is what those ingredients cost. This suits dishes and sets.

## Convert stock between units

Each unit of a product is a separate stock. To turn 1 kg into 1000 g at a place:

1. Open Convert stock between units and choose **At**, the place.
2. Choose **Product**, **From unit** and **To unit**, the **Quantity** in the from unit, and the **Date**.
3. Read the preview, such as 1 kg = 1000 g, and press **Convert**.

A Unit split document is posted. Each cost layer converts on its own: its value stays and its unit cost changes, so 1 kg at 10 € becomes 1000 g at 0.010 €. The books do not change. It needs a [unit conversion](/general/registers/units-and-prices/#unit-conversions). Unlike a production, a conversion **can** be reversed, as long as the converted stock has not been sold or moved.

## If it is refused

- "Choose where it is made." or "Choose where it is taken apart."
- "The quantity is above 0."
- The product has no recipe for this unit: give the ingredients by hand.
- An ingredient is the product itself, or its waste is negative or above its quantity.
- There is too little stock: see [Negative stock](/general/stock/stock-and-valuation/#negative-stock).
- "… tracks lots and can't go through production or a stock conversion", or a serial-tracked product, which these screens can't number.
- "There is no conversion between these units."
- "The order has nothing left to produce."
- The period is closed.

## Related

- [Stock and how it is valued](/general/stock/stock-and-valuation/)
- [Lots and serial numbers](/general/stock/lots-and-serials/)
- [Units and prices](/general/registers/units-and-prices/)
- [Reversals](/general/documents/reversals/)
