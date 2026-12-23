---
title: Approvals
description: Approval limits per role, which documents wait for approval, and how to approve them by hand.
sidebar:
  order: 5
---

Some document types need approval. A document of such a type whose total is over its writer's limit cannot be posted, or turned into the next document, until someone approves it by hand.

**Where:** Documents › Approvals. The bell in the top bar shows how many documents wait for you, and opens Approvals. Home shows the same number in **To approve**. Limits: Users and rights › Approval limits.
**Who:** the Approvals screen in your menu and a limit that covers the document, or an administrator. Only administrators set limits.

## How it works

- **Which types:** those marked "Over the limit of its writer it waits for approval" under System settings › Document types › the type › General. In the starter configuration: purchase request and purchase order.
- **Limits:** one row per role, with the largest total (VAT included, in the company currency) its documents may reach. A limit counts for the whole company, not per type.
- **No limits, no waiting:** a company with no limit rows approves nothing, so nothing waits.
- **The writer** is the user who first saved the document. Someone who saved it later does not count.
- **A document waits** when its total is over the highest limit among the writer's roles. Once a company has any limit, a role without a row counts as 0.
- **Changing clears it:** saving an approved document clears the approval, and it is judged again.

## Set a limit

1. Open Users and rights › Approval limits.
2. Press **Add**, choose the **Role** and type the **Limit**.
3. Press **Save**.

The limit applies from the next check. To remove one, open the row and press **Switch off…**. With no rows left, nothing waits.

![The Approval limits list with Seller at 1,000 and Finance at 10,000](/screenshots/general/documents/approval-limits.png)

## See what waits

Open Documents › Approvals. You see the waiting documents, oldest first: document, type, client or supplier, date, who wrote it and the total. "Nothing waits for approval." when the list is empty.

![The Approvals list: purchase order POR0 of 1,298.88 written by Conor Murphy, with Approve](/screenshots/activities/wholesale/approvals.png)

The [Wholesale](/activities/wholesale/#a-purchase-order-that-needs-approval) scenario shows a whole approval, from the limit to the invoice.

## Approve a document

1. Press **Approve** on the row.

The document leaves the list, and your name and the time are recorded. It can now be posted, and the next document can be made from it. Nothing else changes.

**Approve** is off, with "Over your approval limit", when your highest limit is below the total. An administrator may approve any document.

:::note
There is no refuse button. If you do not approve, leave it. The writer can change the document or switch it off.
:::

## If it is refused

- **It waits for approval**: shown when someone tries to post the document or make the next one from it.
- **This document does not wait for approval**: its type needs none, it is already approved, or it is within its writer's limit.
- **This document is over your approval limit.**

## Related

- [Making one document from another](/general/documents/flows/)
- [The life of a document](/general/documents/life-cycle/)
- [Rules that hold everywhere](/start-here/rules/)
