---
title: Chart of accounts
description: The company's accounts in a tree, how to find, add, change and switch them off, and how charts and account types are set up.
sidebar:
  order: 1
---

The chart of accounts is the list of the company's accounts, shown as a tree. A group account has other accounts under it. Each country's chart keeps its account names in the country's language.

**Where:** Accounting setup › Chart of accounts.
**Who:** the Chart of accounts item in your menu, plus your rights on the chart's category (read all, read own, or write), given under Users and rights › Rights. Administrators pass.

![The chart tree with a category chosen on the left, one group account expanded and the search box filled](/screenshots/general/accounting/chart-tree.png)

## Find an account

1. Choose a category on the left.
2. Search by code or name. When the chart has more than one account type, filter with the chips.
3. Use **Expand all** or **Collapse all** to open or close the tree.

Nothing changes when you search.

## Add an account

1. Choose a category and press **New**.
2. Fill in:
   - **Code**: leave it empty to take the next free code of the type.
   - **Type**: the kind of account.
   - **Under**: the group account above it. Leave it empty for a top account.
   - **Name**, **Description** and **Categories**.
3. Fill in the type's own properties, if it has any.
4. On **Access**, choose users or roles if only they should see this account. Nobody chosen means everyone with rights on the category.
5. Press **Save**.

:::note
Once an account has accounts under it, nothing can post to it. Its balance is the total of the accounts below.
:::

## Change an account

1. Click the account, change the fields and press **Save**.
2. The **History** tab lists the earlier versions. The old version is always kept.

## Switch an account off

1. Click the account, press **Switch off…** and confirm.

The account leaves the lists. Nothing is deleted, so old documents still read correctly. An account that still has active accounts under it cannot be switched off.

## Chart types and categories

The set-up behind the chart is under Accounting setup › Chart types and categories, or the **Set up** button on Chart of accounts. You need write rights on a chart category and this item in your menu.

- **Categories** are the charts themselves, and folders of charts. Tick **Holds rows** on a category that lists accounts. Only such a category can be chosen on Chart of accounts.
- **Types** are the kinds of account, each with the properties it asks for. A property that points at an account is how a cash desk or a bank account knows which account it posts to.

![The chart types and categories screen, with the statutory box visible on a chart category's form](/screenshots/general/accounting/chart-setup.png)

### The statutory chart

One chart category is marked as the **statutory** chart. It is the chart that posting writes to and that the reports read. A company has one.

1. Press **Edit** on the chart category's row (administrators only).
2. Tick "Statutory chart".
3. Save. The mark moves from any other chart of the company to this one.

A company may also post to a second chart, such as a group chart or an IFRS chart. Every statutory account it posts to then needs exactly one matching account there, set under Accounting setup › Account mapping. Postings write the statutory entries and then the same amounts again on the mapped accounts.

Mapping changes apply from then on. **Accounting setup › Re-map a period** brings one chart's past entries to today's mapping, as a draft group adjustment you check and post. Instead of mapping every entry, posting group lines can write only some entries on another chart: see [Posting groups](/general/accounting/posting-groups/). A document type can also post to one chart only (a group adjustment journal): see [Document types](/general/setup/document-types/). One chart's period can be closed on its own: see [Closed periods](/general/accounting/closed-periods/).

## Export and import

If Migration is in your menu, the chart has **Export**, **Template** and **Import** buttons. An import is checked first and lists any problems. Nothing is saved until you press **Confirm**, and then every row is saved, or none.

## If it is refused

- **A name is required**, or the account must be in at least one category.
- **You may not write accounts of this category**: ask for write rights.
- **Another account of this type has this name** in this category.
- **The type does not fit**: an account's type must be the same as its parent's type or one under it. A top account needs a top-level type.
- **The type has used all its codes**: an administrator must widen the range.
- **An account cannot be placed under itself** or under one below it.

When posting, the chart can also refuse a document:

- **An entry would go to a group account.** Post to an account under it, or ask your administrator to change the posting scenario.
- **An account has no mapped account**, or more than one, in the company's second chart. Fix it under Account mapping.

## Related

- [Posting groups: how documents reach the accounts](/general/accounting/posting-groups/)
- [Closed periods](/general/accounting/closed-periods/)
- [Rules that hold everywhere](/start-here/rules/)
