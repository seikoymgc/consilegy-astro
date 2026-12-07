---
title: "Check weekly team capacity before promising a new project start"
slug: "new-project-promised-before-checking-team-capacity"
lang: "en"
category: "operate"
pain: "A project start is promised before anyone checks the delivery team’s existing allocations"
feature: "Capacity calendar allocations"
screens: "Capacity calendar → member/week cell → Allocation → Allocate"
segment: "b2b"
edition: "b2b"
b2b_categories: ["contractor", "services"]
sources: "src/app/(dashboard)/resources/page.tsx / src/app/(dashboard)/resources/resources-view.tsx / src/app/(dashboard)/resources/capacity-calendar.tsx / src/app/(dashboard)/resources/resource-dialogs.tsx / src/app/api/resources/allocations/route.ts / src/app/api/resources/allocations/[id]/route.ts / src/lib/delivery/capacity.ts / src/lib/editions/index.ts / src/app/demos/demos-client.tsx"
date: 2026-12-03
author: "Revenue CRM Customer Support"
---
Before agreeing a project start date, check the delivery team’s weekly allocations. Revenue CRM’s **Capacity calendar** records the deal, member, date range and days per week, so you can see where work overlaps.

Imagine a small agency confirming a start date while another manager is assigning the same specialist to an existing client. Both conversations may be reasonable. The problem is that agreed work has not reached the shared plan, and the client hears a revised date after the promise.

## Compare days per week, not the number of projects

A person assigned to one engagement is not necessarily fully booked. For software, web development and consulting teams, compare each member’s weekly capacity with the days allocated across projects.

A cell shows allocated days divided by capacity. As a calculation example, a member with five days of capacity and two overlapping allocations of two days each would show 4/5 for a full Monday-to-Friday week. This is a planning total, not a timesheet or a reservation for particular weekdays.

## Open the week and check existing allocations first

An owner, admin or manager can open **Capacity calendar** and click the cell at the intersection of a member and a week. The **Allocation** dialog lists any overlapping entries under **Allocations this week**.

Check the deal, member and full date range before adding anything. **Allocate** creates another entry; it does not overwrite an existing one. Entering the same commitment again adds its load again. There is no screen for editing a saved allocation. To change its dates, days per week or member, delete the original allocation and register the replacement.

Use saved allocations for work whose staffing and dates the team has agreed. Saving changes the live plan. It is not a private what-if calculation.

## Add the agreed work, then read the affected weeks

Choose **Deal** and **Member**, enter **Start**, **End** and **Days/week**, then select **Allocate**. Opening a cell prefills the member and that week’s Monday and Friday, so adjust those dates to the actual assignment. **Add allocation** at the top is another entry point.

The picker includes open and won deals drawn from the 300 most recently created records outside the trash; lost deals are excluded. A missing entry is not a reason to create a duplicate deal. Check whether the intended record is included. The member picker uses active resource members.

The calendar displays 12 weeks starting with the current week. After saving, inspect the assignment’s start-to-end range within those visible weeks. Partial weeks are prorated according to the date range’s overlap with Monday through Friday. Two days per week does not book Tuesday and Thursday, for example.

The system does not block allocations that exceed capacity. A successful save is not approval to accept more work. If a week is overloaded, agree which member, assignment period or client start date needs to change.

## Start with one commitment that is already agreed

Choose one recently agreed project. Confirm its member and dates, check that it is not already allocated, and add it once. Read the overlapping weeks together before answering the next request.

The trash button beside an existing entry deletes that entire allocation, not just its share in the selected week. It is deleted immediately, without a confirmation step. Apart from correcting an allocation, do not use deletion as a casual way to clear a planning experiment. Begin by making the real plan accurate.

Open the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-services&lang=en) and choose **Consulting & marketing support** to explore the screen. In the shared demo, view the dialog without saving or deleting allocations.
