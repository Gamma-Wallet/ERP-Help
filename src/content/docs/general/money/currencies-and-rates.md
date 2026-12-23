---
title: Currencies and exchange rates
description: The company's currencies and their daily rates. How to add a currency, set a rate, and how a document takes its rate.
sidebar:
  order: 1
---

Your company has its own currency and can work in others. Each foreign currency has rates by day. A rate is what one unit of the currency is worth in the company's own currency. Every amount is kept both in the document's currency and in the company's own.

**Where:** Currencies and payments › Currencies and exchange rates. **Who:** anyone with the item in their menu can read. Only an administrator adds currencies and sets rates.

:::caution
The ERP does not fetch exchange rates by itself. You type each rate, for each day you need one.
:::

## How a document takes a rate

A document in a foreign currency takes the latest rate **on or before its date**, unless you type a rate on the document. The company's own currency always has the rate 1. With no rate at all, posting is refused: "A foreign currency needs its exchange rate: set it on the document and save it."

Documents already saved keep their rate when you change a rate later. Sale prices in another currency are also worked out at the rates of the document's day. See [Units and prices](/general/registers/units-and-prices/#which-price-a-line-proposes).

## See a currency's rates

1. Choose a currency on the left. Your own is marked **Own**.
2. Set **From** and **Up to**. The period opens at the last 90 days.

The screen shows a chart, when there are two rates or more, and the rates by day. Nothing changes.

![EUR as the own currency, USD chosen with a chart of its rates and the list of rates by day](/screenshots/general/money/currency-rates.png)

## Add a currency

1. Press **New currency**.
2. Enter the **Code**, three letters such as USD, and a **Name**. An empty name takes the code.
3. Press **Add**.

The currency is in the list, with no rates yet.

## Set a rate

1. Choose the currency.
2. Enter the **Day** and the **Rate**: one unit in your own currency.
3. Press **Set rate**.

If that day already has a rate, it changes and the old one stays as history.

## Rename or switch off a currency

- **Rename:** choose it, change **Name**, press **Rename**. The code stays.
- **Switch off:** choose it, press **Switch off** and confirm. It leaves the list. Nothing is deleted. Your own currency has no such button.

## The company's own currency

The company's own currency is set when the company is made. It can only change from the start of a fiscal year, as part of closing the year.

## Exchange differences and revaluation

A payment of an invoice in another currency books an exchange gain or loss: see [Payments and open invoices](/general/documents/payments-and-open-invoices/).

At a month or year end, **Currencies and payments › Revalue foreign currency** brings the open invoices in other currencies to a day's rate.

1. Pick the **Day** and read each invoice's difference.
2. **Make the draft** makes a Revaluation sheet.
3. Check it and post it.

The partner's balance takes the difference in Lcu (the company currency). The invoice stays open in its own currency. Nothing runs by itself.

## If it is refused

- "A currency code is three letters, such as EUR."
- The company already has that currency.
- "Currencies belong to a company": you are working at the group; choose one of the company's places.
- "A rate is above 0."
- "The base currency's rate is always 1."
- "The company's own currency can't be switched off."
- The currency is used on a document or a price, so it stays.
- You are not an administrator.

## Related

- [Payment methods](/general/money/payment-methods/)
- [Units and prices](/general/registers/units-and-prices/)
- [Document life cycle](/general/documents/life-cycle/)
