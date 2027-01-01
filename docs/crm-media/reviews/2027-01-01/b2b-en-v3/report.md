# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20270101/src/content/crm-media/en/assigned-sales-tasks-have-not-been-accepted.md
原稿SHA256: `2074f2973ec6db4d9aad8f4e980adc9da1c8a9312a66a580ae75fa13b0de07bd`
実行日時: 2027-01-01T02:41:02.412940+00:00

AI審査完了: False
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

障害: 指摘の引用が原稿に実在しません: S01

Claude明示判定: OK

## 事実検証

事実検証（チェックリストの1・6）の総合判定はOKです。Critical、Major、要確認はなく、Minorが1件（F09）あります。

確認した内容は次のとおりです。
- 画面名、ボタン名、メッセージは、添付のCRM原文の写しと一致しました。
- 最初の3件表示と「Show N more」、自分の担当分だけに出るAcceptボタン、再読み込みエラー、取得上限200件、自動付け替えが初期OFFである点も原文と一致しました。
- 原文の写しは、取得元URL、コミット1f07223、ハッシュ、取得日時（2027-01-01）の記録があります。非公開リポジトリなので、今回Webでの再取得はしていません。
- 本文の2つのリンクは今回実際に開き、説明に合うページであることを確認しました。
- 提供画像7点はすべて開いて確認しました。

Minorを残してOKとする理由：F09は、会議の記録を追加で行う場合の順序が曖昧という改善点です。リンク先の記事には、記録すると現在の次のアクションが完了して置き換わると明記されています。本文の記述自体に事実の誤りはないため、公開を妨げないと判断しました。

公開後の本番反映とデプロイの確認は別工程で、今回は未実施です。本人の監修や人間のレビューを受けた記事とは扱っていません。

Claude session: `f8050329-d5f0-4b3d-acc1-211c39edcb15`

### facts-1: Minor / F09

> To record agreements and commitments as well, use the [guide to recording meeting outcomes and the next step](/en/crm/media/b2b/meeting-promises-nobody-tracks/).

理由: 直前の文でComplete & set nextを案内した後に「as well」と続くため、両方を順に操作すると読める余地がある。会議後の記録（After-meeting record）は、それ自体が現在の次のアクションを完了して新しい1件を設定する。先にComplete & set nextを押してから記録すると、まだ実行していない新しいアクションが完了扱いになる。

修正案: 例：「If you also need to record agreements and commitments, use the After-meeting record instead of Complete & set next: it completes the current next action and sets the new one in the same step. See the [guide to recording meeting outcomes and the next step](/en/crm/media/b2b/meeting-promises-nobody-tracks/).」

確認根拠: 添付原文の256_deal_sales_workflows.sql 123行（sales_set_next_actionをp_complete=trueで呼ぶ）と255_sales_playbooks.sql 385〜391行。リンク先 https://consilegy.com/en/crm/media/b2b/meeting-promises-nobody-tracks/ を今回開き、記録で現在の次のアクションが置き換わる説明を確認した。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: 本文の数値は「three items」と「up to 200 pending assignment records」で、添付原文のsales-assignments.tsx 48行（mobileLimit=3）とsales-assignments.ts 7行（limit(200)）に一致する。外部の統計や金額はない。
- F02 / 問題なし: 製品の挙動は一次情報（CRMの実装とmigration 255・256・257・259の原文の写し。取得元URL、コミット、ハッシュ、取得日時あり）と照合した。Webでの再取得はしていない（非公開リポジトリ）。
- F03 / 問題なし: Revenue CRM、Tasks、Accept sales tasks、Accept by、Accept、Saved.、No tasks awaiting acceptance、Next action & due date、Complete & set next、Settings→Sales playbooks、チェックボックス名が原文の英語文言と一致する。
- F04 / 問題なし: 公開日2027-01-01は当日で、プレビューの「Published January 1, 2027」と一致する。本文に時系列の主張はない。後発のmigration 259（初期OFF）が257や画面の注記を上書きする関係も、本文は正しく扱っている。
- F05 / 問題なし: 2027-01-01取得の最新mainの原文で照合した。handoff_enabledはdefault false（259の4行）で、日次処理は有効な組織だけが対象（19〜21行）。料金や法制度の記述はない。
- F06 / 問題なし: パネル注記の紹介「unaccepted work is reassigned by the daily batch」は、sales-assignments.tsx 53行の英語文言と一致する。UI文言の引用も一致する。
- F07 / 問題なし: 今回WebFetchで確認した。/en/crm/media/b2b/meeting-promises-nobody-tracks/ は会議後の記録と次の一手を扱う記事。crm.consilegy.com/demos?edition=demo&lang=en はデモ一覧を表示する（取得側では日本語表示）。提供画像demo-auth-state.jpgでは英語の一覧に法人向け4業態がそろっている。本記事の正規URLは公開前のため対象外。
- F08 / 該当なし: 「業界No.1」や「多くの企業が導入」のような優位性や普及の主張は本文にない。
- F09 / 問題あり: 主要な挙動は原文と一致する。受諾は完了にならない（257の386行）、担当変更や完了後は再読み込みエラー（383〜387行）、対象は営業手順に紐づくタスク（308行）。会議の記録への誘導文に順序の曖昧さがあり、F09のMinor指摘を付けた。
- F10 / 問題なし: 冒頭の場面は一般的な状況説明で、実在の顧客、人物、調査結果、実績として提示していない。
- F11 / 問題なし: 製品の挙動と運用上の助言（Agree in advance、Start with one pending item など）が命令形などで区別できる。画面の注記は「The panel's note says」と帰属を示し、実際の条件を続けて説明している。
- F12 / 問題なし: 出典のない事実の断定はない。冒頭の不確かな部分は「may not even know」と留保し、自動付け替えも「always」を否定している。
- P01 / 問題なし: タイトル、見出し6件、本文は、担当は決まったが受諾していないという主題で一貫している。サムネイルの見出しは短縮形で、内容は矛盾しない。
- P02 / 問題なし: 数値（3、200）、日付、固有名詞、画面名を原文の写しと照合し、本文の2リンクを実際に開いた。
- P03 / 問題なし: 仮置き文や未確認情報は本文にない。「Show N more」のNは件数が入る画面表記で、仮置きではない（原文58行）。
- P04 / 問題なし: 外部の著作物の引用や転載はなく、引いているのは自社の画面文言のみ。画像はRecraft APIで生成した説明用の写真との記録がある（提出資料の説明による）。実在の顧客や画面の写真としては提示していない。
- P05 / 問題なし: 製品の操作ガイドで、外部出典が必要な主張はない。関連する手順は記事内リンクで示し、著者欄の下には画面と製品の挙動に基づく旨の表示がある（プレビュー）。
- P06 / 問題なし: cover、サムネイル、800×420の切り抜き、全ページプレビュー、比較2枚、デモ画面をReadで確認した。書棚で青いファイルを扱う人物の写真で、目立つ破綻はない。見出しと顔は切れていない。比較画像では直近の写真との実質的な重複はない。プレビュー本文は原稿と一致する。空altは提出資料の説明で、HTMLは直接確認していない。
- P07 / 問題なし: 一人称の見解や代表の意図を主張する記述はない。助言は実装の挙動の範囲内で、本人の見解としては表示していない。
- P08 / 問題なし: 体験談、実績、導入事例の創作はない。デモの操作や受諾操作を実施したという主張もない。
- P09 / 問題なし: 受諾は完了ではないという説明が、冒頭と「Leaving this panel does not mean the work is done」の節で繰り返される。節側は続きの作業手順につながる役割があり、過度な重複ではない。
- P10 / 問題なし: 著者表示は組織名義の「Revenue CRM Customer Support」で、個人の監修や人間レビュー済みとは表示していない。本人の確認は受けておらず、本人確認済みとは扱わない。

