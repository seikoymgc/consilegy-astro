# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261230/src/content/crm-media/en/profile-lesson-count-does-not-match-attendance.md
原稿SHA256: `cd7550fd36531b1cc00655c91a7d59c399a35f5b7dcb8abe3785b87e340df08f`
実行日時: 2026-12-30T05:09:04.247803+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: 要修正

## 事実検証

回数の仕組みに関する中心の説明は、添付された一次実装の原文の写し（commit 1f07223、2026-12-30取得。非公開のためWebでの再取得はしていない）と一致します。確認できた点は次のとおりです。
- 読み込んだレッスン記録を全種別・全状態で数える。
- 取得はsort順で最大40件。
- 分母が0のとき、および分子・分母が両方0のときの表示。
- 振替・休講・Zoom連携でも記録が増える。
- 記録日は日本時間の当日になる。

公開前に直す点と確認する点が各1件あります。
1. Major（F09／F12）：重複記録について「管理者に修正を相談する」とだけ書いています。原文では、どの役割にも削除の操作がありません。管理者なら直せると読者が誤解します。
2. 要確認（F02）：予約一覧の英語ラベル「📅 Upcoming」の翻訳原文が添付されていません。公開済みの自社記事2本には同じ表記がありますが、一次情報では未照合です。

記事内リンクの既刊ガイドは今回開き、内容の一致を確認しました。デモ一覧のURLも開けましたが、取得側では日本語表示でした。英語のカード名「Online schools」は、添付の画面画像と実装原文で確認しています。提出画像7点はすべて開いて確認しました。公開後の本番反映確認は別工程で、未実施です。

Claude session: `f150d49b-dfff-4450-941b-be2e5b159a7c`

### facts-1: Major / F09

> If you find a duplicate, do not add another record to correct the number. Share the discrepancy with the teacher and ask an administrator about correction.

理由: 管理者に相談すれば重複を訂正できると読めます。添付の原文では、削除の操作はどの役割にもありません。画面上で保存済みの記録を直せないため、重複は回数に残り続けます。読者は直らない操作を管理者に求め、表示がそのうち正しくなると誤解するおそれがあります。F12にも該当します。

修正案: 例：「If you find a duplicate, do not add another record to correct the number. The screens offer no way to delete or edit a saved lesson record, including for administrators, so the duplicate stays in the count. Share the discrepancy with the teacher and administrator, and judge sessions used against the actual lessons and the agreement, not this label.」続く「Adding a correction record increases the count too.」は残します。実装にない訂正手順は足さないでください。

確認根拠: 添付の原文の写し src/school-app/lib/html-en.ts 313行「There is no delete permission. No role can delete students, lessons or tasks.」。編集できない点は、リンク先の既刊 https://consilegy.com/en/crm/media/b2c/lesson-notes-vanish-when-the-teacher-changes/ （今回取得）の「there is no edit」と一致します。GitHubは非公開のため、Webでの原文再取得はしていません。

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / F02

> To check a saved booking, open **Lessons** and look under **📅 Upcoming** for the student and time.

理由: 添付原文には日本語の「📅 これからの予定」はありますが、英語表示への変換（html-enの辞書やパターン）の該当行がありません。提出されたtr()の実行結果にも含まれていません。英語ラベルを一次情報で照合できないため要確認です。誤りと判断したわけではありません。

修正案: 同じcommitの「📅 これからの予定」の翻訳定義、またはtr()とtranslateHtmlEnの実行結果を根拠に追加し、表記が一致すれば本文はそのままで構いません。違う場合は実際の表示に合わせてください。

確認根拠: 公開済みの自社記事 https://consilegy.com/en/crm/media/b2c/make-up-lesson-date-changes-before-you-choose-it/ と https://consilegy.com/en/crm/media/b2c/teacher-stops-taking-line-bookings-without-cancelling-lessons/ に「Upcoming」の表記があることは今回確認しました。これは二次的な裏づけで、実装原文の照合ではありません。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: 数値は上限40件と表示例「Lesson 3 of 12」です。40件はstudent/detail/route.tsのorder("sort").limit(40)で確認しました。表記はrender.tsのlessonProgressとhtml-enの変換パターンで確認し、本文は例であって実績ではないと明記しています。原文の写しでの照合です。
- F02 / 要確認: 機能説明の大半は一次実装の原文で照合できました。「📅 Upcoming」は日本語原文（render.tsの「📅 これからの予定」）だけがあり、英訳の原文が添付されていません。F02のfinding参照。
- F03 / 問題なし: Revenue CRM、Zoom、Lessons & history、+ Log lesson、Book next lesson、Number of lessonsはhtml-en原文と一致します。Online schoolsは添付のデモ画面画像とCARD_TITLE原文で確認しました。人名はありません。
- F04 / 問題なし: 公開日2026-12-30はプレビュー表示と一致します。「記録日は日本時間の入力日で、実施日と異なり得る」はlesson/route.tsのjstYmd()と一致し、時系列の矛盾はありません。
- F05 / 問題なし: 回数計算、40件上限、記録が増える経路は、本日取得のcommit 1f07223の原文の写しと一致します。Web再取得はしていません。修正手段の書き方はF09、英語ラベル1件の未照合はF02で扱います。
- F06 / 該当なし: 外部の発言や文献の引用はありません。太字は画面ラベルと表示例です。
- F07 / 問題なし: 引き継ぎガイドのURLは今回開き、題名と+ Log lessonの記録手順があることを確認しました。デモ一覧URLも開けました。取得側では日本語カード名（オンラインスクール）で表示され、英語表示の「Online schools」は添付画面画像で確認しました。
- F08 / 該当なし: 業界順位や導入数などの優位性の主張はありません。
- F09 / 問題あり: Start by reconciling節の重複記録への対処が、管理者なら訂正できるかのように読めます。原文では削除の操作がどの役割にもありません。F09のfinding参照。ほかの仕組みの説明は原文と一致します。
- F10 / 問題なし: 架空の事例・人物・調査・実績はありません。「3 of 12」は実在の生徒やデモの値ではないと本文で明記しています。
- F11 / 問題なし: 仕様の説明（数え方、40件）と、行動の助言（担当者や管理者への確認）が読み分けられます。経験談や本人の見解を装った記述はありません。
- F12 / 問題あり: 「ask an administrator about correction」は、訂正手段があることを示す根拠がないまま案内しています。F09のfindingに含めます。
- P01 / 問題なし: 題名、4つの見出し、本文はいずれも「回数は記録件数で、出席回数や予約数ではない」という主張で一貫しています。プレビューと表紙の題名も矛盾しません。
- P02 / 要確認: 数値、日付、固有名詞、リンクは確認しました。画面ラベル「📅 Upcoming」の一次照合が残っています（F02のfinding）。
- P03 / 要確認: 仮置き文章はありません。ただしF02の未照合ラベルが本文に残っています。
- P04 / 問題なし: 本文に転載や引用はありません。写真は提出記録上Recraftで生成した業務イメージで、実社員・顧客・操作証拠とは表示していません。生成の事実そのものは提出記録によるものです。
- P05 / 問題なし: 製品の使い方の記事で、外部の統計や研究には依拠していません。関連する手順は既刊ガイドとデモ一覧へリンクしています。根拠の実装は非公開で、frontmatterのsourcesに記録されています。
- P06 / 問題なし: 原画、英語サムネイル、記事全体と表紙のプレビュー、デモ画面、比較画像2点を開きました。手や顔に目立つ不自然さはなく、題名の文字切れもありません。原画は棚の積み木を数える構図で主題に沿います。サムネイルでは積み木と手が画面外ですが、本文とは矛盾しません。直近既刊との構図の重複も許容範囲です。本文内に図表はありません。altが空という点は提出記録によるもので、画像では確認できません。
- P07 / 問題なし: 組織名義の編集記事で、本人の意図や体験として示す主張はありません。本人監修や人間レビュー済みの表示もありません。
- P08 / 問題なし: 体験や実績の創作はありません。表示例は例だと明記しています。
- P09 / 問題なし: 「余分な予約や記録を足さない」という注意は複数回出ますが、予約確認、記録の欠落、重複への対処という別々の場面に対応しており、公開を妨げる重複ではありません。
- P10 / 問題なし: 著者表示はRevenue CRM Customer Supportで、プレビューの著者欄は画面と製品の動作に基づく案内としています。本人確認済みや本人監修の表示はなく、山口氏本人の確認は行われていません。

Claude明示判定: 要修正

## 編集レビュー

総合判定は要修正です。未解決のMajorが1件（C08）、改善任意のMinorが3件あります。

**Major:** 重複を見つけた読者に管理者への修正相談を案内していますが、保存済みのレッスン記録は画面から編集も削除もできないことが書かれていません。「管理者なら回数を直せる」と誤解するおそれがあります。

**確認できたこと:**
- 件数の算出、40件の上限、記録が追加される経路、JSTの日付は、添付の一次実装の原文と一致しました。GitHubは非公開のため、今回Webでは再取得していません。
- 「Lessons → 📅 Upcoming」は添付原文に英訳がありません。公開中の自社記事（next-lesson-booked-over-line-back-and-forth）の記述で確認しました。
- 内部リンク先の記事は開けて、説明と内容が合っていました。
- デモ一覧はWebFetchでは日本語のカード名が返りました。提供スクリーンショットでは英語表示の「Online schools」を確認しました。認証後の画面は未確認で、本文もそれを見たとは主張していません。

**画像（7点を確認）:** 不自然な描写や本文との矛盾はありません。著者表示はCustomer Supportで、本人監修の表示はありません。

**参考（指摘には含めません）:**
- サムネイルの見出しはタイトルから「lesson」が抜けています。
- サムネイルでは青いブロックが切れて、人物の顔が中心になっています。
- 写真の構図は、比較画像のPrevious 1とやや似ています。

本番への反映確認は公開後の別工程で、今回は実施していません。

Claude session: `02924248-a77d-41f6-8e62-44757fe523de`

### editorial-1: Major / C08

> If you find a duplicate, do not add another record to correct the number. Share the discrepancy with the teacher and ask an administrator about correction. Adding a correction record increases the count too.

理由: 保存済みのレッスン記録は画面から編集も削除もできません。本文はこれを書かずに「管理者に修正を相談する」と案内しているため、読者は管理者なら重複を消して件数を戻せると受け取るおそれがあります。件数の食い違いを扱う記事では、中心的な制約です。

修正案: 例: "A saved lesson record cannot be edited or deleted from the screen, whatever your role, so a duplicate stays in the count. Do not add another record to correct it. Note which entry is the duplicate, tell the teacher and administrator, and use your reconciled figure, not the profile count, when discussing remaining sessions." 管理者がアプリ外で修正できるかは未確認なので、できるとは書かないでください。

確認根拠: 添付のhtml-en.ts 313行の権限画面の説明は「No role can delete students, lessons or tasks」です。公開中の https://consilegy.com/en/crm/media/b2c/lesson-notes-vanish-when-the-teacher-changes/ を今回取得し、保存済みの記録は編集も削除もできないという記述を確認しました。添付の「全書込み箇所検索」は追加（insert）のみの一覧です。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / S05

> The count does not separate lesson types. It counts the loaded lesson-record rows for the student, so it should not automatically be treated as the number of paid one-to-one sessions used.

理由: 第2段落の「読み込んだ行を数える」という説明の再述になっています。また「数字合わせに予約や記録を追加しない」という注意が、第1章、第2章、最終章で繰り返されます。

修正案: この段落は「種別を区別せず数えるため、有料の1対1の消化数とは限らない」という新しい点に絞ります。追加しないという注意は、予約については第1章、記録については最終章の1回ずつにまとめます。

確認根拠: 本文の "Do not add a booking just to make this number change."、"Do not create an extra record simply to increase the number"、"do not add another record to correct the number" の比較による編集判断です。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / C11

> Look at their dates and types before deciding that a lesson is missing.

理由: 件数には振替・休講の記録も含まれますが、履歴でそれらをどう見分けるかが示されていません。履歴の日付は月日だけなので、年をまたぐ生徒では照合で取り違える可能性もあります。

修正案: 振替・休講の操作で作られた記録は種別や本文にその旨（原文では「振替」「休講」）が入り、件数にも含まれること、履歴の日付には年が出ないことを一文ずつ足します。英語画面での正確な表示は、確認してからラベルとして書いてください。

確認根拠: reschedule/route.ts 68行、cancel/route.ts 35行の種別と本文の値、render.ts 819行の l.lesson_date.slice(5) を添付原文で照合しました。英語画面での表示は未確認です。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R10

> Do not use it as an all-time count when there are more than 40 records.

理由: このカルテは40件までしか読まないため、読者は画面だけでは40件を超えているかを判断できません。該当する場合の次の行動も示されていません。

修正案: 例: "If the profile shows 40, treat the total as unknown from this screen and ask an administrator to check the full records before discussing remaining sessions." 全件を見られる画面や手順は、確認できない限り書かないでください。

確認根拠: 添付のstudent/detail/route.ts 57行の .order("sort").limit(40) と、render.ts の lessonProgress を照合しました。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: タイトルの「回数と受講が合わない」を、冒頭と全4章が扱っている。
- S02 / 問題なし: 冒頭2段落で状況を示し、件数は読み込んだ記録の数で出席回数ではないと答えている。
- S03 / 問題なし: 数字の意味、履歴との照合、分母と上限、次の行動の順で、必要な情報が先に来る。
- S04 / 問題なし: 読み方、履歴との照合、表示の例外と制限、照合の実行という順につながっている。
- S05 / 問題あり: 全種別を数える説明と「数字合わせに追加しない」という注意が複数の章で繰り返される（S05のfinding、Minor）。
- S06 / 問題なし: 中心となる件数の意味と40件制限に十分な分量があり、章の長さは不自然にそろえられていない。
- S07 / 問題なし: 各章の構成は内容に応じて異なり、同じ型の反復はない。
- S08 / 問題なし: 行数を数える実装から「出席や有料消化の証明ではない」と導く論理に飛躍はない。lessonProgressとdetail/route.tsの原文で確認した。
- S09 / 問題なし: 記録が追加される経路は、reschedule、cancel、zoom-carte、lessonの各原文にある。相関と因果の混同はない。
- S10 / 問題なし: 冒頭から具体的な症状に入り、一般論の前置きはない。
- S11 / 問題なし: 予約の確認、分母、40件、日付の説明はいずれも数字の食い違いの切り分けに関係する。
- S12 / 問題なし: 最終章は一人分の照合と訂正時の注意という行動を示し、単なる要約ではない。一部の再説はS05で扱う。
- C01 / 問題なし: 曖昧語の過用はない。12、3、40などの具体値を使っている。
- C02 / 問題なし: 「Lesson 3 of 12」や「3回目」の具体例があり、実例ではないと明記している。表示は添付のtr()実行結果と一致する。
- C03 / 問題なし: 予約数、記録数、契約上の消化数を分けて考えるという実務上の示唆がある。
- C04 / 問題なし: 複数の実装経路を比較し、同じ記録同士が一致しても網羅性の証明にならないという分析がある。本人の体験は創作していない。
- C05 / 問題なし: 振替・休講・Zoomでの行追加、並び順による40件制限、英語画面に残る日本語表記は、この記事固有の判断材料になる。
- C06 / 問題なし: ラベルの例は、分母と分子の意味の理解に役立つ。
- C07 / 問題なし: 数字の例は「not a claim about a real student or demo account」と明示している。
- C08 / 問題あり: 重複記録を画面から編集・削除できないという重要な制約が書かれていない（C08のfinding、Major）。
- C09 / 問題なし: 学校の運営担当者向けの深さで、実装用語は持ち込んでいない。
- C10 / 問題なし: 数字が合わない理由を、行の数え方、追加経路、上限で説明している。
- C11 / 問題あり: 履歴で振替・休講の行を見分ける手がかりがない（C11のfinding、Minor）。
- R01 / 問題なし: スクール版で生徒の回数を確認する担当者向けであることが、冒頭で分かる。
- R02 / 問題なし: 数字が変わらない理由と、授業なしで増える理由に答えている。重複を訂正できるかの不足はC08で扱う。
- R03 / 問題なし: 冒頭で、無理に数字を合わせると重複が生じるという問題と読み方を示している。
- R04 / 問題なし: 一部に反復はあるが（S05）、全体は短く、離脱を招くほどではない。
- R05 / 問題あり: 重複を見つけた後に何ができないかの説明が欠けている（C08のfinding）。
- R06 / 問題なし: denominatorは登録総数として文脈で説明され、「3回目」には英語の注記がある。
- R07 / 問題なし: 予約数・記録数・消化数の区別と表示例が理解を助けている。
- R08 / 問題なし: 4つの見出しで、記録数であること、履歴との比較、分母と上限、一人分の照合が分かる。
- R09 / 問題なし: 画面名とラベルが太字や見出しで探せる。「Lessons → 📅 Upcoming」は公開中の自社記事 https://consilegy.com/en/crm/media/b2c/next-lesson-booked-over-line-back-and-forth/ の記述で確認した。
- R10 / 問題あり: 40件に達した場合と重複があった場合の次の行動が不十分（R10のfindingとC08のfinding）。
- R11 / 問題なし: 引き継ぎ記事への内部リンクは今回開けて、記録方法の説明があった。デモ導線の「Online schools」は提供スクリーンショットで確認した。

Claude明示判定: 要修正

## 校正・推敲

総合判定は「要修正」です。未解決のMajorが2件あるため公開できません。

**Major**
1. **重複記録の訂正案内（P03）**: 「管理者に訂正を依頼」とあるため、管理者なら直せると読めます。添付の実装原文と、本文からリンクしている既刊記事では、保存した記録の編集・削除はできません。重複は件数に残ることを明記してください。
2. **予約の確認手順（P02、要確認）**: 「Lessons → 📅 Upcoming」の英語表示と画面上の位置が、添付の一次原文では確認できません。既刊記事には同じ記述がありますが、二次的な裏付けにとどまります。

Minorは表現、重複、段落構成、サムネイルの5件で、単独では公開を妨げません。

**確認できたこと（添付の実装原文の写しとの照合）**
- 件数は、種別や状態を問わず、読み込んだ記録の行数です。
- 読み込みはsort順で40件までです。
- 振替、休講、Zoom取込でも行が追加されます。
- 分母0のときは「3回目」が日本語のまま残ります。
- 手動記録の日付は日本時間の記録日です。

**今回のWeb確認の範囲**
- GitHubの原典は404で、Webでは再取得していません。
- 引き継ぎの既刊記事は開いて、内容を確認しました。
- デモ一覧はWeb取得では日本語版が返りました。英語の「Online schools」は、提供されたスクリーンショットで確認しました。
- 提供画像7点はすべて開いて確認しました。
- 認証後の操作画面は未確認です。公開後の本番反映確認は別工程です。

Claude session: `d76cd67b-d4da-4050-a2fc-332b5902e949`

### copy-1: Major / P03

> Share the discrepancy with the teacher and ask an administrator about correction. Adding a correction record increases the count too.

理由: 管理者に頼めば重複を直せると読めますが、その手段は示されていません。添付の権限画面の英訳には、どの役割もレッスンを削除できないと書かれています。本文がリンクする既刊記事も、保存した記録は画面から書き換えも削除もできないとしています。重複が件数に残り続けるという、読者の判断に必要な制約が抜けています。

修正案: 例: "A saved lesson record cannot be edited or deleted from the screen, so a duplicate stays in the history and in the count. Do not add another record to correct the number. Tell the teacher and administrator which entry is the duplicate, and leave it out when you work out how many sessions have been used." 管理者向けに別の訂正手段がある場合は、一次実装で示したうえで記載してください。

確認根拠: 添付のsrc/school-app/lib/html-en.ts 313行（"No role can delete students, lessons or tasks."、原文の写しで確認）。https://consilegy.com/en/crm/media/b2c/lesson-notes-vanish-when-the-teacher-changes/ を今回開き、"Fifth, there is no edit. A saved entry cannot be rewritten or deleted from the screen." を確認。

対応状況: 未対応（原稿は変更していない）

### copy-2: Major / P02

> To check a saved booking, open **Lessons** and look under **📅 Upcoming** for the student and time.

理由: 添付の一次原文で確認できるのは、upcomingBlockの日本語見出し「📅 これからの予定」と、bey_bookingsから予定を作る処理までです。この関数がLessons画面で呼ばれる箇所と、英語表示「Upcoming」への変換は含まれていません。読者が実際にたどる操作手順なので、未確認のまま合格にできません。

修正案: render.tsでupcomingBlockを呼び出すレッスン画面の箇所と、html-en.tsの「📅 これからの予定」の訳の原文（取得元と日時つき）を証拠に追加して再審査してください。表示が異なる場合は、本文を実装の表示に合わせてください。

確認根拠: 添付render.ts 1683〜1723行に日本語見出しを確認。既刊 https://consilegy.com/en/crm/media/b2c/next-lesson-booked-over-line-back-and-forth/ には "📅 Upcoming on the Lessons screen" とありますが、自社の二次的な記述です。GitHubのhtml-en.tsは今回404で取得できませんでした。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J14

> The profile count does not match the sessions you believe a student has taken.

理由: 「profile count」は「プロフィールの数」とも読めます。冒頭の一文で、何の件数かが分かるほうが親切です。

修正案: "The lesson count on a student's profile does not match the sessions you believe the student has taken."

確認根拠: 本文とプレビュー画像の冒頭で確認。表現上の指摘です。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J08

> rescheduling also has a process that adds a cancelled-lesson record

理由: 「has a process that adds」は回りくどく、英語として不自然です。

修正案: "but rescheduling also adds a cancelled-lesson record."

確認根拠: 添付のlesson/reschedule/route.ts 65〜69行で、行の追加を原文の写しで確認。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J19

> Use the booking displays to check a booking.

理由: この段落には、行が追加される経路の説明と、保存済みの予約を確認する手順が混在しています。手順を探しにくい構成です。

修正案: "To check a saved booking, open …" 以降を別の段落に分け、"booking displays" の一文はその段落の先頭へ移してください。

確認根拠: 本文の第1章とプレビュー画像で確認。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J26

> Check the missing denominator and the 40-record limit

理由: 「missing denominator」は硬い言い方で、見出しだけでは何が欠けるのか分かりにくいです。

修正案: "When no total is shown, and the 40-record limit"

確認根拠: 本文の見出しと、該当章の説明で確認。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / P09

> The count does not separate lesson types. It counts the loaded lesson-record rows for the student

理由: 読み込んだ記録の行を数えるという説明は、導入部、この章、40件上限の章で繰り返されます。数字合わせに記録や予約を足さないという注意も、複数回出ます。

修正案: 第2章の2文目は "Meetings and other types are counted together, so it should not automatically be treated as the number of paid one-to-one sessions used." のように、種別の話に絞ってください。

確認根拠: 本文全体の照合。

対応状況: 未対応（原稿は変更していない）

### copy-8: Minor / P06

> The profile lesson count does not match attendance

理由: 記事冒頭と一覧で使うサムネイルは、原画像の手元と青いブロックが切り落とされ、横顔だけになっています。件数を照らし合わせるという主題が伝わりにくいです。本文との矛盾はありません。

修正案: 可能なら、手元とブロックの一部が入るトリミングに調整してください。

確認根拠: 提供された原画像、EN版サムネイル、プレビュー、thumb-comparison.jpgをReadで確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 「ではないでしょうか」等は日本語固有の項目。英語記事で、同種の婉曲表現の多用も見られない。
- J02 / 問題なし: 末尾はデモへの具体的な案内で、定型の締めの挨拶はない。
- J03 / 問題なし: 冒頭は件数が合わないという課題から始まり、時代背景などの前置きはない。
- J04 / 問題なし: also/tooは散在するが、追加の接続語を連続させる箇所はない。
- J05 / 問題なし: important等の強調語の反復はない。
- J06 / 問題なし: 過剰な丁寧さや共感表現はない。
- J07 / 問題なし: 根拠のない誇張表現はない。
- J08 / 問題あり: 第1章の「rescheduling also has a process that adds」が不自然。J08のMinor指摘を参照。
- J09 / 問題なし: 否定形の注意書き（It does not / Nor）はあるが、文型の機械的な反復とは言えない。内容の重複はP09で扱う。
- J10 / 該当なし: 日本語の語尾に関する項目で、英語記事には適用しない。
- J11 / 問題なし: 各文は英語として追える長さで、過度な長文はない。
- J12 / 問題なし: 一文ごとの主張は整理されている。段落単位の詰め込みはJ19で扱う。
- J13 / 問題なし: 全文で主語と動詞の対応に誤りはない。
- J14 / 問題あり: 冒頭の「The profile count」は何の件数か曖昧。J14のMinor指摘を参照。
- J15 / 問題なし: 目立つ冗長表現はない。第1章の言い回しはJ08で扱う。
- J16 / 問題なし: 同じ意味の文の直接の反復はない。章をまたぐ再説明はP09で扱う。
- J17 / 該当なし: 体言止めは日本語固有の項目。英語でも不自然な断片文や疑問文の多用はない。
- J18 / 問題なし: 一文ごとの機械的な改行はない。
- J19 / 問題あり: 第1章の第3段落に、複数の話題が混在する。J19のMinor指摘を参照。
- J20 / 問題なし: 箇条書きは使われていない。
- J21 / 問題なし: 誤字脱字は確認されない。「3回目」は画面に日本語が残る例で、本文で説明されている。
- J22 / 該当なし: 敬体・常体は日本語固有の項目。英語の文体は一貫している。
- J23 / 問題なし: records（記録）とsessions（実施した回）は使い分けられている。
- J24 / 問題なし: 3 of 12、40-record、Latest 40の表記は一貫している。
- J25 / 問題なし: Revenue CRM、Zoom、Japan等の大文字・小文字は正しい。
- J26 / 問題あり: 見出しの「missing denominator」が教室の運営者には硬い。J26のMinor指摘を参照。
- J27 / 問題なし: 二重表現はない。
- J28 / 問題なし: 引用符、括弧、太字の使い方は一貫している。プレビューでも崩れはない。
- P01 / 問題なし: タイトル、見出し、本文は「件数は出席数ではない」で一致している。サムネイルは「lesson」を省くが、attendanceと併記されており矛盾はない。
- P02 / 要確認: 件数計算、40件上限、各APIの行追加、JST、Lesson 3 of 12、Lessons & history、Latest 40は添付原文の写しで照合できた。内部リンクはWebで開いて確認した。「Lessons → 📅 Upcoming」の英語表示と位置は一次原文で未確認（P02の指摘）。
- P03 / 問題あり: 仮置き文はない。ただし「ask an administrator about correction」は、根拠のない訂正手段があるように読める（P03の指摘）。予約確認手順の未確認はP02を参照。
- P04 / 問題なし: 外部の引用や転載はない。写真は提出記録ではRecraftの生成画像で、実在の顧客や操作画面とは表示していない。
- P05 / 問題なし: 製品仕様の解説で、外部統計などの出典を要する主張はない。関連手順の既刊記事とデモ一覧へのリンクがある。
- P06 / 問題あり: プレビュー、原画像、サムネイルをReadで確認した。不自然な描写や本文との矛盾は目立たないが、サムネイルでは主題を示す手元とブロックが切れている（P06のMinor指摘）。認証後の操作画面はない。
- P07 / 問題なし: 著者は組織名義で、本人の見解や主張の追加はない。訂正手段の根拠不足はP03で扱う。
- P08 / 問題なし: 体験や実績の創作はない。3 of 12は実例でないと本文で明記している。
- P09 / 問題あり: 件数の数え方と「記録を足さない」注意が、複数の章で繰り返される。P09のMinor指摘を参照。
- P10 / 問題なし: Revenue CRM Customer Supportの組織名義で、本人監修や人間レビュー済みの表示は、本文とプレビューにない。

