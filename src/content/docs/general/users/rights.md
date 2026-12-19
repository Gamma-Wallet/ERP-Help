---
title: Rights and menu access
description: How an administrator decides which menu items, register categories and document types each user and role may see and use.
sidebar:
  order: 2
---

Three things decide what a person can do in Gamma ERP: the **menu items** they were given, their **rights** on each category of each register, and the **document types** given to them. Each can be given to a user or to a role, and a user's own and their roles' are added together. Administrators have everything.

**Where:** Users and rights › Rights, with the views **Registers** and **Menu**. Document types are given on System settings › Document types › the type › **Users**.
**Who:** an administrator. The Rights screen is shown to nobody else and can't be given.

## Menu access

The menu is not only what you see: it is also the rule on the server. A screen, a report or an action you were not given in your menu is refused, on the screens and through Claude alike.

How the menu is worked out:

- An administrator sees every item.
- Anyone else sees the items given to them or to one of their roles, everything under those, and the folders above them.
- A documents item lists only the document types of its category that were given to the user. A new type shows up without changing the menu.
- An empty folder, or a documents item with no type given, is left out.
- The menu is the one of the company you work at.

Until an administrator gives items, only administrators see the menu. The starter pack gives a few to its roles: Production point display to Production point, Repair board to Technician, Point of sale to Waiter, and Point of sale and Shifts to Cashier.

### Give menu items

1. Open Users and rights › Rights.
2. Choose **Roles** or **Users**, then the role or the user.
3. Choose the view **Menu**.
4. Tick **May see** on an item. Items under a ticked item come with it; they show ticked and can't be changed.
5. Press **Save**.

![The Rights screen on the Menu view for the role Cashier](/screenshots/general/users/rights-menu.png)

The user or role now holds exactly these items of this company's menu. Another company's menu stays as it was.

## Rights on registers

Rights say what a user or role may do with each **category** of each register: clients and suppliers, products and services, cost centres, accounts, units, opportunities, employees, users, transaction types and documents.

| Right | What it does |
|---|---|
| Read all | Shows every row of the category |
| Read own | Shows only the rows given to the user or their roles on the row's Access tab |
| Write | Adds, changes and switches off rows of the category, and shows them all |
| Forward | Shows every row of the category |

You also only ever see rows of your place and the places below it.

### Give rights

1. Open Users and rights › Rights.
2. Choose **Roles** or **Users**, then the role or the user.
3. Keep the view on **Registers**.
4. Tick the rights per category.
5. Press **Save**.

![The Registers view of the Rights screen for the role Seller](/screenshots/general/users/rights-registers.png)

The rights become exactly what is ticked; rights you untick are switched off. One **Save** stores both views, Registers and Menu. If you changed your own rights, the screens read them again.

## Document types

To write a document, a user needs **both** Write on the document's category **and** the document type given to them or their role.

1. Open System settings › Document types and choose the type.
2. Open the **Users** tab.
3. Choose the users and roles, and press **Save**.

Only those chosen see the type in their menu and lists, and may write its documents. An administrator always has every type. For example, a waiter is refused a purchase invoice because that type is not given to the Waiter role. See [Document types](/general/setup/document-types/).

:::tip
Give rights to roles rather than to single users. When someone changes job, you change their role, and their menu, rights and approval limit follow.
:::

## If it is refused

- **This screen is not in your menu.** The user, or one of their roles, needs the menu item.
- **This is not an item that can be given.** Rights and Menu are for administrators only.
- **Only an administrator changes rights.**
- **Only an administrator gives document types to users.**

## Related

- [Users and roles](/general/users/users-and-roles/)
- [Approval limits](/general/users/approval-limits/)
- [Document types](/general/setup/document-types/)
- [Finding your way](/start-here/finding-your-way/)
