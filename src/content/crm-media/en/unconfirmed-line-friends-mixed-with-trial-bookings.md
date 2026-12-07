---
title: "Separate unconfirmed LINE friends from upcoming trial leads"
slug: "unconfirmed-line-friends-mixed-with-trial-bookings"
lang: "en"
category: "operate"
pain: "A newly listed LINE contact is mistaken for a confirmed trial applicant"
feature: "Unconfirmed and Upcoming trials filters in the student list"
screens: "Students → Unconfirmed / Upcoming trials / All / profile → ⚙ Change status → Trial booked"
segment: "b2c"
edition: "school"
sources: "src/school-app/lib/render.ts / src/school-app/lib/supabase.ts / src/school-app/lib/html-en.ts / src/school-app/components/MockShell.tsx / src/app/api/school-app/line/webhook/route.ts / src/app/demos/demos-client.tsx / src/app/api/school-app/student/status/route.ts / src/app/api/school-app/line/import-followers/route.ts / src/app/api/school-app/trial/route.ts"
date: 2026-12-04
author: "Revenue CRM Customer Support"
---
When reviewing people who arrived through LINE, use **Students → Unconfirmed** separately from **Upcoming trials**. Unconfirmed identifies records imported as unconfirmed LINE friends. It is not a message read receipt.

Imagine a receptionist seeing a new name in the roster and telling a teacher that a trial application has arrived. The person may simply be an existing LINE friend who sent a message. Planning the lesson before checking what they asked for turns an intake record into an assumption.

## Filter the list before deciding what happened

Open **Students** and select **Unconfirmed** above the cards. Only matching records remain visible. Other students are temporarily hidden; they have not been deleted or had their status changed.

![Student list filtered to unconfirmed LINE friends](/images/crm/media/screens/unconfirmed-line-friends-mixed-with-trial-bookings-1-en-2026-12.webp)

*A shared-demo screen with fictional sample records; sample names may appear in Japanese. Only the display filter was changed; no registration, sending or student-status changes were performed.*

The Unconfirmed filter appears only when there are matching records. Unlike All, Active, Upcoming trials and Graduating, it is not always displayed. Its absence is not a reason to register the person again.

## Unconfirmed does not mean unread

The label describes how a record entered the system. Reading a LINE conversation does not automatically clear it. It is also separate from homework awaiting review.

The current list includes trial-status records carrying the unconfirmed-LINE-friend classification. An existing LINE friend who sends a message or uses a menu can receive this classification when there is no roster record linked to the same LINE account. Bulk-importing existing LINE friends uses the same unconfirmed classification.

A newly added LINE friend follows a different path and can appear under Upcoming trials. Absence from Unconfirmed therefore does not prove that a trial date has been agreed. Compare the person’s identity and request with the actual conversation or application.

## Upcoming trials is a roster category, not a confirmed booking count

The filter uses the student record’s status. It does not count confirmed appointment dates.

People who submitted a trial form and people imported after adding the LINE account can both appear on the trial side. Check what the person requested, then compare the actual date with the lesson schedule. Home’s **Upcoming trials** figure counts trial records without the unconfirmed ones, not confirmed bookings.

This changes what the receptionist hands over to the teacher. Alongside “a name was added,” record whether the identity and request have been checked and whether a date has been agreed.

## Check one record, then return to All

Start with one unconfirmed record. Open it and compare it with the LINE contact and their request. Viewing the record does not confirm a booking or enrollment. Once the trial request has been verified, someone with student-edit permission can open **⚙ Change status** on the student’s profile and choose **Trial booked**. Unlike the filter, this saves a change to the record: the person leaves Unconfirmed and appears under Upcoming trials. Booking an appointment is separate. If the change is not reflected, do not assume it succeeded.

When finished, select **All** to restore the full list. A smaller list while a filter is active does not mean students have disappeared. Keep the roster’s classification separate from what the school has actually verified.

Explore **Online schools** in the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-school&lang=en). Switch the list filters without changing student statuses or sending LINE messages.
