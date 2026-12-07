---
title: "Stop copying term-end lesson records from one student profile at a time"
slug: "term-end-lesson-records-copied-profile-by-profile"
lang: "en"
category: "operate"
pain: "A school copies lesson notes from individual student profiles whenever it prepares a term-end review"
feature: "Export lesson records as CSV"
screens: "More → Export data → Lessons"
segment: "b2c"
edition: "school"
sources: "src/school-app/lib/render.ts / src/school-app/lib/export.ts / src/app/api/school-app/export/[dataset]/route.ts / src/school-app/lib/authz.ts / src/school-app/lib/html-en.ts / src/lib/csv.ts / src/school-app/lib/pg-query-builder.ts"
date: 2026-12-06
author: "Revenue CRM Customer Support"
---
For a term-end review, export **Lessons** before copying notes from individual student profiles. Revenue CRM’s school edition can download saved lesson records as a CSV. Select the term you need in your spreadsheet after the download.

Imagine a small school preparing a teaching review. Someone opens a student profile, copies the lesson dates, teachers and notes into a spreadsheet, then repeats the process for the next student. Keeping track of what has already been copied becomes another job. The records exist, but collecting them takes attention away from reviewing the teaching.

## Have an Operations or Manager user open Export data

Open **More**, then **Export data**. On desktop, **Export** is also available in the sidebar. Export is restricted to the **Operations** and **Manager** roles; being able to view a student profile does not grant the ability to download the school’s records.

![The school edition’s four export datasets](/images/crm/media/screens/term-end-lesson-records-copied-profile-by-profile-1-en-2026-12.webp)

*Actual authenticated demo screen. We viewed the options without downloading any CSV.*

Have the appropriate person prepare the required sheet rather than granting broader access just for this task.

## Select Lessons, then filter the file

Selecting the **Lessons** row downloads a CSV containing lesson date, student, teacher, lesson type, status and notes. Open it in a spreadsheet and filter the lesson-date column to the term you want.

There is no date-range or teacher selector on this export screen. It retrieves the school’s saved lesson records, not just the current teacher’s students. Keep that scope in mind before sharing the file.

The CSV currently uses Japanese column headings even when the screen is in English: 実施日 is lesson date, 生徒 is student, 担当講師 is teacher, 種別 is lesson type, 状態 is status, and 内容 is notes. Use the lesson-date column to select your reporting period rather than assuming the filename specifies a term.

The export does not write missing lesson notes. Treat empty notes as records to check with the relevant teacher. Editing a spreadsheet cell also does not update the record in Revenue CRM.

## Share only the records needed for the review

**Students**, **Homework submissions** and **Billing** are separate CSVs. Start by checking whether Lessons alone answers the review question. Billing includes amounts; do not add it to the review pack unless the meeting needs it.

Filtering to one term does not remove the other rows from the file. Prepare a separate sharing copy containing only the relevant students, dates and columns, and choose where the school-wide source file will be stored.

For the contents of all four datasets and considerations when moving systems, see [how to take your school’s data out of the app](/en/crm/media/b2c/school-data-locked-inside-the-app/).

## Start with one term’s lesson sheet

Ask an Operations or Manager user to export Lessons, filter to the current term, and check for missing notes. You can then spend the review meeting discussing the records instead of reconstructing the spreadsheet.

Each export is recorded in the audit log. The file is a snapshot of saved records, not a scheduled backup or a way to restore every school setting.

Explore **Online schools** in the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-school&lang=en). View the four export options without downloading files from the shared demo.
