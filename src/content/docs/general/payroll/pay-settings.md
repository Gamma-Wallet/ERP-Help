---
title: Pay settings
description: Set up payroll in Gamma ERP - the pay items, and what each employee is paid for a month, a shift or an hour, from a day on. As a grid of everyone, or as the contract of one employee.
sidebar:
  order: 2
---

Before the first payslip, set two things: the **pay items** (what you pay for) and the **pay settings** (what each employee gets for one of them). The payslips then fill in the rates.

**Where:** Payroll › Pay settings. **Who:** everyone who has the screen in their menu. Pay is private, so give the Payroll menu only to those who need it: see [Rights](/general/users/rights/).

The pictures are from the demo company Brightway Office Cleaning. All amounts are invented.

## Before you start

- **No Payroll menu?** Your company was made before payroll was added. An administrator applies the [configuration updates](/setup/configuration-updates/): **Payslips**, then **Pay settings**. For [rates and formulas](/general/payroll/rates-and-formulas/), also **Payroll: rates and formulas**.
- Payslips are not in the starter packs of Belgium, Czechia, France, Greece, Italy, Luxembourg, North Macedonia, Portugal, Romania, Slovakia and Spain yet.
- Add your staff under Payroll › **Employees**, with their [details](/general/payroll/staff-details/).

## 1. Add the pay items

A pay item is one thing on a payslip. In Products and services, add a product of type **Pay item** for each, with its category and unit. The category decides which accounts it posts to.

| Category | At Brightway | Unit |
|---|---|---|
| Earnings | Monthly salary, Day shift, Night shift | Month, Shift |
| Employee insurance | PRSI, employee | Piece |
| Employee income tax | Income tax (PAYE) | Piece |
| Employer costs | PRSI, employer | Piece |

Use the names of your own country.

## 2. Set what each employee is paid

![Pay settings: Aoife Kelly has a monthly salary of 2,600; Tomás Ryan 100 for a day shift, with 105.00 from 01/01/2027 under it, and 130 for a night shift](/screenshots/general/payroll/grid.png)

1. Choose the day in **In force on**. The grid shows what is in force on it, and what you change starts on it.
2. Type the rates, in the company's currency.
3. Press **Save**. All are saved, or none.

The rate before it stays in the history. A change that starts later is shown under the cell.

To change many at once, tick the employees, choose the pay item, type a rate or a raise such as `+5%`, and press **Fill in**. Check the cells, then save.

To stop paying an item, empty its cell and save.

## 3. See one employee's contract

Click a name in the grid. The contract shows every setting of that employee: past, in force and to come. The grid and the contract show the same settings, so they always agree.

![The contract of Tomás Ryan: day shift 105.00 from 01/01/2027 to come, 100.00 in force, night shift 130.00 in force](/screenshots/general/payroll/contract.png)

Typed something wrong? Press **Take out**. The setting is switched off, and the one before it is in force again.

## If it is refused

- The rate is below 0, or is not a number.
- The pay item is not offered in that unit.
- The screen is not in your menu.

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Add the pay items Day shift and Night shift, per shift."* (`save_register_row`)
- *"What is everyone paid today?"* (`pay_settings`)
- *"Tomás gets 105 for a day shift from 1 January."* (`set_pay_settings`)
- *"That was a mistake, take it out."* (`remove_pay_setting`)
:::

## Related

- [Rates and formulas](/general/payroll/rates-and-formulas/)
- [Payslips](/general/payroll/payslips/)
- [Products](/general/registers/products/)
