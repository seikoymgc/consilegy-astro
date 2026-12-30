# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261230/src/content/crm-media/en/booking-a-lesson-does-not-increase-the-profile-count.md
原稿SHA256: `77629bf291ed6db50218ade58e0ec82b523dc1705073189f0bee0eff85b06d4e`
実行日時: 2026-12-30T04:59:00.905992+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

障害: [Errno 2] No such file or directory: '/Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261230/src/content/crm-media/en/booking-a-lesson-does-not-increase-the-profile-count.md'

Claude明示判定: 要修正

## 事実検証

公開不可です。件数の計算（lessonProgress）、40件の取得上限、分母0の表示、英訳の挙動は、添付された一次実装の原文の写しと一致しました。GitHubは今回のWebFetchで404だったため、Webでは再取得していません。

問題は2点あります。
1. 既刊の振替記事（2026-12-28更新、今回取得）によると、「振替」は新しい予約を作ると同時に「休講」のレッスン記録も作ります。「休講」ボタンも記録を残します。件数は記録の全行を数えるため、実施していない回も数に入り、予約の操作で数が増える場合があります。本文はこれに触れていません（Critical）。
2. 予約登録の実装が証拠になく、「予約を追加しても増えない」という中心の主張を確認できません（Major）。

ほかに、履歴も同じ40件に限られる点の説明が不足しています（Major）。

画像4点と比較画像2点は実物を確認し、公開を妨げる問題はありませんでした。本番反映の確認は公開後の別工程で、今回は実施していません。

Claude session: `b1350b1d-74fe-4925-a2a0-27a4bd60a8d9`

### facts-1: Critical / F09

> In Revenue CRM's school edition, bookings and the count near the student's name are separate. That count is calculated from lesson records loaded into the profile. Adding a booking does not increase it.

理由: 件数は、その生徒の bey_lessons の行を種別や状態で絞らずにすべて数える。公開中の振替記事では、「振替」は新しい予約を作り、同時に当日付の「休講」レッスン記録も作る。「休講」ボタンも記録を残す。そのため、予約の操作である振替で件数が増える場合があり、実施していない回も数に入る。本文は未記録と二重記録しか挙げておらず、読者が消化回数や残回数を誤るおそれがある。

修正案: 休講の記録も件数に含まれることを明記する。例: "Cancelled-lesson (休講) records are counted too. The Reschedule (振替) button creates a new booking and also a cancelled-lesson record, so the count can go up even though no session took place." 冒頭の断定は、確認できた操作（📅 Book next lesson など）に限定し、振替は別だと示す。必要に応じて /en/crm/media/b2c/make-up-lesson-date-changes-before-you-choose-it/ へリンクする。

確認根拠: 添付の src/school-app/lib/render.ts 1005-1008行（student_id の一致だけで件数を数える）。今回WebFetchで取得した https://consilegy.com/en/crm/media/b2c/make-up-lesson-date-changes-before-you-choose-it/ （"The action also creates a lesson record dated today with a cancelled status."、"The separate Cancelled button records a cancelled lesson"）と、日本語版 https://consilegy.com/crm/media/b2c/make-up-lesson-date-changes-before-you-choose-it/ （「今日の日付で「休講」のレッスン記録も作られます」）。いずれも2026-12-28更新。

対応状況: 未対応（原稿は変更していない）

### facts-2: Major / F12

> Adding a booking does not increase it.

理由: 記事の中心となる断定だが、添付の実装には予約を登録する処理（次回予約の保存、LINEからの予約）がなく、レッスン記録の行を追加しないことを確認できない。件数の計算式だけでは証明にならない。履歴欄は「レッスン・対応履歴」で、操作によって行が自動で追加される経路があることも分かっている。

修正案: 予約作成APIとLINE予約処理の原文を、取得元、commit、日時とともに証拠に加え、bey_lessons への書き込みがないことを照合する。確認できない経路があれば、本文の断定をその経路に広げない。

確認根拠: 添付の b2c-evidence.md に予約作成の route がない（未確認の理由）。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/school-app/lib/render.ts は今回404。公開記事 https://consilegy.com/en/crm/media/b2c/next-lesson-booked-over-line-back-and-forth/ も、予約が件数や履歴に入るかを説明していない。

対応状況: 未対応（原稿は変更していない）

### facts-3: Major / F09

> The history in the same profile is the place to check which records are behind the count.

理由: カルテの履歴は件数と同じく最大40行の取得結果で、全履歴ではない。取得は sort 順の先頭40件なので、見出しに「Latest 40」と出ても最新40件とは限らない。本文の40件の注意は件数についてだけである。履歴に見当たらないことから未記録と判断すると、二重記録につながる。

修正案: 同じ段落か40件の節に追記する。例: "The history on this profile is drawn from the same set of up to 40 records. For a student with more than 40, do not conclude that a record is missing just because it is not listed here."

確認根拠: 添付の src/app/api/school-app/student/detail/route.ts 57行（order("sort").limit(40)）と render.ts 815-822行、855行（同じ d.lessons を履歴と「最新N件」に使う）。原文の写しで確認し、Webでは未再取得。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: 「Lesson 3 of 12」は本文で例と明示されている。40件は student/detail/route.ts の limit(40)（添付原文の写し）と一致。分母0の扱いは lessonProgress と一致。
- F02 / 要確認: 件数計算は一次実装の写しで照合した。一方、予約登録の経路（予約API、LINE予約）の実装がなく、「予約では増えない」を一次情報で確認できない。GitHubは今回404。F12のfinding参照。
- F03 / 問題なし: Revenue CRM、school edition、Students、Lessons & history、Number of lessons、Online schools は、html-en と tr() の実行結果の写し、今回取得したデモ一覧と整合する。
- F04 / 問題なし: 公開日2026-12-30は、frontmatter、プレビュー表示、コード取得日時と矛盾しない。本文に時系列の記述はない。
- F05 / 要確認: 件数表示の仕様は commit 1f07223（2026-12-30取得の写し）で確認した。予約登録時の現仕様は未確認で、振替時の記録作成は本文に反映されていない。F09とF12のfinding参照。
- F06 / 該当なし: 原典を引用した文はない。太字はUIラベルと表示例。
- F07 / 問題なし: 引き継ぎ記事の相対リンクは公開URL基準で今回取得でき、記録方法の説明がある。デモ一覧のURLも取得でき、「Online schools」がある。
- F08 / 該当なし: No.1や導入数などの主張はない。
- F09 / 問題あり: 休講記録も件数に入ることと、振替で件数が増えることが抜けている。履歴も40件に限られる点の説明がない。F09の2件のfinding参照。
- F10 / 問題なし: 架空の人物や実績はない。3 of 12 は実在の生徒やデモではなく例だと明記している。
- F11 / 問題なし: 仕様の説明と読者への助言（Do not add…、Check with the teacher…）は文面上区別できる。仕様断定の根拠不足はF12で扱う。
- F12 / 問題あり: 冒頭の「Adding a booking does not increase it」は、予約経路の根拠がないまま断定している。F12のfinding参照。
- P01 / 問題なし: 題名、見出し、本文の主張は相互に矛盾しない。題名の適用範囲（振替の場合）の問題はF09のfindingで扱う。
- P02 / 要確認: URL、数値、固有名詞は確認した。予約登録で記録が増えないことの確認が完了していない。F12のfinding参照。
- P03 / 問題あり: 仮置き文はないが、予約と件数の関係に未確認の断定が残る。F12のfinding参照。
- P04 / 問題なし: 外部文章の引用や転載はない。画像は提供資料ではRecraftで生成した業務イメージで、製品画面や実在の顧客とは表示していない。
- P05 / 問題なし: 外部の統計や文献に依拠した主張はない。自社製品の操作説明で、sourcesに実装ファイルが記録され、関連記事へのリンクもある。
- P06 / 問題なし: 原画像、サムネイル、記事プレビュー、冒頭表示、比較画像2点をReadで確認した。女性が棚の青いブロックを扱う構図で、手や顔に明らかな破綻はない。サムネイルの見出しは本文と一致し、文字切れや顔切れはない（手元のブロックはサムネイルでは切れるが内容に影響しない）。alt空は提供資料の記載で、DOMでは確認していない。
- P07 / 問題なし: 本人の見解や意図として示す新しい主張はない。組織名義の操作解説になっている。
- P08 / 問題なし: 体験談や導入実績の記述はない。
- P09 / 問題なし: 予約と記録の区別は冒頭、本文、末尾の「三つの問い」で触れるが、役割が異なり、公開を妨げる重複はない。
- P10 / 問題なし: 著者表示はRevenue CRM Customer Supportの組織名義。本人の執筆や監修を表示しておらず、本人確認済みとも扱わない。

Claude明示判定: 要修正

## 編集レビュー

総合判定は要修正です。未解決のMajorが4件あり、要確認が1項目（S08）残っています。

Major
1. 欠席や振替の操作でもレッスン記録が作られ、回数に入る点が抜けています。「予約しても増えない」には例外があり得ます（C08）。
2. 予約が入ったかを確認する画面が示されていません（C11・R02）。
3. 履歴欄も回数と同じ最大40件だけである点が抜けています。記録がないと誤解し、重複登録するおそれがあります（R05）。
4. 「12 is the total recorded」は、記録が12件あるように読めます（R06）。

要確認
予約の保存処理の一次実装が提出資料になく、「予約を追加しても回数は増えない」という中心の主張を裏づけきれません（S08）。

今回確認できたこと
- 回数の計算式、40件の上限、分母が0のときの表示、英訳結果は、添付の一次実装の写しで照合しました。非公開のGitHubはWebで404になり、再取得はできていません。
- 記事内の関連記事リンクは開けて、内容も説明と合っています。
- デモ一覧はWeb取得では日本語のHTMLしか読めません。英語名「Online schools」は公開中の英語版製品ページでの記載を確認したもので、デモ一覧の英語表示は未確認です。
- 画像5点とプレビュー全体を開いて確認し、破綻や主題との不整合はありません。alt属性のDOMと公開後の本番反映は、この工程では確認していません。

Claude session: `84f058d9-212a-47ab-8e2d-bf1aaa9a1a46`

### editorial-1: Major / C08

> The count does not separate lesson types. It counts the loaded lesson-record rows for the student, so it should not automatically be treated as the number of paid one-to-one sessions used.

理由: 欠席（Cancelled）として作られた記録も回数に入るはずだが、本文に説明がない。同じ媒体の公開記事は、Cancelledボタンが欠席の記録を作ること、未記録レッスンの振替操作が欠席扱いのレッスン記録も作ることを説明している。振替は次の予約を入れる操作なので、「予約しても回数は増えない」と読んだ利用者の画面では回数が増え得る。欠席分を実施済みや消化済みと誤解するおそれもある。

修正案: 振替操作の実装を確認したうえで、次の趣旨を加える。"Cancelled lessons can be records too, and they are included in this count. The Reschedule action on an unlogged lesson also creates a cancelled lesson record, so the count can go up even though you were arranging a new booking." あわせて "Adding a booking does not increase it." を、通常の予約登録に限る表現にする。

確認根拠: 添付 render.ts 1005-1008行は student_id だけで件数を数え、種別や状態を除外しない。https://consilegy.com/en/crm/media/b2c/make-up-lesson-date-changes-before-you-choose-it/ を今回取得し、"The action also creates a lesson record dated today with a cancelled status." と "The separate Cancelled button records a cancelled lesson" を確認した。これは自社の公開記事であり、振替処理の一次実装は提出されていない。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Major / C11

> Use the booking displays to check a booking. Do not add another booking merely to make the profile count change.

理由: 読者が最初に知りたいのは予約が入ったかどうかである。「booking displays」がどの画面か分からないため、確認できずに予約を再登録するおそれが残る。

修正案: 確認先を画面名で示す。例: "To check that the booking was saved, look under 📅 Upcoming on the Lessons screen, or in the month view (More → Calendar)." 英語画面のラベルは現行の実装で照合する。

確認根拠: https://consilegy.com/en/crm/media/b2c/next-lesson-booked-over-line-back-and-forth/ を今回取得し、保存した予約が Calendar の月表示と Lessons 画面の「📅 Upcoming」に出るという説明を確認した。振替の公開記事も Upcoming で確認するよう案内している。提出された一次実装には予約一覧の該当箇所がない。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Major / R05

> Opening a student from the list loads up to 40 lesson records and calculates the count from those records.

理由: 同じ40件は「Lessons & history」欄の表示にも使われる。本文はこの履歴で欠けた記録を確かめるよう勧めている。記録が40件を超える生徒では、実在する記録が履歴に出ないことがあり、記録漏れと判断して重複登録するおそれがある。

修正案: 直後に次を加える。"The history in this profile shows only those same records. For a student with 40 or more, a lesson that is not listed here is not necessarily missing, so check before logging it again." 全件を確認できる画面を案内する場合は、その画面の件数上限を実装で確認してから書く。

確認根拠: 添付 student/detail/route.ts 57行は .order("sort").limit(40)。render.ts 815-822行の履歴と1006行の回数は、どちらも同じ d.lessons を使う。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Major / R06

> **Lesson 3 of 12** means that 12 is the total recorded for that student and 3 is the number of lesson records used in this profile's calculation.

理由: 「the total recorded」は、記録が全部で12件あるという意味に読める。実際の12は、生徒登録時に入れた契約上の総回数である。記録件数と登録値を分けるという記事の要点が、最初の説明で崩れる。

修正案: "**Lesson 3 of 12** means that 12 is the number of lessons entered when the student was registered, and 3 is the number of lesson records used in this profile's calculation."

確認根拠: 添付 render.ts 998-1008行（分母は bey_students.lesson_count、分子は bey_lessons の件数）と、student/route.ts 29-31行。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Major / S08

> That count is calculated from lesson records loaded into the profile. Adding a booking does not increase it.

理由: 要確認。1文目は実装で確認できる。2文目は、予約の保存処理がレッスン記録や対応履歴の行を作らないことが前提になる。その処理が提出資料にないため、記事の中心となる主張を裏づけきれない。

修正案: 「📅 Book next lesson」の保存APIの原文を、取得元と日時を添えて提出し、bey_lessons へ書き込まないことを照合する。書き込みがある場合は、タイトルと本文を修正する。

確認根拠: 提出された実装は render.ts、detail route、supabase.ts、authz.ts、html-en.ts、MockShell の一部、student 登録APIで、予約の保存APIは含まれない。GitHubの該当リポジトリは非公開で、今回の取得は404だった。公開中の予約記事を今回読んだが、予約が記録を作るかどうかの記載はなかった。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: タイトル「予約しても回数は増えない」は、導入と第1節の内容に対応する。振替操作の例外はC08で扱う。
- S02 / 問題なし: 冒頭2段落で状況を示し、予約と回数は別という答えを先に述べている。
- S03 / 問題なし: 回数の意味、履歴との照合、分母なしと上限の順で、読者の関心に沿っている。予約確認先の欠落はC11で扱う。
- S04 / 問題なし: 意味、照合、例外と制約、最初の行動という順序はつながっている。
- S05 / 問題なし: 4つの節の役割は分かれている。「増やすために追加しない」は予約と記録で対象が違い、重複ではない。
- S06 / 問題なし: 制約を扱う第3節が厚く、重要度に合った分量になっている。不足している個別の情報はC08・C11・R05で扱う。
- S07 / 問題なし: 各節の構成は同じ型の反復ではない。
- S08 / 要確認: 「Adding a booking does not increase it」は中心の主張だが、予約の保存処理が提出された一次実装にない。回数が bey_lessons の件数であることは確認できる。予約操作がその行を作らないことは確認できない。対応する指摘はS08のfinding。
- S09 / 問題なし: 40で止まって見えても契約完了とは言えないなど、表示と事実を区別している。因果の混同はない。
- S10 / 問題なし: 不要な前置きや一般論はない。
- S11 / 問題なし: 分母、40件の上限、契約上の消化との区別は、いずれも回数の読み方に直接関係する。
- S12 / 問題なし: 最終節は単なる要約ではなく、一人分の照合という行動を示している。
- C01 / 問題なし: 曖昧語の多用はない。
- C02 / 問題なし: Lesson 3 of 12、3回目、40件という具体例があり、3 of 12は実績でなく表示例だと明記している。
- C03 / 問題なし: 記録の重複や漏れ、種別を分けない数え方、読み込み上限など、実装に基づく実務上の示唆がある。
- C04 / 問題なし: 一次実装に基づき、予約・記録・契約消化の3つを分けて考える分析がある。実体験は装っていない。
- C05 / 問題なし: 40件の上限、分母0の表示、英語画面に残る日本語表記は、この記事の固有の判断材料になる。
- C06 / 問題なし: 表示例と、記録漏れ・二重記録の例は理解に役立つ。
- C07 / 問題なし: 「This is an example of the label, not a claim about a real student or demo account.」と明記している。
- C08 / 問題あり: 欠席や振替の記録も回数に入るという重要な適用条件がない。C08のfindingを参照。
- C09 / 問題なし: スクール運営スタッフに合った深さで、内部用語を持ち込んでいない。
- C10 / 問題なし: 回数が増えない理由（読み込んだレッスン記録から計算する）と、上限の理由を説明している。根拠の不足はS08で扱う。
- C11 / 問題あり: 予約が入ったかを確認する具体的な画面がない。C11のfindingを参照。
- R01 / 問題なし: スクール版で生徒の回数表示を読む運営者やスタッフが対象だと、本文から分かる。
- R02 / 問題あり: 「予約は失敗したのか」という冒頭の疑問に対し、確かめる場所を示していない。C11のfindingで対応する。
- R03 / 問題なし: 冒頭で、二重予約を避けられるという価値が伝わる。
- R04 / 問題なし: 短く、離脱を招く冗長さはない。
- R05 / 問題あり: 履歴欄にも同じ40件の上限があることの説明がない。R05のfindingを参照。
- R06 / 問題あり: 分母の「登録した総回数」を「total recorded」と書き、記録件数と混同しやすい。R06のfindingを参照。
- R07 / 問題なし: 予約数・記録件数・契約消化の対比が理解を助ける。
- R08 / 問題なし: 4つの見出しで、記録件数であること、履歴と比べること、分母と上限、一人分の照合という要点が分かる。
- R09 / 問題なし: 見出しから、分母の欠落や40件の上限を探せる。プレビューでも見出しの階層は明瞭。
- R10 / 問題なし: 一人を選び、履歴と照合して担当講師と原因を特定するという行動が明確。
- R11 / 問題なし: 関連記事リンクは今回開けて内容も一致した。デモリンクは到達できる。Web取得で読めるのは日本語HTMLのカード名「オンラインスクール」で、英語名「Online schools」は公開中の consilegy.com/en/crm/ の記載で確認した。デモ一覧の英語表示そのものは再確認していない。

Claude明示判定: 要修正

## 校正・推敲

総合判定は要修正です（Critical 0件、Major 4件、Minorあり）。要確認も残るため、OKにはできません。

Major:
1. 本文は回数表示と履歴の「食い違い」を突き合わせるよう求めていますが、実装上この2つは同じ行から作られるため食い違いません。
2. 予約を確認する場所が「booking displays」としか書かれておらず、二重予約を防ぐ行動ができません。
3. 中心の主張「予約を追加しても回数は増えない」は、予約の保存処理の原文がないため未確認です。
4. デモ一覧の英語名「Online schools」は、今回の取得では確認できませんでした。

確認できたこと（提供された一次実装の写しで照合し、GitHubは今回再取得していません）:
- 件数の計算方法
- 40件の取得上限
- 分母がない場合の表示
- 「3回目」が英訳されないこと
- 英語のUIラベル

今回Webで取得したもの: デモ一覧（日本語表示のみ取得）と、リンク先の英語記事（存在と内容を確認）。

画像は6点すべて開いて確認し、公開を妨げる問題はありません。公開後の本番反映確認は別工程で、未実施です。

Claude session: `309b5d9d-9350-416a-ae90-9d178d98e183`

### copy-1: Major / P01

> Choose one student and compare the profile count with the history. With the responsible teacher, establish whether the discrepancy is a missing record, a duplicate, or a difference in what is being counted.

理由: 回数表示の分子と履歴の一覧は、同じ d.lessons を同じ student_id で絞ったものです。このため、件数と履歴は食い違いません。読者は存在しない差を探すか、差がないので問題ないと判断する恐れがあります。実際に食い違い得るのは、履歴と、実施したレッスンや契約内容との間です。

修正案: 例: "Choose one student and compare the history with the sessions that actually took place and with the agreed course. The count and the history come from the same records, so matching each other does not show that either is complete. With the responsible teacher, establish whether any gap is a missing record, a duplicate, or a difference in what is being counted." frontmatterの feature も同じ考え方でそろえるとよいです。

確認根拠: 提供された実装の写し render.ts（commit 1f07223）の815–816行（履歴）と1006行（件数）。GitHubは非公開のため今回は再取得していません。

対応状況: 未対応（原稿は変更していない）

### copy-2: Major / J14

> Use the booking displays to check a booking.

理由: 「the booking displays」がどの画面や欄かが分かりません。冒頭の読者は予約の失敗を疑っています。確認場所が分からないと、記事が避けたい二重登録を防げません。

修正案: 予約を確認できる画面と欄の名前を、bookPanel などの実装原文で確かめてから具体的に書いてください。一覧から開いたカルテに予約が表示されるかも確認が必要です。名称は推測で補わないでください。

確認根拠: 提供原文では bookPanel(d, s) の呼び出しだけで、中身がありません。student/detail/route.ts は bookings: [] と schedule: [] を渡しています。どこで予約を確認できるかは、この資料では特定できません。

対応状況: 未対応（原稿は変更していない）

### copy-3: Major / P03

> Adding a booking does not increase it.

理由: 記事の題名でもある中心の主張です。件数が bey_lessons の行数であることは確認できます。しかし、予約の保存APIが bey_lessons に行を追加しないことを示す原文がありません。frontmatterの sources にも予約の保存処理がありません。予約が入らないと断定するには根拠が足りません。

修正案: 予約登録のクライアント処理と保存APIの原文を取得元・日時つきで追加し、bey_lessons への書き込みがないことを照合してください。書き込みがある場合は、題名と本文を直してください。

確認根拠: render.ts の998–1008行の件数の定義と注記、student/detail/route.ts の57行は確認しました。予約の保存処理は提供されておらず、リポジトリは非公開のためWebでは確認できません。

対応状況: 未対応（原稿は変更していない）

### copy-4: Major / P02

> To explore the school edition, choose **Online schools** in the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo-school&lang=en).

理由: 今回の取得では、英語指定のURLでもデモ名は「オンラインスクール」で、「Online schools」は確認できませんでした。画面側で英訳される可能性はありますが、それを示す原文や画面がありません。

修正案: ブラウザで lang=en のデモ一覧を開き、表示名を示す画面か、ページの実装原文を追加してください。表示が日本語のままなら、"choose オンラインスクール (Online schools)" のように併記してください。

確認根拠: 2026-12-30に https://crm.consilegy.com/demos?edition=demo-school&lang=en と https://crm.consilegy.com/demos?lang=en をWebFetchで取得し、どちらも本文は日本語でした。JavaScript適用後の表示は未確認です。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / P01

> Look at their dates and types before deciding that a lesson is missing.

理由: リンク先の既刊記事によると、記録の日付は記録した日が自動で入ります。後日入力した記録は実施日と違うため、欠けていると誤認して重複を作る可能性があります。

修正案: 例: "A date shows when the lesson was logged, which may differ from the day it took place." を追加してください。

確認根拠: https://consilegy.com/en/crm/media/b2c/lesson-notes-vanish-when-the-teacher-changes/ の存在と内容をWebFetchで確認し、日付の仕様は提供された同記事の原稿で確認しました。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / P01

> Do not use it as an all-time count when there are more than 40 records.

理由: 回数表示も履歴も同じ40件までの取得結果です。そのため、このカルテでは40件を超えているかを判別できません。

修正案: 例: "The history below is loaded with the same limit, so if the count shows 40, there may be more records than you can see here."

確認根拠: student/detail/route.ts の57行 limit(40) と、render.ts の815–816行・1006行（提供された写し）。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J23

> **Lesson 3 of 12** means that 12 is the total recorded for that student

理由: 「total recorded」は、直後の「lesson records」と紛らわしく、12件の記録があるようにも読めます。後の節では「registered total」と呼んでいます。

修正案: "means that 12 is the registered total for that student" にそろえてください。

確認根拠: render.ts の1002行と1008行。分母は bey_students.lesson_count です。

対応状況: 未対応（原稿は変更していない）

### copy-8: Minor / J15

> This is an example of the label, not a claim about a real student or demo account.

理由: ラベルの読み方を説明する文脈で例と分かるため、断り書きが読者の流れを止めます。

修正案: 前の文を "In an example such as **Lesson 3 of 12**, …" とし、この一文は削除してください。

確認根拠: 本文の第1節。外部確認は不要な表現上の指摘です。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語の定型表現の項目で、本稿は英語。英語本文全体にも、断定を避ける定型句の多用はない。
- J02 / 問題なし: 末尾はデモ一覧への具体的な案内で、英語の定型の締めはない。
- J03 / 問題なし: 冒頭は予約後に回数が変わらない場面から始まり、不要な時代背景の導入はない。
- J04 / 問題なし: Also、Moreover などの接続語の連続はない。
- J05 / 問題なし: important や key point などの反復はない。
- J06 / 問題なし: 過剰な共感や丁寧表現はない。例示の断り書きの冗長さは J15 で扱う。
- J07 / 問題なし: 全節を確認し、誇張表現はない。
- J08 / 問題なし: 英語として自然で、日本語からの直訳調は目立たない。
- J09 / 問題なし: Do not で始まる注意が数回あるが、対象が異なり、間隔もあるため許容できる。
- J10 / 該当なし: 日本語の語尾の項目で、本稿は英語。
- J11 / 問題なし: 各文は読める長さで、長文の連続はない。
- J12 / 問題なし: 一文に主張を詰め込んで理解を妨げる箇所はない。
- J13 / 問題なし: 英語の主語と動詞の一致、文の構造に誤りはない。
- J14 / 問題あり: 第1節の「the booking displays」が何を指すか分からない。J14のfindingを参照。
- J15 / 問題あり: 第1節の例示の断り書きが冗長（Minor）。J15のfindingを参照。
- J16 / 問題なし: 冒頭と各節で関連する注意はあるが、公開を妨げる同義反復はない。
- J17 / 該当なし: 日本語の体言止め・疑問形の項目で、本稿は英語。本文に疑問文の多用もない。
- J18 / 問題なし: 原稿とプレビューで、一文ごとの機械的な改行はない。
- J19 / 問題なし: 段落は意味のまとまりで区切られている（preview-b2c-en.jpg で確認）。
- J20 / 問題なし: 本文に箇条書きはなく、散文で支障ない。
- J21 / 問題なし: 英語の綴りや誤字は見当たらない。「3回目」は実画面の表示として意図的に残したもので、tr() の実行結果と一致する。
- J22 / 該当なし: 敬体・常体の項目で、本稿は英語。
- J23 / 問題あり: 分母を「total recorded」と「registered total」の両方で呼んでいる（Minor）。J23のfindingを参照。
- J24 / 問題なし: 3、12、40の数字表記と「40-record」のハイフン用法は適切。「a count of three」も自然。
- J25 / 問題なし: Revenue CRM、Students、Lessons & history、Number of lessons の大文字・小文字は、提供された実装の写しと一致する。デモ名の実在確認はP02で扱う。
- J26 / 問題なし: record、denominator、reconcile は教室の運営担当者が読める水準。
- J27 / 問題なし: 二重表現はない。
- J28 / 問題なし: 括弧、コロン、太字の使い方は一貫している。
- P01 / 問題あり: 最終節の「discrepancy」の想定が実装と合わない。日付の意味と40件超の扱いにも改善点がある。P01のfindingを参照。
- P02 / 要確認: UIラベルと件数の仕様は実装の写しで確認し、内部リンク先はWebFetchで確認した。デモ一覧の「Online schools」は確認できていない。P02のfindingを参照。
- P03 / 要確認: 仮置き文はない。ただし、予約の保存処理がレッスン記録を作らないことは原文で未確認。P03のfindingを参照。
- P04 / 問題なし: 本文に引用や転載はない。画像は提供記録ではRecraftで生成した業務イメージで、実社員や顧客とは表示していない。生成の記録そのものは今回照合していない。
- P05 / 問題なし: 製品操作の記事で、外部の統計や引用はない。frontmatterに実装ファイルの出典がある。予約処理の出典不足はP03で扱う。
- P06 / 問題なし: 提供画像6点をReadで確認した。カバーは棚の青い積み木を扱う女性で、数える主題の比喩として矛盾しない。見出し入りサムネイルは本文と一致し、顔や文字の欠けはない。プレビューの表示も原稿と一致する。altの空指定はDOMの原文がなく、今回は確認していない。装飾画像のため判定には影響しないと考える。
- P07 / 問題なし: 著者本人の見解として示した新しい主張はなく、実務上の注意として書かれている。
- P08 / 問題なし: 「3 of 12」はラベルの例と明記され、架空の体験・顧客・実績はない。
- P09 / 問題なし: 各節は、件数の意味、履歴、例外表示、次の行動に分かれている。大きな重複はない。
- P10 / 問題なし: 著者はRevenue CRM Customer Supportという組織名義で、本人監修の表示はない。プレビューの著者欄も同じ。

