---
title: Internet provider (contracts, routers lent to clients, monthly payments at the till)
description: A broadband provider that bills a business client's plan every month with the invoice run, lends routers that stay its own, and takes households' monthly payments at the shop's till from their point-of-sale contracts. Worked on the demo company Shannonside Broadband.
sidebar:
  order: 7
---

Shannonside Broadband sells fibre broadband in Limerick. Businesses sign a contract and get an invoice every month. Households sign a **point-of-sale contract** at the shop and pay each month at the till. Every client gets a Wi-Fi router on loan: it stays the company's, and the company has to know who holds each one. Every figure on this page is what the demo company posted.

## What the activity sets up

A company made with the activity **Internet provider (ISP)** gets everything of [Service](/activities/service/), and:

| What | Used for |
|------|----------|
| **Point-of-sale contracts** | A household's plan, paid month by month at the shop's till |
| A shop with a **till**: receipts, payments at the till, shifts | Taking those payments, and small sales such as cables |
| **Goods transfer, cost centre to client** and **client to cost centre** | Lending a router and taking it back |

## Getting ready

| Code | Name | Type |
|------|------|------|
| SHOP1 | Shannonside shop | Shop (point of sale), 4 O'Connell Street |
| TILL1 | Till 1 | Till, under the shop |
| CASH1 | Shop cash desk | Cash desk, account 2801 |
| BANK1 | Business current account | Bank, account 2803 |

Products. Plans and installation go in the category **Services**, the router and the cable in **Products**:

| Code | Product | Kind | VAT | Price |
|------|---------|------|-----|------:|
| FIBRE150 | Home fibre 150 Mb, monthly | Service | 23% | 45.00 |
| FIBRE1G | Business fibre 1 Gb, monthly | Service | 23% | 89.00 |
| INSTALL | Installation | Service | 23% | 60.00 |
| ROUTER | Wi-Fi 6 router | Goods | 23% | lent, not sold |
| CABLE | Network cable, 5 m | Goods | 23% | 6.50, on the till's tiles |

- **Supplier** S001 Nordic Network Supply Ltd, 30 days.
- **Clients** C001 Riverside Dental Clinic Ltd (14 days) and C002 Mary O'Brien, a household.
- **Cashier** Ciara Doyle, a user with the role **Cashier** working at Till 1.

The till's settings, payment methods and sale menu are set as for any shop (see [Minimarket](/activities/minimarket/)).

## Buying routers

On 2 December Nordic Network delivers 10 routers at 42.00 and 20 cables at 1.80, invoice NNS-20931. PINV0, **Purchase invoice, goods**, into the shop, posts 6001 Purchases of goods 456.00 and 2401 Input VAT 104.88 against 4101 Trade creditors 560.88.

## A business on a monthly contract

**Offer and contract.** On 24 November the clinic gets an offer, QUOS0, for business fibre at 89.00 a month. They accept on 27 November with their reference RDC-NET-24. On the offer, **More › Sales contract, services** makes SCONS0, with **Start date** 1 December 2026 and **End date** 30 November 2028, a two-year term. It is posted, and its billing plan is set to every 1 month from 1 December.

![Sales contract SCONS0 to Riverside Dental Clinic: 1 Gb fibre at 89.00 a month, billed every month, 1 December 2026 to 30 November 2028](/screenshots/activities/isp/contract.png)

**Installation.** On 1 December the line is installed and invoiced once, outside the contract. INVS0, **Sales invoice, services**, posts 2201 Trade debtors 73.80 against 5002 Services rendered 60.00 and 4401 Output VAT 13.80.

**The month's invoice.** On 20 December, Contracts › **Invoice run** lists SCONS0 as due since 1 December:

![Invoice run: SCONS0, Riverside Dental Clinic Ltd, due 01/12/2026, every month, 109.47](/screenshots/activities/isp/invoice-run.png)

**Make the invoices** makes the draft INVS1 and moves the contract's next date to 1 January 2027:

![After the run: the invoice made from SCONS0, No contract is due, and the message 1 invoice made.](/screenshots/activities/isp/invoice-run-made.png)

INVS1, checked and posted, books 2201 109.47 against 5002 89.00 and 4401 20.47. The invoice run is explained step by step on the [Service](/activities/service/) page.

**Paid by bank.** The same day the clinic pays both invoices by bank transfer, RDC-TRF-1220. REC0, **Receipt**, into the Business current account, has two **Client** lines, INVS0 73.80 and INVS1 109.47. It posts 2803 Bank 183.27 against 2201 Trade debtors, and the clinic owes nothing.

## Lending a router

On 1 December the technician leaves a router at the clinic. Documents › Transfers › New, **Goods transfer, cost centre to client**, from the shop to C001, one **Item** line: the router, quantity 1.

![Goods transfer DNCC0: one Wi-Fi 6 router from Shannonside shop to Riverside Dental Clinic, no amounts](/screenshots/activities/isp/router-transfer.png)

DNCC0 books no account and sells nothing: the router is still the company's, now held by the client. Mary O'Brien gets hers the same way on 5 December, DNCC1. When a client leaves, a **Goods transfer, client to cost centre** brings the router back to the shop.

Reports › Stock and sales › **Stock**, with **Held by** set to *Clients and suppliers*, shows who holds what:

![Stock held by clients and suppliers: one router at Mary O'Brien and one at Riverside Dental Clinic, 42.00 each](/screenshots/activities/isp/stock-held-by-clients.png)

The two routers at clients are worth 42.00 each at cost. The report also counts the supplier's side of every purchase, so Nordic Network shows below zero: the 10 routers and 20 cables bought from them. With **Held by** set to *Places*, the shop shows the other 8 routers and the 20 cables.

## A household paying at the till

**The contract.** On 5 December Mary O'Brien signs up at the shop. Documents › Contracts › New, **Point-of-sale contract**, from the Shannonside shop to C002, one **Service item** line, *Home fibre 150 Mb, monthly*, at 45.00. **Start date** 5 December 2026, **End date** 4 December 2027. POSC0 is posted; it books nothing.

**The month's payment.** On 20 December Mary comes in to pay. Ciara has opened her shift with 150.00 in the drawer. On the till, the **Contracts** tab lists the shop's running point-of-sale contracts, including those written in the office. A name or contract number in the search box narrows the list:

![The till's Contracts tab: POSC0, Mary O'Brien, last paid 20/12/2026, ends 04/12/2027, 55.35, with Take payment](/screenshots/activities/isp/till-contracts.png)

**Take payment** makes this month's receipt from the contract, posts it, and opens the usual Pay screen. Ciara chooses **Cash** and types the 60.00 Mary hands over; the till shows 4.65 change:

![Pay: the contract payment, 55.35, Cash, received 60, change 4.65, Pay 55.35](/screenshots/activities/isp/till-contract-pay.png)

**Pay 55.35** finishes it, and the till confirms "Paid 55.35; change 4.65."

- RCPT0 books 2201 Trade debtors 55.35 against 5002 Services rendered 45.00 and 4401 Output VAT 10.35.
- The payment POSR0 moves it to the cash desk: 2801 Cash in hand 55.35 against 2201.
- The contract's **Last payment date** becomes 20 December 2026. The Contracts tab shows it, and so does the contract in the office, where **Linked documents** lists every month's receipt:

![POSC0 in the office: start 05/12/2026, end 04/12/2027, last payment date 12/20/2026, Linked documents Point-of-sale receipt RCPT0](/screenshots/activities/isp/pos-contract.png)

At closing Ciara counts 205.35, the 150.00 she started with plus Mary's 55.35, and closes the shift with no difference (the cash-up is shown on the [Minimarket](/activities/minimarket/) page).

## Where things are now

| | |
|-|-|
| 2201 Trade debtors | 0: the clinic paid by bank, Mary at the till |
| 4101 Trade creditors | 560.88 owed to Nordic Network Supply |
| 2803 Bank | 183.27 in from the clinic |
| 2801 Cash in hand | 55.35 in from Mary |
| Routers | 8 at the shop, 1 at the clinic, 1 at Mary's |
| SCONS0 | Next invoice due 1 January 2027 |
| POSC0 | Last paid 20 December 2026 |

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. Each person uses their own Claude connection, so the cashier works with her till's rights. For example:

- *"Sign Mary O'Brien up for home fibre 150 from today for a year, and lend her a router."* (`save_draft_document` with a point-of-sale contract and a goods transfer to the client, `post_document`)
- Ciara: *"Mary O'Brien is here to pay her internet."* (`pos_contracts` to find the contract, `bill_pos_contract`, then `pay_pos_bills` with the method)
- *"Bill this month's contracts."* (`contract_billing` with due, `run_contract_billing` with action run)
- *"Which clients have our routers?"* (the Stock report with Held by: Clients and suppliers)
:::
