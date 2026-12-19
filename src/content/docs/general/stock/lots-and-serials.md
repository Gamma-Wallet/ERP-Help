---
title: Lots and serial numbers
description: Track batches with their expiry dates, or single units by their own number. How to switch tracking on, give lots and numbers on lines, and find them.
sidebar:
  order: 2
---

Some products need more than a quantity. **Lots** say which batch of a product is where and when it expires: food, medicine, paint. **Serial numbers** give each unit its own number: computers, phones, machines. Neither changes the stock or its cost; they say *which* units are where.

**Where:** Stock and production › Lots, and Stock and production › Serial numbers, each with the tabs **Find** and **Assign to stock**. On documents, in the line editor. **Who:** the screen in your menu. A document line needs only the right to the document.

## Switch tracking on

Tracking is set on the product **type**, not on the product.

1. Open System settings › Types and categories › Products and services and press the type.
2. Tick **Tracks lots: every line names its lot**, or **Tracks serial numbers: each unit has its own number on every line**.
3. For lots, leave **An expired lot can't go to a client** on, or switch it off.
4. Press **Save**.

From the next document line, every line that moves a product of this type needs a lot, or one number per unit, at posting.

:::caution
Stock already held when you switch tracking on has no lots or numbers. Give them on the **Assign to stock** tab (below).
:::

## Lots

### Give a lot on a document line

1. Pick a product that tracks lots. A **Lot** box and an expiry date appear under it.
2. On a purchase, type the lot and its expiry date.
3. On anything else, click into the **Lot** box. It lists the lots the giving side holds, earliest expiry first, with quantity and expiry. Nothing is chosen for you.
4. Post the document.

A draft can be saved without a lot; the check runs at posting. At the point of sale the cashier picks one of the lots held there; a lot that expired is shown as *expired* and can't be picked when its type refuses expired lots.

### Find a lot and check expiry

1. Open the **Find** tab.
2. Type a lot, product or holder in **Search**.
3. Optionally, fill in **Expiring within days**: 0 shows only lots already expired, 1 also those expiring today, and so on.

The list shows what is held of each lot, soonest expiry first. Nothing alerts anyone: you read expiry here.

![The Lots Find tab: lots of milk, yogurt and cheddar with their expiry dates, where they are held and how many](/screenshots/general/stock/lots-find.png)

### Give a lot to stock already held

1. Open **Assign to stock**. It lists tracked products at each place, with Quantity and With a lot.
2. Press a row, fill in **Lot**, **Expiry date** and **Quantity**.
3. Press **Give the lot**.

No document is made; stock and cost stay as they are.

## Serial numbers

### Give numbers on a document line

1. Pick the product and give the quantity. A link "Serial numbers: 0 of N" appears, red while the count differs.
2. Press it.
3. When the units come new (from a supplier), type the numbers, one per line. A part number can follow after a comma, semicolon or tab.
4. Otherwise tick them from what the giving side holds. You can search by serial or part number.
5. Press **Done**, then post.

Each number moves to the receiving side. A number that leaves the company shows "Left the company".

<!-- shot: general/stock/serials-on-line | /documents/sales | A sale invoice line for a laptop, quantity 2, with the serial numbers dialog showing two numbers ticked -->

### Find a number and its history

1. Open the **Find** tab and type a serial or part number.
2. Press a row to read every posted move, oldest first: date, document, type, from, to. Press a move to open its document.

### Give numbers to stock already held

Open **Assign to stock**, press a row, type the numbers one per line, and press **Assign**. No document is made.

### Reverse a line with numbers

Reverse the document. For part of a line, name the numbers that come back. They return to the side they came from. See [Reversals](/general/documents/reversals/).

## What can't take lots or numbers

- **Production and stock conversion** can't take products that track lots or serial numbers: those screens give none, so posting is refused.
- **Recipes:** an ingredient that tracks lots can't be used in a recipe.
- **Point of sale:** lines can't take serial numbers, so a serial-tracked product is refused there. Sell it on an invoice.
- A **composite** product is not tracked itself, even when its type tracks.

## If it is refused

- "… tracks lots: give its lot on the line."
- "lot … of … expires on …": the expiry differs from the lot's.
- "lot … of … expired on …": an expired lot to a client. A reversal is not refused for this.
- "there are … of lot … here, … are needed": the place holds too little of that lot, whatever the negative stock setting.
- "N are needed, M are given": the count of serial numbers differs from the quantity.
- "serial number … is given twice", "… is not here", "… already exists" or "… is held elsewhere".
- "This product does not track …: set it on its type first."
- "… more do not fit": you assigned more than the place holds without a lot or number.

## Related

- [Products and services](/general/registers/products/)
- [Stock and how it is valued](/general/stock/stock-and-valuation/)
- [Production and recipes](/general/stock/production-and-recipes/)
- [Reversals](/general/documents/reversals/)
