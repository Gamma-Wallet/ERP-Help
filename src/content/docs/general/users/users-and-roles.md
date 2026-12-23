---
title: Users and roles
description: How to add the people who sign in, give them a user name, password and places to work, and group their rights in roles.
sidebar:
  order: 1
---

A user is a person who signs in to Gamma ERP. There is no public sign-up: the first administrator is made with the company, and that administrator makes every other user. A role groups rights, so you give them once to the role instead of to each user.

:::note
Users are not employees. A user is a sign-in; an employee is a record of the company's staff. The two are kept apart and are never linked.
:::

**Where:** Users and rights › Users. Roles are changed in Users and rights › Roles.
**Who:** adding and changing users needs Write on the user's role. The **Sign-in** and **Cost centres** tabs, and Users and rights › Roles, are for administrators only.

## Add a user

1. Choose a role on the left and press **New**.
2. Fill in the **Name**. The type is Staff.
3. In **Categories** choose the user's roles. The role chosen on the left is already there.
4. Press **Save**.

![A user open on the Sign-in tab: user name, e-mail address, new password and the user's Claude tokens](/screenshots/general/users/user-form.png)

The user now exists but can't sign in yet. They need a user name, a password and at least one cost centre to work at.

### Give a user name

1. Open the user, then the **Sign-in** tab.
2. Type the **User name** and press **Set**.

A user name has 3 to 64 letters, digits, dots, dashes or underscores, and is kept in lower case. It must be unique across the whole system, other companies included, because you sign in before the company is known.

### Set the e-mail address

On the **Sign-in** tab type the **E-mail address** and press **Set**. A forgotten password's code goes here. See [Forgotten password](/start-here/forgotten-password/).

### Set a password

1. On the **Sign-in** tab type the **New password** (at least 12 characters).
2. Press **Set**.

Tell the user the password by your own means. At their next sign-in they must choose their own password first. Setting a password also ends a lockout. See [First sign-in](/start-here/first-sign-in/).

### Choose where the user works

1. Open the **Cost centres** tab.
2. Choose the cost centres and press **Save**.

The user picks one of them when they sign in; with only one, it is taken straight away. They may also work at any company below a linked cost centre. You can only link your own place and what is below it. See [Where you work](/start-here/where-you-work/).

## Change a user's roles

Open the user, add or remove roles in **Categories**, and press **Save**. Their rights, menu and approval limit change with their roles.

## Claude tokens

An administrator can see another user's Claude tokens and switch one off, for example when a laptop is lost: the user's **Sign-in** tab › **Claude tokens**. The token stops working at once. Each token shows when it ends ("Expired" once passed). Each user handles their own tokens in the account menu. See [Do it with Claude](/start-here/with-claude/).

## Favourites and saved views

Each user's **Favourites** (up to 50) and saved list views belong to them, per company. A shared view shows to every user of the company.

## Switch a user off

Open the user, press **Switch off…** and confirm. The user leaves the lists and can no longer sign in. Their history stays.

A user who has lost every role is listed to administrators under **Without a role**. Open it, give it a role and save.

## Roles

A user can hold several roles. Their rights are their own plus those of each role, added together.

The starter pack proposes these roles:

| Role | What the pack gives it |
|---|---|
| Administrator | Every right: its users are administrators |
| Finance, Seller, Warehouse keeper, IT, Consultant | Nothing yet |
| Production point | The production point display and the Production document type |
| Technician | The repair board, with repair intake, repair offer and service invoice |
| Waiter | The point of sale: orders, receipts and receipts of money |
| Cashier | As Waiter, plus shifts and money out of the cash desk |

A role that was given nothing sees nothing until an administrator gives it menu items and rights. What the pack gives is only a proposal: an administrator can change it. See [Rights and menu access](/general/users/rights/).

### Administrators

A role with **Is administrator** ticked makes its users administrators. They have every right, still only at their place and below. Only an administrator changes configuration, rights, user names, passwords, e-mail addresses and where users work, sees the whole menu, and gives document types to users.

### Add or change a role

1. Open Users and rights › Roles.
2. Press **Add**, or press a role.
3. Fill in **Code** and **Name**. Tick **Is administrator** if its users should be administrators. Set the **Sort order**.
4. Press **Save**.

The role can now be chosen on a user, in Rights, on a document type and in Approval limits.

## If it is refused

- **The user name is taken.** Names are unique across every company; choose another.
- **A password has at least 12 characters.**
- **Only an administrator changes rights and where users work.**
- **There is no cost centre here.** You can only link your place and those below it.

## Related

- [Rights and menu access](/general/users/rights/)
- [Approval limits](/general/users/approval-limits/)
- [User activity](/general/users/user-activity/)
- [First sign-in](/start-here/first-sign-in/)
