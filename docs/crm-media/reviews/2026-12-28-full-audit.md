# 2026-12-28 公開済み記事の全件点検（代表の依頼）

依頼: 使い方メディアの記事を全部読み、「AIに引用される内容か」「日本語が美しいか」「論理の飛躍がないか」を確認し、問題は修正して公開まで行う。途中の承認は不要（代表、2026-12-28）。

## 範囲と方法

- 対象: `src/content/crm-media/ja/` の115本（公開113本、下書き2本）。全文を読んだのは日本語版。英語版は、日本語版に入れた修正のうち意味に関わるものを同じ箇所に反映した（英語版115本の全文の読み直しはしていない）。
- レビュー担当: チャットのClaude（このセッション）が、事実・構成と論理・日本語の3観点で読んだ。
- 事実の根拠: CRMリポジトリ main（2026-12-28 取得）の `vercel.json`、`src/app/api/cron/workflows/route.ts`、`src/app/api/school-app/automation/run/route.ts`、`src/school-app/lib/hearing-labels.ts`。
- 未実施: `scripts/claude-article-review.py` による3工程の機械的な記録と `--check`。この作業環境の Claude Code CLI が未ログイン（`claude auth status` → loggedIn: false）で実行できなかった。レビューそのものは上のとおり実施したが、スクリプトの report.json は無い。

## 全体の判定

- 論理の飛躍: Major 以上は0件。損失の試算はどれも「仮に」と明示され、機能の制約も本文に書かれている。
- 日本語: 誤字・主述のねじれは見つからず。くだけすぎた言い回しが4か所、同じ語の重なりが2か所。
- AIに引用されるか: 2026年11月中旬以降の記事は冒頭で答えを述べている。10月〜11月上旬の型（場面 → 失っているもの → Revenue CRMでは…）は、答えが2つ目の見出しまで出てこない。ここを直した。

## 修正（対応済み）

1. 冒頭に答えの1文を追加（日英 各60本）。場面の段落のあとに「Revenue CRMでは、…できます。」の1文を置いた。内容は各記事の見出しと本文にすでにある事実だけで、新しい主張は足していない。一覧は `git show` の差分を参照。
2. 事実（Critical）: 日次の自動処理を「毎晩」「次の晩」「nightly / overnight」と書いていた箇所。実装は `/api/cron/workflows` が `0 1 * * *`（UTC）＝日本時間10時で、スクールの自動検知・ナレッジのDrive取り込み・採点もここから動く。ほかの記事の「毎朝10時ごろ」とも食い違っていた。
   - bulk-and-one-to-one-email-get-mixed-up（動的リストの更新）
   - make-up-lesson-date-changes-before-you-choose-it（未記録レッスンの検知）
   - partners-and-vendors-counted-as-leads（採点。feature と本文）
   - students-who-quit-stay-on-the-to-do-list（feature・見出し・本文4か所）
   - teachers-ask-the-owner-for-every-manual（Driveの取り込み）
   - signs-of-quitting-noticed-too-late（英語版のみ）
   - ai-policy-undecided-so-the-whole-rollout-stalls（「夜間処理」→「定期の自動処理」）
3. 画面の表記: trial-lesson-notes-stay-in-the-teachers-head の項目名を画面どおり「3ヶ月後の目標（何ができるように）」に（画面の引用なので「か月」に直さない）。
4. リンク文言: past-calls-and-meetings-left-behind-in-the-old-system の記事名を現在の題名に。
5. 表記: 本文と pain の裸の「CRM」を「顧客管理システム」に（8本）。題名、画面の文言の引用は除く。
6. 言い回し: 「ないんです」×2、「ちょっともったいない」、文頭の「なので、」。
7. pain（メタ説明）が題名と同文だった4本（日英）に、困りごとの説明を入れた。
8. `public/llms.txt` に使い方メディアの入口4件を追加（これまで記載が無かった）。
9. 変更した記事の `updated` を 2026-12-28 に。

## 直さず、代表の判断に回すもの

- 「法人営業版」「法人営業向け」の言い方が7本に残る（2026-12-08 代表「法人営業は今はない区分」）。置き換える呼び名は代表が決める事項のため未変更。
- chat-threads-stay-on-personal-phones は「チャットを貼る」使い方の記事（2026-12-08 代表「貼るだけを売りにしない」）。機能は実在するので記事は残し、冒頭の追記もしていない。扱いは代表判断。
- メタ説明（pain）は困りごとだけで、答えを含まない。テンプレート側の変更になるため今回は見送り。
- 下書き2本（inquiries-buried-in-line、setup-takes-the-whole-first-day）は非公開のため未修正。

## 公開前確認

- `npm ci`、`npm run build` 成功。postbuild の画像一致 226記事・不一致0。`npm run audit:ai-search` OK。
