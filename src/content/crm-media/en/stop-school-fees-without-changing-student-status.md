---
title: "Stop a school-entered monthly fee without changing the student’s enrolment"
slug: "stop-school-fees-without-changing-student-status"
lang: "en"
category: "operate"
pain: "A school needs to stop a manually registered monthly fee while keeping the student enrolled and their lesson workflow intact."
feature: "Stop a school-entered monthly fee row"
screens: "Computer: Billing / Phone: More → Subscriptions & Billing → monthly fee row → 停止 (Stop) → confirmation"
segment: "b2c"
edition: "school"
sources: "src/school-app/lib/render.ts / src/school-app/components/MockShell.tsx / src/app/api/school-app/billing/fee/stop/route.ts / src/app/api/school-app/billing/fee/route.ts / src/school-app/lib/monthly-fee.ts / src/school-app/lib/authz.ts / src/school-app/lib/html-en.ts / src/school-app/lib/i18n-data.ts / src/app/api/school-app/automation/run/route.ts / src/school-app/lib/monthly-fee-rollover.ts"
date: 2026-12-02
author: "Revenue CRM Customer Support"
---
The school edition can stop an individual monthly fee entered by the school without changing the student's enrolment status or lesson bookings. This workflow applies to fees registered in the system for collection by bank transfer or cash.

A student is continuing lessons, but the school has agreed to change how fees are handled next month. The old fee row is still scheduled to become unpaid again. Changing the student to withdrawn would change the wrong record: the decision concerns a fee, not enrolment.

## Separate the enrolment decision from the fee row

Stopping a fee and pausing or withdrawing a student are separate actions. Choose the record that matches the arrangement your school has agreed.

Stop changes the fee row immediately. Although the confirmation mentions that it will no longer appear as unpaid from next month, this is not a scheduled change that waits until a chosen future date. An unpaid row can also be stopped. Doing that removes it from the fee-overdue workflow, so check any outstanding payment before using Stop to tidy the list.

## Find the exact monthly fee in Subscriptions & Billing

On a computer, open **Billing** in the sidebar; on a phone, open **More** → **Subscriptions & Billing**. Check the student's name, plan name and current status, then use the button labelled **停止** (Stop) on the monthly fee row. This button and the stopped label remain in Japanese in the English interface.

You need billing edit permission. If the button is unavailable, ask the person responsible for billing. The action is available for both paid and unpaid monthly rows; the presence of a button does not determine whether stopping is appropriate.

A confirmation names the student and explains that their monthly fee will be stopped. Cancel if it is the wrong person. After you proceed successfully, the page reloads and the row’s label changes to **停止**. The row is kept, rather than deleted, and is ordered below the rows needing attention.

If an error or network-error message appears, reload and check the row before assuming the operation completed. Some confirmation and result messages remain in Japanese even when the interface is in English.

## Know what this action stops

The stopped monthly row is excluded from the recurring unpaid transition and the overdue-task and reminder process for that row. An overdue task that already exists remains until the next scheduled automatic detection rebuilds the task list. The action does not change the student's enrolment, homework review or lesson bookings.

Fees controlled by an external payment service such as PayPal cannot be stopped through this monthly-fee action. It neither cancels the external provider's charges nor issues a refund. A separate fee row for the same student is also a separate record to check.

There is no button to resume the stopped row. To register a monthly fee again later, use the monthly-fee registration form to create a new row. Seeing the registration form requires permission to view billing amounts and create billing records. Check its amount and first payment due date afresh; do not expect the old terms to resume automatically.

## Begin by agreeing which row should stop

Have the billing owner confirm the student's name, fee label and current payment status. After stopping it, check both the fee's stopped status and the student's enrolment status. That makes the boundary visible: the fee changed, while the student's enrolment did not.

Open the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-school&lang=en) and choose **Online schools**. View the shared demo without stopping fees or confirming payments.
