---
title: Rates and formulas
description: Let Gamma ERP work out insurance, tax and employer costs on a payslip. You enter the rates, tax bands and formulas once, each from a day on, and press Calculate.
sidebar:
  order: 3
---

Enter your country's insurance and tax rates once, write how each pay item is worked out, and a payslip fills in those lines when you press **Calculate**.

**Where:** Payroll › Rates and formulas. **Who:** everyone who has the screen in their menu.

:::caution
Gamma ERP comes without any country's rates. Take them from your tax authority or your accountant, never from memory or from an AI's answer.
:::

The pictures are from the demo company Brightway Office Cleaning. **All rates and amounts are invented: they are not the Irish ones.**

## Before you start

- **No Rates and formulas in the Payroll menu?** An administrator applies the [configuration update](/setup/configuration-updates/) **Payroll: rates and formulas**, after the other payroll updates.
- Add your [pay items](/general/payroll/pay-settings/#1-add-the-pay-items) first.

## 1. Enter the rates

![The tab Rates and bands: income tax bands, PRSI for the employee and the employer, the most pay PRSI counts on, and the pay without tax](/screenshots/general/payroll/rates.png)

1. On the tab **Rates and bands**, type a code, such as `PRSI_EMPLOYEE`, and a name.
2. Choose **One value** for a percent or an amount, or **Bands** for a rate that depends on the pay, such as income tax. The first band starts at 0.
3. Type the value. Write 5 for 5%.
4. Choose the day it starts, and press **Save**.

At Brightway:

| Code | Value |
|---|---|
| `PRSI_EMPLOYEE` | 5 |
| `PRSI_EMPLOYER` | 10 |
| `PRSI_MAX`, the most pay it counts on | 2,000 |
| `TAX_FREE`, pay without tax | 500 |
| `TAX` | from 0: 10; from 1,000: 20 |

**When the law changes a rate**, press **Change** on it, type the new value and the **new day**, and save. Both stay: older payslips keep the old rate. Saving with the same day corrects the rate instead.

## 2. Write the formulas

![The tab Formulas, with a formula for PRSI employee, income tax and PRSI employer](/screenshots/general/payroll/formulas.png)

1. On the tab **Formulas**, choose the pay item, for whom, and the day it starts.
2. Write the formula. **Put in** adds a rate, a pay item or a total for you.
3. Try it (below), then press **Save**.

| Pay item | Formula at Brightway |
|---|---|
| PRSI, employee | `min(total(EARNINGS); rate(PRSI_MAX)) * rate(PRSI_EMPLOYEE)%` |
| Income tax (PAYE) | `bands(TAX; max(0; total(EARNINGS) - rate(TAX_FREE)))` |
| PRSI, employer | `min(total(EARNINGS); rate(PRSI_MAX)) * rate(PRSI_EMPLOYER)%` |

### What a formula can use

Numbers, `+ - * /`, brackets, and `%` after a rate. Put a semicolon between the parts of a function, and a point in decimals.

| Write | To get |
|---|---|
| `total(EARNINGS)` | The sum of the pay items in a category |
| `item(CODE)` | The amount of one pay item |
| `rate(CODE)` | A rate with one value |
| `bands(CODE; amount)` | Each part of the amount at its own band's percent, added up |
| `step(CODE; amount)` | The value of the one band the amount falls in |
| `detail(CODE)` | A number from the [staff details](/general/payroll/staff-details/), such as the number of children |
| `min(a; b)`, `max(a; b)` | The smaller, the larger |
| `round(a; decimals)` | The amount rounded |

A formula for one type of employee is used before the one for everyone. To stop working an item out from a day on, save it with an empty formula.

## 3. Try it

Under the formulas, type some earnings and press **Try it**. You see every step, even with a formula you haven't saved. Nothing is saved.

![Try it with earnings of 2,410.00: PRSI 100.00, income tax 282.00 and employer PRSI 200.00, each with its steps](/screenshots/general/payroll/try-it.png)

For earnings of 2,410:

- **PRSI, employee:** it counts on 2,000 at most, so 5% of 2,000 = 100.
- **Income tax:** 2,410 − 500 = 1,910. The first 1,000 at 10% and the other 910 at 20% = 100 + 182 = 282.
- **PRSI, employer:** 10% of 2,000 = 200. It is not taken from the pay.

## 4. Calculate a payslip

1. Make a [payslip](/general/payroll/payslips/) with its earnings only.
2. Press **Calculate**. The lines with a formula are added.
3. Check them. **How it was worked out** under a line shows its steps.
4. Press **Post**.

![Draft payslip PSL3 of Tomás Ryan for January: two earnings, three calculated lines, and the steps of the income tax. Total 2,028.00](/screenshots/general/payroll/calculated.png)

Tomás gets 2,410 − 100 − 282 = **2,028**.

- **The document date decides** which rates and formulas are used.
- **Changed the earnings?** Press Calculate again. A payslip whose amounts no longer fit is not posted.
- **Want another amount?** Type over it. Calculate keeps what you typed. Type 0 to leave an item out.
- **A posted payslip never changes**, whatever you change here later.

## If it is refused

- The formula can't be read, or it names a rate, pay item, category or detail that doesn't exist.
- The formula needs its own result, directly or through another formula.
- A rate the formula needs is not in force on the document date.
- The result is below 0. Use `max(0; …)`.

:::note
Each payslip is worked out on its own. A tax that depends on the total since January can't be written yet: type that line by hand. The amounts are in your company's currency.
:::

**Typed a row by mistake?** Press **Take out**. The one before it is in force again.

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. Give it the rates yourself. For example:

- *"Which payroll rates are in force today?"* (`calculation_setup`)
- *"From 1 January the employee's PRSI is 6%."* (`save_calculation_rate`)
- *"What would be taken from 2,410 of earnings?"* (`try_calculation`)
- *"Calculate Tomás's January payslip."* (`calculate_document`)
:::

## Related

- [Pay settings](/general/payroll/pay-settings/)
- [Payslips](/general/payroll/payslips/)
- [Staff details](/general/payroll/staff-details/)
