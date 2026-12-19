---
title: Approval limits
description: Up to what total a role's documents pass without approval, and up to what total the role may approve others' documents.
sidebar:
  order: 3
---

An approval limit says, for a role, up to what total its users' documents pass without approval, and up to what total they may approve. A company with no limits approves nothing: no document ever waits.

**Where:** Users and rights › Approval limits.
**Who:** anyone with it in their menu can read the limits. An administrator changes them.

## How it works

- Limits apply only to document types marked **Over the limit of its writer it waits for approval**. In the starter pack these are the **purchase request** and the **purchase order**. An administrator sets the mark on System settings › Document types › the type › **General**. See [Document types](/general/setup/document-types/).
- A limit is the largest total, **with VAT**, in the company's currency.
- A document is over the limit when its total is above the highest limit of the roles of the user who **wrote** it. That is the user who made its first version, not whoever saved it last. A writer with no limit stands at 0.
- A document over the limit can't be posted, or turned into the next document, until someone approves it by hand.
- An administrator may approve any document. Anyone else may approve when one of their roles has a limit and their highest limit covers the total.
- Changing a document clears its approval, so it must be approved again.

### An example

The role Seller has a limit of 1,000 and the role Finance a limit of 10,000.

- A seller writes a purchase order of 800 with VAT. It is under their limit and can be posted at once.
- A seller writes a purchase order of 2,500. It waits for approval.
- A user with the Finance role can approve it, because 10,000 covers 2,500. A purchase order of 12,000 would need an administrator.

## Set a limit

1. Open Users and rights › Approval limits.
2. Press **Add**, or press a row.
3. Choose the **Role** and type the **Limit**.
4. Press **Save**.

![The Approval limits list with Seller at 1,000 and Finance at 10,000](/screenshots/general/users/approval-limits.png)

The limit applies from the next check. Documents that wait are listed in Documents › Approvals. See [Approvals](/general/documents/approvals/).

## Remove a limit

1. Press the row, then **Switch off…**
2. Confirm.

The row stops counting; nothing is deleted. With no rows left, nothing in the company waits.

## If it is refused

- **It waits for approval.** The document is over its writer's limit. Someone with a high enough limit, or an administrator, approves it in Documents › Approvals.
- **Only an administrator changes the configuration.** Ask an administrator to set the limit.

## Related

- [Approvals](/general/documents/approvals/)
- [Users and roles](/general/users/users-and-roles/)
- [Document types](/general/setup/document-types/)
- [Document life cycle](/general/documents/life-cycle/)
