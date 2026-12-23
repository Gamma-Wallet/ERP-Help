---
title: Closed periods
description: Lock posting up to a date so nothing more is posted in a finished period, and move the lock back when you must.
sidebar:
  order: 4
---

A closed period is a lock on posting. Nothing can be posted on a day up to the locked date, reversals included. Use it once a month or a quarter is finished and reported.

**Where:** Accounting setup › Closed periods.
**Who:** anyone with the item in their menu reads. Only an administrator changes it.

Each row has **Locked until**, the last closed day, and an optional **Chart**: the one chart it closes, such as the group chart. Empty closes every chart. A document is refused when a lock with no chart, or a lock on a chart it writes to, covers its posting date. So the group chart can stay open for adjustments while the company's own books are closed, or the other way round.

![The Closed periods list with Locked until set to the end of last month](/screenshots/general/accounting/closed-periods.png)

## Lock up to a day

1. Press **Add**, or click the existing row.
2. Set **Locked until**, and **Chart** if the lock is for one chart only.
3. Press **Save**.

From then on, any posting dated on that day or earlier is refused with "the period is closed up to …".

:::note
Locking a period does not check anything first. It does not look for drafts or test that the books balance. To check a whole fiscal year before locking it, use [Close the year](/general/accounting/year-closing/).
:::

## Move the lock back

Sometimes a closed period must be opened again, for example to post a forgotten invoice.

1. Click the row, set an earlier date and press **Save**.
2. Or press **Switch off…** to remove the lock altogether.

Days after the new date can be posted again. A fiscal year whose last day is now after the lock shows as not closed on Close the year. The row's earlier versions stay in its history.

**Close the year** sets a lock with no chart.

## What the lock stops

- Posting any document whose posting date is in the closed period. This includes reversals: a reversal of an old document must carry a posting date after the lock.
- Recording a depreciation run, or making its journal, on a day in the closed period.
- Posting a depreciation journal in the closed period.
- Undoing a depreciation run whose journal is posted, if the run's date is closed, because the undo posts a reversal on that date.

Drafts are not affected. You can still write and save a draft dated in a closed period; you just cannot post it there. Change its posting date to an open day.

## If it is refused

- **The period is closed up to {date}**: choose a posting date after it, or ask an administrator to move the lock back.
- **Only an administrator changes the configuration.**

## Related

- [Close the year](/general/accounting/year-closing/)
- [Reversals](/general/documents/reversals/)
- [The life of a document](/general/documents/life-cycle/)
