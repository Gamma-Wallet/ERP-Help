---
title: Reversals
description: Correct a posted document with a reversal, whole or in part. The original never changes; the reversal undoes it and is posted at once.
sidebar:
  order: 3
---

A posted document never changes. To correct it, you make a **reversal**: a new document with From and To swapped, debit and credit swapped, linked to the original and posted straight away. Then, if needed, you post the right document.

**Where:** a posted document › **Generate** › **Reverse…**. The item shows only when your company has a document type that reverses this type.
**Who:** write rights on the document's category, and the reversal type given to you with write rights on its category (the Reversals category in the starter configuration).

## Reverse a whole document

1. Open the posted document.
2. Press **Generate**, then **Reverse…**
3. Set the posting date. Today is proposed.
4. Press **Reverse**.

![The Reverse dialog of a posted sales invoice, with the posting date and the Quantity / Left / Reverse columns per line](/screenshots/general/documents/reverse-dialog.png)

What happens:

- A new document of the reversal type is posted, carrying "Reversal of {number}". Each line points at its original line.
- The original stays exactly as it was.
- Stock comes back: a reversal of a sale puts the goods back at the cost they left at; a reversal of a purchase takes off what it brought in.
- An invoice's open amount falls by the reversal's total. A reversed payment opens its invoices again.
- The screen opens the reversal, read only.

## Reverse part of a document

Only where the document type allows it, such as sales invoices, purchase invoices and point-of-sale receipts in the starter configuration.

1. In the Reverse dialog, each line shows **Quantity**, **Left** (what earlier reversals have not taken) and a **Reverse** box filled with what is left.
2. Change the box to reverse less. Type 0 to leave a line out.
3. On a line with serial numbers, untick the numbers that do not come back.
4. Press **Reverse**.

Debit and credit are shared in proportion. You can reverse again later for what is left.

## Reverse a sheet

A posted sheet of journals is reversed whole: **Generate › Reverse…**, set the date, press **Reverse**. Every journal under it is reversed together, all or nothing. Reversing a depreciation journal cancels its run.

## What you cannot do

- Write a reversal by hand. It is always made from the document it reverses.
- Reverse a reversal.
- Reverse a draft. Change it or switch it off instead.
- Reverse a production. Taking a product apart is done with its recipe backwards.

:::caution
A reversal is posted on its own posting date. If the original's period is closed, choose a date after the lock.
:::

## If it is refused

- **Only a posted document is reversed**: an unposted one is changed.
- **No reversal type reverses this document type**: an administrator must set one.
- **Nothing is left to reverse**: earlier reversals took it all.
- **This document type has not been given to you**: ask for the reversal type.
- **The period is closed**: pick a later posting date.
- **Documents of this type are only reversed whole.**
- **Line n has x left to reverse.**
- **Goods from the reversed line are no longer at the place**: they have already left, so the purchase cannot be reversed for that quantity.
- **A later depreciation run stands on this one**: undo the later run first.
- Any refusal of posting, such as a missing posting group.

## Related

- [The life of a document](/general/documents/life-cycle/)
- [Payments and open invoices](/general/documents/payments-and-open-invoices/)
- [Closed periods](/general/accounting/closed-periods/)
- [Rules that hold everywhere](/start-here/rules/)
