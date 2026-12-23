---
title: Computer shop (assembly and repairs)
description: A computer shop that buys components, assembles PCs from a recipe, sells at the till and on invoice, and repairs customers' machines, worked on the demo company ByteBuild Computers.
sidebar:
  order: 1
---

ByteBuild Computers is a shop in Dublin. It buys components from a distributor, **assembles** its own office PCs, sells them **at the counter** and **on invoice** to businesses, and **repairs** customers' laptops. Every figure on this page is what the demo company posted.

## What the activity sets up

A company made with the activity **Computer shop (assembly and repairs)** gets, on top of the [General](/general/documents/life-cycle/) setup:

| What | Used for |
|------|----------|
| Place types **Warehouse**, **Shop** with **Till**, **Repair shop**, **Production point**, **Cash desk**, **Bank** | Where stock, money and work are |
| Documents for purchases, sales, transfers, **Production**, point-of-sale bills and money, **Repair intake** and **Repair offer** | The work below |
| Screens **Point of sale**, **Repair board**, **Orders to produce**, **Recipes**, **Serial numbers** | The day-to-day screens |
| Roles **Cashier** and **Technician** | Staff at the till and at the repair desk |
| Service **Diagnosis**, the repair point's **Diagnosis service** in Point-of-sale settings | **Bill the diagnosis** on a refused card: a draft invoice for finding the fault |

## Getting ready

ByteBuild's places, made in Company › Cost centres (see [Cost centres](/general/registers/cost-centres/)):

| Code | Name | Type | Why |
|------|------|------|-----|
| WH1 | Back store | Warehouse | Components arrive here; PCs are assembled here |
| SHOP1 | ByteBuild shop | Shop | Sells from its own stock |
| TILL1 | Counter till | Till, under the shop | Where the cashier rings up sales |
| REP1 | Repair desk | Repair shop | Takes in machines for repair |
| CASH1 | Shop cash desk | Cash desk, account 2801 | The till's cash goes here |
| BANK1 | Business current account | Bank, account 2803 | Card and bank payments |

On the shop's **Point of sale** tab, the **Cash desk** is set to *Shop cash desk*. Without it the till refuses to take money.

![The Point of sale tab of ByteBuild shop with its bill type, cash desk, walk-in client and Cash by default](/screenshots/general/registers/point-of-sale-tab.png)

Registers (see [Products and services](/general/registers/products/) and [Clients and suppliers](/general/registers/partners/)):

- **Supplier** S001 Celtic Components Ltd. **Clients** C001 Brightside Accountants Ltd (30 days) and C002 Sean Murphy, a private customer with a phone number.
- **Components** (type Goods, unit Piece, VAT 23%): CPU01 Processor, MB01 Motherboard, RAM16 Memory 16 GB, SSD1T SSD 1 TB, CASE1 Case with power supply.
- **Finished product** PC01 ByteBuild Office PC, with a **barcode** (the Goods type's *Barcode* property) so the till can scan it.
- **Services** SV-ASM PC assembly and testing, SV-REP Repair labour, per hour.
- **Sale prices**: PC01 899, SSD1T 119, RAM16 89, CPU01 229, SV-REP 45 an hour (all before VAT).
- A user **Niamh Walsh**, role Cashier, whose only place is *Counter till*.

## Buy the components

A purchase invoice from Celtic Components into the back store (Documents › Purchases, see [Documents](/general/documents/life-cycle/)):

| Product | Quantity | Price | Net |
|---------|---------:|------:|----:|
| Processor | 10 | 145.00 | 1,450.00 |
| Motherboard | 10 | 120.00 | 1,200.00 |
| Memory 16 GB | 20 | 55.00 | 1,100.00 |
| SSD 1 TB | 15 | 70.00 | 1,050.00 |
| Case with power supply | 10 | 65.00 | 650.00 |
| **Total** | | | **5,450.00 + VAT 1,253.50 = 6,703.50** |

PINV0 posts 6001 Purchases of goods 5,450.00 and 2401 Input VAT 1,253.50 to the debit, 4101 Trade creditors 6,703.50 to the credit. The components enter the back store's stock at their prices.

## Assemble PCs

### The recipe

Stock and production › Recipes says what one PC is made of: one processor, one motherboard, **two** memory modules, one SSD and one case. See [Production and recipes](/general/stock/production-and-recipes/).

![The recipe of the ByteBuild Office PC](/screenshots/general/stock/recipe.png)

### Produce

Stock and production › Orders to produce, tab **Produce**:

1. Choose the **Product** (ByteBuild Office PC), its **Unit** (Piece), the **Quantity** and **Made at** (Back store). The unit is filled in with the product's first unit; change it if you produce in another.
2. Press **Work out ingredients**. Each ingredient shows what leaves stock and what the place holds; a row is marked **short** when the place holds less.
3. Press **Produce**.

Here, 6 PCs would need 6 SSDs and the back store holds 5, so the SSD row is short:

![Work out ingredients for 6 PCs: the SSD is short](/screenshots/general/stock/produce.png)

ByteBuild produced **4 PCs** at the back store, delivered to the shop (PRD0, 3 December). The production takes the components out and puts each PC in at what its components cost: 145 + 120 + 2 × 55 + 70 + 65 = **510.00** a PC, 2,040.00 for four. A production is final: it is never reversed. To take a PC apart, use the **Disassemble** tab.

![The posted production PRD0: five raw-material lines and the produced PCs](/screenshots/activities/computer-shop/production-doc.png)

## Sell at the counter

Niamh signs in, chooses *Counter till*, and opens Point of sale › Open the point of sale. The header shows **ByteBuild shop · Counter till**: she sells from the shop's stock, and the money goes to the shop's cash desk.

1. **Open the shift**: Shift › Open, with the cash in the drawer (100.00). The till refuses to take money without an open shift.
2. **Scan** the PC and an SSD: each scan adds the product at its price.
3. Press **Pay**. The pay screen shows the new bill: 899 + 119 = 1,018.00, plus VAT 234.14 = **1,252.14**.
4. Choose **Cash**, press **Exact**, then **Pay 1,252.14**.

![The pay screen at the counter till: the new bill of 1,252.14, Cash chosen](/screenshots/activities/computer-shop/till-pay.png)

Only now is the bill issued. Two documents are posted:

| Document | Debit | Credit |
|----------|-------|--------|
| RCPT1, the bill to the General client | 2201 Trade debtors 1,252.14 | 5001 Sales of goods 1,018.00, 4401 Output VAT 234.14 |
| POSR0, the payment | 2801 Cash in hand 1,252.14 | 2201 Trade debtors 1,252.14 |

At the end of the day, Shift › Close with the cash counted.

## Sell on invoice

Brightside Accountants buys two PCs on 30 days. Documents › Sales › New, type *Sales invoice, goods*, from the shop to C001, 2 × PC01 at 899.00. INV0 posts 2201 Trade debtors 2,211.54 against 5001 Sales of goods 1,798.00 and 4401 Output VAT 413.54. The client's open items show it until it is paid (see [Payments and open invoices](/general/documents/payments-and-open-invoices/)).

## Keep the shop stocked

Components sold over the counter or used in repairs must be where they are sold from. A **goods transfer note** (Documents › Transfers) moves them: ByteBuild moved 4 SSDs from the back store to the shop (DN0) and 2 to the repair desk (DN1). A transfer posts nothing: the stock stays the company's.

:::caution[Selling what a place does not hold]
The ERP lets a place go below zero, so a sale is never blocked at the counter. The Stock report then shows a negative quantity for that place. Move the stock there with a transfer to put it right.
:::

## Repair a customer's laptop

The repair desk works on the **Repair board** (Repairs › Repair board).

### 1. Take the laptop in

Sean Murphy brings in a slow laptop. At the top of the board: find the client by name or phone, or type a new one, and press **New job**. A **Repair intake** (RIN0) is made, a draft that books nothing. Open it and fill in what was left: *Laptop*, *Lenovo ThinkPad T14*, serial *PF3K9ZQ1*, the charger, the fault and the day he comes back (22 December).

![The repair intake RIN0 with the laptop's details](/screenshots/activities/computer-shop/repair-intake.png)

### 2. Make the offer

On the card, press **Make the offer**. A **Repair offer** (ROF0) opens: add the parts and the time.

| Line | Kind | Quantity | Price | Net |
|------|------|---------:|------:|----:|
| SSD 1 TB | Item | 1 | 119.00 | 119.00 |
| Repair labour | Service item | 1.5 | 45.00 | 67.50 |
| **Total** | | | | **186.50 + VAT 42.90 = 229.40** |

The card moves to **Offer given** and waits for the client's answer:

![The repair board: Brightside's job with its offer ROF1 accepted and the button Post the offer](/screenshots/activities/computer-shop/repair-board-offer.png)

### 3. The client accepts

Press **Accepted** on the card. The card now shows **Post the offer**: press it. Posting an offer books nothing, but the bill is made only from a posted offer, so **Make the bill** appears only after it.

![The same card after Post the offer: Make the bill](/screenshots/activities/computer-shop/repair-board-posted.png)

### 4. Bill and collect

When Sean collects the laptop, press **Make the bill**. A draft **Sales invoice, services** (INVS0) is copied from the offer, with the same lines. Post it: the SSD leaves the repair desk's stock, and the client owes 229.40.

| Account | Debit | Credit |
|---------|------:|-------:|
| 2201 Trade debtors | 229.40 | |
| 5001 Sales of goods (the SSD) | | 119.00 |
| 5002 Services rendered (the labour) | | 67.50 |
| 4401 Output VAT | | 42.90 |

![The repair bill INVS0, posted](/screenshots/activities/computer-shop/repair-bill.png)

Making the bill moved the card to **Collected** by itself. Take the payment with a receipt in the Cash desk or Bank documents. A job in a final stage leaves the board after 30 days.

![The repair board with the job billed](/screenshots/activities/computer-shop/repair-board-billed.png)

## Where the stock is now

Reports › Stock, after everything above:

![The Stock report of ByteBuild Computers by place](/screenshots/activities/computer-shop/stock.png)

| Place | Product | Quantity | Value |
|-------|---------|---------:|------:|
| Back store | Processor, Motherboard, Case | 6 each | 870.00, 720.00, 390.00 |
| Back store | Memory 16 GB | 12 | 660.00 |
| Back store | SSD 1 TB | 5 | 350.00 |
| ByteBuild shop | ByteBuild Office PC | 1 | 510.00 |
| ByteBuild shop | SSD 1 TB | 3 | 210.00 |
| Repair desk | SSD 1 TB | 1 | 70.00 |

Four PCs were made: one sold at the till, two on invoice, one left in the shop.

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Book Celtic Components' invoice CC-88412 into the back store: 10 processors at 145, 10 motherboards at 120, 20 memory at 55, 15 SSDs at 70, 10 cases at 65."* (`save_draft_document`, `post_document`)
- *"The office PC is one processor, one motherboard, two memory, one SSD and one case: save that as its recipe."* (`save_configuration_row` on product recipes)
- *"How many office PCs can we build in the back store? Then build 4 and put them in the shop."* (`calculate_production`, then `produce`)
- *"Open the counter till's shift with 100 in the drawer"*, and at night *"close it, I counted 1,352.14"* (`pos_shift`)
- *"Invoice Brightside two office PCs."* (`save_draft_document`, `post_document`)
- *"New repair for Sean Murphy: Lenovo ThinkPad T14, slow, disk errors, back on the 22nd. Offer an SSD and an hour and a half of labour."* (`repair` new and offer, `save_draft_document`)
- *"Sean accepted: post the offer and make the bill."* (`repair` decide, `post_document`, `repair` bill)
- *"What does each place hold?"* (`stock`)

The basket at the till is rung up on the till screen itself. Claude can open and close the shift and pay a till's open bills (`pay_pos_bills`).
:::
