---
title: "Withdrawal reviews start with copying every student profile"
slug: "withdrawal-reasons-copied-from-each-student-profile"
lang: "en"
category: "operate"
segment: "b2c"
edition: "school"
pain: "Withdrawal reviews start with copying every student profile"
feature: "Read status, withdrawal date and reason from the student CSV"
screens: "Export data / Students / Japanese CSV headers 状態, 退会日, 退会理由"
sources: "src/school-app/lib/export.ts / src/app/api/school-app/export/[dataset]/route.ts / src/school-app/lib/render.ts / src/school-app/lib/authz.ts / src/app/api/school-app/student/status/route.ts / src/school-app/lib/html-en.ts / src/lib/csv.ts"
date: "2027-01-02"
author: "Revenue CRM Customer Support"
---
An end-of-term review should focus on why students left, but preparing it means opening profile after profile and copying each reason into another spreadsheet.

In Revenue CRM's school edition, the student CSV includes status, withdrawal date and withdrawal reason. Export it once, then narrow the working copy to the status and period you need. It is a snapshot of current student records, rather than a history row for every time a student left.

## Choose Students in Export data

Use the **Students** export. Billing and lesson-record exports do not contain the withdrawal-reason column.

Using an Operations or Manager account, open **More → Export data**. On a desktop, you can also use **Export** in the sidebar. Select **Students** and check that a file named **school_students_DATE.csv** has downloaded. Open the file to verify its contents rather than looking for an in-app completion message.

This export is restricted by role. Changing the settings on the Permissions screen does not open it. Ask an Operations or Manager user if the entry is unavailable to you.

## Filter Status and Withdrawal date in the downloaded copy

The export is not limited to withdrawn students. Open a working copy in a spreadsheet, select rows whose **状態** (Status) is **退会** (Withdrawn), then narrow **退会日** (Withdrawal date) to the period being reviewed.

When **Withdrawn** is selected on the student profile, **退会日** is filled automatically with that day’s date in Japan. If the status was recorded later, this may differ from the day the student actually left. Check against records retained at the time when timing matters. Selecting Withdrawn again replaces the date with today’s date in Japan and the reason with the new entry, including a blank entry. Do not select it again just to check the record.

Rows for active students, trial bookings, alumni and other statuses can also be present. A filter selected in the on-screen student roster is not carried into this download.

CSV headers and status values remain Japanese even when the application is in English. Look for **状態**, **退会日** and **退会理由** (Withdrawal reason).

The file also contains names, email addresses and other fields that the meeting may not need. Keep the original restricted and prepare only the necessary columns or aggregate results for the discussion, rather than circulating the whole roster.

## Keep missing reasons separate from confirmed reasons

Withdrawal reason is stored free text. A blank value does not establish that the student had no concerns; keep it in a missing-information group.

If the withdrawal date is blank, do not assign the row to a month by guessing. Ask the person responsible for the records to verify the date, and distinguish unverified items from the period you can confirm.

Read the original wording before grouping reasons. Similar phrases may refer to scheduling, course content or different circumstances. Exporting the CSV does not automatically classify causes or demonstrate that a proposed change will improve retention.

## Do not treat this snapshot as a historical withdrawal rate

The file contains the state and values stored when it was exported. It does not keep a separate entry for each status change.

Changing a student to a status other than Withdrawn through the current profile clears the withdrawal date and reason in that update. A blank reason in today's CSV therefore does not prove the student never withdrew. To examine past changes, including students who returned, compare with records retained at the time or other original records.

A rate also needs a defined population for the period. Today's roster row count is not automatically the number of students who were eligible to leave during an earlier term.

Start with one review period. Read the exported reasons for withdrawn records, keep missing reasons and unknown dates separate, and bring a summary with unnecessary personal information removed to the meeting.

Select **Online schools** from the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo-school&lang=en).
