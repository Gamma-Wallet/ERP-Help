---
title: Lines of a document
description: Adding lines, the price and VAT a line proposes, amounts, a line's own place, serial numbers, lots and the stock checks.
sidebar:
  order: 2
---

The lines are the grid of a document: what you sell, buy, move or book. Each line has a kind (Item, Service item, Account, Fixed asset and so on), and the grid only shows the columns the document type's kinds of line use.

**Where:** a document › **Lines** tab.
**Who:** as for saving the document.

![A sales invoice's Lines tab with two item lines, one asking for serial numbers, and the totals under the grid](/screenshots/general/documents/lines-grid.png)

## Add a line

1. Press **Add line**. If the type has several kinds of line, pick the kind.
2. Or press **Ctrl+Enter**. In the lines, **Enter** goes to the next cell, then the next line, and adds a line after the last one. **↑** and **↓** go to the same cell on the line above or below.

The new line gets the kind's default quantity and discount (else quantity 1), the first VAT group and the document's currency.

## Pick the item

Search and pick in **Item / account**. For a product, the line proposes:

- **Units**: the product's own, else its type's.
- **Price on a sale**: the most particular sale price for this client's type and category, unit and currency, else the latest one.
- **Price on a purchase**: the price of the latest purchase of that product in that unit.
- **VAT group**: the product's, else its product type's, else that of its last purchase.

You can change any of them. Changing the unit asks for the proposal again.

## Type the amounts

Type **Quantity**, **Price** and **Discount** (per unit), and pick **VAT**. On each line:

- Net = (price − discount) × quantity, rounded to the cent
- VAT = net × the VAT group's rate / 100, rounded to the cent
- Total = net + VAT

Rounding is half up (0.005 becomes 0.01), so the document's total is the sum of its lines as a receipt prints them: a sale price of 6.36 with 13.5% VAT is 6.36 + 0.86 = 7.22.

Company currency amounts are worked out at the document's rate. The totals under the grid show discount, net, VAT and total.

On a payment or receipt, a line also has an **Invoice number**. For an invoice in another currency, the line then shows the **Exchange gain** or **Exchange loss** that posting books. See [Payments and open invoices](/general/documents/payments-and-open-invoices/).

## Give a line its own place

When a side of the document is a cost centre, a **Place** column shows. It lets one line take stock from (or bring it to) another place than the document's. Leave it empty to use "The document's place".

## Change the kind or remove a line

Pick another **Kind** (the item and unit are cleared), or press the bin at the end of the line, or **Ctrl+Delete** in one of its cells. The message "Line n removed." has **Undo**, which puts it back until you save. Changes are stored when you save.

## Serial numbers

For a product that tracks serial numbers, the line shows, for example, "Serial numbers: 2 of 3".

1. Click that text.
2. On a purchase, type one number per line. A part number may follow a comma.
3. Otherwise, tick the numbers the From side holds.
4. Press **Done**.

A draft can be saved without them; posting needs them all.

## Lots

For a product that tracks lots, type the lot and, for a new lot, its expiry date. Click into the box to see the lots the From side holds, with quantity and expiry. A purchase types a new lot.

## Stock checks

The stock checks run on every save and again at posting. They do not run on offers, orders and contracts, which move nothing. Serial numbers and lots are checked at posting only. At posting, a stock line dated before the last posted movement of the same product at the same place is refused, unless the company allows back-dated stock documents.

- **Negative stock** is a company setting, separately for cost centres, partners and employees. Where it is forbidden, a place cannot go below zero.
- **Cost** is first in, first out, per place. A purchase makes a cost layer; a sale or transfer takes the oldest layers.
- A product with a **recipe** gives up its ingredients instead of itself.

## If it is refused

These show under the line, on save and again at posting:

- **Line n needs its {field}**: the document type requires it.
- **{item} is not one of the line's** allowed items, for example goods on a services line.
- **The VAT group is not one of the document type's.**
- **There are x of {item}, y are needed**: pick another place in **Place**, or split the line.
- **{item} comes in only with a purchase bill or from another place of the company.**
- **x serial numbers are needed, y are given**, or a serial number is twice, not here, or held elsewhere.
- **Give its lot on the line**, the lot's expiry differs, or the lot has expired.
- **A foreign currency needs its exchange rate.**

## Related

- [The life of a document](/general/documents/life-cycle/)
- [VAT](/general/accounting/vat/)
- [Posting groups: how documents reach the accounts](/general/accounting/posting-groups/)
