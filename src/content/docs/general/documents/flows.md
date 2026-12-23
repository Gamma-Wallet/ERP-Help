---
title: Making one document from another
description: Turn an offer into an order or invoice, bill a contract, repeat a document for another day, and see the chain of linked documents.
sidebar:
  order: 4
---

A document can make the next document of a chain: offer to order, order to invoice, contract to invoice. You can also repeat any document for another day. Which document may make which is your company's configuration.

**Where:** a saved document › **More** (group **Create**: **Repeat** and the documents it can make), and the **Linked documents** tab. The allowed chains are set under System settings › Document flows.
**Who:** the target document type given to you, and write rights on its category.

## Make the next document

1. Open the document and press **More**. Under **Create**, pick the type to make. A greyed item cannot be taken now: hover over it to see why.
2. An unsaved document is saved first.

![The More menu of a posted sales offer: Print and E-mail under Send; Repeat, invoice, order and contract under Create](/screenshots/general/documents/generate-menu.png)

A new **draft** of the target type opens, for you to check and post.

- **Copied:** the lines, the From and To sides, the payment method.
- **Set:** today's dates, a new number, a link to the source.
- **Not copied:** the type's own properties, their number, the due date.

The source does not change. One exception: an invoice made from a contract with a billing plan moves the plan's next date on.

## Typical chains

In the starter configuration, for example:

| From | To | Only once? |
|------|----|-----------|
| Sales offer | Sales contract, sales invoice or sales order | Yes |
| Sales order | Sales invoice, goods | Yes |
| Sales or purchase contract | The invoice of the same kind | No, until the contract's end date |
| Purchase request | Purchase order | Yes |
| Purchase order | Purchase invoice, goods | Yes |
| Repair intake | Repair offer | No |
| Repair offer | Sales invoice, services, once accepted | Yes |

## When a flow cannot be taken

- **It waits for approval.** See [Approvals](/general/documents/approvals/).
- **The client has not accepted it**, on a flow that needs acceptance.
- **Post it first**: an invoice is made only from a posted offer, order or contract.
- **That document type has no rows of this kind**: the target must take the same kinds of line.
- **A document of this type was already made from it**, on a once-only flow.
- **It ended on {date}**, for example after a contract's end date.

Any refusal of saving the new draft applies too, such as stock.

## Repeat a document

For recurring journals and anything else you do again. Any saved document, draft or posted, can be repeated.

1. Press **Repeat**.
2. Set the date. Today is proposed.
3. Tick **Post it straight away** if you want.
4. Press **Repeat**.

A copy of the document and its lines is made for that day and opens on the screen. Their number is left empty. A reversal cannot be repeated.

:::note
Nothing repeats by itself. A person repeats the document each time it is due.
:::

## See linked documents

Open the **Linked documents** tab. It shows what this document reverses, each document it was made from, and each document made from it, with "(draft)" where unposted. A payment's link to the invoices it covers shows here too.

## Set up a flow (administrators)

1. Open System settings › Document flows and press **Add**.
2. Choose the **Source type** and **Target type**.
3. Tick **Once** if a source makes only one target, and **Needs acceptance** if the client must accept first. Optionally choose the source's date after which it makes nothing more.
4. Press **Save**.

The target type must hold every kind of line the source holds.

## Related

- [The life of a document](/general/documents/life-cycle/)
- [Approvals](/general/documents/approvals/)
- [Rules that hold everywhere](/start-here/rules/)
