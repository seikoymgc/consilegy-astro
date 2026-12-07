---
title: "Check open support inquiries before making the expansion call"
slug: "sales-call-starts-before-support-history-is-checked"
lang: "en"
category: "operate"
pain: "A salesperson starts an expansion conversation without knowing that the customer is still waiting for a support answer"
feature: "Contact inquiry history"
screens: "Contacts → contact detail → Inquiries"
segment: "b2b"
edition: "b2b"
b2b_categories: ["standard", "contractor", "services", "reseller"]
sources: "src/app/(dashboard)/contacts/[id]/page.tsx / src/components/contact-support-history.tsx / src/components/app-sidebar.tsx"
date: 2026-12-06
author: "Revenue CRM Customer Support"
---
Before calling a customer about an additional service, open their contact record and check **Inquiries**. Revenue CRM brings linked support tickets and inbox conversations into that tab. If an issue is still open, establish what the customer is waiting for before starting the proposal.

Imagine an account manager calling with an expansion offer. The customer interrupts: “What about the question I sent last week?” The salesperson now needs to reconstruct a support exchange in the middle of the call. The customer has become the connection between two parts of the same business.

## Open the person you plan to call

Choose **Contacts** in the sidebar, open the individual’s record, then select **Inquiries**. A colleague at the same company is a different contact; their page is not a substitute for the person you will speak to.

![Inquiries tab on a sample contact record](/images/crm/media/screens/sales-call-starts-before-support-history-is-checked-1-en-2026-12.webp)

*An actual fictional demo record with no linked inquiries. The screenshot shows the empty-state message, not an example of a populated history. No records were added or changed.*

The tab shows tickets and conversations linked to that contact that you have permission to view. It is not a company-wide history or a guarantee that every exchange with the customer has been captured. If someone else at the customer’s company raised the support request, check that person’s contact record too.

## Read the status and understand the date

Ticket rows show the subject, status and creation date. Conversation rows show the inbox name, subject, status and last-message date. A conversation without a last-message timestamp uses its creation date.

The page retrieves up to 50 tickets by newest creation date and up to 50 conversations by newest last message, then combines the results in date order. A ticket’s position therefore does not tell you when someone last worked on it.

Use **Open**, **Pending**, and a conversation’s **Snoozed** status as reasons to inspect the issue. A **Resolved** label is useful context, but it cannot establish on its own whether the customer accepted the answer or whether the issue affects your proposed next step.

## Tickets open directly; conversations take you to the inbox

Selecting a ticket subject opens that ticket’s detail page. Selecting a conversation subject opens **Inbox**, not that exact conversation.

Note the inbox name and subject before leaving the contact. Select the relevant conversation in the inbox, then ask its handler a concrete question such as whether the promised answer has been sent. That is more useful than asking the customer to explain the whole issue again.

An empty tab does not prove that no inquiry exists. An exchange might not be linked to this contact, or you might not have access to it. If the customer has mentioned a support request that you cannot find, check with the person handling it. Missing history is not evidence of resolution.

## Start with one call on today’s list

Choose one customer you intend to approach about an additional service. Check **Inquiries** for open or pending records and snoozed conversations, and confirm any outstanding answer with the responsible colleague before making the call.

The tab does not send a reply or resolve the issue for you. It gives you a place to decide what the next conversation needs to address first.

Explore **Startups & SMBs (standard)** in the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo&lang=en). View a contact’s **Inquiries** tab without adding records or changing statuses in the shared demo.
