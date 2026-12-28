---
title: Staff details
description: Keep each employee's social insurance number, tax number, IBAN and other details in Gamma ERP, add your own, and choose which of them are printed on the payslip.
sidebar:
  order: 1
---

Each employee has their own details: personal and insurance numbers, address, bank account. You choose which of them a payslip prints, and you can add details of your own.

**Where:** Payroll › Employees. **Who:** those who have the Employees screen in their menu, or may change employees. Others, such as a cashier who picks a name from a list, see only the name.

The pictures are from the demo company Brightway Office Cleaning. All details are invented.

## What is there from the start

| Detail | Printed on the payslip |
|---|---|
| Job title | Yes |
| Personal number | Yes |
| Social insurance number | Yes |
| Personal tax number | Yes |
| Address | Yes |
| Employed since | Yes |
| Bank | Yes |
| IBAN | Yes, next to the net pay |
| BIC | No |

:::note
Your company was made before 28 December 2026? An administrator applies the [configuration update](/setup/configuration-updates/) **Staff details** first.
:::

## Fill them in

1. Open Payroll › **Employees** and click the employee.
2. Scroll down to the details and type them. Where a field has a box for each language, one is enough.
3. Press **Save**.

![The details of Tomás Ryan: social insurance number, address, start date, bank and IBAN](/screenshots/general/payroll/staff-details.png)

A detail left empty is not printed.

## Choose what the payslip prints

An administrator does this once for each type of employee:

1. On Employees, press **Set up** and click the type, for example Worker.
2. At each property, tick or untick **Show on the payslip**.
3. Press **Save**.

![The type Worker: the property Job title with Show on the payslip ticked](/screenshots/general/payroll/show-on-payslip.png)

To keep something else, such as a work permit number, add a property there, with a name and a kind. A picture, a place on the map or a link to another row can't be printed on a payslip, so they have no tick.

## Payslips already posted

A posted payslip keeps the details it had on the day it was posted. A new IBAN or address shows on drafts and on new payslips only.

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Which staff details are printed on the payslip?"* (`register_setup`)
- *"Tomás has a new IBAN, change it."* (`save_register_row`)
- *"Don't print the address on the payslip of workers."* (`save_register_type`)
:::

## Related

- [Pay settings](/general/payroll/pay-settings/)
- [Payslips](/general/payroll/payslips/)
- [Rights](/general/users/rights/)
