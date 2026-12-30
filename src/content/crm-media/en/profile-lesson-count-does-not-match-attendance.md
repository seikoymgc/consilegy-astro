---
title: "The profile lesson count does not match attendance"
pain: "The profile record count is mistaken for the number of completed lessons"
feature: "Compare profile records with sessions taught and the agreed course"
screens: "Students / profile count / 📖 Lessons & history / + Log lesson"
slug: "profile-lesson-count-does-not-match-attendance"
lang: "en"
category: "operate"
segment: "b2c"
edition: "school"
sources: "src/school-app/lib/render.ts / src/app/api/school-app/student/detail/route.ts / src/school-app/lib/supabase.ts / src/school-app/lib/html-en.ts / src/school-app/components/MockShell.tsx / src/school-app/lib/authz.ts / src/app/api/school-app/booking/route.ts / src/app/api/school-app/lesson/reschedule/route.ts / src/app/api/school-app/lesson/cancel/route.ts / src/app/api/school-app/lesson/route.ts / src/school-app/lib/zoom-carte.ts / src/school-app/lib/jst.ts"
date: 2026-12-30
author: "Revenue CRM Customer Support"
---
The profile count does not match the sessions you believe a student has taken. Sometimes adding a booking leaves it unchanged; sometimes it increases without a lesson being taught. Trying to force the number to match can create a duplicate booking or record.

In Revenue CRM's school edition, bookings and the count near the student's name are separate. That count is calculated from lesson records loaded into the profile. It counts the loaded rows without excluding cancellation or rescheduling records. It is not a count of attended lessons.

## Read the count as a record count, not a booking count

Open **Students**, choose the student and look near their name. **Lesson 3 of 12** means that 12 is the total recorded for that student and 3 is the number of lesson records used in this profile's calculation. This is an example of the label, not a claim about a real student or demo account.

It does not mean that the third lesson is booked next. Nor is it proof that the system verified attendance. A session that was never recorded is not counted, while two records for the same session are counted twice.

Use the booking displays to check a booking. The ordinary **Book next lesson** action saves a booking, but rescheduling also has a process that adds a cancelled-lesson record. Cancelling a lesson can add a record too, and the Zoom integration can create lesson records. Manual lesson logging is not the only source of rows. Do not add a booking just to make this number change. To check a saved booking, open **Lessons** and look under **📅 Upcoming** for the student and time. If you do not find it, check with whoever manages bookings before adding it again.

## Compare it with Lessons & history

The history in the same profile is the place to check which records are behind the count. Look at their dates and types before deciding that a lesson is missing.

The count does not separate lesson types. It counts the loaded lesson-record rows for the student, so it should not automatically be treated as the number of paid one-to-one sessions used. Check with the teacher how meetings and other types of records have been recorded.

If you cannot find a record, ask the teacher to verify it before deciding it was never recorded. The history uses the same set of up to 40 records as the count, so an absent entry can be outside that loaded set. The separate [guide to keeping lesson notes for a change of teacher](/en/crm/media/b2c/lesson-notes-vanish-when-the-teacher-changes/) covers recording a lesson. Do not create an extra record simply to increase the number: that can add another duplicate to reconcile.

## Check the missing denominator and the 40-record limit

When the registered total is zero, the label omits it and shows a count such as **3回目** (a count of three, which can remain in Japanese on the English screen). If both the total and the record count are zero, the label is absent. Neither case means the system has determined that the student has no contract or no sessions remaining.

The total is the **Number of lessons** value stored for the student. When you use the new-student form, you enter it there. If it looks wrong, check the agreed course and registered value with an administrator. The count beside the student's name is a display, not an input for correcting that value.

There is also a limit on what this profile reads. Opening a student from the list loads up to 40 lesson records and calculates both the count and history from that set. Even if the history heading says **Latest 40**, the retrieval is limited by its stored sort order and does not necessarily select the latest 40. Do not use it as an all-time count when there are more than 40 records. A display that seems to stop at 40 does not establish that a contract has been completed.

Keep three questions separate: how many lessons are booked, how many records are present, and how many sessions have been used under the contract. Check the records and agreement before advising a student about renewal or remaining sessions.

## Start by reconciling one student's display

Choose one student and, with the responsible teacher, compare the history with the sessions that actually took place and the agreed course. The count and history use the same records, so matching each other does not establish that either is complete. Then distinguish missing records, duplicates and differences in what is being counted.

Reload the page and reopen the profile when checking updated records. If you find a duplicate, do not add another record to correct the number. The profile and history screens have no controls to edit or delete a saved lesson record, even for an administrator. A duplicate cannot be removed from the count there. Share the discrepancy with the teacher and administrator, and judge sessions used against the actual lessons and the agreement. Adding a correction record increases the count too. A manually entered lesson record is dated on the day it is entered in Japan time, which may differ from the day the lesson took place.

To explore the school edition, choose **Online schools** in the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo-school&lang=en).
