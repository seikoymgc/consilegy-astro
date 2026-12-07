# 2026-12-08 既刊訂正の再レビュー（最終）：past-calls-and-meetings-left-behind-in-the-old-system（日英）

- レビュー担当：Claude（claude-opus-5-5）、独立レビュー。原稿・CRMは変更していない。
- 前回：`reviews/2026-12-08-related-correction.md`（ja Major 1、en Major 2、各 Minor 4）。
- 対象：今回の修正箇所だけ。注意の1つ目・2つ目の箇条、`sources`、en の `updated`。未変更部分の再棚卸しは範囲外。
- 読んだ最新ファイル（2026-12-08、この再レビューで再読）：`src/content/crm-media/ja/past-calls-and-meetings-left-behind-in-the-old-system.md`（9・14・41・42行目）、`src/content/crm-media/en/past-calls-and-meetings-left-behind-in-the-old-system.md`（9・14・43・44行目）、新規 `activity-import-added-the-wrong-records`（ja・en）の frontmatter と冒頭。
- 照合した実装：前回読んだ `../crm-run` の `src/components/csv-import-dialog.tsx`、`src/lib/crm/csv-import.ts`、`src/lib/csv-import.ts`、`src/lib/crm/activities.ts`、`src/app/api/activities/import/[batchId]/route.ts`、`src/app/(dashboard)/activities/activities-table.tsx`。CRM側は前回から変更なしという前提で、前回読んだ行番号に照らした。HEAD が `72f1832` であることは、gitを使えないため自分では確認していない（実行記録に依拠）。

## 判定

| 記事 | Critical | Major | Minor（残） | 限定訂正の可否 |
|---|---|---|---|---|
| ja | 0 | 0 | 3 | 可 |
| en | 0 | 0 | 3 | 可 |

前回の Major-1・Major-E2 は解消した。新しい Major は無い。ビルド、リンク先を含むHTML、同時公開の確認はCodexの後続工程（このレビューでは見ていない）。

## 前回指摘の解消確認

| 指摘 | 今の本文（短い引用） | 根拠 | 対応状況 |
|---|---|---|---|
| Major-1 取り消してもコンタクトが残る（ja） | 41行目「ただし削除には権限が必要で、元に戻せません。取り込みで新しく作られたコンタクトは残ります。」 | `[batchId]/route.ts:12`（作ったコンタクトは消さない）、`:19`（活動の削除権限）、`activities.ts:88-92`（活動にゴミ箱なし）、`activities-table.tsx:44`（一覧削除も同じ権限） | 対応済み |
| Major-1（en） | 43行目「Deletion requires permission and cannot be undone. Contacts created by the import are kept.」 | 同上 | 対応済み |
| Major-E2 en の `updated` | 14行目 `updated: 2026-12-08` | ja 14行目、同日訂正の他の英語既刊と一致 | 対応済み |
| Minor-1 名前の列名（ja） | 42行目「メールが空なら『お客様名』（または『氏名』）の列の名前と会社で探します」 | `src/lib/csv-import.ts:165`（お客様名・顧客名・氏名・コンタクト名 → contact_name） | 対応済み |
| Minor-1（en） | 44行目「by the Customer name (or Contact name) column plus company when the email is blank」 | `src/lib/csv-import.ts:167`（'contact name'・'customer name'。見出しは小文字化して照合するので表記の大文字は問題ない、同 `:249-251`） | 対応済み |
| Minor-1 作成の既定（ja） | 42行目「初期設定では新しいコンタクトの作成がオンになっているため、意図せず追加されていないか、結果と紐付きを確認してください」 | `csv-import-dialog.tsx:203,219`（初期値 true）、`csv-import.ts:428-458` | 対応済み。前回の「見つからない相手を新しく作る」という断定を外し、ゴミ箱のメールのような例外とも矛盾しなくなった |
| Minor-1 作成の既定（en） | 44行目「Creating new contacts is enabled by default, so check the results and links for unintended additions」 | 同上 | 対応済み |
| Minor-2 権限 | 上記のとおり1つ目の箇条に追記 | 同上 | 権限は対応済み。結果画面を閉じると取り消しボタンが消える点は未記載（残 Minor-A） |
| Minor-3 ゴミ箱のメール | 記事には足していない | `csv-import.ts:438,466-469` | 依頼どおり製品課題として実行記録に残す扱い。記事側は「意図せず追加されていないか」「紐付きを確認」に弱めたので、断定との矛盾は無い。記事上は見送りで妥当 |
| Minor-4 sources | ja・en 9行目末尾に `[batchId]/route.ts`、`activities-table.tsx`、「checked at crm 72f1832」 | 前回指摘どおり | 対応済み（表記は残 Minor-C） |

## リンク先との関係

- 新規 `activity-import-added-the-wrong-records` は ja・en とも `draft` の行が無い（frontmatter 1-15行目）。依頼どおり解除済み。既刊からのリンク `/crm/media/b2b/activity-import-added-the-wrong-records/` と `/en/crm/media/b2b/activity-import-added-the-wrong-records/` が本番のパスで開くかは、Codexがビルド後のHTMLで確認する。
- 新規の冒頭「取り込み時に作られたコンタクトは残ります」／「Any contacts created during the import are kept」と、既刊の1つ目の箇条が一致した。前回の食い違いは解消。
- 役割分担：既刊は取り消しを2文に要約してリンクを渡し、手順・200件の表示上限・確認文は新規側だけにある。重複は問題なし。

## 校正

- ja 41行目：1つの箇条が4文になった。各文は短く、意味のまとまりは保たれている。問題なし。
- ja 42行目：「探します」「確認してください」で語尾の重複なし。「意図せず追加されていないか、結果と紐付きを確認してください」は読める。問題なし。
- en 43・44行目：文法・語順に問題なし。「plus company」は口語寄りだが意味は明確。問題なし。

## 残る Minor（任意・公開判定に影響しない）

- **Minor-A（ja・en）**：取り消しボタンは結果画面にだけ出て、閉じると消える（`csv-import-dialog.tsx:500`、`reset` で `result` が消える `:207-219`）。リンク先が見出しで説明済み（en はタイトル自体が「before closing the results」）なので、既刊に足さなくてよい。対応状況：見送り可。
- **Minor-B（ja・en）**：作成を止めるチェック欄は、コンタクトメールの列が認識されたときだけ出る（`csv-import-dialog.tsx:463`）。名前の列だけのファイルでは止める手段が画面に出ず、名前で見つからない相手は作られる。本文の「初期設定ではオン」は誤りではないが、「オフにできる」と読んだ読者は名前だけのファイルで止め方を探すことになる。製品側の挙動の問題でもあるため、ゴミ箱のメールと同じく実行記録の製品課題に並べるのが妥当。対応状況：未対応（任意）。
- **Minor-C（ja）**：ja の `sources` の追記部分「(activity deletion and contact creation checked at crm 72f1832)」が英語のまま。既存部分は「（crm #397・#398・#399）」と日本語なので、「（活動の削除とコンタクト作成はcrm 72f1832で確認）」に揃えるとよい。frontmatter で読者には出ない。対応状況：未対応（任意）。

## 範囲外の気づき（判定に含めない）

- 未変更部分の「読む列は、日時・種類・件名・内容・結果・コンタクトメール・会社名・商談名・営業担当です」（ja 33行目、en 35行目）に、今回2つ目の箇条で出した「お客様名」列が含まれない。テンプレートの見出しとは一致しているので誤りではない。次回の棚卸しで扱う。

## 公開判定

- ja：可（Critical 0、Major 0）。
- en：可（Critical 0、Major 0）。
- 新規4本と既刊訂正を同じコミット・デプロイで出すこと、ビルド後のHTMLでリンク先を確認することは、Codexの後続工程。
