---
title: Products and services
description: The register of everything you sell, buy or keep, and how product types and categories decide properties, VAT, tracking and fixed assets.
sidebar:
  order: 3
---

The product register holds everything the company sells, buys or keeps: goods, services and assets. **Categories** decide where a product is listed and who may see it. **Types** decide its properties, its codes, its VAT group, whether it tracks lots or serial numbers, and whether it is a fixed asset.

**Where:** Products and services › Products and services. Types and categories: the **Set up** button there, or System settings › Types and categories › Products and services. **Who:** the read or write right on the product's category. Set up shows for an administrator, or for anyone with the write right on some product category.

The starter pack gives the categories Products, Services and a folder Assets (Land, Buildings, Office equipment, Vehicles, Computer equipment, Furniture and fittings, Intangible assets), and the types Goods, Service and Asset. Goods has one property, Barcode.

![The Products category with three demo goods, one open on Details](/screenshots/general/registers/products-list.png)

## Find a product

1. Press a category. A folder holds other categories, so it can't be pressed.
2. Type in **Search by code or name**, or press a type chip.

The categories pane folds away and can be dragged wider. **Open wide** lets the open product take the list's place.

## Add a product

1. Press the category, then **New**.
2. On the **Details** tab fill in:
   - **Code.** Empty takes the type's next code.
   - **Type.** Only the types linked to the product's categories are offered.
   - **Under**, if it belongs under another product.
   - **Name** and **Description**, one text per language.
   - **Categories.** The product is listed in each.
   - **VAT group.** Empty uses the type's.
   - **Composite**, for a dish or a set sold from its recipe: a sale then takes the ingredients instead of the product. See [Production and recipes](/general/stock/production-and-recipes/).
   - The type's properties.
3. Press **Save**.

The product exists, and the tabs **Units**, **Access** and **History** appear. No stock, price or account changes. Give it its units next: see [Units and prices](/general/registers/units-and-prices/).

## Change, restrict or switch off a product

- **Change:** press the row, change it, press **Save**. The old state is kept in **History**. Documents already made keep the name they were saved with.
- **Access:** choose users and roles on the **Access** tab, as for partners.
- **Switch off:** press **Switch off…** and confirm. It leaves the lists. Nothing is deleted.

## Categories

1. In Set up, press **Category** for a new one, or **Edit** on a row.
2. Fill in **Name**, **Code** and **Under**.
3. Tick **Holds rows**, or leave it off for a folder of categories.
4. Press **Save**.

Rights are given per category, on Users and rights › Rights. A category that already has products can't be moved.

## Types

1. In Set up, press **Type** for a new one, or press a row.
2. Fill in:
   - **Name**, **Code**, **Under**.
   - **Codes from** and **Codes to**: products of the type get the next code in this range.
   - **Categories** whose products may have this type.
   - **VAT group** its products start with.
   - **Tracks serial numbers** or **Tracks lots**. See [Lots and serial numbers](/general/stock/lots-and-serials/).
   - **Fixed asset**: its products are registered and depreciated. Only products of a type with this ticked can be registered as assets. The starter packs tick it on the Asset type. See [Depreciation](/general/fixed-assets/depreciation/).
   - **Rows can have this type.** Off makes it a folder of types.
3. Add properties (below), then press **Save**.

![The type editor for Goods: code range, VAT group, the tracking boxes, Fixed asset, and the Barcode property](/screenshots/general/registers/product-type-editor.png)

### Properties

Press **Property**, give its name and kind: text, number, date, a list of choices, a lookup of another register, a map location, a photo and more. Tick **Required** if needed. **Shown** makes it appear only when a choice of another list is picked. To reuse properties, open a saved type, choose one in "Copy from a type…" and press **Copy**.

:::caution
Switching tracking on for a type that already holds stock leaves that stock without lots or numbers. Give them on the Lots and Serial numbers screens.
:::

## If it is refused

- A name is required, and a product must be in at least one category.
- You have no write right on any of its categories.
- A product of the same type and name already sits there in that category.
- The type does not fit the product it goes under.
- "The type has used all its codes."
- A required property is empty, or a value does not fit its kind.
- A product, category or type still has active rows under it when you switch it off.
- Saving types or categories needs that set-up screen in your menu.

## Related

- [Units and prices](/general/registers/units-and-prices/)
- [Lots and serial numbers](/general/stock/lots-and-serials/)
- [Production and recipes](/general/stock/production-and-recipes/)
- [VAT](/general/accounting/vat/)
- [Depreciation](/general/fixed-assets/depreciation/)
