---
title: "Check the view scope before treating missing records as deleted"
slug: "records-disappear-when-the-view-is-narrowed"
lang: "en"
category: "operate"
pain: "Another rep's records suddenly stop appearing, and nobody can tell whether they were deleted or the view was simply narrowed"
feature: "Restore the All view"
screens: "View scope / Show all"
segment: "b2b"
edition: "b2b"
b2b_categories: ["standard", "contractor", "services", "reseller"]
sources: "src/components/environment-scope-banner.tsx / src/components/environment-switcher.tsx / src/lib/environments.ts / src/app/api/environments/current/route.ts / supabase/migrations/284_org_environments.sql / src/app/(dashboard)/layout.tsx / src/components/app-topbar.tsx / supabase/migrations/260_rls_view_fast_path.sql"
date: "2026-12-28"
updated: 2026-12-28
author: "Revenue CRM Customer Support"
---
When another person’s records seem to have disappeared, check the view scope before assuming they were deleted. In Revenue CRM, people with access to all records can narrow their view to one environment within the workspace.

An environment is a team-based division of the view within the same workspace. For contacts, companies and deals, the filter uses the team of the record’s owner, or its creator when no owner is set. Switching this view does not move records into another workspace.

You might review your own team’s work and then look for another department’s deal without changing the scope back. The record can exist while remaining outside that view. Asking someone to enter it again creates unnecessary checking and a risk of duplicates. The selected environment persists across sign-ins, so start with the banner at the top.

## A banner naming an environment means the view is narrowed

When a specific environment is selected, a banner says **Showing only "[environment name]" records** and offers **Show all**.

The banner appears for someone who can switch scopes and currently has a particular environment selected. The banner does not appear in a workspace without environments, or for a person who cannot switch to All.

## Choose Show all, then check the relevant list

1. Check the environment name shown in the banner.
2. Choose **Show all**. The button is disabled while the change is being saved.
3. Once the page reloads, check the contact, company or deal list where you were looking for the record.

If the change fails, the message is **Could not switch. Please try again**. Do not assume the scope changed after an error; check the result of the next attempt.

The selector in the top bar shows the current environment name, or **All**. You can also choose **All** there. The menu is headed **Show records from (only affects your view)**. Use the same selector to look at another environment. This changes your view; it does not reassign the contact, company or deal to another owner.

## If All is unavailable, ask an administrator about access

Owners and administrators can switch environments. For other roles, switching is available when deal viewing is allowed and its view scope is all records. Someone restricted to their own team may see only the name of their team’s environment.

All does not grant additional permissions. If the banner or selector is unavailable, tell an administrator which record you need and what your screen currently shows, rather than borrowing another person’s account.

Returning to All also does not prove that every record must appear. A search, another filter, trash state or viewing permissions may still affect what you find. A missing banner alone does not prove that the scope is cleared: it is also hidden from people who cannot switch scopes. If you can switch, confirm that the top-bar selector shows All. If you cannot, ask an administrator to check. Other causes may remain even with All selected.

## Check the scope before entering the record again

Start with one record you cannot find. Note the environment named in the banner, return to All, then check the relevant list again. If it is still missing, give an administrator the record’s name and type. Separate a visibility problem from a missing record before creating a replacement.

[See the overall Revenue CRM screens in the demo](https://crm.consilegy.com/demos?edition=demo&lang=en). In the shared demo, browse only; do not save a scope change or create records. A demo without configured environments will not display this banner.
