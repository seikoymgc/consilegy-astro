---
title: "A team member is on the capacity plan, but cannot see their own workload"
slug: "team-member-cannot-see-their-own-capacity"
lang: "en"
category: "setup"
pain: "Managers can see a resource row and its allocations while the person logging in cannot see their own row."
feature: "Link an existing resource member to an existing workspace login account"
screens: "Capacity → member name → Edit member → Login account → Save"
segment: "b2b"
edition: "b2b"
b2b_categories: ["contractor", "services"]
sources: "src/app/(dashboard)/resources/page.tsx / src/app/(dashboard)/resources/resources-view.tsx / src/app/(dashboard)/resources/capacity-calendar.tsx / src/app/(dashboard)/resources/resource-dialogs.tsx / src/app/api/resources/members/[id]/route.ts / src/lib/resource-member-profile.ts / supabase/migrations/105_active_org_rls_hardening.sql / src/lib/editions/index.ts / src/components/app-sidebar.tsx / src/app/demos/demos-client.tsx"
date: 2026-12-02
author: "Revenue CRM Customer Support"
---
Adding a name to the capacity calendar does not automatically connect that row to the person's login. If a manager can see the plan but the person sees an empty screen, check the existing row's **Login account**.

In a design studio, a manager has allocated next week's work to a designer. The designer signs in and asks where their schedule went. Their name is clearly in the manager's table. The missing link is between a planning record and the account using the system.

## Link the existing row before adding another name

Creating a second row for the same person does not move the original allocations. It leaves two records to reconcile. Start with the row that already contains the person's work.

This workflow is for development, production and consulting teams using member-level capacity planning. You do not need to promote the person to an administrator so they can read their own workload. An ordinary member reads rows linked to their account and the allocations on those rows. Managers and administrators have a wider team view.

## Choose the login account on the existing row

An owner, admin or manager should open **Capacity** in the sidebar. The page heading is **Capacity calendar**.

Select the member's name on the left of the calendar to open **Edit member**. Do not use Add member for this correction. Check the name and capacity on that row, then choose the person's **Login account** and select **Save**.

The options come from members of the current workspace. An account without a full name may be identified by an email address instead. Check the identity carefully when names are similar. This selector does not send an invitation or create a new account; someone who is not yet a workspace member must be added through the membership process first.

Keep the existing role, skills, daily rate and capacity values while making this change. Also check **Active (shown on the calendar)**: inactive rows are excluded from the calendar.

## Verify the result using the person's own account

Have the person reload the capacity page in the same workspace. For an ordinary member, their linked row and its allocations become available to read. Linking does not create an allocation.

If the name appears but no work is shown, have the manager check whether work has actually been allocated to that row. Confirm the workspace too: a matching display name in another workspace is not the same account link.

Choosing **Not linked** and saving removes the link. It does not delete the resource row or its allocations. Delete is a separate action that also removes that member's allocations, so do not use it to correct a login association.

## Start with one person whose screen is empty

Confirm the workspace and login together. Link the existing row, then check this week's row and allocations from the person's own account. Verifying that a name exists and verifying that the person can read their plan are two separate checks.

Open the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-contractor&lang=en) and choose **Software & web development**. View the shared demo without changing login links or saving records.
