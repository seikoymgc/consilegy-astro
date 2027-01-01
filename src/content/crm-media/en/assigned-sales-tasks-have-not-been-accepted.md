---
title: "The sales task has an owner, but nobody has accepted it"
slug: "assigned-sales-tasks-have-not-been-accepted"
lang: "en"
category: "operate"
segment: "b2b"
edition: "b2b"
b2b_categories: ["standard", "contractor", "services", "reseller"]
pain: "The sales task has an owner, but nobody has accepted it"
feature: "Acknowledge an assigned sales task"
screens: "Tasks / Accept sales tasks / Show N more / Accept / Accept by"
sources: "src/components/sales-assignments.tsx / src/app/(dashboard)/tasks/page.tsx / src/lib/sales-assignments.ts / src/app/api/sales-assignments/route.ts / supabase/migrations/257_sales_followup_coordination.sql / supabase/migrations/259_sales_handoff_opt_in.sql / src/lib/sales-playbook-errors.ts / supabase/migrations/256_deal_sales_workflows.sql / src/app/(dashboard)/settings/settings-index.tsx / src/app/(dashboard)/settings/sales-playbooks/sales-playbooks-view.tsx / src/components/deal-next-action.tsx"
date: "2027-01-01"
author: "Revenue CRM Customer Support"
---
A task has an owner's name, but the owner has not read it. The manager thinks the handoff is complete; the person assigned may not even know they are expected to act.

In Revenue CRM, **Accept sales tasks** at the top of **Tasks** lets you acknowledge sales work assigned to you. Select **Accept** after checking what you are taking on. Acceptance records receipt of the assignment; it does not complete the task.

## Check the acceptance panel above the task list

Open **Tasks** and look for **Accept sales tasks** above the regular list. Check the title, your name and **Accept by** time. Owners and admins can also see other members' pending items from the fetched set, with their names and deadlines. Ordinary members see only their own items, so check with the recipient when you want to confirm work you assigned.

The panel initially shows three items. If **Show N more** appears, expand it to see the rest. Three visible items do not necessarily mean only three are waiting.

For work linked to a deal or contact, the title links to that related record. Read the context there, then return to Tasks. The Accept by time is shown in your device's local format and time zone, so say which time zone you mean when discussing it with a colleague abroad.

## Accept work after checking that you can own it

Select **Accept** beside an item assigned to you. Look for **Saved.** and check that the item leaves the pending-acceptance panel.

Accept does not let you choose a different owner. Even if your role lets you see someone else's pending items, the button is available only for your own assignments. If you cannot take the work on, do not select Accept. Discuss the handoff with the person responsible.

The assignment may change while you are reading it. If another owner has taken over or the task has been completed, saving can return a reload error. Refresh and check the current owner and state instead of assuming acceptance succeeded.

## Leaving this panel does not mean the work is done

Acceptance records that you received the work. It does not complete the task or contact the customer.

Continue the actual work through the regular task list or related deal. After you have actually carried out a deal's next action, choose one completion route:

- **To record agreements or commitments as well**, use the [meeting-record workflow](/en/crm/media/b2b/meeting-promises-nobody-tracks/) instead of **Complete & set next**. That workflow also completes the current next action and sets the new one.
- **To set the next action without that meeting record**, open **Next action & due date** on the deal. Enter the next action, owner and due date, then select **Complete & set next**.

Do not run both routes for the same completed action. If you cannot edit the record, check with the deal owner.

The panel tracks tasks connected to sales workflows, such as a deal's next action or commitments created from a meeting record. It is not a second list of every task, including every manually created one. Use the regular task list when the work you need is not in this panel.

## An empty panel is not a company-wide all-clear

The message **No tasks awaiting acceptance** refers only to this panel, not to all unfinished work.

The system fetches up to 200 pending assignment records, then shows ordinary members their own items from that set. With a large queue, an empty personal panel does not prove that nothing is waiting for you. If expected work is missing, check the regular task list and confirm with the person who assigned it.

## If you cannot accept in time

Do not assume a missed acceptance deadline will always transfer the work. The panel's note says unaccepted work is reassigned by the daily batch, but overdue acceptance is reassigned this way only when your organization has turned the setting on. It is off by default. To see whether it is on, an owner or admin can open **Settings → Sales playbooks** and look at the **Reassign sales tasks to an admin when not accepted in time** checkbox. Agree in advance whom to contact, and tell them as soon as you know you cannot take the work on in time.

## Start with one checked assignment

Start with one pending item. Check the customer, work and deadline before accepting it. If the person who handed it over needs to know, tell them.

Choose your edition from the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo&lang=en).
