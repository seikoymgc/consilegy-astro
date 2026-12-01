# 2026-12-01 保留原稿 4本 再レビュー（Claude Code）

- レビュー日: 2026-12-01
- レビュー担当: Claude Code（Opus 5.5）。初回レビュー（`2026-12-01-quality.md`）とは別のセッションで、修正後の原稿を読み直した。原稿・CRM・実装は編集していない。
- 範囲: 初回の C-1・M-1 の解消確認と、修正で入った文（Minor 対応を含む）の ①事実 ②編集 ③校正。全件棚卸しはしていない。
- 対象（いずれも `draft: true`、`date: 2026-12-01`）
  - `src/content/crm-media/ja/reseller-share-terms-live-in-spreadsheets.md`
  - `src/content/crm-media/en/reseller-share-terms-live-in-spreadsheets.md`
  - `src/content/crm-media/ja/reviewed-homework-gets-no-feedback.md`
  - `src/content/crm-media/en/reviewed-homework-gets-no-feedback.md`
- 一次情報: `../crm-run` の作業ツリー（パスは crm-run からの相対）。各記事の `sources` と、そこから辿れるファイル
- 確認できなかったこと（問題なしとは数えない）
  - crm-run の HEAD。このセッションには git を実行する手段が無く、作業ツリーのファイルの中身だけを読んだ
  - デモの実画面。`runs/2026-12-01.md` 17行の記録どおり両デモとも login へ転送されており、このセッションでもブラウザ操作はしていない
  - `npm run build` と dist の HTML（未実行）

## 結論

| 記事 | 言語 | 未解決 Critical | 未解決 Major | 新規 Minor | 判定 |
|---|---|---|---|---|---|
| reseller-share-terms-live-in-spreadsheets | ja | 0 | 0 | 1（n-1） | **公開可**（build と dist 確認後に `draft` を外す） |
| reseller-share-terms-live-in-spreadsheets | en | 0 | 0 | 2（n-1, n-2） | **公開可**（同上） |
| reviewed-homework-gets-no-feedback | ja | 0 | 0 | 2（n-3, n-4） | **公開可**（同上） |
| reviewed-homework-gets-no-feedback | en | 0 | 0 | 1（n-3） | **公開可**（同上） |

C-1 と M-1 は解消した。修正で新しく入った事実の誤りは無い。新規 Minor 4件はいずれも公開を止める性質ではないが、n-3（学校デモの断定）は代理店記事で取った扱いと揃えるため、`draft` を外す前に直すことを推奨する。

公開の前提として残る工程: `npm run build` を通し、dist の該当4ページを確認する（本レビューでは未実施）。

---

## C-1 の確認（reseller ja/en）: 解消

| 確認したこと | 原稿 | 実装 | 結果 |
|---|---|---|---|
| 開始日の入力・確認の案内が消えたか | ja 43・47行、en 43・49行に「開始日を確認」「start date」の案内は無い | — | 解消 |
| 初年度の判定は登録日時から12か月 | ja 43「システムへの登録日時から12か月で判定」、en 43 "12 months from the date the contract was added" | `src/app/api/subscriptions/route.ts` 68-83（insert に started_at なし）、`supabase/migrations/058_subscriptions.sql` 22（`not null default now()`）、`src/lib/subscriptions/margin.ts` 48-56 | 一致 |
| 契約書上の開始日ではない／表示・編集欄なし | ja 43、en 43 | `subscriptions-view.tsx` 編集欄 298-381・一覧の列 403-412 に開始日なし。started_at は型定義 36行のみ | 一致 |
| 2年目以降の契約を後から登録するときの注意 | ja 43、en 43 | `margin.ts` 62-69（初年度%があれば登録から12か月は初年度%） | 一致 |
| 「手で登録した契約」に範囲を絞ったか | ja「この画面で登録した契約では」、en "For contracts created through this screen" | 自動化 sal-55 は商談の契約開始日を started_at に入れる（`src/lib/revops/sales-ops.ts` 187, 195）。範囲を絞ったので誤りにならない | 妥当 |
| 確認するのは「（製品）」と「率」 | ja 47、en 49 | `subscriptions-view.tsx` 260（「（製品）」/" (product)"）、410（「率」/"Rate"） | 一致 |

## M-1 の確認（school ja/en）: 解消

| 確認したこと | 原稿 | 実装 | 結果 |
|---|---|---|---|
| 自分のホーム／タスクの「📩 届いた課題」カードから入る | ja 28、en 28（"📩 Homework inbox" on your Home or Tasks） | `src/school-app/lib/render.ts` 977-993（ホームとタスクの両方に出す）、`src/school-app/lib/supabase.ts` 478-483（担当で絞る）。英語表記 `src/school-app/lib/i18n-data.ts` 135 | 一致 |
| カードの「💬 LINEで送る」でカルテの送信欄が開く | ja 28、en 28 | `render.ts` 961-966, 971、`MockShell.tsx` 342-352。英語 `html-en.ts` 36 | 一致 |
| 写真・音声などの中身は CRM に無く LINE 側で見る | ja 28、en 28 | `render.ts` 950-955 | 一致 |
| 送信結果を確認してから戻って「確認済みにする」 | ja 48、en 50（"Mark as reviewed"） | `render.ts` 971, 991（押すと一覧から消える）、英語 `html-en.ts` 118 | 一致。順番も記事の主張どおり |
| 紐付け済みに限定・履歴が残らないは維持 | ja 16, 40, 44、en 16, 40, 44 | `line/send/route.ts` 33-39, 61-66 | 維持 |

## Minor 対応（m-1〜m-9）の確認

| 指摘 | 対応 | 根拠 | 結果 |
|---|---|---|---|
| m-1 例外の入れ方／製品に戻す | ja 47「取り分の条件」「製品の条件に従う」、en 49 "Your share" "Use product terms" | `subscriptions-view.tsx` 337-339 | 一致 |
| m-2 紹介料だけのときの表示 | ja 41「横線」「今月の紹介料」、en 41 "a dash" "Referral fees this month" | `subscriptions-view.tsx` 245, 440-443、`margin.ts` 130-162 | 一致。範囲の補足は n-1 |
| m-3 初年度%だけなら2年目0% | ja 43、en 43 | `margin.ts` 58-69 | 一致 |
| m-4 権限と「業務」→「すべて」 | ja 29、en 29 | 役割 `src/lib/subscriptions/terms.ts` 12-16、`subscriptions-view.tsx` 122。切り替え `src/components/app-sidebar.tsx` 214（「業務」/"View"）, 232（「すべて」/"All"） | ja は一致。en のラベル名は n-2 |
| m-5 保存エラー時の部分保存 | ja 33、en 33 | `src/app/api/products/[id]/margin/route.ts` 32-43（ベンダーを先に書き、条件は後）、`product-terms-panel.tsx` 64 | 一致 |
| m-6 日本語の役割名 | ja 29「オーナー・管理者・マネージャー」 | `settings/members/members-view.tsx` 43-44 | 一致 |
| m-7 英語CTA | en 52 "Online schools" | `src/app/demos/demos-client.tsx` 79 | 一致 |
| m-8 説教調2文 | ja 32, 44 を変更 | — | 説教調は解消。ただし32行に重複が出た（n-4） |
| m-9 送れる人 | ja 40「教室のメンバーで、その生徒にアクセスできる人」、en 40 | `line/send/route.ts` 15-16、`authz.ts` 60-62, 97-104（現状 studentScope は絞らず、招待中を除くメンバー全員） | 正しい。現状より狭く読める書き方だが、権限を広く約束していないので妥当 |
| 代理店CTAの限定 | ja 51「製品が登録されていれば…表示されます」、en 53 "If products are present" | `products-view.tsx` 53（製品1件以上で表示） | デモに実データがあると断定していない。妥当 |

---

## 新規の指摘

### n-1 Minor（reseller ja/en）「契約を登録した月」の範囲が43行と揃っていない

- 原文（ja 41）: 「紹介料は月の取り分に含まれず、契約を登録した月の「今月の紹介料」に表示されます。」
- 原文（en 41）: "appears as Referral fees this month in the month the contract was added."
- 理由: 判定は started_at の月（`margin.ts` 152-161）。画面で登録した契約なら登録月で正しいが、自動化 sal-55 が作った契約は商談の契約開始日が入る（`sales-ops.ts` 187, 195）。43行は「この画面で登録した契約では」と範囲を絞っているのに、41行は絞っていない。読者が誤る場面は狭く、公開を止める理由にはならない。
- 修正案（ja）: 「…この画面で登録した契約なら、登録した月の「今月の紹介料」に表示されます。」
- 修正案（en）: "…for contracts created through this screen, it appears as Referral fees this month in the month the contract was added."

### n-2 Minor（reseller en）サイドバーの切り替えの英語ラベルは "View"

- 原文（en 29）: "select All in the work-role selector at the top."
- 理由: 英語表示のラベルは "View"（`app-sidebar.tsx` 214）。「work-role selector」という名前の欄は画面に無く、読者が探しにくい。
- 修正案: "If Products is missing from the sidebar, set **View** at the top of the sidebar to **All**."

### n-3 Minor・要確認（school ja/en）デモで入口を「確認できます」と断定している

- 原文（ja 50）: 「「オンラインスクール」を選ぶと、カルテの「LINEで送る」の入口を確認できます。」
- 原文（en 52）: "choose **Online schools** to inspect the student profile and the Send on LINE entry point."
- 理由: 本日のデモは login へ転送され（`runs/2026-12-01.md` 17行）、実機では未確認。コード上はカルテに送信ボタンが常に出る（`render.ts` 832）ので、表示される見込みは高いが、根拠は実装のみで実機確認ではない。代理店記事では同じ理由で断定を外しており、扱いが揃っていない。読者がデモで入口を見つけられなければ、外れるのはこちらの言葉になる。
- 修正案（ja）: 「「オンラインスクール」を選ぶと、スクール版のデモへ進めます。生徒のカルテを開くと、上部に「💬 LINEで送る」があります。共有デモでは…」のように「進める」までを断定し、入口の位置は操作の説明として書く。実機で表示を確認できたら現行の文に戻してよい。
- 修正案（en）: "Choose **Online schools** to open the school edition demo. On a student profile, **💬 Send on LINE** sits at the top. View the shared demo without…"

### n-4 Minor（school ja）32行で「実際に読んだ」が2文続く

- 原文（ja 32）: 「実際に読んだ内容に合わせ、良かった箇所と次に取り組む箇所を書きます。実際に読んだ箇所に触れると、何への感想かが伝わります。」
- 理由: m-8 の修正で、同じ語句が連続した。意味も2文目がほぼ1文目の言い換え。
- 修正案: 「実際に読んだ内容に合わせ、良かった箇所と次に取り組む箇所を書きます。具体的な箇所に触れると、何への感想かが生徒に伝わります。」

---

## ③ 校正（4本、修正箇所を中心に）

- エムダッシュ: 4本とも無し
- 表記ルール（ja）: 「か月」、「スプレッドシート」、裸の「CRM」なし（「Revenue CRM」の製品名のみ）。問題なし
- 英語: 翻訳調の新規混入なし。ラベルの太字は概ね画面どおり（en reseller 41 の "Referral fees this month" は太字なしだが誤りではない）
- frontmatter: 4本とも `draft: true`、`date: 2026-12-01`。sources に登録API・migration・サイドバー・メンバー表記（reseller）、authz・audit・html-en・i18n-data（school）が追加済み。任意で、reseller に `src/lib/personas.ts`・`src/app/demos/demos-client.tsx`、school に `src/school-app/lib/line-templates.ts`・`src/app/demos/demos-client.tsx` を足すと根拠が揃う（公開判定には影響しない）

## 画像

- 初回レビューで問題なしとした2枚から差し替えは無い（`git status` の未追跡ファイル名は同じ。中身の再確認はしていない）。本文の画面なし例外も継続

## 要承認事項

- なし。n-1〜n-4 は事実の範囲補足・ラベル訂正・断定の調整・推敲で、2026-11-20 の包括承認の範囲。

## 次の工程

1. 推奨: n-3 を直す（代理店記事と断定の扱いを揃える）。n-1・n-2・n-4 は同時に直すとよい。いずれも直しても再レビューは不要な規模（ラベル・範囲の文言のみ）
2. `npm run build` を通し、dist の4ページ（ja/en × 2）で本文・画像・CTAリンクを確認
3. 4本の `draft: true` を外して公開
