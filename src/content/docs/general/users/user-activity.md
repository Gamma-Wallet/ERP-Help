---
title: User activity
description: See who signed in, and what each user added, changed and switched off, down to the fields of a single change.
sidebar:
  order: 4
---

User activity shows who signed in, and what each user added, changed and switched off, table by table, down to the fields of a single change. Nothing extra is recorded for it: every version of every row already says who wrote it and when, because nothing in Gamma ERP is overwritten or deleted.

**Where:** Users and rights › User activity.
**Who:** anyone with User activity in their menu.

You see the activity of your place and the places below it. Days are whole days, and both the first and the last day are included.

## Read the sign-ins

1. Open Users and rights › User activity. The period starts as the last seven days.
2. Set **From**, **Up to** and, if you like, **User**.
3. Stay on the **Sign-ins** tab.

Each row shows **When**, **User** and **Event**: Signed in, Signed out or Wrong password. You see at most 500 rows, newest first.

![The Sign-ins tab for the last seven days, with a few sign-ins, a sign-out and a wrong password](/screenshots/general/users/sign-ins.png)

## Read what was done

1. Open the **Activity** tab. You see each table with how many rows were added, changed and deleted in the period.
2. Press a table to see its rows: **When**, **User**, **Action**, **Row** and **Document**. Only the latest 500 show; choose fewer days or one user to see the others.
3. Press a row to see its fields, with **Before** and **After**.
4. When the row belongs to a document, press **Open** to go to the document.

![The Activity tab: changes by table, with how many rows were added, changed and deleted](/screenshots/general/users/activity-change.png)

How actions are counted:

- The first version of a row counts as **Added**.
- A row that was switched off counts as **Deleted**. The row itself is still kept.
- Any other version counts as **Changed**.

An addition shows only **After**, a deletion only **Before**. Links show the name of what they point at. Passwords, codes and lockout counters are never shown. A row written by no user reads "System".

Nothing changes when you look.

:::tip
To see the history of a single row, such as one client or one product, open the row itself: its **History** tab shows its versions.
:::

## If it is refused

- **User activity is not in your menu.** Ask an administrator to give it to you or your role.
- **There is no such table**, or **there is no such row.** The table or row you opened can't be found. Go back to the list and choose it again.

## Related

- [Users and roles](/general/users/users-and-roles/)
- [Rights and menu access](/general/users/rights/)
- [Rules that hold everywhere](/start-here/rules/)
