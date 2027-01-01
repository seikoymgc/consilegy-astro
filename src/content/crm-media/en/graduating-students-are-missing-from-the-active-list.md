---
title: "Graduating students are missing from the Active list"
slug: "graduating-students-are-missing-from-the-active-list"
lang: "en"
category: "operate"
segment: "b2c"
edition: "school"
pain: "Graduating students are missing from the Active list"
feature: "Switch between Graduating and All in the student list"
screens: "Students / Active, Graduating, All / expected graduation date in profile"
sources: "src/school-app/lib/render.ts / src/school-app/components/MockShell.tsx / src/school-app/lib/supabase.ts / src/school-app/lib/authz.ts / src/app/api/school-app/student/detail/route.ts / src/school-app/lib/html-en.ts"
date: "2027-01-01"
author: "Revenue CRM Customer Support"
---
You are preparing an end-of-course conversation, but the learner is missing from the **Active** student list. Before asking whether the record was deleted or the student left, check which status view you have selected.

Revenue CRM's school edition treats **Active** and **Graduating** as separate filters. Look in **Graduating**, then **All**, without changing the student's status just to make the record appear.

## Select Graduating above the student list

Open **Students** and select **Graduating** above the list. It shows students whose saved status is Graduating. Those students do not also appear under Active.

The number beside the filter counts matching students in the loaded roster. Select a student to open their profile, or select **All** to remove the status filter.

Graduating remains available even when its count is zero. Start by checking the current view and the saved classification. The current profile's status controls do not offer Graduating as an option. If you switch a student to another status, you cannot restore Graduating through those controls. Ask the school operator to check the record instead of changing its status just to find it in a list.

## Graduating is a status filter, not a date-range search

This filter uses the student's recorded status. It is not a search for everyone whose expected graduation date falls this month.

A learner can have an approaching end date while still being recorded as Active. That learner will not appear under Graduating. A record in Graduating also does not establish that the course ends this week. The filter count is therefore not a reliable count of all conversations you need to schedule for a particular month.

Open the learner's profile and check the expected graduation date (shown as **Graduation (+3 months)** for a three-month course) against the course period your school has agreed. If they differ, ask the person responsible for the registration to verify the information. Do not switch the student to Graduated or Paused to resolve a date discrepancy.

A zero count under Graduating is not proof that nobody is approaching the end of their course. Return to All and compare the roster with the course periods you already know. This list has no date-range search for expected graduation dates.

## Use the profile to prepare the conversation

Once you have found the learner, separate the scheduled end date from what you want to discuss in the final conversation.

The profile includes intake information and lesson history. Read the fields your school uses and discuss with the instructor which original goals or recorded work need a follow-up. Intake field names can be customized, so the wording may differ between schools.

Do not use the lesson-count badge alone to decide that the contracted lessons have been consumed. The [guide to profile counts and actual attendance](/en/crm/media/b2c/profile-lesson-count-does-not-match-attendance/) explains how to read that number alongside the history.

If a lesson is missing from the visible history, check with the instructor and the original records. The items displayed in a profile do not by themselves establish that a lesson never happened.

## Start with one known course end date

Choose one learner whose course is due to end soon. Check whether the record appears in Active, Graduating or All, then compare the profile's expected end date with the school's agreed course period.

Changing the list filter does not stop a fee or send a message to the learner. Arrange the conversation and any end-of-course communication separately after deciding what is needed.

If the record is still missing under All, refresh the browser and ask the school operator to check which school workspace you are viewing and whether the registration exists.

Select **Online schools** from the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo-school&lang=en).
