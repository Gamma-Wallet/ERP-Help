---
title: Open banking
description: Connect a bank account to its bank, fetch statements from it, and let customers pay at the till by scanning a bank payment QR code.
sidebar:
  order: 1
---

Open banking lets the ERP read your company's bank accounts through an open banking provider, under the provider's licence. With it you can fetch statements straight from the bank and check payments by bank at the till. Each company has its **own** provider, application and key, and its own contract with the provider. Gamma holds none of them.

**Where:** Currencies and payments › Open banking (the provider), and Documents › Bank statements, **Bank accounts** table (the accounts). **Who:** only administrators set the provider. Anyone with the Bank statements screen works with the accounts.

## Set the provider

You first register an application with the provider (today: Enable Banking) and receive an application id and a private key file (.pem).

1. Open Currencies and payments › Open banking.
2. Choose the provider and the **Banks**: **Sandbox (test banks)** for the provider's test banks, **Production** for real accounts, which needs a contract with the provider.
3. Type the **Application id** and choose the **.pem** file.
4. Check the **Return address**: where the bank sends people back after they sign in. It must be one of the application's allowed addresses at the provider. The screen proposes the ERP's own page.
5. Leave **API address** empty: it is only for a copy of the provider, such as a test simulator.
6. **Bank response secret** is optional: when the bank sends a signed message for each payment received, type the same secret as set at the bank (16 characters or more).
7. Set the **Days a bank connection lasts**, 1 to 180.
8. Press **Save**.

![The Open banking screen of a company with no provider yet: Provider Enable Banking, Banks Sandbox (test banks), Application id, Private key (.pem), Return address, API address, Bank response secret and Days a bank connection lasts](/screenshots/integrations/provider.png)

The key is sent once and **never shown again**: the page shows only its fingerprint. To change other fields later, leave the file empty to keep the key. The key is set only on this screen. Claude can change the provider's other settings after your yes, but never takes the key. **Switch off…** removes the provider; nothing is deleted.

:::note
The provider is never copied. A company copied from another company of the group does not get its provider or key: each company enters its own.
:::

## Type an account's IBAN

In the **Bank accounts** table press **IBAN** on the account, type the IBAN, BIC and holder, and press **Save**. This is enough for a payment QR code, even without a connection. The same IBAN and BIC go into the SEPA file of a payment run.

## Connect an account to its bank

![The Bank accounts table on Bank statements with one account "Not connected" and the buttons IBAN and Connect to bank](/screenshots/integrations/bank-accounts.png)

1. Press **Connect to bank** on the account.
2. Choose the country, the bank, and **Business account** or **Personal account**. Check both the country and the bank. Press **Go to the bank**.
3. Sign in at the bank and approve.
4. The bank sends you back, and the ERP says the account is connected until a date. Press **Back to bank statements**.

The account shows "Connected at … · until …". If the bank gave several accounts and you typed no IBAN, press **This one** on the right one. Its IBAN, BIC, holder and currency are filled in where they were empty. Fourteen days before the end it shows "Connect it again soon"; **Connect again** repeats the steps. **Disconnect** ends the session; the IBAN, BIC and holder stay.

## Fetch a statement from the bank

Press **Fetch from bank** on a connected account.

The account's booked lines, from the last day fetched (the first time: 30 days back) up to today, become a new statement, decided like an uploaded one. Lines already held are skipped, so nothing is doubled. Pending lines are left out and come with a later fetch. The screen shows how many lines were added, already held and pending, and compares the bank's balance with the ledger's. A difference refuses nothing.

For older lines, fetch again with a **from** and **to** period, at most 730 days.

:::caution
Nothing fetches by itself. Every read of the bank is started by a person and counts as theirs. Don't fetch a day's lines before the till has checked its payments of that day: a line a statement already holds is no longer offered by **Check bank**.
:::

## Bank payment QR at the till

For a payment method with **Shows a bank QR** ticked (the starter pack's "Bank transfer (QR)"), linked at the point of sale to a bank account as its **Cash bank** (see [Payment methods](/general/money/payment-methods/#methods-by-cost-centre)).

1. On the pay screen choose **Bank transfer (QR)**. A new bill is issued first: press **Issue the bill** (a bill already issued, from **Unpaid**, goes straight on). The screen shows the payment QR code, the holder, the IBAN, the amount and the reference: the codes of the bills. When a bill is paid in parts (split bills), the QR code asks for the part.
2. The customer scans it with their banking app's "scan to pay" and confirms. In the euro area it usually arrives as an instant transfer within seconds. If their app can't scan it, they type the IBAN, amount and reference shown.
3. If the account is connected, press **Check bank**. It lists the bank's money-in lines of that amount from the last hour, those mentioning the reference first. Press **Paid** on the right one. "Not in the bank yet. Check again in a moment." means nothing has arrived.
4. If it is not connected, check the bank app by eye and press **Received**.

With **Paid**, the receipt is posted into the bank and the bank line is kept on a "Till payments" statement, already matched. With **Received**, the receipt is posted and the line is matched later on Bank statements. The QR code asks for the amount rounded to cents, and works in euro only. The ERP can't start the payment in the customer's bank.

![The pay screen of a shop till with Bank transfer (QR) chosen for RCPT2: the QR code, ByteBuild Computers Ltd, the IBAN, EUR 1,105.77 · RCPT2, and Received, as the account is not connected](/screenshots/integrations/till-bank-qr.png)

## If it is refused

- The company has no open banking provider: an administrator sets it first.
- The account is not connected to its bank, or "The bank's access ended: connect the account again."
- "This is not a valid IBAN." or another account of the company has this IBAN.
- "The private key is not an RSA private key in PEM form" or is shorter than 2048 bits.
- "The provider refused (…)": the provider's own reason follows.
- The period runs at most 730 days and not after today.
- At the till: link the method to a bank account at this point of sale; the bank account has no IBAN; a payment QR code is in euro only; one bank payment pays the open bills of one client; the bank line's amount is not the amount to pay.

## Related

- [Bank statements](/general/money/bank-statements/)
- [Payment methods](/general/money/payment-methods/)
- [Cost centres](/general/registers/cost-centres/)
