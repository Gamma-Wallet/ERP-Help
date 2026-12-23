---
title: Document types
description: What a document type is, what an administrator can change on it, and how configuration lists and print templates work.
sidebar:
  order: 1
---

Every document in Gamma ERP has a **document type**: sales invoice, purchase order, point-of-sale receipt, goods transfer, depreciation journal and so on. The type decides how its documents behave: whether posting books anything, which type reverses it, who may use it, which sides and lines it has, its VAT groups, its payment methods and its own fields (properties). All of this is your company's configuration, filled in by the starter pack of your country, not built into the program.

**Where:** System settings › Document types.
**Who:** anyone with it in their menu can read it. Only an administrator changes anything; for others the fields stay off.

## The screen

On the left are the types, grouped by document category (Sales, Purchases, Orders, Cash desk…). A type sits in the first category it belongs to; types in no category show under **Other**. Choose a type, then a tab:

| Tab | What it holds |
|---|---|
| General | What the type does (below) |
| Users | Who may use it |
| From / To | Who or what each side of the document can be, such as a warehouse and a client |
| Properties | The type's own fields, filled on each of its documents: a delivery address, a delivery date, a contract number |
| Transaction types, VAT groups, Payment methods | Which lines, VAT groups and payment methods its documents offer. On the line types, the column **Revalues receivables** marks the line types a revaluation uses. |

![The General tab of Sales invoice, goods, with its boxes ticked](/screenshots/general/setup/document-type-general.png)

## What you can change on the General tab

1. Choose the type and stay on **General**.
2. Tick what applies, then press **Save**. All the boxes are saved together.

The main boxes:

- **Posting books nothing (offers, contracts, orders).** Posting only makes the document final: no entry, no stock movement, no open invoice.
- **A reversal may take part of the lines.** A reversal may take some lines, or less than their quantity.
- **This type is a reversal**, with **It reverses**: the one type it reverses. Its documents are made only by reversing a posted document of that type. A type that no reversal type reverses can't be reversed until one is set. See [Reversals](/general/documents/reversals/).
- **An invoice: it stays open until a payment covers it**, and **A payment: its lines name the invoices they cover.** Payments cover invoices by hand.
- **Over the limit of its writer it waits for approval.** See [Approval limits](/general/users/approval-limits/).
- **Its posted documents sell the fixed assets on their lines.** See [Selling and lending assets](/general/fixed-assets/selling-and-lending/).
- **A contract billed by a plan**, **Can be marked accepted or refused by the client**, and the boxes for the production point display, the Production screen and the repair board.
- **Posts to this chart only.** Its documents post to that chart only, as they are, not mapped: a group adjustment journal. Empty: the statutory chart, mapped to the others.
- **Make a group adjustment journal** (on a journal sheet type): choose the group **Chart** and the **Journal to copy**, press **Make**. It copies the sheet and the journal, with their reversals, posting to the group chart only.

The change applies from now on. The old settings stay as history.

## The type's own fields

On **Properties**, an administrator presses **Edit the properties**, then adds, changes or removes fields, or copies them from another type (**Copy from a type…**), and presses **Save**. They are the same kinds of field as on a register's type. They show on the document's **Properties** tab, next to **Header**. A required one must be filled before the document saves. They are not printed and not asked at the till. A field the ERP itself reads shows "Used by the ERP": its code can't change and it can't be removed.

## Who may use the type

On the **Users** tab choose the users and roles, and press **Save**. Only they see the type in their menu and lists, and may write its documents. An administrator always has every type. See [Rights and menu access](/general/users/rights/).

## Adding a new type

The screen has no **New** button. A new type is added from a file, then finished here:

1. On top, under Document categories or Document types, press **Export** or **Template**.
2. Fill in the code, name, category, first and last number, and its reversal settings.
3. Press **Import**, then **Confirm**.
4. Choose the new type and fill in its tabs.

The buttons show for those with Migration in their menu. See [Bringing in your data](/general/setup/bringing-in-data/). A type's numbers run from its first to its last number; the next number can be set in the Migration step **Next document numbers**.

## Codes

A type's code starts its documents' numbers (INV1, INV2…). The menus, the list's type filter and the search show the type's name only. Each country's starter pack writes the codes in the country's language. Albania: the point-of-sale receipt is FPOS, its reversal FSPOS, the point-of-sale order PPOS. Ireland and Malta keep theirs. A company made before 22 December gets the new codes from Configuration updates. A code you changed yourself stays. Documents already made keep their numbers.

## Configuration updates

A company gets its country pack when it is made. Later changes to the pack come as **updates**: System settings › **Configuration updates** lists them with "Not yet" or the day applied. **Show** lists row by row what it would add, change or switch off. A row you changed yourself is left out, and your own value stays. **Apply the update** does it all or nothing, once. Administrators only.

## Configuration lists

Most of what the program reads (approval limits, depreciation books, dashboard items, print templates…) is kept in configuration lists that all work the same way:

- A table of rows, 100 a page, with **Search** to filter.
- **Add** opens a form with every field. A name has a box for each of the company's two languages.
- Press a row to change it; only what you change is saved, and the old row stays as history.
- **Switch off…** stops the program reading a row. Nothing is deleted.

Anyone signed in to the company can read these lists. Only an administrator changes them; others see **Close** instead of **Save**.

## Print templates

System settings › Print templates gives a document type a printed **title** (Long name) in place of the type's name, and a closing paragraph (**Body**) under the lines. Each type has at most one active template. The starter pack has none, so prints use the type's name. Documents print in the company's language, and a document not yet posted says so on the print.

![A print template for Sales invoice, goods with a long name and a closing text](/screenshots/general/setup/print-template.png)

## If it is refused

- **Only an administrator changes the configuration.**
- **Two active reversal types can't reverse the same type.** Switch the other one off first.
- **This document type has an active print template already.** Switch that one off first.

## Related

- [Document life cycle](/general/documents/life-cycle/)
- [Reversals](/general/documents/reversals/)
- [Posting groups](/general/accounting/posting-groups/)
- [Rights and menu access](/general/users/rights/)
- [Bringing in your data](/general/setup/bringing-in-data/)
