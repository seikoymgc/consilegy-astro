---
title: "Find original-assignment preparation work from the school Home screen"
slug: "original-assignment-preparation-waits-unnoticed"
lang: "en"
category: "operate"
pain: "Student submissions have been reviewed, but the work of preparing the next original assignments sits where nobody notices it"
feature: "Review original-assignment preparation tasks"
screens: "Home / original-assignment preparation / Tasks / Mark as done"
segment: "b2c"
edition: "school"
sources: "src/school-app/lib/render.ts / src/school-app/lib/homework.ts / src/school-app/lib/supabase.ts / src/school-app/components/MockShell.tsx / src/app/api/school-app/task/route.ts / src/school-app/lib/authz.ts / src/school-app/lib/html-en.ts / src/app/school/page.tsx / src/app/api/school-app/line/webhook/route.ts"
date: "2026-12-28"
updated: 2026-12-28
author: "Revenue CRM Customer Support"
---
A student’s submission may have been reviewed while the work of preparing their next set of original topics is still waiting. For a school using writing assignments, those are two separate jobs.

When preparation tasks exist, the school edition of Revenue CRM shows a strip near the top of Home for original-assignment preparation. The Japanese label is **オリジナル課題の作成**, followed by the count. Open it to find whose work needs preparing. This guide applies to schools where these preparation tasks are already appearing.

## The count represents preparation work, not unread submissions

The strip also groups the count by assignment number. It is absent when there are no matching preparation tasks.

These tasks are created from text recorded as homework through LINE after the student chooses a homework type. The lesson-type name must contain 文法 (grammar). There are two numbering series. Textbook assignments labelled like “Day 25” trigger a task at Day 25–28. Original assignments labelled like “Original 25” or “オリジナル25” trigger one at numbers 25–30, or at the same point in later sets of 30, such as 55–60. The label and number must appear within the first three non-empty lines of the submitted text. The same preparation task for the same student is not created again within 20 days.

It is separate from the count of submitted homework awaiting review. Reading a student’s work does not mean the next set of topics is ready. Treating both jobs as one completion makes it easy to finish the review and miss the preparation. Open the task details before deciding what is complete.

## Open the strip and identify the student and task

1. On Home, choose the original-assignment preparation strip, labelled **オリジナル課題の作成** in Japanese.
2. In **Tasks**, look for a title starting with **オリジナル課題を作る** (create original assignments) or **追加のオリジナル課題を作る** (create more original assignments). These title prefixes remain Japanese in the current English interface. The details identify the student and submitted assignment number. This opens the task list, not a list filtered to preparation work, so distinguish it from the other entries.
3. Read the student name and details to establish which assignment this follows and what needs preparing.

The details include the submitted assignment number. The instruction **カウンセリングメモを元に30個** means to prepare a set of 30 original topics based on the counselling notes, rather than only the next topic. A row marked **Not assigned to me** has no completion button. Work for a student with no teacher assigned may appear for school administrators. Ask the school’s operations staff to check the student, lesson type and teacher assignment. See [assigning teachers to individual students](/en/crm/media/b2c/nobody-is-assigned-to-each-student/) for that separate process.

What appears for a person depends on their student and lesson-type assignments. If a student has teachers but none for the relevant writing lesson type, the preparation work may be absent from everyone’s Home screen. Ask someone with the Manager, Operations or Office role to check the school-wide picture in **More → Dashboard**. Check the teacher table’s **オリジナル課題** column (original assignments), plus the sections **誰のホームにも出ていないもの** (work absent from everyone’s Home) and **担当の講師がいない生徒の分** (work for students without a teacher), when present. If the writing lesson type has no teacher, review that student’s grammar teacher assignment on their profile. No preparation strip on your own Home screen does not establish that the whole school has no work waiting.

## Prepare the work before choosing Mark as done

Finish preparing the material and check the school’s agreed storage and delivery process. Then choose **Mark as done** below the details of the matching task. After a successful save, the page reloads and the task leaves the open list.

This button changes the task’s status. It does not generate the assignment text or send it to the student. Clicking it is not, by itself, evidence that the material has been finished or delivered.

You need permission to edit tasks. If the action reports a failure or connection error, reload and check whether the work is still listed rather than assuming it completed. Completed tasks are not shown in this list. Do not close an unfinished item merely to acknowledge that you saw it.

## Start with one preparation task

If the strip appears today, check the student, assignment number and preparation details for one task. Leave it open until the work and handover are complete. For the separate process of reviewing a student’s submission, see [checking submitted homework in the inbox](/en/crm/media/b2c/nobody-knows-who-checked-the-homework/).

[View the Revenue CRM school demo](https://crm.consilegy.com/demos?edition=demo-school&lang=en). Browse only in the demo; do not complete tasks or send notifications. If no preparation work is waiting, this strip will not appear.
