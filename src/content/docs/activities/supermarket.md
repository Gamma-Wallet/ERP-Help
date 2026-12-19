---
title: Supermarket (lots, expiry and barcodes)
description: A supermarket that buys fresh food lot by lot with expiry dates, sells at the till by barcode, never sells an expired lot, closes the shift at night and writes off what expired, worked on the demo company Harbour Fresh Supermarket.
sidebar:
  order: 2
---

Harbour Fresh Supermarket is a shop in Galway. It buys **fresh food lot by lot**, each lot with its **expiry date**, and drinks and snacks without lots. Its cashiers **scan barcodes** at the till and **pick the lot** of each fresh product. A lot that has expired can't be sold. Every figure on this page is what the demo company posted.

## What the activity sets up

A company made with the activity **Supermarket** (under Retail) gets, on top of the [General](/general/documents/life-cycle/) setup:

| What | Used for |
|------|----------|
| Place types **Warehouse**, **Shop** with **Till**, **Cash desk**, **Bank** | Where stock and money are |
| Documents for purchases, sales, transfers, customs declarations, point-of-sale bills, money in and out, refunds and reversals | The work below |
| Role **Cashier** | Staff at the tills |

## Getting ready

Harbour Fresh's places, made in Company › Cost centres (see [Cost centres](/general/registers/cost-centres/)):

| Code | Name | Type | Why |
|------|------|------|-----|
| WH1 | Stockroom | Warehouse | Deliveries arrive here |
| SHOP1 | Harbour Fresh shop | Shop | Sells from its own stock |
| TILL1, TILL2 | Till 1, Till 2 | Till, under the shop | Where the cashiers ring up sales |
| CASH1 | Shop cash desk | Cash desk, account 2801 | The tills' cash goes here |
| BANK1 | Business current account | Bank, account 2803 | Card and bank payments |

On the shop's **Point of sale** tab, the **Cash desk** is set to *Shop cash desk*. In Currencies and payments › Payment methods by cost centre, three rows **for the shop** (the point of sale, not the company): Cash to the cash desk, Credit card and Bank transfer (QR) to the bank account. A link set on another cost centre is not used by the shop's tills.

### A product type that tracks lots

Fresh food needs its lot on every line, so it gets its own **product type**. In System settings › Types and categories › Products and services, press **+ Type**:

- **Name** *Fresh food*, **Code** FRESH, **Categories** Products, **VAT group** *VAT 0% / exempt* (milk, yogurt and cheese are zero-rated in Ireland).
- Tick **Tracks lots: every line names its lot**, and leave **An expired lot can't go to a client** ticked.
- Give it the property **Barcode**, as the Goods type has.

![The Fresh food product type: VAT 0%, Tracks lots and An expired lot can't go to a client ticked](/screenshots/activities/supermarket/fresh-type.png)

See [Lots and serial numbers](/general/stock/lots-and-serials/).

### Registers

- **Suppliers** S001 Shannon Dairy Co-op Ltd (14 days) and S002 Atlantic Drinks Distribution Ltd (30 days).
- **Products**, each with its barcode and the unit Piece:

| Code | Product | Type | VAT | Barcode | Sale price |
|------|---------|------|-----|---------|-----------:|
| MILK1 | Fresh milk 1 L | Fresh food | 0% | 5391000100011 | 1.29 |
| YOG5 | Natural yogurt 500 g | Fresh food | 0% | 5391000100028 | 2.19 |
| CHED | Mature cheddar 200 g | Fresh food | 0% | 5391000100035 | 3.99 |
| COLA | Cola 2 L | Goods | 23% | 5391000200018 | 2.79 |
| CRISP | Sea salt crisps 150 g | Goods | 23% | 5391000200025 | 1.99 |

Sale prices are kept in Products and services › Sale prices, **before VAT**: the till adds the VAT, so the cola rings up at 3.43.

- A cashier, **Aoife Byrne**, with the role Cashier and Till 1 as her place (Users and rights › Users). See [Users and roles](/general/users/users-and-roles/).

## Buying fresh food lot by lot

The dairy delivers to the stockroom. Documents › Purchases › New, type *Purchase invoice, goods*, from S001 to the Stockroom, their number SD-30418. Each line of a product that tracks lots gets its **lot** and **expiry date**, as printed on the crate:

| Product | Lot | Expires | Quantity | Price |
|---------|-----|---------|---------:|------:|
| Fresh milk 1 L | M1212 | 18/12/2026 | 24 | 0.62 |
| Fresh milk 1 L | M1216 | 23/12/2026 | 48 | 0.62 |
| Natural yogurt 500 g | Y0103 | 03/01/2027 | 30 | 1.10 |
| Mature cheddar 200 g | C0315 | 15/03/2027 | 20 | 2.05 |

![The posted purchase PINV0 with a lot and an expiry date under every line](/screenshots/activities/supermarket/purchase-lots.png)

Two lots of the same milk are two lines. PINV0 posts 6001 Purchases of goods 118.64 to the debit and 4101 Trade creditors 118.64 to the credit: zero-rated food has no VAT line. A second delivery (PINV2, 17 December) brings 48 more milk, lot M1221, expiring 26/12/2026.

The drinks come without lots: PINV1 from S002, 60 cola at 1.20 and 40 crisps at 0.85, posts 6001 106.00 and 2401 Input VAT 24.38 against 4101 130.38.

## Filling the shelves

A **goods transfer note** (Documents › Transfers), DN0, moves stock from the stockroom to the shop on 18 December. Each fresh line names the lot it moves: 10 milk of M1212, 30 of M1216, 20 of M1221, 12 yogurt of Y0103 and 8 cheddar of C0315, plus 24 cola and 20 crisps. A transfer posts nothing: the stock stays the company's.

## Finding what expires

Stock and production › Lots, tab **Find**, lists every lot held, soonest expiry first. Set **Expiring within days** to 0 to see only the lots already expired: on 19 December, milk lot M1212, 14 in the stockroom and 10 on the shelf.

![The Lots screen filtered to lots already expired: M1212 in the stockroom and in the shop](/screenshots/activities/supermarket/lots-expiring.png)

Nothing alerts anyone: check this list every morning, take the expired lot off the shelf and [write it off](#writing-off-the-expired-milk).

## Selling at the till

Aoife signs in, chooses **Till 1** and opens the point of sale (Point of sale › Open the point of sale). The shift was opened in the morning with 150.00 in the drawer.

She scans the milk. Because milk tracks lots, a box asks **which lot** is in the customer's hand, with the quantity of each held in the shop and its expiry date. Lot M1212 expired yesterday: it is shown as *expired* and can't be tapped.

![The lot picker at the till: M1212 marked expired and greyed out, M1216 and M1221 to choose from](/screenshots/activities/supermarket/till-lot-picker.png)

She taps M1216, scans the second milk (M1216 again: the line goes to 2), the yogurt (Y0103), the cola and the crisps. Products without lots go straight into the basket.

![The basket: 2 milk of lot M1216, yogurt of lot Y0103, cola and crisps, 10.65 to pay](/screenshots/activities/supermarket/till-basket.png)

**Pay**, **Cash**, **Exact**, **Pay 10.65**. The bill RCPT0 is issued and posted only now, to the walk-in client, from the shop: stock of those lots leaves the shop, and 2201 Trade debtors 10.65 goes against 5001 Sales of goods 9.55 and 4401 Output VAT 1.10 (23% on the cola and crisps only). The payment POSR0 moves the 10.65 from 2201 to the cash desk, 2801.

Two more customers follow: cheddar and milk of lot M1221 (RCPT1, 5.28), then yogurt and crisps (RCPT2, 4.64). Every bill keeps its lots on its lines:

![The posted bill RCPT2: yogurt with lot Y0103 and its expiry date, crisps without a lot](/screenshots/activities/supermarket/till-bill.png)

:::note
If an expired lot reaches a bill anyway (the product type was changed, or a document typed by hand), posting refuses it with *lot M1212 of Fresh milk 1 L expired on 2026-12-18*. The till then saves nothing, and the basket stays as it was to fix.
:::

## Closing the shift

At night the **Shift** tab shows what the till took: 3 bills, 20.57 in sales, all cash.

![The Shift tab of Till 1: 3 bills, 20.57 sales and cash, opening cash 150.00](/screenshots/activities/supermarket/till-shift.png)

Aoife counts the drawer, types **170.57** in **Counted cash** and presses **Close the shift**. Only then does the till show what was expected (150.00 + 20.57 = 170.57) and the difference, here 0.00. A closed shift is final.

## Writing off the expired milk

The expired milk can't be sold, so it leaves the books as a loss. Documents › Transfers › New, type **Stock write-off**, from **Harbour Fresh shop** (a write-off has no To). One **Written-off goods** line: Fresh milk 1 L, lot **M1212**, quantity 10. A write-off may take an expired lot: only a client can't receive one.

![The posted write-off WOF0: 10 milk of lot M1212 from the shop](/screenshots/activities/supermarket/write-off.png)

Posting takes the lot off the shelf and posts what the milk cost, not what it sells for: 10 × 0.62 = 6.20 from 6001 Purchases of goods to 7705 Inventory losses and waste.

![The Posting tab of WOF0: 7705 Inventory losses and waste 6.20 debit, 6001 Purchases of goods 6.20 credit](/screenshots/activities/supermarket/write-off-posting.png)

The 14 left in the stockroom are a second write-off, WOF1, from the Stockroom: 8.68. A write-off posted by mistake is undone with **Reverse**: *Reversal of stock write-off* puts the lot back where it was, at the same cost.

There is no document for goods found: stock comes in only with a purchase bill or from another place of the company.

## Where the stock is now

| Place | Lot | Product | Quantity | Expires |
|-------|-----|---------|---------:|---------|
| Harbour Fresh shop | M1216 | Fresh milk 1 L | 28 | 23/12/2026 |
| Harbour Fresh shop | M1221 | Fresh milk 1 L | 19 | 26/12/2026 |
| Harbour Fresh shop | Y0103 | Natural yogurt 500 g | 10 | 03/01/2027 |
| Harbour Fresh shop | C0315 | Mature cheddar 200 g | 7 | 15/03/2027 |
| Stockroom | M1216 | Fresh milk 1 L | 18 | 23/12/2026 |
| Stockroom | M1221 | Fresh milk 1 L | 28 | 26/12/2026 |
| Stockroom | Y0103 | Natural yogurt 500 g | 18 | 03/01/2027 |
| Stockroom | C0315 | Mature cheddar 200 g | 12 | 15/03/2027 |

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Add a product type Fresh food that tracks lots, VAT 0%, with a barcode."* (`save_register_type`)
- *"New product: Fresh milk 1 L, Fresh food, barcode 5391000100011."* (`save_register_row`)
- *"Book Shannon Dairy's invoice SD-30418 into the stockroom: 24 milk lot M1212 expiring 18 December and 48 lot M1216 expiring the 23rd at 0.62, 30 yogurt lot Y0103 expiring 3 January at 1.10."* (`save_draft_document`, `post_document`)
- *"Move 30 milk of lot M1216 and 12 yogurt to the shop."* (`save_draft_document` with a transfer, `post_document`)
- *"Which lots of milk does the shop hold, and has any expired?"* (`lots_held`, which marks an expired lot)
- *"Write off the 14 expired milk of lot M1212 in the stockroom."* (`save_draft_document` with a stock write-off, `post_document`)
- *"Open Till 1 with 150 in the drawer"*, and at night *"close it, I counted 170.57"* (`pos_shift`)

The basket at the till is rung up on the till screen itself.
:::
