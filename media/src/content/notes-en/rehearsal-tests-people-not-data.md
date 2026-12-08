---
title: "CRM Go-Live Checklist: What to Test Beyond Data Migration"
description: "Apply general acceptance principles to the Japan team’s part of a global CRM rollout. Check what local handover evidence the go-live sign-off covers, and use existing test results where they are sufficient."
publishedAt: 2026-09-27
updatedAt: 2026-12-01
category: crm
principle: "Before a Japan CRM rollout, confirm that representative local users can complete the work with their intended access. If existing acceptance tests already establish this, use that evidence rather than adding a duplicate rehearsal."
canonUrl: https://consilegy.com/en/services/crm-revops-implementation/
canonLabel: CRM / RevOps Implementation
draft: false
---

A global project team may have evidence that customer records migrated correctly without yet knowing whether the Japan team can use them to do its work. Consider a hypothetical example: an administrator can open a migrated deal, but the local salesperson assigned to it cannot update the information needed for a handover. The record arrived; the intended workflow is still blocked.

The question for headquarters is what its sign-off actually covers. **Before launching in Japan, establish that representative local users can complete the work with the access they are intended to have.** This note applies general acceptance principles to the Japan team’s part of a global rollout. It is an editorial analysis, not a reported customer case, and it does not propose a separate testing method for Japan.

## A successful migration is one part of operational readiness

Technical testing and user acceptance are not opposing methods. A well-designed test plan can cover data, access, integrations and daily work together. Calling an activity a rehearsal does not make it more complete.

[Microsoft's guidance on test types for Dynamics 365](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/testing-strategy-test-types) distinguishes functional, process, end-to-end and user acceptance testing. Its user acceptance tests involve business users in a dedicated integrated test environment. Its process testing also considers role-based access. This guidance applies to Dynamics 365. Our broader point is that testing can cover both data and the people using it; the coverage needs to be examined rather than inferred from the label.

For a Japan rollout within a global programme, ask whether the existing evidence covers the Japan team's actual responsibilities and handovers. If it does, use it. If the evidence consists only of an administrator demonstrating individual functions, the gap is in coverage, not in the name of the meeting.

## Use intended access to test the handover

Return to the hypothetical deal. Being able to log in does not establish that the salesperson can edit the relevant record. Being able to edit it does not establish that the colleague receiving the handover can find the information needed to act.

A useful scenario follows the work across that boundary. The salesperson prepares the handover, and the receiving user attempts the next task. Each uses the intended role, rather than borrowing an administrator's access. This can expose a question that a record-count reconciliation cannot answer: did the information merely move, or is it usable by the person responsible for the next step?

For the Japan team, choose scenarios from the work it is expected to perform. For example, where local sales hands an opportunity to a regional implementation team, include both sides of that handover. Where Japanese-language information is part of the agreed scope, use representative content rather than assuming an English demonstration covers it. These examples apply where the agreed rollout includes those handovers or language requirements.

Do not infer access needs from a translated job title alone. Confirm the responsibilities assigned to the user. A person with more than one responsibility may need a scenario covering that combination.

## Close environment gaps without treating production as a test playground

The environment determines what a result can establish. A simulated integration can demonstrate how a workflow should respond, but it cannot by itself prove that a particular production connection is configured correctly. Record which dependencies were real and which were simulated, then identify the verification still needed before work begins.

That is not a blanket instruction to rehearse in production. Microsoft's [go-live checklist](https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist) calls for user acceptance testing with migrated data, appropriate security roles and an environment approximating production. It also treats cutover and integration readiness as distinct checks. The test-types guidance separately recommends planning a mock cutover in production to verify deployment, access and connections. That planned verification has a different purpose from user acceptance testing and needs its own safeguards.

If production-specific verification is necessary, agree its scope and safeguards with the system and business owners. Test records alone do not guarantee isolation: connected systems and automations may still act on them. Do not proceed if the team cannot control customer-facing effects, protect data and establish how to recover. The required controls depend on the product and integration design; a generic instruction to delete test records afterwards is not a recovery plan.

## Set timing from the work needed to fix and retest

An access correction and a migration defect requiring another data load create different recovery work. Plan backwards from the time needed to investigate, correct and retest credible failures, including any dependency on teams outside Japan.

Testing early leaves room for that work. After later changes, repeat the checks affected by those changes. An early rehearsal is not a mistake merely because the environment could change; the question is whether changes affecting the result have been identified and checked before launch.

The rollout decision should distinguish a blocker from an inconvenience with an accepted workaround. A user unable to perform an essential task needs resolution or an agreed alternative before that work starts. A task that takes more steps than before needs examination, but the extra steps alone do not prove that launch must stop. Make the consequence for the business explicit so that the authorised owners can decide on evidence rather than the pressure of the date.

For the next Japan go-live review, take one essential local handover and trace the evidence supporting it. Who performed it, with which access, in which environment, and what remains unverified? If the answer is already in accepted test results, avoid a duplicate event. If it is missing, close that specific gap before treating migration success as readiness to operate.

## Related reading

- [CRM Migration: How to Decide Which Fields to Keep](/en/articles/migrate-everything-request/)
- [System Migration: When to End Parallel Running](/en/articles/when-to-turn-off-the-old-system/)
- [Measuring a System Rollout's Impact Starts Before Go-Live](/en/articles/measure-before-go-live/)
