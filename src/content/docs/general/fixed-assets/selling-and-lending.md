---
title: Selling and lending assets
description: Selling a fixed asset is an ordinary product sale. An asset placed at a client stays the company's and keeps depreciating.
sidebar:
  order: 3
---

There is no separate screen for selling a fixed asset: you sell its product on a normal sales document, at the asset's actual value. Placing an asset at a client is different: it is a transfer, not a sale, and the asset stays the company's.

## Selling an asset

**Where:** Documents › Sales, with a document type that sells assets.
**Who:** anyone given that document type.

In the starter pack, three types sell assets: **Sales invoice, goods**, **Sales invoice, services** and **Point-of-sale receipt**. An administrator can turn this on or off per document type. See [Document types](/general/setup/document-types/).

### Sell it

1. Make a sales document of a type that sells assets.
2. Add a line with the asset's product and unit. The price proposed is what is left of the asset in the book that posts. You may change it.
3. Save and post the document as usual.

![The posted sales invoice INV4 with the delivery van on a Fixed asset line](/screenshots/general/fixed-assets/asset-sale-line.png)

### What happens when it posts

- The entries are written by the line's posting scenario, like any other sale. Stock moves as on any sale.
- Each asset line keeps the asset's cost, its depreciation so far and its book value, in the company's currency. The starter pack's scenario for a fixed-asset line reads them and posts:

  | Side | Amount | Account (Ireland) |
  |------|--------|-------------------|
  | Debit | Price with VAT | 2201 Trade debtors |
  | Credit | VAT | 4401 Output VAT |
  | Credit | Price | 5103 Gain on disposal |
  | Debit | Depreciation so far | The category's accumulated depreciation, e.g. 1203 |
  | Credit | Cost | The category's asset account, e.g. 1103 |
  | Debit | Book value | 7702 Loss on disposal |

  The price less the book value is the gain or loss. Other countries use their own accounts; change them under Accounting setup › Scenario lines (see [Posting groups](/general/accounting/posting-groups/)).
- The asset is marked sold in **every** depreciation book, the Tax book too, and leaves all their depreciation runs.
- On Fixed assets › Depreciation it shows as **Disposed**, and Remaining asset value no longer counts it.

### Worked example: the delivery van

Liffey Trading sells its van (cost 28,000, depreciated 460.02 in December, book value 27,539.98) to Quayside Offices for 26,500 plus 23% VAT. INV4 posts:

| Account | Debit | Credit |
|---------|------:|-------:|
| 1103 Plant and machinery | | 28,000.00 |
| 1203 Plant and machinery (accumulated depreciation) | 460.02 | |
| 2201 Trade debtors | 32,595.00 | |
| 4401 Output VAT | | 6,095.00 |
| 5103 Gain on disposal | | 26,500.00 |
| 7702 Loss on disposal | 27,539.98 | |
| **Total** | **60,595.00** | **60,595.00** |

The loss is 27,539.98 − 26,500.00 = 1,039.98. The van is now Disposed in both books.

### Correct a sale

A posted sale is final. To undo it, make a reversal of the sale the usual way. The asset comes back into depreciation in every book, stops showing as Disposed, and counts in Remaining asset value again. See [Reversals](/general/documents/reversals/).

## Assets kept at clients

An asset can sit at a client's premises, for example equipment lent to a customer, and stay the company's. Moving it there is a **transfer**: nothing is sold and the asset keeps depreciating.

**Where:** Documents › Transfers.
**Who:** anyone given the transfer document type.

The starter pack has these transfer types for it:

| Document type | From | To |
|---|---|---|
| Goods transfer, cost centre to client | your cost centre | a client, supplier or third party |
| Goods transfer, client to cost centre | a client, supplier or third party | your cost centre |
| Goods transfer, staff to client | staff | a client, supplier or third party |

None of them sells assets, so a line does not propose the asset's remaining value as its price.

### Prepare the asset

When you register the asset, choose its **Depreciation cost centre**. Its depreciation then keeps going there. Without one, once the asset is at a client no place of the company holds it, and its depreciation carries no cost centre. See [Registering an asset](/general/fixed-assets/registering-an-asset/).

### Move it to a client

1. Make a transfer, cost centre to client, with the asset's product on a line.
2. Post it.

The quantity moves to the client. In the starter pack the transfer posts to the same account on both sides. The asset is not marked sold and stays in the depreciation runs.

### Bring it back

1. Make a transfer, client to cost centre, and post it.

The quantity is back at your place.

### See what clients hold

1. Open Reports › Stock and sales › Stock.
2. Set **Held by** to **Clients and suppliers**, or **All**.

You get a row per client and product with the quantity they hold.

![Stock held by clients and suppliers: one router at Mary O'Brien and one at Riverside Dental Clinic, 42.00 each](/screenshots/general/fixed-assets/stock-held-by-clients.png)

## If it is refused

A sale of an asset is refused for the same reasons as any sale, for example when no posting scenario fits the line or there is not enough stock.

## Related

- [Registering an asset](/general/fixed-assets/registering-an-asset/)
- [Depreciation](/general/fixed-assets/depreciation/)
- [Reversals](/general/documents/reversals/)
- [Reports](/general/reports/reports/)
