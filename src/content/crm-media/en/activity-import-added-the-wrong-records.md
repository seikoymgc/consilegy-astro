---
title: "Undo an activity CSV import before closing the results"
slug: "activity-import-added-the-wrong-records"
lang: "en"
category: "operate"
pain: "An activity CSV was imported from the wrong file, and the wrong history is now mixed into customer records with no clear way to tell how much to remove"
feature: "活動履歴CSVの取り込み取り消し"
screens: "アクティビティ → CSVインポート → この取り込みを取り消す"
segment: "b2b"
edition: "b2b"
b2b_categories: ["standard", "contractor", "services", "reseller"]
sources: "src/components/csv-import-dialog.tsx / src/app/(dashboard)/activities/activities-table.tsx / src/app/(dashboard)/activities/page.tsx / src/app/api/activities/import/[batchId]/route.ts / src/lib/crm/activities.ts / src/lib/crm/csv-import.ts / src/lib/permissions.ts"
date: "2026-12-08"
updated: 2026-12-28
author: "Revenue CRM Customer Support"
---
If you import the wrong activity CSV, **Undo this import** on the results screen removes the activities added by that one import. It is a deletion, not a reversible rollback. Any contacts created during the import are kept.

This matters when an unreviewed file has entered a customer’s history. Someone preparing a call could read an incorrect note as an accurate account of an earlier conversation. Remove the mistaken entries before adding the corrected file.

## Check what will be removed before closing the results

After importing through **Activities → Import CSV**, review the imported count and the separate lists for errors, skipped rows and notes to check. A row under **Check these (imported)** has been saved; it is not an unsuccessful row.

**Undo this import** targets the new activities from that import, including any correct entries in the same file. It does not clear every activity already in the system. Compare the results with the source file and decide whether the entire imported set should go.

The button appears in the results of an activity import that added records. Do not assume the same option exists for contact, ticket or other CSV imports. Choosing **Import another file** also clears the current results.

## Undo, then check the activity list

1. On the activity import results screen, choose **Undo this import**.
2. Read the confirmation, including the number of activities, the warning that deletion cannot be undone, and the notice that newly created contacts will remain.
3. Confirm only if that is the set you intend to remove. The success message is **This import was undone**.
4. Return to **Activities** and check whether the affected records remain.

You need permission to delete activities. If the system reports insufficient permission, ask an administrator rather than repeating the action. Check the actual list even after the success message: the records a person can delete depend on their access.

Newly created contacts are not part of this deletion. If one appears unnecessary afterward, check its other relationships and history before deciding what to do with it. See [deleting and restoring customer records](/en/crm/media/b2b/afraid-to-delete-so-nobody-cleans-the-list/).

## If you already closed the results, select the affected rows

People with delete permission see checkboxes in the **Activities** list. Match the date, content and contact against the original CSV, select the affected entries, and choose **Delete N selected**. This also requires confirmation and cannot be undone.

The list shows up to 200 activities, sorted by the activity’s own date, not by when it was imported. Older records from a past-dated file may fall outside those 200. Removing the visible entries does not prove that no older affected entries remain. The list also does not label records by import run, so do not guess which rows belong to the mistaken file.

## Start the corrected import with a small sample

Correct the source columns and dates first. Import a small sample and check both the content and the linked contact before importing the remaining rows. Adding the whole file again before resolving the first import makes the history harder to assess.

[View the Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo&lang=en). In the shared demo, view the activity list and import entry point only; do not upload files or delete records.
