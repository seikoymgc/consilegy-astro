---
title: "The new teacher has an account, but is missing from the lesson-log choices"
slug: "new-teacher-missing-from-lesson-log-choices"
lang: "en"
category: "setup"
pain: "A new teacher can sign in but is not registered as a candidate for the lesson type, so the log offers another teacher’s name"
feature: "Add a teacher to an existing lesson type"
screens: "Lessons → Teachers by lesson type → row + → Add teacher → Add"
segment: "b2c"
edition: "school"
sources: "src/school-app/lib/render.ts / src/school-app/components/MockShell.tsx / src/app/api/school-app/lesson-types/route.ts / src/school-app/lib/lesson-type.ts / src/app/api/school-app/lesson/route.ts / src/school-app/lib/authz.ts / src/school-app/lib/html-en.ts / src/school-app/lib/line-booking.ts / src/school-app/lib/booking-slots.ts / src/school-app/lib/supabase.ts / supabase/migrations/194_school_beyonders_copy.sql"
date: 2026-12-07
author: "Revenue CRM Customer Support"
---
Creating a teacher’s account does not automatically add them to the **Teacher** choices on a lesson record. In Revenue CRM’s school edition, add the person to the relevant existing lesson type under **Teachers by lesson type**.

Imagine a new colleague finishing a class and opening the lesson log. They select the lesson type, but only the previous teacher’s name appears. Saving under that name would make the record disagree with who actually taught the class. Asking the office to write it instead leaves the underlying selection problem in place.

## Check the lesson type, not just the student assignment

Open **Lessons** and scroll below the history to **Teachers by lesson type**. Someone with lesson-edit permission should make the change.

This table supplies teacher choices to the record and booking forms. It is separate from the teachers assigned to an individual student. Check whether the new teacher is listed for the type of lesson they will teach.

![The form for adding a teacher to an existing lesson type](/images/crm/media/screens/new-teacher-missing-from-lesson-log-choices-1-en-2026-12.webp)

*Actual screen from the authenticated demo of a fictional school. We opened the Weekly row’s form without changing selections or adding a teacher. The displayed teacher is the default selection; sample names and the underlying lesson-type value remain in Japanese.*

For individual student assignments, use [the student-profile assignment procedure](/en/crm/media/b2c/nobody-is-assigned-to-each-student/). This article addresses the choices offered when recording a lesson.

For types used by LINE booking, adding a teacher with a linked account also adds them to the booking candidates for students without a profile assignment for that role. This applies to the stored type names 週1レッスン, 50mins, モチベーション and モチベセッション. Before adding the teacher, confirm their booking hours and calendar connection are ready for bookings.

## Use the plus on the existing row

Select **＋** on the relevant lesson-type row. The **Add teacher** form opens with **Lesson type** already filled in. You do not need to create another type for the new colleague.

Check the type, choose the intended person under **Teacher**, then select **Add**. Choosing a value alone does not save it. A successful addition reloads the page; return to the table and confirm the name appears. Do not treat an error as a completed change.

Users whose invitation is still pending are excluded from this selector. If the teacher is missing, check their invitation status under **Users**. **Other (enter a name)** can store a name-only entry, but it does not create a sign-in account.

The same display name cannot be added twice to the same lesson type. If two different people share a name, resolve the naming first. Do not remove an existing entry simply to make room without checking whom it represents.

## Reopen the lesson form and choose the actual teacher

After the addition, reopen **+ Log lesson** from the student’s profile and select the lesson type. One candidate fills in automatically; with two or more, choose the person who taught the class. Adding a second teacher therefore changes a previously automatic choice into a decision for whoever writes the record or makes the booking.

The table is shared across the school and is also referenced by booking forms. Adding a candidate does not replace the teacher on past logs or existing bookings. Individual student assignments and permission to create a lesson record are separate matters.

For the contents of the log itself, see [how to leave lesson notes for the next teacher](/en/crm/media/b2c/lesson-notes-vanish-when-the-teacher-changes/).

## Start with one type the colleague will teach this week

Add the teacher to one relevant lesson type, then have them reopen the record form and confirm they can select their own name. There is no need to save a fictional lesson to test the choices.

Explore **Online schools** in the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-school&lang=en). Open the form without adding or removing teachers or changing **Homework** in the shared demo.
