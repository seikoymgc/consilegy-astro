---
title: "Company addresses get retyped from paper"
slug: "company-addresses-get-retyped-from-paper"
lang: "en"
category: "input"
segment: "b2b"
edition: "b2b"
b2b_categories: ["standard", "contractor", "services", "reseller"]
pain: "Company addresses get retyped from paper"
feature: "Dictate into a company location field"
screens: "Companies → Edit → Location → Street / building / Voice input, Stop recording, Transcribing… / Save"
sources: "src/components/company-form-fields.tsx / src/components/ui/input.tsx / src/components/voice-field.tsx / src/components/voice-button.tsx / src/app/api/voice/transcribe/route.ts / src/app/(dashboard)/companies/[id]/edit/page.tsx / src/app/(dashboard)/companies/[id]/edit/company-edit-form.tsx / src/lib/ai-quota.ts / src/lib/ai-fuel.ts"
date: "2027-01-02"
author: "Revenue CRM Customer Support"
---
Updating a company address on a phone from a printed notice means looking back and forth between the paper and the screen, especially with a long street or building name. Dictating into a separate notes app adds another copy-and-paste step before the record is ready.

Revenue CRM lets you dictate directly into supported company fields, including **Street / building**. Check the resulting text against your source, then select **Save** on the company form. This is text entry, rather than address research or automatic address splitting.

## Open Location in the company's edit form

Open the company, select **Edit**, and find **Street / building** under **Location**. You need permission to edit that company.

**City** and **State / prefecture** are separate fields. Reading a complete postal address into Street / building does not distribute its parts between those fields. Say only the part you want in the selected field.

If editing is unavailable, ask the person who manages company records. Creating a second company record is not a way to update the original.

## Select the microphone, then select it again when finished

Select the microphone icon at the right of the field and allow microphone access in the browser. After speaking, select the pulsing red icon again to stop recording. That sends the audio for transcription; a spinner appears while it is processed, then the result is added to the field. **Voice input**, **Stop recording** and **Transcribing…** are tooltip labels for this icon button, rather than text that is always visible.

This field transcribes what you say. It does not research the company, verify the address or fill missing building details. Recognition follows the interface language, so use an English interface when speaking English.

Choose a place where the recording will not include other people's conversations, and say only the information needed for the field. If microphone access is unavailable, type into the same field instead.

## Existing text stays, and the result is added at the end

An empty field receives the transcript directly. If text is already present, the result is appended after a space. It does not replace only the text at the cursor.

Dictating the same address twice can therefore duplicate it. If you intend to replace a value, keep a copy of the original and clear that field first. If you are adding something, check where the new text has landed.

Compare building names, numbers, punctuation and floor information with a confirmed source and correct them by hand. Seeing a transcript is not confirmation that the address is correct.

## Review the text, then save the company form

Stopping the recording does not save the company record. Check every field under **Location** against your source. If **City**, **State / prefecture**, **Postal code** or **Country** has changed, update that field too. Postal code has no microphone, so type it. Review the text and any other changed fields, then select **Save** at the bottom of the form.

After returning to the company details, reopen Edit if needed to check that the location was retained. If saving shows an error, verify the result instead of assuming the update succeeded.

Transcription uses the organization's AI allowance. If your organization’s AI allowance is counted in AI Fuel, each request uses one unit. Once the allowance check has passed, a recording that is too short or a transcription failure still consumes fuel. If it does not work, avoid repeated attempts and ask an admin to check the allowance and organization AI setting. Manual typing remains an option.

Start by dictating in short sections in an empty Street / building field. Before selecting Save, make sure the selected field is complete and every field under Location matches your source. Do not save an incomplete address just because the first short section was transcribed.

Choose your edition from the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo&lang=en).
