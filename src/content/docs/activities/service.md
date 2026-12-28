---
title: Service (offers, contracts, monthly invoice run, wages and rent)
description: An office cleaning company that offers a monthly service, turns the accepted offer into a one-year contract, bills it every month with the invoice run, buys supplies and subcontracted work, pays wages and rent from the bank and collects the client's payment. Worked on the demo company Brightway Office Cleaning.
sidebar:
  order: 6
---

Brightway Office Cleaning cleans offices for businesses around Limerick. It sells work, not goods: a client accepts an **offer**, the offer becomes a **contract**, and the contract is invoiced every month without anyone retyping it. Its costs are cleaning supplies, a window cleaner it subcontracts, two cleaners' wages and the rent of its office. Every figure on this page is what the demo company posted.

## What the activity sets up

A company made with the activity **Service** gets:

| What | Used for |
|------|----------|
| **Sales offers, services** and **sales contracts, services** | Proposing work and agreeing it for a period |
| The **Contracts** menu: **Invoice run** and **Renewals** | Billing contracts by their plan, renewing them when they end |
| Sales and purchase invoices for services and for goods | Billing clients, booking suppliers |
| Receipts and payments, **wage payments** and **rent payments** | Money in and out of the cash desk and the bank |

The activities ISP, car service, electronics service, hospitality, beauty and accommodation all start from this one and add their own documents.

## Getting ready

| Code | Name | Type |
|------|------|------|
| CASH1 | Office cash desk | Cash desk, account 2801 |
| BANK1 | Business current account | Bank, account 2803 |

Products in categories **Cleaning** and **Supplies**. Services go in the category **Services** and goods in **Products**, which the lines take items from:

| Code | Product | Kind | VAT | Price |
|------|---------|------|-----|------:|
| OFFICE | Office cleaning, monthly | Service | 13.5% | 1,200.00 |
| WINDOWS | Window cleaning, per visit | Service | 13.5% | 180.00 |
| DETERGENT | Floor detergent, 5 L | Goods | 23% | |
| BAGS | Bin bags, roll of 50 | Goods | 23% | |

- **Client** C001 Shannon Tech Park Ltd, 30 days.
- **Suppliers** S001 ProClean Supplies Ltd, S002 ClearView Windows Ltd and S003 Limerick Business Centre Ltd, the landlord.
- **Staff** E001 Aoife Kelly and E002 Tomás Ryan.

## The offer

On 20 November Shannon Tech Park asks for a price. Documents › Offers › New, **Sales offer, services**, to C001: one line of the kind **Service item**, *Office cleaning, monthly*, quantity 1 month. The price, 1,200.00, comes in from the product.

![Sales offer QUOS0 to Shannon Tech Park: office cleaning, monthly, 1,200 plus VAT 13.5%](/screenshots/activities/service/offer.png)

**Post** makes the offer final. It books nothing.

## The contract

The client accepts on 25 November and sends its own reference, STP-CLN-2026. On QUOS0, **More › Sales contract, services** makes a draft with the offer's line. The owner enters their number, **Start date** 1 December 2026 and **End date** 30 November 2027, and posts it. A contract books nothing either: it is the agreement the invoices are made from.

Once the contract is saved, its **billing plan** shows: **Every (months)** 1 and **Next date** 1 December 2026, then **Save the billing plan**.

![Sales contract SCONS0: their number STP-CLN-2026, billed every month, start 1 December 2026, end 30 November 2027](/screenshots/activities/service/contract.png)

The screenshot was taken after the first invoice, so the next date already reads 1 January 2027.

## Billing every month: the invoice run

On 20 December the owner opens Contracts › **Invoice run**. It lists every contract whose next date falls on or before **Due up to**. SCONS0 is due since 1 December:

![Invoice run: SCONS0, Shannon Tech Park Ltd, next date 01/12/2026, every 1 month, total 1,362.00](/screenshots/activities/service/invoice-run.png)

**Make the invoices** makes one draft invoice per due contract, and moves each contract's next date on by its months in the same step, so a period is never billed twice. The list is then empty:

![After the run: the invoice made from SCONS0, No contract is due, and the message 1 invoice made.](/screenshots/activities/service/invoice-run-made.png)

The invoices are **drafts**: the owner checks INVS0 and posts it under Documents › Sales. It posts 2201 Trade debtors 1,362.00 against 5002 Services rendered 1,200.00 and 4401 Output VAT 162.00, due 19 January (30 days).

![Sales invoice INVS0 to Shannon Tech Park: office cleaning, 1,200.00 plus VAT 162.00, total 1,362.00](/screenshots/activities/service/invoice.png)

Next month the run finds SCONS0 again on 1 January, and so on until the end date. When the contract ends, it is renewed from Contracts › **Renewals**.

## Buying supplies and subcontracted work

- **Supplies.** On 2 December ProClean delivers 10 floor detergents at 14.00 and 20 rolls of bin bags at 3.50, invoice PCS-7781. PINV0, **Purchase invoice, goods**, posts 6001 Purchases of goods 210.00 and 2401 Input VAT 48.30 against 4101 Trade creditors 258.30.
- **A subcontractor.** On 12 December ClearView cleans the windows at the tech park for 120.00, invoice CVW-0412. PINVS0, **Purchase invoice, services**, posts 7205 Professional fees 120.00 and 2401 Input VAT 16.20 against 4101 Trade creditors 136.20.

## Wages and rent from the bank

**Wages.** On 19 December, Documents › Bank › New, **Wage payment**, from the Business current account to the staff member, one **Bank account** line with the amount, VAT 0% / exempt. PAYW0 pays Aoife Kelly 2,100.00 and PAYW1 pays Tomás Ryan 1,950.00. Each posts 4203 Wages payable against 2803 Bank.

![Wage payment PAYW0 to Aoife Kelly: 2,100.00 from the Business current account](/screenshots/activities/service/wage-payment.png)

A wage payment pays wages already owed: it clears 4203. The wage cost itself, with its taxes, is booked by the month's [payslips](/general/payroll/payslips/).

**Rent.** On 1 December, **Rent payment** PAYR0 to the landlord S003, "Rent December", 950.00, posts 7101 Rent against 2803 Bank.

## The client pays

On 20 December Shannon Tech Park pays the December invoice into the bank. Documents › Bank › New, **Receipt**, from C001 into the Business current account, one **Client** line for invoice INVS0, 1,362.00. REC0 posts 2803 Bank against 2201 Trade debtors, and INVS0 is no longer open.

## Where things are now

| | |
|-|-|
| 2201 Trade debtors | 0: the December invoice is paid |
| 4101 Trade creditors | 258.30 owed to ProClean Supplies, 136.20 to ClearView Windows |
| 2803 Bank | 1,362.00 in; 2,100.00 + 1,950.00 wages and 950.00 rent out |
| SCONS0 | Next invoice due 1 January 2027 |

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Offer Shannon Tech Park monthly office cleaning at 1,200."* (`save_draft_document` with a sales offer, services)
- *"They accepted: make the contract from QUOS0, their number STP-CLN-2026, from 1 December 2026 to 30 November 2027, billed every month from 1 December."* (`make_next_document`, `save_draft_document`, `post_document`, `run_contract_billing` with action plan)
- *"Which contracts are due for billing?"* and *"Make the invoices."* (`contract_billing` with due, `run_contract_billing` with action run)
- *"Pay Aoife Kelly's wages of 2,100 from the bank."* (`save_draft_document` with a wage payment)
- *"Shannon Tech Park paid INVS0 into the bank."* (`open_items`, `save_draft_document` with a receipt)
:::
