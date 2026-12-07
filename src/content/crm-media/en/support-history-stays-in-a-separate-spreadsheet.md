---
title: "Your customer records moved. The support history is still in a spreadsheet."
slug: "support-history-stays-in-a-separate-spreadsheet"
lang: "en"
category: "input"
pain: "Customer records are in the system but previous inquiries and answers remain in a separate support spreadsheet"
feature: "Import support logs as tickets"
screens: "Tickets → Import CSV → Import preview → results"
segment: "b2b"
edition: "b2b"
b2b_categories: ["standard", "contractor", "services", "reseller"]
sources: "src/app/(dashboard)/tickets/page.tsx / src/app/(dashboard)/tickets/tickets-import-button.tsx / src/components/csv-import-dialog.tsx / src/lib/csv-import.ts / src/lib/crm/csv-import.ts / src/lib/crm/csv-import-http.ts / src/app/api/tickets/import/route.ts / src/lib/editions/index.ts / src/lib/personas.ts"
date: 2026-12-07
author: "Revenue CRM Customer Support"
---
Use **Import CSV** on **Tickets** to bring a separate support log into Revenue CRM. The inquiry and response can be preserved in a ticket linked to the customer. Start with a small set and check the links, not just the imported count.

Imagine moving your customer records into a shared system while leaving the old support log in an operations spreadsheet. A new colleague receives a familiar question but must first find that file, locate the customer and reconstruct the previous answer. The handover still depends on knowing where the separate history lives.

## Give each inquiry its own row

Use the first CSV row for column headings and one subsequent row per inquiry. Each record needs a **Subject** or **Description**. A row with neither is not imported.

Useful headings include **Date**, **Subject**, **Description**, **Response**, **Status**, **Customer name**, **Email**, **Company** and **Assignee**. Response text is appended to the ticket description; importing it does not send an email reply. Assignee means a user in your organization, identified by name or email. If no single user can be identified, a note is shown and the importing user becomes the ticket owner.

Write dates year first, such as `2026-12-01 14:30`. Month-first or day-first dates such as `12/01/2026` are not read. The row is imported with a note and receives the import time instead of the original date. The import interprets local date-times using the importing device’s time zone, so coordinate this when colleagues work in different zones. A blank status defaults to open; you can explicitly supply a value such as Resolved for an already completed inquiry.

## Check the recognized columns before importing

Open **Tickets** in the sidebar and select **Import CSV**. If the menu is hidden, choose **All** under **View** at the top of the sidebar.

![Support ticket CSV import and the accepted column names](/images/crm/media/screens/support-history-stays-in-a-separate-spreadsheet-1-en-2026-12b.webp)

*Actual authenticated demo screen. We opened the import dialog without uploading a file or creating any records.*

After choosing your CSV, inspect **Import preview** for recognized headings and garbled characters. It shows at most the first three rows, not a guarantee that every row will import. Correct unrecognized headings before proceeding.

Customers are matched by email, or by name and company when email is blank. Company names are matched to existing company records, so create any required companies first.

When an email column is present, review **Create and link a new contact when no contact has the email address**. It starts checked. Clear it if you do not want new contacts created; unmatched rows can then be imported without a contact link. By default, a row with a name but no email also creates a contact if no matching person is found. If the CSV has no email column, the checkbox is hidden. To turn creation off, include an Email column, even if its cells are blank, and clear the checkbox. Normalize name spellings before trying a small batch.

## Read the notes for records that were imported

After checking the columns and content, select **Import [count]**. Read **Errors (not imported)**, **Skipped (already exists)** and **Check these (imported)** separately.

A note is not necessarily a failed import. A ticket may have been created without a customer link. Read the row’s explanation and inspect the resulting record before deciding what to retry.

An existing ticket with the same received date-time, subject, contact and company is skipped. Changing the response in that row and importing again does not update the existing ticket. Rows with a blank or unreadable received date-time are imported again each time, so do not repeatedly upload the whole source file.

## Start with a small part of the old log

Import a small set, then confirm that each ticket retains the inquiry and response and is linked to the correct customer. For the next step, see [how to check inquiry history before a sales call](/en/crm/media/b2b/sales-call-starts-before-support-history-is-checked/).

Explore **Startups & SMBs (standard)** in the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo&lang=en). View the import dialog without uploading files or importing data into the shared demo.
