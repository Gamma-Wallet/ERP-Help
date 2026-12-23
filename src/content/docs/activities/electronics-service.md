---
title: Electronics repair (repair board, refused offers, diagnosis fees)
description: A phone and TV repair counter that books devices in by serial number or IMEI, replaces a phone screen and bills it, and when a customer refuses a TV repair offer charges only the diagnosis. Worked on the demo company FixPoint Electronics.
sidebar:
  order: 9
---

FixPoint Electronics repairs phones, laptops and televisions at a counter in Waterford. Its jobs run on the same **repair board** as the [Car service](/activities/car-service/): book the device in, offer parts and labour, bill what the customer accepts. Not every customer says yes, though. When a repair costs more than the device is worth to them, FixPoint charges only for finding the fault. Every figure on this page is what the demo company posted.

## What the activity sets up

A company made with the activity **Electronics repair service** gets the same as the car service: the **Repair shop** place type, the **Repair intake** and **Repair offer**, the **Repair board** and **Repair stages**, and the role **Technician**. The intake's *Serial number or plate* field takes a device's serial number or a phone's IMEI. The repair counter's **Diagnosis service** (Point-of-sale settings) is the service **Bill the diagnosis** charges when a customer refuses the offer. A company made before 21 December gets it from System settings › Configuration updates.

## Getting ready

| Code | Name | Type |
|------|------|------|
| REP1 | Repair counter | Repair shop, 21 Michael Street |
| CASH1 | Counter cash desk | Cash desk, account 2801 |
| BANK1 | Business current account | Bank, account 2803 |

| Code | Product | Kind | VAT | Price |
|------|---------|------|-----|------:|
| SCR13 | iPhone 13 screen assembly | Goods | 23% | 129.00 |
| BATS21 | Samsung Galaxy S21 battery | Goods | 23% | 59.00 |
| TVBRD | TV main board, HDMI | Goods | 23% | 149.00 |
| LAB | Repair labour, per hour | Service | 13.5% | 55.00 |
| DIAG | Diagnosis | Service | 13.5% | 25.00 |

- **Supplier** S001 Emerald Mobile Parts Ltd, 30 days.
- **Clients** C001 Aoife Walsh and C002 Patrick Nolan, private customers with their phone numbers.
- **Staff** E001 Ronan Kelly, the technician (the board's Technician list is the staff register). He also has a user with the role Technician.

## Parts into the counter

On 15 December Emerald Mobile Parts delivers 3 iPhone 13 screens at 72.00, 4 Galaxy S21 batteries at 24.00 and a TV main board at 88.00, invoice EMP-9921. PINV0, into the Repair counter, posts 6001 Purchases of goods 400.00 and 2401 Input VAT 92.00 against 4101 Trade creditors 492.00.

## A phone screen, repaired and paid

On 16 December Aoife Walsh brings in her iPhone 13 with a cracked screen. On the **Repair board**, find her by name or phone, choose **Ronan Kelly** and press **New job**. The intake RIN0 takes *Phone*, *Apple iPhone 13, 128 GB*, the IMEI *356789104523117*, the case she left, the fault and 17 December as the day she comes back.

**Make the offer** opens ROF0: the screen at 129.00 and half an hour of labour at 55.00. That's 156.50, VAT 33.38 (29.67 on the screen, 3.71 on the labour), 189.88. Aoife says yes: **Accepted**, then the offer is posted, and **Make the bill** appears on the card.

On 17 December **Make the bill** copies the offer into INVS0. Posted, it books 2201 Trade debtors 189.88 against 5001 Sales of goods 129.00, 5002 Services rendered 27.50 and 4401 Output VAT 33.38, and the screen leaves the counter's stock.

Aoife pays cash when she collects. Documents › Cash desk › New, **Receipt**, from Aoife into the Counter cash desk, one **Client** line for INVS0. REC0 posts 2801 Cash in hand 189.88 against 2201. Her card moves to **Ready**, then **Collected**.

## A TV repair the customer refuses

**Booked in.** On 17 December Patrick Nolan brings in his television: no picture on any HDMI input, but the sound works.

![Repair intake RIN1: Television, Samsung 55-inch QLED 2021, serial 0B4X3HNM700512, remote control left, no picture on any HDMI input, back on 19 December](/screenshots/activities/electronics-service/intake.png)

**The offer.** Ronan finds the main board has failed. ROF1 offers a new board at 149.00 and an hour and a half of labour:

![Repair offer ROF1 to Patrick Nolan: TV main board 149.00 at 23% and 1.5 hours of labour at 55 at 13.5%: 231.50, VAT 45.41, 276.91](/screenshots/activities/electronics-service/offer.png)

On the board the two jobs now stand side by side: Patrick's offer waits for his answer, Aoife's is accepted and ready to bill:

![The repair board: Patrick Nolan's television in Offer given with Accepted and Refused; Aoife Walsh's phone in Accepted with Make the bill](/screenshots/activities/electronics-service/board.png)

**Refused.** At 276.91 Patrick would rather buy a new television. **Refused** on the card records his answer, and the card moves to **Refused**, a final stage. The offer is never posted and never billed: it books nothing, and the TV board stays in stock. The draft offer remains linked to the intake, so the job's history shows what was offered.

**The diagnosis fee.** Finding the fault took time, and FixPoint charges 25.00 for it. On 19 December, when Patrick collects the television, Ronan presses **Bill the diagnosis** on the refused card. It makes a draft **Sales invoice, services** to Patrick, made from the offer, with one line: the repair counter's diagnosis service (Point-of-sale settings › **Diagnosis service**). The price comes from the product. He checks it and posts it.

![Sales invoice INVS1 to Patrick Nolan: Diagnosis 25.00, VAT 13.5% 3.38, total 28.38](/screenshots/activities/electronics-service/diagnosis-bill.png)

INVS1 posts 2201 28.38 against 5002 Services rendered 25.00 and 4401 Output VAT 3.38. He pays cash: REC1, 2801 Cash in hand 28.38 against 2201.

## Where things are now

| | |
|-|-|
| Repair counter stock | 2 iPhone 13 screens, 4 Galaxy S21 batteries, 1 TV main board: 328.00 at cost |
| 2201 Trade debtors | 0: both customers paid |
| 2801 Cash in hand | 189.88 + 28.38 = 218.26 in |
| 4101 Trade creditors | 492.00 owed to Emerald Mobile Parts |

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Book in Patrick Nolan's Samsung TV, serial 0B4X3HNM700512, no picture on HDMI, for Ronan."* (`repair` with action new, `save_draft_document` for the intake)
- *"Offer him the main board and an hour and a half."* (`repair` with action offer, `save_draft_document`)
- *"He refused. Bill him the diagnosis and record that he paid cash."* (`repair` with action decide, `repair_bill_diagnosis`, `post_document`, `save_draft_document` with a receipt)
:::
