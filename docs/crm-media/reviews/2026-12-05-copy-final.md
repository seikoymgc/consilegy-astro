# 2026-12-05 最終照合（n-1 反映の確認）

- 確認日: 2026-12-05
- 担当: Claude Code（Opus 5.5）。原稿・CRM は編集していない。本ファイルは照合の記録のみ
- 前提: `reviews/2026-12-05-final.md`（4本公開可、Critical/Major 0、初回 Minor 解決済み、新規任意 Minor n-1 のみ）
- 対象: `src/content/crm-media/{ja,en}/partner-referrals-lost-after-the-introduction.md` の末尾から2段落目（53行）だけ

## 照合結果

| 言語 | 文順（提案どおりか） | 事実の追加 | CTA | 見解の変更 | 判定 |
|---|---|---|---|---|---|
| ja | 一致 | なし | なし | なし | n-1 解決 |
| en | 一致 | なし | なし | なし | n-1 解決 |

- ja 53行: 「サイドバーの『紹介し合う相手』では、記録のある相手ごとの紹介した数・された数と成約の数を見られます。メニューに見つからないときは、『業務』で『すべて』を選びます。」の順。final.md 61行の修正案と同じ順・同じ語
- en 53行: "**Referral partners** in the sidebar shows recorded partners and the counts referred out, referred in and won. If it is not in the menu, select **All** under **View**." の順。final.md 61行の修正案と同じ
- 段落の残り（会社・コンタクト側のほか商談の「紹介」タブ／deal’s **Referrals** tab からも記録できる、結果を返すときも同じ記録を使う）は初回合格時の内容から増えた事実・誘導はない。CTA は両言語とも末尾55行の1回のまま、共有デモで保存しない注意も残っている
- `draft: true` を両言語で確認（15行）

## 確認していないこと

- 原稿は未追跡ファイルのため git 差分が取れない。n-1 以外の段落・学校2本・画像が変わっていないことは Codex の申告に基づき、本照合では再読していない

## 公開判定

- 未解決 Critical 0、Major 0、Minor 0（初回分・n-1 とも解決）
- 4本とも **公開可**。`draft: true` のまま。以後の draft 解除 → 最終 build／dist 検証 → push → 配信確認は Codex の手順どおり
