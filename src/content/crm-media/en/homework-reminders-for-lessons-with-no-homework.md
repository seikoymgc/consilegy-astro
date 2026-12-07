---
title: "Homework reminders for a lesson type that has no homework"
slug: "homework-reminders-for-lessons-with-no-homework"
lang: "en"
category: "setup"
pain: "A lesson with no assignment is treated as overdue homework and causes unnecessary follow-up"
feature: "Homework flag for each lesson type"
screens: "Lessons → Teachers by lesson type → Homework"
segment: "b2c"
edition: "school"
sources: "src/school-app/lib/render.ts / src/school-app/components/MockShell.tsx / src/school-app/lib/homework.ts / src/school-app/lib/homework-reminder.ts / src/app/api/school-app/lesson-types/route.ts / src/app/api/school-app/automation/run/route.ts / src/app/api/school-app/line/webhook/route.ts / src/school-app/lib/html-en.ts / src/school-app/lib/i18n-data.ts / src/app/demos/demos-client.tsx"
date: 2026-12-03
author: "Revenue CRM Customer Support"
---
If a lesson type has no assignments but still generates missing-homework follow-up, check its **Homework** flag under **Lessons → Teachers by lesson type**. Before switching off reminders for every student, check whether the lesson type itself has been marked as requiring homework.

Consider a language school that assigns work for grammar correction but uses coaching sessions only for discussion. Marking both types as homework-bearing puts students into the missing-submission checks even when there is nothing to submit. Teachers then investigate unnecessary alerts, and students receive a request they cannot make sense of.

## Separate a lesson-wide rule from one student’s exception

Clear the flag when that lesson type has no homework for anyone. Do not use this setting to exempt just one student.

The flag applies to the whole lesson type, not an individual teacher or student. Clearing it also removes that type from missing-homework checks for students who might otherwise be expected to submit.

For an individual reminder exception, use the homework reminder setting on that student’s profile. That stops the LINE reminders to that student; the office’s “Homework not submitted” task remains in scope. There is no per-student setting to exclude someone from missing-homework detection. Defining which lessons have assignments and deciding whom to contact are different decisions.

## Find the type below the lesson history

Someone with lesson-edit permission can open **Lessons** and scroll past the history to **Teachers by lesson type**. A checked **Homework** button marks a type as requiring submissions.

![Homework flags for the sample lesson types](/images/crm/media/screens/homework-reminders-for-lessons-with-no-homework-3-en-2026-12.webp)

*A shared-demo screen with fictional sample records. The flags were viewed without changing any settings.*

The cross beside a teacher’s name removes that teacher assignment. It is not the homework control. Check the lesson type against the school’s actual practice, and agree with the teacher that this type has no assignments before changing it.

## Clear the flag and reload to confirm it saved

Click the checked **Homework** button for the intended type. The change saves immediately; there is no separate Save button. Reload and confirm that it remains unchecked. If an error appears, do not assume the change succeeded. After a click in the English interface, the button switches to the Japanese label “課題あり” until you reload. Check the saved state after reloading.

Once the flag is off, the type is excluded from missing-homework detection and from the choices shown when a student opens the LINE homework submission menu again. An older choice list already displayed in LINE is not withdrawn immediately.

Other homework-bearing types remain in scope. This does not delete the lesson type, teacher assignments or past submissions.

## Allow the next scheduled detection to refresh existing tasks

An automatic task already on screen remains until the next scheduled detection rebuilds the task list. A reminder that has already been delivered cannot be recalled.

There is no need to run immediate detection just to test this change; that action also runs other automation and sending work. Start with one lesson type, clear its flag, confirm the saved state, and check the unnecessary missing-homework task after the next scheduled detection.

Explore **Online schools** in the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-school&lang=en). In the shared demo, inspect the flags without toggling them.
