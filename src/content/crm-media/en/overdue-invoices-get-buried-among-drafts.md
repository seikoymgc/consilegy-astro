---
title: "Overdue invoices get buried among drafts"
pain: "Drafts and settled invoices make it hard to find the invoices that need a payment check"
feature: "Filter the invoice list by Overdue"
screens: "Invoices / Overdue, Awaiting payment, Paid, All / Due, Status"
slug: "overdue-invoices-get-buried-among-drafts"
lang: "en"
category: "operate"
segment: "b2b"
edition: "b2b"
b2b_categories: ["standard", "contractor", "reseller"]
sources: "src/app/(dashboard)/invoices/page.tsx / src/app/(dashboard)/invoices/invoices-view.tsx / src/lib/invoices/calc.ts / src/lib/region/context.tsx / src/lib/i18n/format-date.ts / supabase/migrations/304_invoices.sql"
date: 2026-12-30
author: "Revenue CRM Customer Support"
---
You open the invoice list to check what needs attention, but it also contains unfinished drafts and invoices with payment already recorded. Reading every due date again turns a payment check into another search.

In Revenue CRM, **Overdue** narrows the **Invoices** list to invoices whose recorded due date has passed and whose payment date has not been recorded. Use it to choose what to investigate first. This guide is for teams using invoices in the standard, development and production, or reseller editions.

## Select Overdue at the top of Invoices

This changes the rows displayed. Selecting the filter does not send a reminder or mark anything paid.

Open **Invoices**, then select **Overdue** above the table. The number beside a state counts matching invoices loaded into this list. It is not a company-wide audit total or a sum of the amounts due. Select **All** to remove the state filter.

The available states are **Draft**, **Awaiting payment**, **Overdue**, **Paid** and **Void**. Keeping drafts separate from follow-up work makes it easier to decide what to check next. This guide covers Revenue CRM's own Invoices list. The separate Stripe action on a contact is outside its scope.

## The due date itself is still within the deadline

An invoice is overdue when its due date is earlier than today in the company's time zone and it has no recorded payment date. An invoice due today remains **Awaiting payment**.

Draft and void invoices are classified separately first. A recorded payment date makes an issued invoice **Paid**. A past date alone therefore does not determine which filter will contain a row.

Invoices with no due date will not appear as overdue merely because they have no payment date. After checking **Overdue**, also look at **Awaiting payment** for blank due dates. Otherwise, missing dates can stay outside the queue you are relying on.

## Check the invoice before contacting the customer

The filter identifies records to investigate. It does not prove that money has not reached your bank account.

On a desktop, the table includes **Billed to**, **Subject**, **Total (tax incl.)**, **Due** and **Status**. Select the matching invoice number to open its detail. On a phone, the billed-to name and subject appear below the invoice number, while the Due column is hidden. Select the invoice number to check the due date in the detail.

If a customer has paid but the payment date has not been entered on this invoice, the row may still be overdue. Before contacting the customer, ask whoever checks incoming payments to match the actual payment with the invoice. If the amount or due date seems wrong, verify the invoice with its owner first. Issued amounts and due dates cannot be edited in place; correction involves voiding and creating a new invoice, so do not proceed on your own. Once you have confirmed that the invoice has been paid in full, enter the payment date in **Paid on** and select **Mark as paid**. This records a date, not an amount. Do not use it for a partial payment, or the invoice will leave **Overdue**. Updating it requires edit access and a seat that permits writes.

The list contains invoices retrieved within your viewing permissions. Different users may see different counts. If you need a company-wide check, involve someone who can see the necessary records rather than assuming a missing row has been deleted. This screen does not page through every invoice. For a full check that includes older invoices, ask an administrator to verify the retrieved range against the underlying records. Zero displayed rows is not proof that no overdue invoices exist.

Reload the page after payment records change, or when checking across a date change. This keeps the check tied to the current records and day rather than an old view.

## Match one overdue invoice with the payment record

Choose one invoice in **Overdue** and check it with the person responsible for incoming payments. Decide whether the next action is to contact the customer or correct a record before taking that action.

The point is to turn a long list into a specific check with a clear owner.

To explore Revenue CRM, choose your edition in the [demo list](https://crm.consilegy.com/demos?edition=demo&lang=en). The development edition appears there as **Software & web development**.
