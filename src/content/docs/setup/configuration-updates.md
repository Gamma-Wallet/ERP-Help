---
title: Configuration updates
description: How a company made earlier gets the new and changed configuration of its country pack - see what an update would do, then apply it, all or nothing, once.
sidebar:
  order: 9
---

A new company loads the whole starter pack of its country when it is made. When the pack changes later (a new posting group, a new account, a new menu item, a new setting), a company that already exists gets the change as an **update**. Nothing changes by itself: an administrator looks at each update and applies it.

**Where:** System settings › Configuration updates.
**Who:** administrators only.

![Configuration updates: ten updates of 21 and 22 December 2026 with their rows and the day each was applied, each with Show](/screenshots/general/setup/updates-list.png)

## See what an update would do

1. Open System settings › **Configuration updates**. Each update shows its title, its name, how many rows it holds, and **Applied**: the day it was applied, or "Not yet".
2. Press **Show**. The counts and a table list row by row what would happen. Nothing changes yet.

![Payment runs and SEPA files shown: nine rows, each with what, kind, outcome and why](/screenshots/general/setup/updates-show.png)

| Outcome | Meaning |
|---|---|
| Added | A new row will be added. |
| There already | The company has this row; nothing is added. |
| Changed | The company's row takes the new values. The old ones stay in its history. |
| Switched off | The company's row will be switched off. Nothing is deleted. |
| Left out | Nothing happens to this row, for the reason shown: you changed the row yourself (your value stays), or the company lacks a row it needs. |
| Nothing to do | A row to switch off that the company doesn't have. |

## Apply an update

1. **Show** the update and read it.
2. Press **Apply the update** and confirm.

Every Added, Changed and Switched off row is done at once, or none is. The update is then recorded with who applied it and when, and it is never offered again.

Refused when:
- the update was applied to this company already;
- the company has no **Country** (set it on the company, see [Company settings](/setup/company-settings/)).

## Which updates matter

A company made from the pack already holds everything its updates bring, so they show as applied from the start. A company copied from another counts as applied what that company applied.

Companies made before 21 December 2026 lack these until they apply their updates:

| Update | What it brings |
|---|---|
| Back-dated stock documents | The company setting that allows them. |
| CAMT.053 bank statement format | Reading bank statements as CAMT.053 files. |
| Re-map a period | The Re-map a period screen. |
| Exchange differences and revaluation | Exchange gains and losses on payments, foreign-currency revaluation. |
| Payment runs and SEPA files | Supplier IBAN and BIC, the Payment run screen. |
| Repair diagnosis service | The service billed when a client refuses a repair. |
| Split bills at bars and restaurants | Split bills turned on for that kind of point of sale. |
| Cash desks and banks | Codes on their Currency and Account properties. |
| Company properties | Codes on the negative-stock, website and fiscal-year settings. |
| Redesign | The new built-in skins. A skin you changed yourself stays. |
| Local document codes (Albania and others) | Document type codes in the country's own language. |

Companies made before 28 December 2026 also lack these:

| Update | What it brings |
|---|---|
| Payslips | The payslip document, its lines, posting groups and the Payroll menu. |
| Pay settings | The Pay settings screen in the Payroll menu. Apply Payslips first. |
| Staff details | Personal and social insurance numbers, bank account and more on every employee, and which of them the payslip prints. |
| Payroll: rates and formulas | The Rates and formulas screen in the Payroll menu, for the Calculate button on payslips. Apply Payslips first. |
| Balance sheet and profit and loss lines (Cyprus) | The lines the accounts are shown on in the statements. |

Apply them oldest first. A later one may need a row an earlier one adds; it then shows those rows as Left out.

## From the server

Whoever runs the installation can do the same without the screens, for example to update every company at once after an upgrade: the `pack-update` command of the server lists the updates of a company, shows one, or applies all that are not applied yet. See the deployment guide.

## Do it with Claude

:::tip[Do it with Claude]
Ask in your own words; Claude shows what it will do and waits for your yes. For example:

- *"Which configuration updates haven't we applied?"* (`pack_updates`)
- *"What would the split bills update change?"* (`pack_updates` with the update's name)
- *"Apply it."* (`apply_pack_update`)
:::
