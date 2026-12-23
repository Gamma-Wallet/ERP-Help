---
title: Bank statements
description: Upload or fetch a bank statement and decide each line by hand - match it to a posted document, write a new one, or ignore it.
sidebar:
  order: 3
---

A bank statement brings your bank's lines into the ERP so you can check them against your books. A statement posts nothing by itself. You decide each line: match it to a posted document, write a new document for it, or ignore it.

**Where:** Documents › Bank statements. **Who:** the Bank statements screen in your menu. File formats: Currencies and payments › Bank statement formats, changed by an administrator.

![The Bank accounts table and one imported statement with five lines to decide](/screenshots/general/money/bank-statements-list.png)

## Before you start

- You need a bank: a cost centre of a type that takes bank statements. In the starter pack that is the type Bank. See [Cost centres](/general/registers/cost-centres/#mark-a-type-as-a-bank-or-a-production-point).
- You need a file format that matches your bank's file. The starter pack has two: "Date, text, reference, amount" (a CSV file) and "CAMT.053 (ISO 20022)" (the XML statement most banks offer). A company made before 21 December gets the CAMT.053 format from System settings › Configuration updates.

## Upload a statement

1. Pick the **Bank**.
2. Pick the **File format**. With only one, it is picked for you.
3. Pick the file under **Upload statement** (.csv or .txt, or .xml for CAMT.053, at most 5 MB).

The screen says "x lines added, y already held." Lines of amount 0 and empty rows are left out. A line counts as already held when that bank has one with the same date, amount, text and reference, so you can upload the same file again safely. If nothing is new, no statement is made.

For a CAMT.053 file only booked entries come in, and an entry the bank already sent (same bank reference) is never taken twice. The screen also shows the opening balance, the bank's closing balance, the ledger and the difference. When the opening balance is not the ledger's balance at the end of the day before, a warning says an earlier statement may be missing. The lines come in anyway.

Statements are uploaded in a company, not at the group.

## Fetch from the bank

If the account is connected to its bank, press **Fetch from bank** on it in the **Bank accounts** table instead of uploading a file. See [Open banking](/integrations/open-banking/#fetch-a-statement-from-the-bank).

## Decide a line

Press **Lines** on a statement. The lines show in date order with their date, text, reference, amount and what was decided.

### Match it to a posted document

1. Press **Match** on an undecided line.
2. Press **Match** beside the document that fits.

The ERP offers posted documents with this bank on the right side (the receiving side for money in, the paying side for money out), whose total equals the line's amount, that are not reversed and not already matched, nearest date first. The line then shows the document's number. The document itself does not change. If the document is reversed later, the line shows "Reversed".

### Write a new document for it

1. Press **Match** on the line. Under the matches, press **Write a new document: …**: a receipt for money in, a payment for money out. Each button names the type and the category it opens in (for example *Receipt · Cash desk* or *Receipt · Journal*), so types with the same name are told apart. A type filed under several categories opens in the one this bank's documents of that type were written in; with none yet, in the first category.
2. The editor opens with the bank and the date filled in, and the statement line shown above.
3. Choose the client or supplier, type the invoice numbers and the amount. The amount is not filled in for you.
4. Save and post.

When you post it, the line is matched to it: "Matched to the bank statement line." Saving without posting does not decide the line.

![A statement's lines: Match open on the first one, offering the posted receipt REC0 and buttons to write a new receipt](/screenshots/general/money/bank-statement-match.png)

### Ignore it

Press **Ignore**. The line shows "Ignored" and no longer counts as to decide.

### Undo

Press **Undo** on a matched or ignored line. It is undecided again; the document stays as it is.

## Remove a statement

For a file uploaded by mistake: press **Remove** and confirm. The statement and its lines leave the list. Nothing is deleted. The same file can then be uploaded again. A statement with matched lines can't be removed until you undo them.

## File formats

A format says how one bank writes its file. Its **Kind** is CSV (read by the columns below) or CAMT.053 (the columns are not used). An administrator adds one under Currencies and payments › Bank statement formats:

1. Press **Add**.
2. Fill in, from a sample of the bank's file: the name, the separator, how many header lines to skip, the column of the date and its format (such as dd/MM/yyyy), the text column, the reference column if any, and either one amount column (money in positive, money out negative) or one column for money in and one for money out. Tick **Decimal comma** if the file writes 1.234,56. Columns count from 1.
3. Press **Save**, then upload a file with it to test it. Saving does not test the columns.

## If it is refused

- "Line n: the date can't be read." or "Line n: the amount can't be read.": the whole file is refused, usually because the format does not fit.
- A CAMT.053 file that is not XML, has no statement, or has an entry without a date or an amount is refused whole.
- "Add a cost centre of type Bank first."
- "Choose a bank and a file format first."
- "This statement line is already decided."
- The document can't be matched: it must be posted, of this bank, on the right side, and not matched yet.
- The document's total is not the amount of this line.
- "This statement has matched lines: undo them first."

## Related

- [Open banking](/integrations/open-banking/)
- [Payments and open invoices](/general/documents/payments-and-open-invoices/)
- [Reversals](/general/documents/reversals/)
- [Payment methods](/general/money/payment-methods/)
