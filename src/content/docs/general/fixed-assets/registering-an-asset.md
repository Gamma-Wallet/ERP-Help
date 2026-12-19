---
title: Registering an asset
description: How to put a product into a depreciation book with its value, start date and life, and how to see, dispose of or bring back an asset.
sidebar:
  order: 1
---

A fixed asset is a product with a value in a depreciation book. Registering it puts that value into the book, with a start date and a life, so that later depreciation runs can work on it. Registering posts nothing and moves no stock.

**Where:** Fixed assets › Depreciation, **Assets** tab.
**Who:** anyone with Depreciation in their menu. Administrators always can.

## Before you start

- The asset must exist as a product under Products and services. See [Products](/general/registers/products/).
- The product's type must be a fixed asset type: the box **Fixed asset: its products are registered and depreciated** is ticked on the type. Each type has its own box; it is not taken from the type above it.
- The company needs at least one depreciation book. The starter pack has two: a **Company book**, whose journals are posted, and a **Tax book**, whose are not. See [Depreciation](/general/fixed-assets/depreciation/).

## Choose a book

1. Open Fixed assets › Depreciation.
2. Choose **Book** at the top. If the company has only one book, it is chosen for you.

The screen shows the book's method and whether its journals are posted.

![The Assets tab of the Company book with a few assets: code, name, method, start and end, value, depreciated, book value and state](/screenshots/general/fixed-assets/assets-tab.png)

## See the book's assets

1. Open the **Assets** tab.
2. Click an asset to see its depreciation, oldest first.
3. Click a depreciation row to open its journal.

Each asset shows its code, name, method, start and end date, value, amount depreciated, book value and state: **In use**, **Fully depreciated** or **Disposed**. Nothing changes when you look.

## Register an asset

1. On the **Assets** tab go to **Register an asset**.
2. Choose **Asset (product)** and **Unit**. The list only holds products of fixed asset types.
3. Enter the **Initial value** and the **Start date**.
4. Choose a **Depreciation cost centre**, or leave it empty (see below).
5. Enter **Months**, or leave it empty to take the life the book's depreciation scenario proposes for the asset's category.
6. Press **Register**.

![The Register an asset form filled in: product, unit, initial value, start date, depreciation cost centre and months](/screenshots/general/fixed-assets/assets-tab.png)

**What happens:** the value is added to the book. The end date is the start date plus the months, and the depreciation percentages are the ones the scenario proposes. The method is always the book's method.

If you register the same product and unit in the same book again, it adds a second value. The end date becomes the later of the two, and the percentages become those of the newest registration.

### The depreciation cost centre

This is the cost centre the asset's depreciation is charged to, wherever the asset is.

- **Left empty:** the depreciation goes to the place that holds the asset in stock when the run is worked out.
- **Chosen:** the depreciation always goes to this cost centre.

:::tip
Choose a depreciation cost centre for any asset you will keep at a client. Once it is at the client, no place of the company holds it, and its depreciation would carry no cost centre. See [Selling and lending assets](/general/fixed-assets/selling-and-lending/).
:::

## Mark an asset disposed, or back in use

Use this for an asset taken out of use without a sale, for example one that was thrown away.

1. On the **Assets** tab click the asset.
2. Press **Mark disposed**. On an asset that is already disposed, the button reads **Back in use**.

A disposed asset shows as **Disposed** and is left out of the book's depreciation runs. **Back in use** brings it into the runs again. Nothing is posted.

A sold asset has neither button: its sale closed it. Reversing the sale brings it back.

## Assets you already had

When you start with Gamma ERP, assets you already own come in with the depreciation they already had, so the runs carry on from your opening day. This is the opening fixed assets step of System settings › Migration. See [Bringing in your data](/general/setup/bringing-in-data/).

## If it is refused

- **The product's type is not a fixed asset type.** Tick the fixed asset box on the product's type, or choose another product.
- **An asset needs a value and a number of months.** The scenario proposes no life for this category (land, for example, is not depreciated). Type the months yourself.
- **This asset is sold.** A sold asset can't be marked disposed or back in use.

## Related

- [Depreciation](/general/fixed-assets/depreciation/)
- [Selling and lending assets](/general/fixed-assets/selling-and-lending/)
- [Products](/general/registers/products/)
- [Cost centres](/general/registers/cost-centres/)
