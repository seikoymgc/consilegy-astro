---
title: "Choose English before you issue a school invitation"
slug: "school-invitation-arrives-in-the-wrong-language"
lang: "en"
category: "setup"
pain: "A teacher who cannot read Japanese receives a Japanese invitation email and needs someone to explain which link to open"
feature: "スクール招待メールの言語選択と再送"
screens: "ユーザー管理 → メール：英語 → ＋ 招待リンクを発行 → 再送信"
segment: "b2c"
edition: "school"
sources: "src/school-app/lib/render.ts / src/school-app/lib/html-en.ts / src/school-app/components/MockShell.tsx / src/app/api/school-app/invite/route.ts / src/app/api/school-app/invite/resend/route.ts / src/school-app/lib/invite-email.ts / src/school-app/lib/authz.ts / src/school-app/lib/lang.ts / src/app/api/school-app/invite/link/route.ts / src/school-app/lib/invite-link.ts / src/app/school/page.tsx / src/school-app/lib/mock-body.ts / src/school-app/lib/i18n-data.ts"
date: "2026-12-08"
updated: 2026-12-28
author: "Revenue CRM Customer Support"
---
In the school edition of Revenue CRM, select **Email: English** before issuing an invitation to send its subject and instructions in English. An administrator can keep using the Japanese interface while sending an English invitation to a teacher.

A teacher who cannot read the invitation may need someone else to explain which link to open and when it expires. Choose a language they can read before the invitation goes out, rather than translating the instructions afterward.

## Choose the email language alongside the role

Using an account with permission to invite members, open **Users** on desktop, or **More → User management (Settings)** on a phone.

Choose the appropriate role. Check the language selector, **Email: Japanese** or **Email: English**. Its initial value follows the current interface language. If you are working in Japanese, explicitly select English before choosing **+ Issue invite link**. Then enter the recipient’s email address in the prompt and confirm. The prompt asking for the address appears in Japanese, even in the English interface.

The role is a separate decision. Sending an invitation to a teacher does not require giving them an office administration role. See the [individual account invitation guide](/en/crm/media/b2c/new-teachers-share-the-owners-login/) for roles and the separate teacher designation.

## Read the access instructions that apply to that recipient

The English email explains that the invitation link works once and expires three days after issue. A newly created account also receives instructions for signing in with a temporary password that has no expiry. Once the recipient sets their own password, the temporary one stops working.

Someone who already has an account with that email address is not sent a temporary password. Their message provides the invitation link and instructions for signing in with their usual password. Ask them to follow their own message rather than telling every recipient to look for a new password.

Seeing an invitation URL on the administrator’s screen does not establish that the email arrived. Check the address and spam folder if necessary. If sharing the URL directly, give it only to the intended recipient.

## Resending normally keeps the original language

For someone who has not joined yet, use **Resend** on their pending invitation row. When the invitation has a saved language, the resend uses that language. Switching the administrator’s interface to English afterward does not change a saved Japanese invitation.

For older invitations without a saved language, resending uses the current interface language. Resend is unavailable for people who have already joined. There is no way to change the saved language from this screen. If the invitation has already gone out in the wrong language, use **🔗 Issue URL** on the pending row and send that link directly to the recipient with instructions in their language. The link works once and expires in three days.

## Check the recipient’s reading language before the next invitation

Start with the next person you plan to invite: confirm which language they read, then select it before issuing the invitation. The email language option does not translate lesson notes or switch every later screen. For the interface, see [switching between JA and EN and what remains untranslated](/en/crm/media/b2c/foreign-teachers-cant-read-the-school-screens/).

[View the Revenue CRM school demo](https://crm.consilegy.com/demos?edition=demo-school&lang=en). In the shared demo, view user management only; do not issue invitations or resend emails.
