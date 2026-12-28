---
title: Payslips
description: Make, post, pay and correct a payslip in Gamma ERP. A payslip is a financial document like a bill - its lines post to the chart of accounts, and what is owed goes on the employee's balance.
sidebar:
  order: 4
---

A payslip is a financial document, like a bill. It has lines, it is a draft until you post it, and posting writes it in the chart of accounts. Make one for each employee every month, with one line per pay item.

**Where:** Payroll › Payslips. **Who:** those with rights to the payslips category, and administrators.

![The payslips list: PSL1 of Tomás Ryan, 1,950.00, and PSL0 of Aoife Kelly, 2,100.00, both posted](/screenshots/general/payroll/payslips.png)

## Kinds of line

| Kind | For example | In the total to pay |
|---|---|---|
| Earning | Salary, shifts, hours | Added |
| Deduction | The employee's insurance and income tax | Taken away |
| Employer cost | The employer's insurance | Not counted: the employee doesn't see it in their pay |

Type every amount as a positive number. The kind of line does the rest.

## Make a payslip

1. Press **New Payslip**. Pick the employee and the company or place that pays.
2. Add a line for each pay item, with the quantity: 1 month, or 18 shifts. The rate comes from the [pay settings](/general/payroll/pay-settings/) in force on the document date. You can change it.
3. Press **Calculate**: the deductions and employer costs are worked out from your [rates and formulas](/general/payroll/rates-and-formulas/). Or add those lines and type their amounts.
4. Save, check, and **Post**.

:::caution
Gamma ERP has no country's insurance and tax rates in it. Enter your own first, from your tax authority or your accountant.
:::

Tomás Ryan worked 18 day shifts and 4 night shifts in December. Here the amounts were typed, and they are invented:

| Line | Quantity | Rate | Amount |
|---|--:|--:|--:|
| Day shift | 18 | 100.00 | 1,800.00 |
| Night shift | 4 | 130.00 | 520.00 |
| PRSI, employee | 1 | 95.00 | −95.00 |
| Income tax (PAYE) | 1 | 275.00 | −275.00 |
| **To pay** | | | **1,950.00** |
| PRSI, employer | 1 | 258.00 | not in the total |

![Payslip PSL1 of Tomás Ryan with its five lines, total 1,950.00](/screenshots/general/payroll/payslip.png)

## What it posts

| Line | Debit | Credit |
|---|---|---|
| Earning | 7001 Wages and salaries | 4203 Wages payable |
| Employee insurance | 4203 Wages payable | 4204 Social insurance payable |
| Employee income tax | 4203 Wages payable | 4404 Employee income tax payable |
| Employer cost | 7002 Employer's social insurance | 4204 Social insurance payable |

These are the accounts of the Irish starter pack. Yours are in your [posting groups](/general/accounting/posting-groups/).

![The Posting tab of PSL1: debit and credit both 2,948.00, balanced](/screenshots/general/payroll/posting.png)

## Print it

Open the payslip and press **More › Print**. The PDF is in your company's language and shows:

- your company and its details, the month, and the employee with the [details you chose](/general/payroll/staff-details/#choose-what-the-payslip-prints);
- the earnings with quantity and rate, and the gross pay;
- the deductions;
- the **net to pay**, and the IBAN it goes to;
- the employer costs, apart, because they are not taken from the pay.

![A payslip of Tomás Ryan as a PDF, still a draft: his details, gross pay 2,320.00, deductions 370.00, net to pay 1,950.00 with the IBAN, and the employer costs](/screenshots/general/payroll/payslip-print.png)

This one is a draft, so it says it is not posted. Posting removes that line and keeps the employee's details as they are that day. A payslip posted before your ERP had staff details prints none.

## Pay it

Make a **Wage payment** to the employee from the bank or the cash desk, as in the [Service](/activities/service/#wages-and-rent-from-the-bank) scenario. A wage payment doesn't name the payslip it pays: the two meet on the employee's balance.

Payroll › **Staff ledger** shows it. Tomás was owed 1,950.00 and got 1,950.00, so nothing is owed:

![Staff ledger of Tomás Ryan for December: the wage payment and the payslip, balance 0.00](/screenshots/general/payroll/staff-ledger.png)

## Correct it

A posted payslip is final. Open it, choose **More › Reverse…**, and make a new one. See [Reversals](/general/documents/reversals/).

## If it is refused

- **The pay item is in another category than the kind of line takes**, for example a salary on a deduction line.
- **The pay item's category has no posting group**: an administrator adds one.

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Make Tomás's December payslip: 18 day shifts, 4 night shifts, PRSI 95, tax 275, employer PRSI 258."* (`save_draft_document` with a payslip)
- *"Calculate the insurance and tax."* (`calculate_document`)
- *"Post it."* (`post_document`)
- *"Pay him from the bank."* (`save_draft_document` with a wage payment)
:::

## Related

- [Staff details](/general/payroll/staff-details/)
- [Pay settings](/general/payroll/pay-settings/)
- [Rates and formulas](/general/payroll/rates-and-formulas/)
- [The life of a document](/general/documents/life-cycle/)
