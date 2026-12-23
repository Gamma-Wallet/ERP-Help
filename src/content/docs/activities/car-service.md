---
title: Car service (repair board, offers, parts and labour)
description: A garage that books cars in on the repair board with their registration and fault, offers parts and labour, bills the accepted offer, takes a card payment from a private customer and gives a courier company 30 days. Worked on the demo company Nore Valley Motors.
sidebar:
  order: 8
---

Nore Valley Motors services and repairs cars and vans in Kilkenny. Every job starts on the **repair board**: the car is booked in with its registration and fault, the customer gets an offer for parts and labour, and the accepted offer becomes the bill. Parts come out of the workshop's stock. Every figure on this page is what the demo company posted.

## What the activity sets up

A company made with the activity **Car service (garage)** gets everything of [Service](/activities/service/), and the repair point of sale:

| What | Used for |
|------|----------|
| Place type **Repair shop** | The workshop: it holds the parts and takes the jobs |
| **Repair intake** with *Item*, *Brand and model*, *Serial number or plate*, *Accessories left*, *Defect described*, *Come back on* | Booking a car in |
| **Repair offer**, made from the intake | Parts and labour for the customer to accept |
| Screens **Repair board** and **Repair stages**; role **Technician** | The day-to-day work |
| Service **Diagnosis**, the repair point's **Diagnosis service** in Point-of-sale settings | **Bill the diagnosis** on a refused card: a draft invoice for finding the fault |
| Stages **Received**, **Offer given**, **Accepted**, **Ready**, **Collected**, **Refused** | Where each job is (Repairs › Repair stages can rename them or add more). The card moves by itself: to **Offer given** when the offer is made, to **Accepted** or **Refused** with the client's answer, and to **Collected** when the bill is made. **Ready** is set by hand |

## Getting ready

| Code | Name | Type |
|------|------|------|
| REP1 | Workshop | Repair shop, Unit 3, Hebron Road |
| CASH1 | Workshop cash desk | Cash desk, account 2801 |
| BANK1 | Business current account | Bank, account 2803 |

Parts are goods at 23% VAT. Labour, the repair of a vehicle, is at 13.5% in Ireland, as the pack's VAT groups name it:

| Code | Product | Kind | VAT | Price |
|------|---------|------|-----|------:|
| OIL5L | Engine oil 5W-30, 5 L | Goods | 23% | 42.00 |
| OILF | Oil filter | Goods | 23% | 14.00 |
| PADSF | Brake pads, front set | Goods | 23% | 68.00 |
| WIPER | Wiper blades, pair | Goods | 23% | 24.00 |
| LAB | Mechanic labour, per hour | Service | 13.5% | 65.00 |

- **Supplier** S001 Midland Motor Factors Ltd, 30 days.
- **Clients** C001 Declan Byrne, a private customer with his phone number, and C002 Kilkenny Courier Services Ltd, 30 days.
- **Staff** E001 Eoin Brennan, the mechanic. The board's **Technician** list is the staff register, not the users. Eoin also has a user with the role Technician, so he can open the board himself.

## Parts into the workshop

On 14 December Midland Motor Factors delivers 10 cans of oil at 24.00, 20 oil filters at 6.50, 6 sets of front brake pads at 38.00 and 10 pairs of wiper blades at 11.00, invoice MMF-44102. PINV0, **Purchase invoice, goods**, into the Workshop, posts 6001 Purchases of goods 708.00 and 2401 Input VAT 162.84 against 4101 Trade creditors 870.84.

## A private customer's car

### 1. Book it in

On 16 December Declan Byrne brings in his Ford Focus. On the **Repair board** (Repairs › Repair board), find him by name or phone, choose **Eoin Brennan** as technician and press **New job**. A **Repair intake**, RIN0, is made: a draft that books nothing. Open it and fill in the car:

![Repair intake RIN0: Car, Ford Focus 1.0 EcoBoost 2019, plate 191-KK-2045, spare key left, due its 60,000 km service and grinding front brakes, back on 17 December](/screenshots/activities/car-service/intake.png)

The **Serial number or plate** field takes the registration. Finding the car again later is a search for the plate.

### 2. The offer

Eoin checks the car: the service is due and the front pads are worn. On the card, **Make the offer** opens a **Repair offer**, ROF0, from the Workshop to Declan:

![Repair offer ROF0: engine oil 42, oil filter 14, front brake pads 68 at 23%, and 2.5 hours of labour at 65 at 13.5%](/screenshots/activities/car-service/offer.png)

| Line | Kind | Quantity | Price | Net | VAT |
|------|------|---------:|------:|----:|----:|
| Engine oil 5W-30, 5 L | Item | 1 | 42.00 | 42.00 | 23% |
| Oil filter | Item | 1 | 14.00 | 14.00 | 23% |
| Brake pads, front set | Item | 1 | 68.00 | 68.00 | 23% |
| Mechanic labour | Service item | 2.5 | 65.00 | 162.50 | 13.5% |
| **Total** | | | | **286.50** | **50.46** |

With VAT the offer comes to 336.96: 28.52 on the parts and 21.94 on the labour, each line's VAT to the cent. The card shows the offer and waits for Declan's answer; meanwhile the courier company's van has come in too:

![The repair board: the van in Received with Make the offer, Declan's car in Offer given with ROF0 and the buttons Accepted and Refused](/screenshots/activities/car-service/board.png)

### 3. Accepted

Declan says yes on the phone. **Accepted** on the card records it. Then post the offer: posting books nothing, but the bill is made only from a posted offer, so **Make the bill** shows only after it. The card has moved to **Accepted** by itself:

![The board: the van's offer ROF1 waiting in Offer given, Declan's car in Accepted with Make the bill](/screenshots/activities/car-service/board-accepted.png)

If he had said no, **Refused** closes the job instead, and nothing is billed.

### 4. Bill and collect

On 17 December the car is ready. **Make the bill** copies the offer into a **Sales invoice, services**, INVS0. It is posted, and the parts leave the workshop's stock:

![Sales invoice INVS0 to Declan Byrne: 286.50 net, VAT 50.46, total 336.96](/screenshots/activities/car-service/bill.png)

| Account | Debit | Credit |
|---------|------:|-------:|
| 2201 Trade debtors | 336.96 | |
| 5001 Sales of goods (the parts) | | 124.00 |
| 5002 Services rendered (the labour) | | 162.50 |
| 4401 Output VAT | | 50.46 |

Declan pays by card when he collects. Documents › Bank › New, **Receipt**, payment method *Credit card*, from Declan into the Business current account, one **Client** line for INVS0. REC0 posts 2803 Bank 336.96 against 2201, The card went to **Collected** when the bill was made; set it to **Ready** by hand on its stage list when the car is ready, before the bill, if you want the board to show it. A job in a final stage leaves the board after 30 days.

## A company's van on account

The courier company's Transit Custom came in on 18 December for an oil change and smearing wipers: RIN1, plate 201-KK-7731. Its offer ROF1 has oil, a filter, wiper blades and one hour of labour: 145.00 and VAT 27.18 (18.40 on the parts, 8.78 on the labour), 172.18.

The fleet manager accepts, the offer is posted, and on 19 December **Make the bill** makes INVS1: 2201 172.18 against 5001 80.00, 5002 65.00 and 4401 27.18. The company has 30 days, so INVS1 is due on 18 January and stays open until they pay.

## Where things are now

| | |
|-|-|
| Workshop stock | 8 oil, 18 filters, 5 sets of pads, 9 pairs of wipers: 598.00 at cost |
| 2201 Trade debtors | 172.18 from Kilkenny Courier Services, due 18 January |
| 4101 Trade creditors | 870.84 owed to Midland Motor Factors |
| 2803 Bank | 336.96 in from Declan's card |

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Book in Declan Byrne's Ford Focus 191-KK-2045 for Eoin: 60,000 km service and the front brakes grind. He's back tomorrow."* (`repair` with action new, `save_draft_document` for the intake's details)
- *"Offer him oil, a filter, front pads and two and a half hours."* (`repair` with action offer, `save_draft_document` with the lines)
- *"He accepted: post the offer and bill it."* (`repair` with action decide, `post_document`, `repair` with action bill)
- *"What's on the board?"* (`repairs`)
:::
