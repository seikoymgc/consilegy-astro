---
title: "Retyping quote line items just to create an invoice"
slug: "retyping-quote-items-to-create-an-invoice"
lang: "en"
category: "input"
pain: "Re-entering agreed quote items creates another document to reconcile before billing"
feature: "Create an invoice draft from a quote"
screens: "Quote detail: Create invoice / New invoice / Create draft / Invoice detail"
segment: "b2b"
edition: "b2b"
b2b_categories: ["standard", "contractor", "reseller"]
sources: "src/app/(dashboard)/quotes/[id]/quote-detail.tsx / src/app/(dashboard)/invoices/new/page.tsx / src/app/(dashboard)/invoices/new/new-invoice-form.tsx / src/app/(dashboard)/invoices/invoice-fields.tsx / src/app/(dashboard)/invoices/[id]/invoice-detail.tsx / supabase/migrations/304_invoices.sql / src/lib/editions/index.ts / src/app/(dashboard)/invoices/invoices-view.tsx / src/lib/region/index.ts / src/app/(dashboard)/invoices/settings/invoice-settings-form.tsx"
date: 2026-12-29
author: "Revenue CRM Customer Support"
---
A customer has agreed to a quote. To bill them, someone now copies the same items, quantities and prices into another document, then checks the invoice against the quote. Matching the total is only part of that check: the item descriptions and billing details also have to be right.

In Revenue CRM, you can start an invoice draft from the quote. That moves the work from re-entering line items to reviewing the copied items and completing the billing details. This guide is for teams on the Startups & SMBs (standard), Development and production, and SaaS resellers editions who work with quotes.

## Start from the quote, rather than a blank invoice

The quote's **Create invoice** button carries its items, quantities, unit prices and line-level tax rates into an invoice draft. Open the quote you intend to bill, then select that button.

On **New invoice**, a message names the source quote and states how many line items will be copied. Check it before continuing.

Before selecting **Create draft**, look for the message beginning **This quote already has invoices**. If it appears, open those links first: the quote may already have a draft or an issued invoice. The warning does not prevent another one from being created.

The subject and links to the company, contact and deal are also carried across, except for deleted linked records.

The billed-to company, attention name and billing address are initially filled from those linked records. Check them against the customer's billing instructions; a sales contact is not necessarily the person who should receive an invoice.

## Complete the billing terms that the quote does not supply

Copying the items does not complete the invoice. Fields such as **Due date**, **Service date (or start)**, **Service end date** and **PO number** start empty and need to be filled where relevant. If your company is set to Japan, a service date is required before you can issue the invoice. At least the billed-to company name or attention name must also be entered before issue. The quote's notes do not automatically become the invoice's notes.

**Issue date** also starts empty. Leaving it empty means the date will be set when you later issue the invoice. Choose **Invoice language** deliberately: its initial value can depend on the billing country, rather than simply matching your interface language.

The quote's currency is carried over and cannot be changed here or by editing the draft. Changing unit prices does not change that currency. Invoices support JPY, USD, TWD and SGD. If the customer needs a different supported currency, confirm that choice and the amounts, then open **Invoices** and select **New invoice** without starting from the quote. That route lets you select **Currency**, but does not copy the items or link the invoice to the quote. Do not issue an old-currency draft you have already created.

If your company is set to Japan and has a registration number, a foreign-currency invoice with consumption tax also requires a yen exchange rate before issue. In the draft detail, check **Exchange rate** near the totals.

For international billing, enter any required customer tax ID and confirm the customer's purchasing requirements. Creating a draft is not a check that the invoice meets every local tax or accounting requirement.

## Create the draft, then check the copied lines

Select **Create draft** to save and open the invoice detail. Compare the items, quantities, prices, tax rates and total with the source quote. This action does not issue or send the invoice.

Before issuing, open **Invoices** and check your company name, address and payment details under **Issuer & bank details**. Check the displayed tax registration number too, if you use one. The issuer and payment details are copied onto the invoice when it is issued; changing the settings later does not update an issued invoice. Ask an administrator to check them if you cannot change the settings.

A draft has no invoice number yet. The number is assigned when you use **Issue**. Do not issue an unchecked invoice just to obtain a number. While it is a draft, use **Edit** or the line-item controls to correct it. Once issued, it cannot be edited; you would have to void it and create a new one. The voided number is kept.

If creation reports a failure, check the invoice list and source quote before trying again. View-only seats cannot create invoices. You also need permission for the relevant quote and invoice records. Ask an administrator if you cannot complete the operation.

## Start with the next quote you need to bill

For one upcoming invoice, use **Create invoice** on its source quote. Check the copied lines and complete the billing details before you issue it.

The useful change is small: stop spending the first part of billing on copying information that is already recorded, and use that time to check what you are actually charging.

To explore the product first, choose your edition in the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo&lang=en). The development edition appears there as **Software & web development**.
