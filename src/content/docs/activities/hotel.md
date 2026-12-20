---
title: Hotel (rooms by day, check-in, check-out and the bill for the nights)
description: A small hotel that books rooms on a grid of days, checks guests in, extends a stay, bills the nights at check-out by card or cash, cancels a booking and writes off the toiletries put out in rooms. Worked on the demo company Kenmare Bay Lodge.
sidebar:
  order: 11
---

Kenmare Bay Lodge is a five-room guesthouse in Kenmare, Co. Kerry, with a reception desk that takes bookings, checks guests in and out, and takes the money. Rooms are sold **by the night**. A booking holds the room and posts nothing. The bill is made at check-out, for the nights the guest stayed. Every figure on this page is what the demo company posted.

## What the activity sets up

A company made with the activity **Accommodation** or **Hotel (accommodation)** gets:
- the **Room** place type, with its *Beds* field;
- the point-of-sale documents: **Point-of-sale receipt** (the bill), **Point-of-sale receipt of money**, **Point-of-sale refund** and **Point-of-sale reversal**;
- sales and purchase invoices, service contracts (for a company that books rooms for its staff all year), cash desk and bank documents, and stock write-offs.

The rooms sit inside a **Hotel** point of sale, in **Floors**: Hotel › Floor › Room. The point of sale opens on the **rooms grid** instead of a sale menu.

## Getting ready

| Code | Name | Type |
|------|------|------|
| HOTEL1 | Kenmare Bay Lodge rooms | Hotel, 12 Shelbourne Street, Kenmare |
| F1, F2 | First floor, Second floor | Floor, inside the hotel |
| 101 | Room 101, double | Room, 2 beds |
| 102 | Room 102, twin | Room, 2 beds |
| 103 | Room 103, single | Room, 1 bed |
| 201 | Room 201, family | Room, 4 beds |
| 202 | Room 202, double | Room, 2 beds |
| CASH1 | Reception cash desk | Cash desk, account 2801 |
| BANK1 | Business current account | Bank, account 2803 |
| STORE1 | Housekeeping store | Warehouse |

| Code | Product | Kind | VAT | Price |
|------|---------|------|-----|------:|
| NIGHT | Room night | Service | 13.5% | 120.00 |
| TOILET | Guest toiletries set | Goods | 23% | no price: never sold |

- **Point-of-sale settings** for the hotel: the Reception cash desk takes the cash, and **A night is sold as** is *Room night*. Check-out needs this product: it is what the bill sells.
- **Payment methods at the hotel**: Cash into the Reception cash desk; Credit card and Bank transfer (QR) into the bank.
- **Supplier** S001 Kerry Hotel Supplies Ltd, 30 days.
- A receptionist, **Niamh Doyle**, with the role Cashier and the hotel as her place (Company › Users).

One price per night is the product's price. A different price is typed on the booking: the single room is sold at 95.00 and the family room at 150.00.

## Supplies in

On 15 December Kerry Hotel Supplies delivers 100 toiletry sets at 1.20, invoice KHS-5512. PINV0, into the Housekeeping store, posts 6001 Purchases of goods 120.00 and 2401 Input VAT 27.60 against 4101 Trade creditors 147.60.

## The rooms grid

Niamh opens her shift with **150.00** in the drawer and opens the point of sale. The grid shows each room by day for 14 days from today. A held night shows the first two letters of the guest, and the arrows move a week earlier or later.

![The rooms grid from 20 December: Klaus Weber in room 102 on the 20th and 21st, Lisa Grant in room 202 on the 24th and 25th, the Moran family in room 201 from the 27th to the 29th](/screenshots/activities/hotel/rooms.png)

**Booking.** Tap a free night, enter the number of nights, the guest and, if it differs, the price per night without VAT, then **Book the stay**. Ciara Lynch phones for room 202 from 21 December, two nights:

![Booking room 202 from 21 December: Nights 2, guest Ciara Lynch, price per night left empty](/screenshots/activities/hotel/book.png)

A booking holds the room from its first night to the day the guest leaves; that night the room is free again. It makes no document and posts nothing. Two receptionists can't sell the same night: the second is refused with "The room is taken on those days."

## Check-in and a longer stay

Klaus Weber arrives on 20 December for two nights. Niamh taps his stay and presses **Check in**: the bar now says *Checked in 20/12/2026*. Check-in records the day only; it posts nothing.

He asks for one more night. Niamh picks 23 December in **Extend to**:

![Klaus Weber's stay, 20 to 22 December, checked in on 20 December, with 23 December in Extend to](/screenshots/activities/hotel/checked-in.png)

**Extend** moves the day he leaves to 23 December, and room 102 is held on the 22nd too:

![The grid after the extension: Klaus Weber holds room 102 on the 20th, 21st and 22nd; Ciara Lynch holds room 202 on the 21st and 22nd](/screenshots/activities/hotel/extended.png)

## Check-out: the bill for the nights

Seán and Orla Byrne stayed in room 101 from 18 December and leave on the 20th. The arrow takes Niamh a week back to their stay, and she presses **Check out**. The pay screen opens with one line, the nights and their total. Nothing is saved until she pays: going back leaves the stay as it was. **Credit card**, **Exact**:

![Pay at check-out: New bill, Room 101, double, 272.40, credit card, received 272.40, Pay 272.40](/screenshots/activities/hotel/checkout-card.png)

**Pay** posts the bill RCPT0: 2 room nights at 120.00, VAT 13.5% 32.40, total 272.40. It goes to the General client under the guests' names.

![Point-of-sale receipt RCPT0, paid by credit card: Room night, 2 at 120, VAT 13.5%, net 240.00, VAT 32.40, total 272.40](/screenshots/activities/hotel/bill.png)

RCPT0 books 2201 Trade debtors 272.40 against 5002 Services rendered 240.00 and 4401 Output VAT 32.40. Its payment POSR0 moves the 272.40 into 2803, the bank.

Aidan Murphy stayed one night in the single room, booked at 95.00. He pays with 120.00 in cash, and the pay screen shows the change, **12.17**:

![Pay at check-out: Room 103, single, 107.83, cash, received 120, change 12.17](/screenshots/activities/hotel/checkout-cash.png)

RCPT1 books 5002 95.00 and 4401 12.83, and POSR1 puts 107.83 into 2801 Cash in hand.

How many nights are billed depends on the day of check-out:
- **On or after the planned last day:** the stay keeps its planned end. The Byrnes were billed their 2 nights.
- **Early:** the stay ends today, and only the nights slept are billed.
- **On the first day:** one night.

A checked-out stay turns grey on the grid:

![The grid from 13 December: the Byrnes in room 101 on the 18th and 19th and Aidan Murphy in room 103 on the 19th, in grey; Klaus Weber and Ciara Lynch still held](/screenshots/activities/hotel/rooms-week.png)

## A cancellation

Lisa Grant cancels her booking for 24 and 25 December. Niamh taps the stay and presses **Cancel the stay**: the room is free again. Nothing is reversed, because nothing was billed. A stay that is already checked out can't be cancelled: reverse its bill instead, and the stay opens again.

:::caution
**Cancel the stay** doesn't ask "are you sure?". Tap it only for the stay you mean to cancel.
:::

## Toiletries put out in rooms

Each guest gets a toiletry set, bought as stock but never sold. At the end of the day Documents › Goods transfers › New, **Stock write-off**, from the Housekeeping store, one **Written off** line: *Guest toiletries set*, 3, with the description *Toiletries put out in rooms 101 and 103*. WOF0 posts 7705 Inventory losses and waste 3.60 against 6001 Purchases of goods 3.60.

## Closing the shift

Niamh counts **257.83**: 150.00 at the start and 107.83 from Aidan Murphy. **Close the shift**: expected 257.83, difference **0.00**. The Byrnes' card payment went to the bank and isn't in the drawer.

## Where things are now

| | |
|-|-|
| Rooms | Klaus Weber in 102 until 23 December (checked in); Ciara Lynch in 202, 21–23 December; the Moran family in 201, 27–30 December |
| Housekeeping store | 97 toiletry sets: 116.40 at cost |
| 2201 Trade debtors | 0: both bills paid |
| 2801 Cash in hand | 107.83 in |
| 2803 Bank | 272.40 in, by card |
| 4101 Trade creditors | 147.60 owed to Kerry Hotel Supplies |

The stays still open post nothing until their check-out.

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. Reception work runs under the receptionist's own sign-in. For example:

- *"Book room 201 for the Moran family from 27 to 30 December at 150 a night."* (`stay` with action book)
- *"Klaus Weber has arrived: check him in, and extend his stay to the 23rd."* (`stay` with action check-in, then extend)
- *"Who is in the hotel this week?"* (`stays`)
- *"Lisa Grant cancelled: free room 202."* (`stay` with action cancel)
- *"Write off 3 toiletry sets from the Housekeeping store."* (`save_draft_document` with a stock write-off, `post_document`)

Check-out with payment is best done at the desk, where the guest pays. With Claude, the `stay` check-out posts the bill and `pay_pos_bills` records the payment.
:::
