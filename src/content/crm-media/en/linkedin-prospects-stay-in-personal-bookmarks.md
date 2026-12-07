---
title: "LinkedIn prospects are still sitting in personal bookmarks"
slug: "linkedin-prospects-stay-in-personal-bookmarks"
lang: "en"
category: "input"
pain: "Promising LinkedIn contacts stay in a personal browser instead of the team’s contact records"
feature: "Save to Revenue CRM Chrome extension"
screens: "LinkedIn profile or Sales Navigator → Save to Revenue CRM → Open"
segment: "b2b"
edition: "b2b"
b2b_categories: ["standard", "contractor", "services", "reseller"]
sources: "integrations/chrome-extension/README.md / integrations/chrome-extension/content.js / integrations/chrome-extension/extract.js / integrations/chrome-extension/options.js / integrations/chrome-extension/background.js / src/app/api/v1/contacts/linkedin/route.ts / src/lib/linkedin/save.ts / src/lib/business-card/import.ts / src/lib/business-card/records.ts / src/app/demos/demos-client.tsx / integrations/chrome-extension/content.css / src/components/contact-form-fields.tsx"
date: 2026-12-04
author: "Revenue CRM Customer Support"
---
Use the **Save to Revenue CRM** Chrome extension to put selected LinkedIn prospects into the team’s contact records. This guide assumes the extension is already installed and configured with the intended organization’s API key with write access. For an overview of the extension, see the [extension overview](/crm/chrome-extension/), currently in Japanese.

Imagine a sales rep finding someone worth discussing with a colleague, then saving the profile only in a personal browser. The colleague searches for the same person next week. Finding the prospect and handing over the record are still two separate jobs.

## Choose the people on the page you are viewing

On an individual profile, save that person. In a Sales Navigator list or search result, save only the people you have checked. The button does not collect every person automatically.

On a LinkedIn profile or Sales Navigator lead page, select **Save to Revenue CRM** at the bottom right. In a list or search result, check the intended people and select **Save checked people to Revenue CRM**. The limit is 100 people per save. If your browser is set to Japanese, buttons and results appear in Japanese.

The extension does not turn pages automatically or visit other people’s profiles to collect them. Start with the prospects the team actually needs to discuss.

## Understand what the screen can provide

The extension reads names, companies, job titles, headlines, locations and URLs where available. The fields vary by page type. It does not find missing email addresses or phone numbers.

For a new contact, the lead source is Social media. A note records that the person was saved from LinkedIn, along with any headline and location read from the page. A company can be created and linked when its name is available.

When the importer recognizes an existing person through identifiers such as their URL, it generally fills blank fields. A non-empty note is not appended with the new headline or location. One exception to blank-filling: a Sales Navigator lead URL can be replaced with the profile URL once that is known. Do not assume it can prevent duplicates when it cannot establish that two records represent the same person.

## Read each person’s result before moving on

After saving, inspect the result beside each name. **Saved**, **Updated blanks** and **Already saved** describe different outcomes. Clicking once for a batch does not mean everyone became a new contact.

Someone already in the trash is shown as **Skipped (in trash)**. If a URL cannot be read, the result can show Skipped (missing name/URL). People whose names cannot be read are not sent and do not appear in the result list.

Use **Open** in the result to inspect the contact. Check the company, job title and URL against the profile. Saving a prospect is a recordkeeping action; it does not establish consent to contact them or add them to a campaign.

## Start with one person and verify the destination

In the extension settings, select **Test connection** and check the organization name. A read-only key can connect but cannot save contacts; use a key with write access. Keep API keys out of messages and screenshots.

Choose one prospect, save them, and check both the result and the resulting contact. The handover is complete when a teammate can open the same record, rather than finding another profile link in someone else’s bookmarks.

Explore **Startups & SMBs (standard)** in the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo&lang=en) to see the contact records used as the destination. Do not configure the extension or save people from LinkedIn into the shared demo.
