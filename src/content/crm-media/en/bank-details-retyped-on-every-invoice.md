---
title: "Bank details get copied into every invoice"
slug: "bank-details-retyped-on-every-invoice"
lang: "en"
category: "setup"
segment: "b2b"
edition: "b2b"
b2b_categories: ["standard", "contractor", "reseller"]
pain: "Bank details get copied into every invoice"
feature: "Shared issuer and bank settings"
screens: "Invoices / Issuer & bank details / Save / Japanese PDF, English PDF"
sources: "src/app/(dashboard)/invoices/settings/page.tsx / src/app/(dashboard)/invoices/settings/invoice-settings-form.tsx / src/app/(print)/invoices/[id]/print/page.tsx / src/app/(print)/invoices/[id]/print/invoice-print-view.tsx / supabase/migrations/305_invoice_intl_format.sql / src/app/(dashboard)/invoices/invoices-view.tsx / src/app/(dashboard)/invoices/[id]/invoice-detail.tsx / src/components/page-table.tsx / supabase/migrations/304_invoices.sql"
date: "2026-12-31"
author: "Revenue CRM Customer Support"
---
Every invoice needs the same company address and payment instructions, yet someone still copies them from an older document. Change the bank details once, and an English-language version can quietly keep the previous account.

Revenue CRM's **Invoices** area has shared **Issuer & bank details**. An owner or admin saves the company information in Japanese and English, then checks a draft before issuing it. Draft print views use the saved settings, and issuing captures them on that invoice. You do not need to copy the details from an older document each time. This guide covers teams using invoices in the standard, development and production, or reseller editions.

## Set the issuer once, separately from the customer

The issuer settings hold your company's details, not the billing address for one customer. Have the approved business address and bank instructions ready before editing them.

Open **Invoices**, then **Issuer & bank details** at the top. **Issuer name**, **Issuer address** and **Bank details** each have Japanese and English fields. Enter the required information, check the shared **Contact (email, phone)** field, and select **Save**.

Look for **Saved**, then reopen the page to check the values. Faint example text inside an empty field is not proof that information has been saved.

Only owners and admins can change these settings. Ask an admin if the fields are unavailable to your role. If saving fails, do not assume the change took effect. Ask your workspace owner to check whether your CRM seat allows editing; a view-only seat cannot save these settings.

The Issuer & bank details page also shows a **Tax registration number**, with **Open settings** leading to a separate settings screen. It is not an editable field on this page. Updating an address or bank instructions does not require changing the company's country or tax settings at the same time.

## An empty English field does not trigger translation

Prepare the company name, address and bank instructions you want on an English invoice. The system does not translate an empty field for you.

For the address and bank details, the print page uses the other language's value when the selected language's field is empty. Japanese payment instructions can therefore appear on an English invoice. If an old English bank account remains in the field, that value will be used instead of your newly updated Japanese instructions. Review both versions when an account changes.

The issuer name follows a separate rule. If the Japanese issuer-name field is empty, the Japanese invoice uses your organization's name as set in Revenue CRM. If the English issuer-name field is empty, the English invoice uses the Japanese issuer name, or that organization name if both fields are empty.

Check account names and routing instructions with the person responsible for receiving payments. These settings control what the invoice displays. They do not change an account at the bank or initiate a transfer.

## Check a draft in the Japanese and English PDF views

Saving the shared settings and issuing an invoice are separate actions. Use an unissued draft to inspect the result first.

Return to **Invoices** and select **(Draft)** in the invoice-number column to open the draft's details. Open **Japanese PDF** and **English PDF** to check the issuer and payment instructions in both print views. You do not need to select **Issue** just to inspect them.

## Issued invoices keep their original details

An issued invoice stores the issuer details captured when it was issued. Updating the shared settings will not replace the bank instructions on an older invoice.

If an invoice already sent to a customer is wrong, involve the payment owner and the person responsible for issuing it. Decide whether it needs to be voided and recreated, and what to tell the customer. Saving these settings does not notify customers about an account change.

Start by comparing the approved bank instructions with both language fields, then inspect one unissued draft. In your pre-issue check, confirm where the payment will go as well as the amount. If you have no draft yet, prepare the next invoice first; the [quote-to-invoice guide](/en/crm/media/b2b/retyping-quote-items-to-create-an-invoice/) covers that route.

Choose your edition from the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo&lang=en). The development edition appears there as **Software & web development**.
