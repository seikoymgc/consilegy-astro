---
title: "Photo homework arrived, but the image is missing"
slug: "photo-homework-shows-no-image"
lang: "en"
category: "operate"
pain: "A photo submission appears in the homework list, but the teacher cannot find where to look at it"
feature: "Open LINE Official Account Manager to check a photo, then record the review in CRM"
screens: "Home / Tasks: Homework inbox, Open profile / Student profile: Homework submissions, LINE Official Account Manager, Mark as reviewed"
segment: "b2c"
edition: "school"
sources: "src/school-app/lib/render.ts / src/school-app/lib/homework.ts / src/school-app/lib/html-en.ts / src/school-app/lib/i18n-data.ts / src/school-app/components/MockShell.tsx / src/app/api/school-app/line/webhook/route.ts / src/app/api/school-app/submission/review/route.ts"
date: 2026-12-29
author: "Revenue CRM Customer Support"
---
A teacher opens the homework list and sees a photo submission. There is no image preview. Waiting for the card to load, or searching another CRM screen, does not make the photo appear.

In Revenue CRM's school edition, the submission record and the photo itself are kept in different places. CRM does not store the photo content. To look at it, open the original message in LINE Official Account Manager. Keep that distinction in mind before asking a student to submit the same work again.

## No image preview does not mean no submission

Check the format and the instruction on the card first. A photo submission record tells you that a photo message arrived and was logged as homework. It does not prove that the image is the assigned work, or that a teacher has reviewed it. Check whether the photo is the assigned work.

**Homework inbox** on **Home** or **Tasks** shows the unreviewed submissions available to that viewer. It displays up to 10 cards at a time, and the lesson types assigned to the viewer also affect which submissions appear. If a card is missing, open the profile from **Students** to check. For photo submissions, the card explains that the content is not stored in CRM and asks you to select the student in LINE Official Account Manager.

On the English screen, the photo notice on both the card and the profile can still be in Japanese. It begins 「写真の中身はCRMに保存していません」, meaning that the photo content is not stored in CRM. The **LINE Official Account Manager** button is labelled in English.

On a visible homework card, **Open profile** takes you to that student. Keep the submission unreviewed while you find and look at the original. **Mark as reviewed** belongs at the end of that process.

## Match the student and submission time in LINE

**LINE Official Account Manager** opens the manager, not the individual student's conversation. You still need to choose the correct official account and student, then match the message to the submission time shown in CRM. CRM shows these times in Japan time (JST); account for any time-zone difference when comparing them.

1. Note the student and time on the photo card.
2. Select **LINE Official Account Manager** if the button is present.
3. Find that student's chat in LINE Official Account Manager, match the time and look at the photo.
4. Return to the same submission in CRM and select **Mark as reviewed**.

If the photo is not the assigned work, or you cannot find the original, leave the submission unreviewed and check with the responsible teacher before asking the student to send it again.

The school's LINE chat feature must be on, and the person doing this needs access to that official account's chats. Ask the account administrator if you are unsure about the setup. Access to CRM does not automatically provide access to LINE. If students have similar names, compare the message time and, if still unsure, check with a teacher who knows the student before marking the work reviewed.

The button appears when CRM reports its LINE connection as connected. If it is absent, do not treat that as proof that the student submitted nothing. Ask the colleague who can open the school's LINE Official Account Manager to check the original message.

## Use the student profile if the unreviewed card is gone

Reviewed submissions leave the unreviewed list. Open the student's profile from **Students** and look in **Homework submissions** for the relevant date and format. Photo entries there also direct you to LINE to check the content.

The profile shows only the latest 20 submissions, so an older photo entry may no longer be displayed. Do not mark a different entry reviewed to stand in for the one you cannot find.

Text submissions stored in CRM can be read in the profile; photo content cannot.

Do not assume you can always return to an old photo. The [official LINE chat manual (in Japanese)](https://www.lycbiz.com/jp/manual/OfficialAccountManager/chats/) lists a retention period of six months without the Chat Pro option and five years with the Chat Pro option for content such as images. These periods apply to one-to-one chats; group chats have different limits. If the original is no longer available in LINE, the submission record alone is not proof that its content was reviewed.

## Take one photo submission through the whole process

Start with one recent photo submission and check that you can reach the matching original. Saving the review in CRM requires permission to edit lessons. If saving fails or a connection error appears, reopen the record and check its status before treating it as reviewed.

A simple rule to share with your teaching team: an arrival record is the starting point; the review mark comes after viewing.

To explore the school edition, choose **Online schools** in the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo-school&lang=en).
