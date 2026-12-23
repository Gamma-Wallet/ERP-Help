---
title: Fiskalizimi
description: Report every bill and invoice to the Albanian tax authority through easyPos, see what was sent in the fiscal register, and bring in the invoices your suppliers issued to you.
sidebar:
  order: 1
---

In Albania every bill and invoice must be reported to the tax authority, and the printed bill must carry the codes and QR code the tax system returns. Gamma ERP does this through **easyPos**, a fiscal service. easyPos signs every bill, sends it to the tax system and returns its codes. Each company has its own contract with easyPos and its own device token. Gamma holds none of them.

**Where:** Currencies and payments › Fiskalizimi. It has three tabs: **Settings**, **Fiscal register** and **Supplier invoices**. **Who:** administrators only.

:::note[Albania only]
The menu item exists only for companies made with the Albanian pack, and the screen refuses a company whose country is not Albania. Before you start:

- the company's **NIPT** is set in the company properties;
- the company currency is **ALL (Lek)**.
:::

The screenshots come from **Market Drini**, a demo minimarket made with the Albanian pack. It has no easyPos token, because easyPos publishes no test credentials. So the register and the supplier invoices are still empty, and this page shows the setup, not live bills.

## What the Albanian pack gives you

- VAT groups **20%**, **10%**, **6%** and **0%**.
- Company currency **ALL**.
- The chart of accounts in Albanian (account names are not translated).
- These document types are already marked as fiscalised: sales invoices and credit notes for goods and services, the point-of-sale receipt and the point-of-sale reversal.

## Set the connection

1. Ask easyPos (ESDP, support@easypos.al) for the **device token**. For a test, ask for a development token.
2. Open Currencies and payments › Fiskalizimi, tab **Settings**.
3. Choose the **Server**: **Development** for a test token, **Production** for real bills.
4. Paste the **Token**. It is tested against easyPos before it is saved, then never shown again. The screen shows only its fingerprint.
5. Keep **Integration name** as "Gamma ERP" (it is sent with every call).
6. Choose the **Operator**: the operator code every bill goes out with, one for the whole company. Press **Load from easyPos** to fill the list once the token works.
7. Tick **E-invoicing** if a buyer with a NIPT who pays by bank must get an e-invoice.
8. Tick **easyPos reports the opening cash by itself** only if your easyPos device already does it. Otherwise the ERP reports the opening cash when the first shift of the day opens.

![The Fiskalizimi Settings tab: no easyPos connection yet, Server Development, an empty Token, Integration name "Gamma ERP", Operator, E-invoicing and the VAT groups](/screenshots/countries/albania/fiskalizimi-connection.png)

## Map your codes to easyPos

easyPos has its own codes. Further down the Settings tab, give each of your rows its easyPos code:

| Section | What you choose | Market Drini |
|---|---|---|
| **VAT groups** | The easyPos VAT code of each VAT group: A 0% (outside VAT), B 20%, C exempt, D 10%, E 6%, J export | 20% → B, 10% → D, 6% → E, 0% → C |
| **Payment methods** | The easyPos payment type of each method, and of "A bill not paid yet". CASH, BANKNOTE, CARD, CHECK, SVOUCHER, COMPANY and ORDER make a cash bill; any other type makes a non-cash bill | Cash → CASH, Bank transfer (QR) → ACCOUNT, Credit card → CARD, Unpaid → ACCOUNT, not paid yet → ACCOUNT |
| **Units** | The easyPos unit code of each unit, and a code for any other unit | Piece → XPP, kg → KGM |

![VAT groups, payment methods and units with their easyPos codes](/screenshots/countries/albania/fiskalizimi-codes.png)

Then fill:

- **Bank account on the bill**: IBAN, holder, bank, SWIFT, country and currency, printed on a bill paid by bank transfer (ACCOUNT).
- **Documents that are fiscalised**: the document types reported when they are posted. The pack's ticks are usually enough. When two types have the same name, each shows in grey the type it sits under and its code.
- **Cash deposit / withdraw**: the document types that report cash put into or taken out of the till.
- **Supplier invoices**: what an invoice from the tax system becomes. Choose the purchase and credit-note document types, the warehouse or cost centre, and the type and category of a new supplier.

![The bank account printed on the bill, and the list of document types that are fiscalised; types with the same name show the type they sit under and their code in grey](/screenshots/countries/albania/fiskalizimi-documents.png)

Press **Test and save**. Nothing is saved unless easyPos accepts the token. **Switch off…** stops the reporting later and keeps the register.

## What happens on a normal day

You do nothing extra. Every posted document of a fiscalised type is reported once, after it is posted, whatever the payment method, bank included.

- **At the till** the bill is made only when the cashier presses **Pay** or **Issue the bill**, so it carries the payment method chosen. Where the point of sale splits bills, **Split by items** makes a separate bill and fiscal receipt for each guest, with their own method. A bill paid in shares or parts is issued with the method of the first part. The later parts are payments on it, by any method. After every bill the till shows the fiscal QR code and the NIVF. **Print receipt** prints the 80 mm receipt with the fiscal number, NIVF, NSLF, the NIVFSH of an e-invoice, and the QR code of the verification link.
- **A sales invoice** prints on A4 with the same fiscal block at the end.
- **Hotel check-out** works like the till: the stay's bill is made when the cashier pays or issues it.
- **Event seats** are billed when they are booked, because the bill is what holds the seats.
- **A buyer with a NIPT** is sent as the buyer. If they pay by a non-cash method and E-invoicing is on, the bill goes as an e-invoice.
- **The opening cash** is reported when the first shift of the Albanian day opens, unless easyPos does it by itself.

:::caution[If easyPos does not answer]
Nothing is blocked. The bill stays posted and shows **Not fiscalised**, with **Send again**, at the till and in the register. Nothing is sent again by itself: a person presses **Send again**. It resends the same bill, so it never makes a second fiscal bill. A document sent but not confirmed prints *Not fiscalised*.
:::

### Posted, never sent

If the server stops between posting and sending (a restart, an update), the bill is posted with no receipt at all. The **Fiscal register** then shows a card **Posted, never sent** above its filters. It lists such documents posted more than two minutes ago, with **Send**. **Send** reports the document as its posting would have, so it can never make a second fiscal bill. Nothing is sent by itself.

## Correct a fiscalised bill

A fiscalised bill is never edited. Reverse it from its document: **More › Reverse…** (see [Reversals](/general/documents/reversals/)):

- reversing the **whole** bill sends a **cancellation** to easyPos, and the original shows *Cancelled* in the register;
- reversing **part** of it sends a **correction** with negative quantities, and the original shows *Corrected*.

If the original bill was never confirmed by easyPos, the reversal is not sent.

## The fiscal register

Tab **Fiscal register** lists every call made to easyPos: bills, cancellations, corrections, opening cash, deposits, withdrawals and supplier invoices brought in. Filter by period, **Status** (Fiscalised, Not fiscalised, Refused, Cancelled, Corrected) and **Kind**.

- A row that is not confirmed has **Send again**.
- A confirmed row opens the easyPos A4 PDF (the e-invoice PDF for an e-invoice) or its 80 mm receipt image.

![The Fiscal register tab with the From, To, Status and Kind filters and the columns Sent, Document, Kind, Status, Fiscal number, NIVF and Amount. Nothing in this period yet](/screenshots/countries/albania/fiskalizimi-register.png)

## Supplier invoices from the tax system

The invoices other businesses issued to your company are held by the tax system. Bring them in instead of typing them:

1. Tab **Supplier invoices**: choose the period and press **Fetch from the tax system**. An invoice already brought in shows its ERP document.
2. **Open** an invoice to see its lines. The supplier is found by NIPT. An unknown supplier is created from the invoice (NIPT, address, city), with the type and category from the Settings tab.
3. Pair every line with one of your products. The pairing is remembered for that supplier's item, so their next invoice comes already paired.
4. Press **Make a draft**. It becomes a **draft** purchase document, or a supplier credit note. It is never posted by itself: check it in the documents and post it.

![The Supplier invoices tab with the period and the Fetch from the tax system button](/screenshots/countries/albania/fiskalizimi-supplier-invoices.png)

## Through Claude

An administrator can do all of this through Claude with the MCP tools `fiskalizimi`, `save_fiskalizimi`, `switch_off_fiskalizimi`, `fiskalizimi_operators`, `fiskalizimi_taxpayers`, `fiscal_register`, `fiscal_send_again`, `fiscal_not_sent`, `fiscal_send_not_sent`, `supplier_invoices` and `make_supplier_invoice_draft`. Claude accepts the token only after your explicit yes, and never gives it back.

## If it is refused

- The company's country is not Albania, or the company has no NIPT: set the NIPT in the company properties first.
- The company currency is not ALL.
- easyPos refused the token: nothing was saved. Check the server (Development or Production) matches the token.
- A bill shows **Refused** in the register: easyPos's own reason is shown. Fix the cause (usually a missing code in the mapping) and press **Send again**.

## Related

- [Reversals](/general/documents/reversals/)
- [Payment methods](/general/money/payment-methods/)
- [Minimarket](/activities/minimarket/)
