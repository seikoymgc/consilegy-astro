---
title: "An afternoon-only teacher is offering morning LINE booking slots"
slug: "morning-booking-slots-for-an-afternoon-only-teacher"
lang: "en"
category: "setup"
pain: "A teacher still uses default booking hours that do not match the agreed teaching schedule"
feature: "Teacher-specific booking weekdays and hours"
screens: "More → Calendar → Teachers’ booking hours → weekdays and times → Save"
segment: "b2c"
edition: "school"
sources: "src/school-app/lib/render.ts / src/school-app/components/MockShell.tsx / src/app/api/school-app/coach-availability/route.ts / src/school-app/lib/booking-slots.ts / src/school-app/lib/booking-slots-core.ts / src/school-app/lib/authz.ts / src/school-app/lib/html-en.ts / src/app/demos/demos-client.tsx"
date: 2026-12-05
author: "Revenue CRM Customer Support"
---
If an afternoon-only teacher is offering morning booking slots on LINE, check **Teachers’ booking hours** in **Calendar**. In Revenue CRM’s school edition, a teacher without a saved setting uses the default: weekdays from 10:00 to 20:00.

Imagine agreeing that a teacher will work Tuesday and Thursday afternoons, while students can still choose morning slots. Adding a teacher’s name did not also define their booking hours. The school may end up renegotiating a time after the student has selected it.

## Check the row marked Not set (default)

Open **More → Calendar**, or **Calendar** in the desktop sidebar, and scroll below the month view to **Teachers’ booking hours**.

![Weekday and booking-hour settings for sample teachers](/images/crm/media/screens/morning-booking-slots-for-an-afternoon-only-teacher-1-en-2026-12.webp)

*A fictional demo’s current settings, viewed without changing weekdays, times or acceptance flags, and without saving. Sample teacher names may appear in Japanese.*

Check the teacher’s name and the **Not set (default)** label. Not set does not mean that bookings are closed. The accepting default applies.

People with the **Manager**, **Operations** or **Office** role can change these settings. **Staff** see a read-only view. If the editing controls are absent, review the row with the person responsible for school operations.

## Save the weekdays and hours on that teacher’s row

To keep accepting bookings, leave **Accept on LINE** enabled and choose the agreed weekdays and hours. For example, Tuesday and Thursday from 14:00 to 18:00 means clearing the other weekdays and selecting 14:00 and 18:00. The time basis is Japan Standard Time.

Each weekday toggles when clicked. Choose times from the half-hour options, then select **Save** on that teacher’s row. Changing a control alone does not save it. An accepting teacher needs at least one weekday, and the end value must be later than the start.

This screen provides one common time range for the selected weekdays. It does not provide separate Tuesday-morning and Thursday-afternoon ranges. If the agreed working pattern does not fit, decide how the school will accept those bookings rather than entering an inaccurately broad range. To pause acceptance altogether, see [stopping new LINE bookings](/en/crm/media/b2c/teacher-stops-taking-line-bookings-without-cancelling-lessons/).

## Separate booking hours from actual availability

By default, candidates are spaced 60 minutes apart from the selected start time. A 14:00–18:00 range gives starts at 14:00, 15:00, 16:00 and 17:00 before exclusions, rather than every half hour. Not every candidate will be offered. Existing bookings, events in the connected teacher’s Google Calendar, and school breaks can remove candidates.

The end value bounds the candidate start times. It does not guarantee that every lesson finishes by that time, so check the last start time against the lesson duration. Narrowing the range also does not cancel existing appointments or universally block bookings entered manually by staff.

By default, candidates must be at least 24 hours ahead and fall no later than 14 calendar days from today. If no slots appear after saving, check existing commitments and the calendar connection before widening the range. If the teacher’s calendar cannot be read, the system may withhold booking candidates.

## Start with one teacher’s first available time

Choose one teacher who should not receive morning bookings. Agree the weekdays and starting time, save the row, then reload to confirm the saved values remain. Do not treat an error as a successful change.

Explore **Online schools** in the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-school&lang=en). View the booking-hour controls without changing weekdays, times or acceptance flags in the shared demo.
