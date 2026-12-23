---
title: Cost centres
description: The company as one tree of shops, warehouses, cash desks, banks and points of sale. How to finish the company and add the places you work from.
sidebar:
  order: 1
---

Cost centres are your organisation as one tree: the company at the top, and under it its cash desks, banks, warehouses, offices, production points and points of sale. Every row in the ERP belongs to a cost centre, and you always [work at one of them](/start-here/where-you-work/).

**Where:** Company › Cost centres. **Who:** read and write rights on the cost-centre categories. An administrator may do everything.

![The cost-centre tree of a demo company: the company, a warehouse, a cash desk and a bank](/screenshots/general/registers/cost-centres-tree.png)

## The kinds of cost centre

Your country's starter pack gives the kinds. The usual ones are:

| Kind | What it is for |
|---|---|
| Company | Keeps its own books. Holds the tax number, country, activity and company-wide settings. |
| Cash desk, Bank | Where money is kept. Each needs a name, a currency and an account. A bank's IBAN, BIC and holder are also used by payment runs. |
| Warehouse | Where stock is kept. |
| Office | A place with an address. |
| Production point | Has a production point display. |
| Point of sale | Restaurant / café, Shop, Repair shop, Cinema / theatre or Hotel. |

## Finish the company

1. Press the company in the tree.
2. Fill in its properties: tax number, trade name, address, phone, e-mail, website.
3. In **Logo**, choose a PNG or JPEG image if you want it on your prints.
4. Press **Save**.

Every PDF the company prints then shows the logo, the company's name, trade name, tax number, address, phone and e-mail at the top. The company's properties also hold the [negative stock](/general/stock/stock-and-valuation/#negative-stock) settings, whether back-dated stock documents are allowed, and the month the fiscal year starts.

## Add a cash desk, bank, warehouse or office

1. Press **New**.
2. Choose the **Type**, and in **Under** choose the company.
3. Fill in the name and the type's properties. A cash desk and a bank need their currency and their account.
4. Press **Save**.

The new cost centre can now be used by users and documents. A bank can take [bank statements](/general/money/bank-statements/).

## Add a point of sale

1. Press **New** and choose one of the point-of-sale kinds (Restaurant / café, Shop, Repair shop, Cinema / theatre, Hotel). "Point of sale" itself is a folder and can't be chosen.
2. In **Under** choose the company.
3. Fill in the name, address, phone and e-mail, and press **Save**.

The panel opens on the new **Point of sale** tab.

### Set what it works with

In the part "What it works with" you choose the bill type, money in and money out types, the cash desk, the client of a walk-in bill (usually the [general client](/general/registers/partners/#the-general-client)), the default payment method, the screen it opens, whether bills need an open shift, whether bills may be split (**Split bills**, on for restaurants and cafés), and for a repair shop the **Diagnosis service** billed when a client refuses a repair. An empty field takes what its kind or the company sets, shown in grey. Press **Save the settings**. Only an administrator saves these.

![The Point of sale tab of ByteBuild shop: bill, money in and out types, its cash desk, the walk-in client and Cash by default](/screenshots/general/registers/point-of-sale-tab.png)

### Add its places

In the part "Its places":

1. In the first list choose what the new place goes under: the point of sale or one of its places.
2. In the second list choose the kind of place: a hall and tables for a restaurant, a till for a shop, floors and rooms for a hotel, auditoriums, rows and seats for a cinema.
3. Type the name and press **Add**.

## Work with any row

Cost centres share one screen with other registers:

- **Find:** choose a category on the left, then type in **Search by code or name**.
- **Change:** press the row, change it, press **Save**. The old state stays in **History**.
- **Access:** on the **Access** tab choose the users and roles who may see the row when their right is "read own".
- **Switch off:** press **Switch off...** and confirm. It leaves the lists and can no longer be chosen. Nothing is deleted.

:::note
You see the cost centres you work at and those below them. A bar can arrange the tables under it, even though the company made them, if it has the write right.
:::

## Mark a type as a bank or a production point

1. On Cost centres press **Set up**, then press the type.
2. Tick "Bank accounts: bank statements are uploaded for them", or "Production points: they have a production point display", or both.
3. Press **Save**.

## If it is refused

- A name is required, and the row must be in at least one category.
- You have no write right on the category.
- A row of the same type and name already sits there in that category.
- The type does not fit the row it goes under.
- The type has used up its range of codes.
- A required property is empty or its value is wrong: the message names it.
- A company can only sit at the top or directly under the group, never under another company.
- You switch off a row that still has active rows under it.

## Related

- [Choose where you work](/start-here/where-you-work/)
- [A new company](/start-here/new-company/)
- [Payment methods](/general/money/payment-methods/)
- [Bank statements](/general/money/bank-statements/)
