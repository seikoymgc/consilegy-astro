---
title: "A partner made the introduction. What happened to the deal?"
slug: "partner-referrals-lost-after-the-introduction"
lang: "en"
category: "operate"
pain: "The referring partner, referred customer and deal outcome are recorded in separate places"
feature: "Referrals tab on companies and contacts"
screens: "Company or contact → Referrals → Log a referral → Save"
segment: "b2b"
edition: "b2b"
b2b_categories: ["standard", "contractor", "services", "reseller"]
sources: "src/components/partner-referrals-panel.tsx / src/lib/partner-referrals.ts / src/app/api/partner-referrals/route.ts / src/app/api/partner-referrals/[id]/route.ts / src/app/(dashboard)/partner-referrals/page.tsx / src/app/(dashboard)/partner-referrals/partner-referrals-overview.tsx / src/app/(dashboard)/companies/[id]/page.tsx / src/app/(dashboard)/contacts/[id]/page.tsx / src/components/app-sidebar.tsx / src/lib/personas.ts / supabase/migrations/295_partner_referrals.sql / src/app/demos/demos-client.tsx / src/app/(dashboard)/deals/[id]/page.tsx"
date: 2026-12-05
author: "Revenue CRM Customer Support"
---
After a partner introduces a potential customer, log the introduction under **Referrals** on the partner’s company or contact record. Revenue CRM keeps the referring relationship and its progress together, so you can answer the partner’s next question without reconstructing the conversation.

Imagine a consulting firm receiving an introduction. The salesperson creates a deal, but the referring partner’s involvement stays in chat. When the partner asks what happened, someone searches both systems. Accepting the introduction and reporting the outcome have become disconnected jobs.

## Open the partner, then identify the referred customer

The **Referrals** tab records introductions exchanged with the company or person whose page you opened. Keep the referring partner separate from the customer they introduced.

![Referral entry form on a sample company](/images/crm/media/screens/partner-referrals-lost-after-the-introduction-1-en-2026-12.webp)

*The entry form in a fictional shared demo. No information was entered, saved or deleted during capture.*

Agree whether the team records a relationship against the partner company or an individual contact. Splitting the same relationship across both creates separate places to check.

## Set the direction before recording the request

Select **Log a referral**, then **They referred someone to me** for an incoming introduction. The form opens with **I referred someone to them** selected. Switch it for an incoming introduction; leave it selected for an outgoing one.

Under **Customer**, choose **Pick a contact** or **Pick a company**. If the customer is not in the system yet, you can type a name instead. Typing a name creates a referral entry, not a new contact record.

Use **What for** to describe the request and **Date** for the actual introduction date. A short description such as “looking for outside PR support” gives the next colleague a reason for the introduction. Include only the information needed to handle that request.

## Link your deal when there is one

Selecting your own **Deal** makes the referral’s outcome follow the deal stage: in progress, won or lost. That takes precedence over a manually selected referral status.

For an incoming referral, saving also fills the deal’s lead source with Referral if it was empty. An existing lead source is left in place.

Without a linked deal, choose **Introduced**, **In progress**, **Won** or **Lost** under **Status**, then select **Save**. Check the saved customer, description, date and status. You can later change the status on an unlinked row. The system cannot discover an outcome that is known only to your partner.

A second save of the same introduction creates another record. Check for an existing entry first. Update its status when the situation changes, rather than recording a second introduction.

## Start with one introduction from this week

Choose the partner record, identify the referred customer, and add the request and date. Link the existing deal or record the current status. The first useful result is one introduction you can find again when the partner asks about it.

**Referral partners** in the sidebar shows recorded partners and the counts referred out, referred in and won. If it is not in the menu, select **All** under **View**. This guide uses the company or contact page; a deal’s **Referrals** tab can also log an introduction. Return to the same record when you report the result, rather than treating the introduction as finished once the names are exchanged.

Explore **Startups & SMBs (standard)** in the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo&lang=en). Open the entry form without saving, changing statuses or deleting records in the shared demo.
