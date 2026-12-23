---
title: Stock and how it is valued
description: How the ERP values stock with cost layers, first in first out, what each document does to them, and when stock may go below zero.
sidebar:
  order: 1
---

Stock moves only when a document is posted, and the books move in the same step. Every receipt makes a **cost layer**: a quantity at a cost, on a date, at a holder. Stock going out takes the **oldest layers first** (first in, first out). There is no separate screen for this: posting does it all.

**Where:** read it on Reports › Stock and sales › Stock. What each document type does is set on System settings › Document types. **Who:** the report in your menu to read; an administrator to change the configuration.

## See what stock is worth

1. Open Reports › Stock and sales › Stock.
2. Filter by holder, cost centre or product category if needed.

The report shows the quantity, unit cost and value per holder and product, valued by what is left of the cost layers. The figure **Below zero** counts the lines under zero.

![The stock report for a demo company: items held, stock value and the Below zero figure](/screenshots/general/stock/stock-report.png)

## The rules

- **Layers are per holder.** Each warehouse, shop or other cost centre gives up its own oldest layers first. Stock is also kept per product and per unit.
- **Stock comes in only with a cost.** A purchase bill makes a layer at the product's value. Everything else moves layers that already exist.
- **A transfer carries its layers** to the other place, with their cost and purchase date.
- **A sale's cost** is what its layers held.
- **A production** gives the product what its raw materials cost. Waste is not part of it.
- **A disassembly** shares what the product cost among what comes back and what is lost.
- **Nothing goes out that the company does not hold**, whatever the settings say.

## What a document type does to layers

Each side of a document type has a setting for cost layers. The starter pack sets them for you:

| Setting | What the side does | Typical use |
|---|---|---|
| None | Nothing | Offers, contracts |
| Take (oldest first) | Takes its oldest layers | Sales and transfers, the giving side |
| Make (a purchase) | Makes a layer at the product value | Purchase bills, the receiving side |
| Receive (a transfer) | Receives what the other side took | Transfers, the receiving side |
| Put back (a reversal) | Puts back what the reversed line took | Reversal of a sale |
| Take off (a reversal) | Takes off the reversed line's own layer | Reversal of a purchase |
| Make from used | Makes a layer at what the raw materials cost | Production |
| Receive converted | Receives what was taken, converted | Converting between units |
| Receive shared by average cost | Shares what was taken among what comes back or is lost | Disassembly |

An administrator changes this on the document type's side and presses **Save**. It applies from the next posting.

## Negative stock

Whether a holder's stock may go below zero is a company setting, one per kind of holder.

**Where:** Company › Cost centres, open the company, its properties. **Who:** the write right on the company's category.

| Setting | Holder |
|---|---|
| Negative stock allowed (cost centres) | Warehouses, shops and other cost centres |
| Negative stock allowed (partners) | Clients and suppliers |
| Negative stock allowed (employees) | Staff |

Give each one **0** (may not go negative) or **1** (may), and press **Save**. **Empty means it may.** A new company starts with all three empty. The next save or posting reads the new value; stock already below zero stays as it is.

![The company open in Cost centres](/screenshots/general/stock/negative-stock-settings.png)

### The two checks

1. **Per holder.** When the setting is 0 and a line would take the holder below zero, it is refused, and the message names the places that have enough: "there are 2 of Flour, 5 are needed; take them from Main warehouse (20)." This runs when you save, open the posting preview and post.
2. **Across the company, always.** Whatever the setting, the company as a whole must hold enough: "the company holds 3 of Flour, 5 are needed."

So with the setting at 1, a shop may go below zero only while the company's other places hold the rest.

### Below zero, valued

The part a place lacks is valued at the oldest cost the company holds elsewhere and left owing at that place. The other places' layers are not touched. What comes in next at that place settles the owed part first. If its real cost differs, the difference goes into the product's value.

:::note
Lots and serial numbers have their own checks at posting, whatever the negative stock setting says. See [Lots and serial numbers](/general/stock/lots-and-serials/).
:::

## Back-dated stock documents

Posting refuses a stock document dated before the last posted movement of the same product at the same place, because costs are worked out in date order: "Widget at WH1 already moved on 2026-12-20 with FBM0; this document is dated 2026-12-10. Date it 2026-12-20 or later." The same day posts. Saving a draft is not checked.

A company that accepts the cost effect sets **Back-dated stock documents allowed** to **1** in the company's properties (Company › Cost centres, the company). Costs of later movements are then not worked out again. Empty means refused. A company made before 21 December gets the setting from Configuration updates. Until then the check runs as if it were empty.

## Correcting stock

A posted document is final. To correct it, post a [reversal](/general/documents/reversals/). The reversal puts back or takes off the layers its line moved. If part of a purchase has already been sold or moved, that later document is reversed first.

## If it is refused

- The company holds too little of the product.
- "… comes in only with a purchase bill or from another place of the company."
- The side makes cost layers but names no product value for them: the posting groups need an administrator. See [Posting groups](/general/accounting/posting-groups/).
- A reversal for more than the original line moved, or of a purchase whose stock has already gone.
- **{item} at {place} already moved on {date} with {number}**: date the document that day or later, or allow back-dated stock documents.

## Related

- [Lots and serial numbers](/general/stock/lots-and-serials/)
- [Production and recipes](/general/stock/production-and-recipes/)
- [Reversals](/general/documents/reversals/)
- [Posting groups](/general/accounting/posting-groups/)
- [Cost centres](/general/registers/cost-centres/)
