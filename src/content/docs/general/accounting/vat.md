---
title: VAT
description: "VAT groups and their rates, the VAT return boxes and their rules, and the three VAT reports: VAT books, VAT return and VAT return by boxes."
sidebar:
  order: 3
---

Every document line carries a VAT group, and each group has a rate. The VAT reports add up the lines by group, and the country's return form is filled box by box from rules your company sets. Nothing about a country's VAT is built into the program.

## VAT groups

**Where:** Accounting setup › VAT groups.
**Who:** anyone with the item in their menu reads. Only an administrator changes it.

Each group has a **Code**, a **Name**, a **Description** and a **Rate** (the percentage). One group can be ticked **Depreciation**: depreciation journals put that group on their lines.

### Add or change a VAT group

1. Press **Add**, or click a group.
2. Fill in the fields and press **Save**.

New lines can use it straight away. Documents already posted keep their amounts. To stop using a group, open it and press **Switch off…**. Nothing is deleted.

### Which groups a document offers

A document type can list the VAT groups its lines may take (System settings › Document types › a type › VAT groups). A type that lists none offers all of the company's groups, the highest rate first. When you pick a product, the line proposes the product's VAT group, else its product type's, else that of its last purchase.

On each line, VAT = net value × rate / 100.

![The VAT groups list of a company with three or four rates](/screenshots/general/accounting/vat-groups.png)

## VAT return boxes and rules

**Where:** Accounting setup › VAT return boxes, and Accounting setup › VAT return box rules.
**Who:** only an administrator changes them.

A **box** is a box of the country's VAT return form. It has a code (its number on the form), a name in the country's language, a sort order, whether it is a purchase box (input VAT) or a sales box (output VAT), and whether it holds the **taxable value** or the **VAT**.

A **rule** says which posted lines fill a box. It can narrow by document category, document type, kind of line and VAT group. A part left empty means any.

### How a line finds its box

1. The rules that take the line are grouped by side and by amount.
2. In each group the most specific rule wins. A document type counts most, then a kind of line, then a category or a VAT group.
3. The line's taxable value or VAT goes into that rule's box.
4. A reversal counts as the type it reverses, with a minus sign.

This is how, for example, the lines of a customs declaration can go to the import boxes and not to the ordinary purchase boxes. A box with no rules stays 0.

## The VAT reports

All three are under Reports › VAT. Each needs its report in your menu. They read posted documents only, reversals count negative, and they change nothing. Clicking a row opens its document where the report lists documents.

### VAT books

The sales book or the purchase book for a period.

1. Choose one or more **Document categories**, for example Sales for the sales book.
2. Set **From** and **Up to**, and press **Show**.

You see the taxable base and VAT in total and per VAT group, then one row per document with the partner's tax number and city. Excel and PDF buttons download it.

![The sales book for one month, with the per-group figures above the table](/screenshots/general/accounting/vat-books.png)

### VAT return

The summary: output VAT against input VAT, per VAT group, and what is payable or to be refunded.

1. Choose the categories for **Sales (output VAT)** and for **Purchases (input VAT)**. One side may stay empty, not both.
2. Set the period and press **Show**.

### VAT return by boxes

The country's form, box by box, from the boxes and rules above.

1. Set the period and press **Show**.

You see output VAT, input VAT, VAT payable or to be refunded, and every box with its value.

## If it is refused

- **Name at least one document category.**
- **The period ends before it starts.**
- **The VAT group is not one of the document type's**: choose another group on the line, or ask an administrator to add it to the type.
- **A box holds the taxable value or the VAT**: choose one of the two on the box.

## Related

- [Posting groups: how documents reach the accounts](/general/accounting/posting-groups/)
- [Lines of a document](/general/documents/lines/)
- [Reversals](/general/documents/reversals/)
