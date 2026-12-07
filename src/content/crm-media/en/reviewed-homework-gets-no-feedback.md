---
title: "Marking homework as reviewed does not send the student your feedback"
slug: "reviewed-homework-gets-no-feedback"
lang: "en"
category: "operate"
pain: "Teachers finish reviewing homework but leave students waiting because marking an item as reviewed does not send a message."
feature: "Write feedback in the student profile and send it through the school LINE connection"
screens: "Homework inbox; student profile → Send on LINE → message → Send → recipient and message confirmation"
segment: "b2c"
edition: "school"
sources: "src/school-app/lib/render.ts / src/school-app/components/MockShell.tsx / src/app/api/school-app/line/send/route.ts / src/app/api/school-app/submission/review/route.ts / src/school-app/lib/authz.ts / src/school-app/lib/audit.ts / src/school-app/lib/html-en.ts / src/school-app/lib/i18n-data.ts"
date: 2026-12-01
author: "Revenue CRM Customer Support"
---
Marking homework as reviewed and sending feedback are separate actions. In Revenue CRM's school edition, a student who is already linked to LINE can receive a message you write from **Send on LINE** on their profile.

A teacher reads an assignment between lessons, marks it as reviewed and moves on. The student still has no response. The teacher has finished checking the work, but the student is waiting to learn what to improve. One action remains between those two versions of “done.”

## A review status is an internal record

**Mark as reviewed** records the review for the school. It does not automatically send comments or corrections to the student.

Treat replying as a separate step while the assignment is still fresh. The purpose of the reply is to give the student something useful to do next, rather than simply clear an internal queue.

## Write the response on the student's profile

For a text submission visible in **📩 Homework inbox** on your Home or Tasks screen, read the work on the card. Select **💬 Send on LINE** on that card to open the message box on the student's profile. Photos, audio and other media are not stored in the system; check those in LINE Official Account Manager.

You can also open the student's profile directly, check the name and select **💬 Send on LINE**. Write your feedback in the box. The feature does not automatically quote the submitted text or attach the homework file.

For a writing assignment, an example might be: “The sequence of events is clearer in this draft. Next, add one sentence explaining the reason in your final paragraph.” Adapt the response to the work you actually read. A template compliment is not a substitute for checking the submission.

The two templates above the box are **Nudge booking** and **Nudge homework**. They are reminders, not feedback templates, so leave them unused for this task. Selecting a template over a message you have started brings up a replacement confirmation.

Select **Send**. A confirmation shows the recipient's name and the text that will be sent. Check both before proceeding: the send cannot be undone. On success, a message confirms the send and the text box is cleared. This is not a read receipt from the student's LINE app.

## Check the connection, and understand the record's limits

The sender must be an authenticated member of the school with access to the student. The school's LINE connection must work, and the student must already be linked to LINE. An unlinked student's profile shows an explanation instead of an editable send box. Start with an already linked student; this workflow does not bypass linking.

Check the result after sending. Messages about an unconnected school account, a student awaiting linking or a failed send do not mean success. If a network error leaves the outcome uncertain, check whether the message arrived before trying again. Repeated clicks can create repeated messages.

The full message is not saved as a reply thread on the submission or profile. The audit log keeps only the first 120 characters of the message, and the system does not provide a conversation view for the student's response. Keep information needed for a handover in your school's agreed record. This sending tool is not a feedback-history archive.

The confirmation and some result messages remain in Japanese even when the school interface is in English. The English interface does not translate the message you write for the student.

## Start with one assignment that needs a response

Choose one student who is already linked to LINE. Read their submission, use Send on LINE on the card, then write a specific observation and one next step. After checking the send result, return to Home or Tasks and select Mark as reviewed for that item. Keep “reviewed” and “replied” as distinct tasks so that finishing an internal check does not leave the learner waiting.

Open the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-school&lang=en) and choose **Online schools** to open the school edition demo. On a student profile, **💬 Send on LINE** sits at the top. View the shared demo without sending messages or linking a real LINE account.
