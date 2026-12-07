# 2026-12-08 既刊訂正レビュー：past-calls-and-meetings-left-behind-in-the-old-system（日英）

- レビュー担当：Claude（claude-opus-5-5）、独立レビュー。原稿・CRMは変更していない。
- 対象：今回の訂正部分だけ。`updated`、「注意が5つあります」の最初の2箇条、末尾のデモの一文。それ以外の未変更部分の再棚卸しは依頼範囲外のため行っていない（下の「範囲外の気づき」は判定に含めない）。
- 基準：`docs/crm-media/article-quality-checklist.md`（①事実→②編集→③校正）。
- 一次情報：`../crm-run` の作業ツリーを直接読んだ（2026-12-08）。読んだファイル：`src/components/csv-import-dialog.tsx`、`src/lib/crm/csv-import.ts`、`src/lib/csv-import.ts`、`src/lib/crm/activities.ts`、`src/app/api/activities/import/[batchId]/route.ts`、`src/app/(dashboard)/activities/activities-table.tsx`。新規 `activity-import-added-the-wrong-records`（日英）の本文。
- 未確認：このレビュー環境ではgitを実行できず、`../crm-run` のHEADが `72f1832` であることは自分で確認していない（実行記録 `runs/2026-12-08.md` の記載に依拠）。デモ画面は開いていない。ビルド・HTTP・同時公開はCodexの後続確認。

## 判定

| 記事 | Critical | Major | Minor | 訂正の可否 |
|---|---|---|---|---|
| ja | 0 | 1 | 4 | 事実の方向は正しい。Major 1件を直してから公開 |
| en | 0 | 2 | 4 | 同上。加えて `updated` の欠落を直してから公開 |

旧記述「消せない」「既存コンタクトへメールでしか紐付かない」を改めた点は、実装と一致しており訂正として正しい。残る問題は、訂正で新しく書いた2つの事実（取り消せる／コンタクトを新しく作る）を組み合わせたときの読み違いと、英語版の更新日。

## ①事実検証

### 訂正の各主張と根拠

| 主張（短い引用） | 根拠 | 結果 |
|---|---|---|
| ja「取り込み結果から1回分を削除したり」／en「deleted as one import from its results screen」 | `csv-import-dialog.tsx:500-510`（活動の取り込みで `batchId` があり1件以上入ったときだけ「この取り込みを取り消す」）、`activities.ts:125-134` `deleteActivityImport`、`[batchId]/route.ts` | 正しい |
| ja「一覧で選んで削除したりできます」／en「selected and deleted from the Activities list」 | `activities-table.tsx:94-98,104-127`（削除権限のある人だけチェック欄と「選択した○件を削除」） | 正しい。権限条件は未記載（Minor-2） |
| ja「削除は元に戻せません」／en「Deletion cannot be undone」 | `activities.ts:88-92`（活動にゴミ箱なし）、確認文 `csv-import-dialog.tsx:183`、`activities-table.tsx:61` | 正しい |
| ja「会社と商談は先に登録します」／en「Create companies and deals first」 | `csv-import.ts:807-819`（会社・商談は名前で既存を引くだけ。作らない） | 正しい |
| ja「コンタクトはメールアドレスで照合し、メールが空なら名前と会社で探します」／en同旨 | `csv-import.ts:464-492`（メール優先。空なら `contact_name` 列の名前で、会社が分かれば会社で絞る。会社が無ければ組織で同名が1人のときだけ紐づけ注意を出す）、画面の注記 `csv-import-dialog.tsx:96` | 正しい。ただし名前の列名が本文にない（Minor-1） |
| ja「初期設定では見つからない相手を新しく作る」／en「By default, a contact that cannot be matched is created」 | `csv-import-dialog.tsx:203,219`（`createContacts` 初期値 true）、`csv-import.ts:428-458` `prepare` | 正しい。例外：ゴミ箱にあるメールは作らず、紐づけず、注意も出ない（`csv-import.ts:438,466-469`）（Minor-3） |
| ja「ファイルのアップロードや削除は行わず」／en「Do not upload files or delete records」 | 共有デモで登録・削除をしないという運用上の制限。実装の主張ではない | 問題なし |
| ja `updated: 2026-12-08` | frontmatter 14行目 | 問題なし |
| en `updated` | frontmatter に `updated` が無い（13-14行目は `date`、`author`）。同日訂正の `en/new-teachers-share-the-owners-login.md:13`、`en/foreign-teachers-cant-read-the-school-screens.md:13` には `updated: 2026-12-08` がある | Major-E2 |

### 指摘

**Major-1（ja・en）取り消してもコンタクトは残ることが、この記事から読めない**
- 場所：注意の1つ目と2つ目の組み合わせ。ja「取り込み結果から1回分を削除したり…できます」＋「初期設定では見つからない相手を新しく作るため」。en「can be deleted as one import」＋「a contact that cannot be matched is created」。
- 理由：2つ目で「既定でコンタクトを作る」と書き、1つ目で「1回分を削除できる」と書くと、取り消せば作られたコンタクトも消えると読める。実装は消さない（`[batchId]/route.ts:12`「取り込みのとき一緒に作ったコンタクトは消さない」、確認文 `csv-import-dialog.tsx:183`）。この記事は「最初の一歩」で5行の試し取り込みを勧めており、試して取り消す読者にそのまま当たる。リンク先の新規記事は冒頭で明記しているが、リンクを開かない読者には届かない。
- 修正案（ja、1つ目の箇条の2文目を差し替え）：「ただし削除は元に戻せず、取り込みで新しく作られたコンタクトは残ります。」
- 修正案（en）：「Deletion cannot be undone, and contacts created by the import are kept.」
- 対応状況：未対応

**Major-E2（en）`updated` が無い**
- 場所：en frontmatter。
- 理由：依頼では「今回変更は updated 12/8」とされ、ja と同日訂正の他の英語既刊には付いている。英語版だけ訂正日が出ず、日英で時系列の表示が食い違う。
- 修正案：`date: 2026-10-31` の次に `updated: 2026-12-08` を追加。
- 対応状況：未対応

**Minor-1（ja・en）名前で探すときの列名が書かれていない**
- 引用：ja「メールが空なら名前と会社で探します」／en「by name and company when the email is blank」
- 理由：名前は `contact_name` 列（見出し「お客様名」「顧客名」「氏名」「コンタクト名」、英語 customer name / contact name。`src/lib/csv-import.ts:165-167`）から読む。この列はテンプレート（同 `:461-462`）にも画面の列名の例（`csv-import-dialog.tsx:92`）にも、本文の「読む列は」の一覧にも無い。「名前」という見出しは活動では認識されない（チケットだけ）。読者が名前の列を用意しても、見出し名が違えば照合されない。また作成を止めるチェック欄（「メールアドレスのお客さんがまだ居ないときは、新しく作って紐づける」）は、コンタクトメールの列が認識されたときだけ出る（同 `:463`）。
- 修正案（ja）：「メールが空なら『お客様名』（または『氏名』）の列の名前と会社で探します。プレビューの『メールアドレスのお客さんがまだ居ないときは、新しく作って紐づける』を外さない限り、見つからない相手は新しく作られるため…」
- 修正案（en）：「…or, when the email is blank, by the Customer name (or Contact name) column plus company. Unless you clear "Create and link a new contact when no contact has the email address" in the preview, …」
- 対応状況：未対応（任意）

**Minor-2（ja・en）削除には権限が要る／結果画面を閉じると取り消しボタンは出ない**
- 理由：取り消しも一覧削除も活動の削除権限が必要（`[batchId]/route.ts:19`、`activities-table.tsx:44`）。取り消しボタンは結果画面にだけ出る（`csv-import-dialog.tsx:500`）。リンク先が説明済みのため、ここでは任意。
- 修正案（ja）：「取り込み結果の画面を閉じる前なら1回分をまとめて、閉じた後は一覧で選んで削除できます（活動を削除する権限が必要）。」
- 対応状況：未対応（任意）

**Minor-3（ja・en）ゴミ箱にあるメールの相手は作られず、黙って紐づかない**
- 理由：`csv-import.ts:438` でゴミ箱のメールは作成対象から外れ、`:466-469` は `createContacts` が真だと注意を出さずに null を返す。本文の「見つからない相手を新しく作る」の例外になり、「確認が必要な点」にも出ない。
- 修正案：注記の追加は任意。CRM側で注意を出すべき挙動に見えるため、CRMの課題として別途記録するのが本筋（今回は原稿・CRMとも変更しない）。
- 対応状況：未対応（任意・CRM側の要確認）

**Minor-4（ja・en）sources に今回の根拠が無い**
- 理由：frontmatter の `sources` に、訂正の根拠になった `src/app/api/activities/import/[batchId]/route.ts` と `src/app/(dashboard)/activities/activities-table.tsx` が無い。同日の別記事訂正（実行記録 F-2）では根拠を追記しており、扱いを揃える。
- 修正案：`sources` の末尾に2ファイルと「（取り消し・一覧削除・コンタクト作成の既定はcrm 72f1832で確認）」を追記。
- 対応状況：未対応（任意）

## ②編集レビュー（既刊と新規の役割分担）

- 新規 `activity-import-added-the-wrong-records` は「誤った取り込みの取り消し操作」、既刊は「移行全般」。既刊の訂正は取り消しを1文に要約してリンクを渡すだけで、手順・200件の表示上限・確認文の読み方は新規側にだけある。重複は役割分担の範囲内：問題なし。
- 注意の並び：「取り消せる→先に会社・商談→紐付き」の順で、移行前に知るべきことが先頭に来る。問題なし。
- 「まず少数の行で内容と紐付きを確かめてから残りを入れてください」は「最初の一歩」の5行の試しと一致。試した5行は全体の取り込み時に同じキーでスキップされる（`csv-import.ts:835-858`。1回目に作ったコンタクトに2回目も紐づくためキーが一致）ので、手順として矛盾しない：問題なし。ただし Major-1 のとおり、試して取り消す場合のコンタクトの扱いが欠けている。
- 依存：リンク先は現在 `draft: true`（ja・en とも15行目）。依頼どおり同じコミットで draft を外さないと、既刊からのリンクが404になる。Codexの後続確認事項。

## ③校正

- ja 1つ目の箇条：「取り込んだ活動は、取り込み結果から1回分を削除したり、一覧で選んで削除したりできます。」「たり…たり」が揃っており問題なし。3文目は約70字で許容範囲。
- ja 2つ目：「照合し」「探します」「作るため」で語尾の重複なし。問題なし。
- ja 末尾デモ：「デモは共有です。ファイルのアップロードや削除は行わず、テンプレートと取り込みの入口を見るところまでにしてください。」問題なし。
- en 1つ目：「Imported activities can be deleted as one import from its results screen」の its は import を指すが、直前の名詞が import 1語なので読める。任意で「from that import's results screen」。
- en 末尾デモ：「view the template and import entry point only」は「the template and the import entry point」と冠詞を補うと読みやすい（任意）。
- 表記：箇条の文末に句点なし（ja）は記事内の他の箇条と揃っている。en は文末ピリオドなしで統一。問題なし。

## 範囲外の気づき（判定に含めない）

- 未変更部分の「読む列は、日時・種類・件名・内容・結果・コンタクトメール・会社名・商談名・営業担当です」は、テンプレートとしては正しいが、Minor-1 の「お客様名」列が漏れている。次回の棚卸しで扱う。

## 公開判定

- ja：Major-1 を直した後、Claude の再チェックで公開可。
- en：Major-1 と Major-E2 を直した後、Claude の再チェックで公開可。
- 新規記事の draft 解除と同じコミット・デプロイで出すこと（Codex後続確認）。
