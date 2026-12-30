# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261230/src/content/crm-media/en/profile-lesson-count-does-not-match-attendance.md
原稿SHA256: `0bf0a3c846e57d4a9f07e46bd5b0e29f681007dd5653b79418cc51d8ae722125`
実行日時: 2026-12-30T05:15:32.602713+00:00

AI審査完了: True
AI審査上の未解決事項なし: True

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証の工程はOKです。CriticalとMajorはなく、要確認の項目もありません。

- **実装との照合:** 件数の数え方、40件の取得上限と並び順、分母が0のときの表示、予約と記録の別、振替・休講・Zoomで行が増える経路、JSTの入力日は、添付の一次実装の写しと一致しました（commit 1f07223、2026-12-30取得、SHA256付き）。GitHubは非公開のため、今回Webでは再取得していません。
- **リンク:** 関連ガイドとデモ一覧は今回実際に開けました。WebFetchで返ったデモ一覧は日本語表示でした。英語のカード名「Online schools」は、提供されたスクリーンショットと実装原文で確認しました。
- **画像とプレビュー:** 本文はプレビューと一致しています。認証後の製品画面は確認していません。記事もその画面を見たとは主張していません。
- **残るMinor:** 「total recorded」の言い回しが1件だけです。意味は同じ文と後段の「registered total」で読み取れるため、公開を妨げないと判断しました。
- **参考（指摘にはしていません）:** サムネイルは切り抜きで青いブロックが見えず、回数確認という主題は見出し文字だけで伝わります。

公開後の本番反映の確認は、別の工程で未実施です。

Claude session: `5aede60f-8861-4947-96a2-1e53dc535e4e`

### facts-1: Minor / P01

> **Lesson 3 of 12** means that 12 is the total recorded for that student and 3 is the number of lesson records used in this profile's calculation.

理由: この記事は記録件数と登録値の違いが要点です。『total recorded』は記録された件数の合計とも読めます。後段では同じ値を『registered total』と呼んでいます。

修正案: 『12 is the total registered for that student』に改め、後段の用語とそろえる。

確認根拠: render.ts の lessonProgress では、分母は bey_students.lesson_count（登録値）、分子は bey_lessons の行数です（添付の原文の写しで確認）。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: 本文の数値は表示例の3と12、上限の40、分母0です。表示例は実データではないと明記されています。40は student/detail/route.ts の limit(40)、0の扱いは lessonProgress で確認しました。
- F02 / 問題なし: 根拠は一次実装の原文の写しです（取得元URL・commit・日時・手段・SHA256あり）。今回Webでの再取得はしておらず、写しとの照合です。
- F03 / 問題なし: Revenue CRM、Students、Lessons、📅 Upcoming、Lessons & history、+ Log lesson系の表示、Book next lesson、Number of lessons、Latest 40、Online schools を html-en.ts、tr実行結果、demos実装と画面で照合しました。
- F04 / 問題なし: 公開日2026-12-30と取得日が整合しています。手入力の記録がJSTの入力日になる点は lesson/route.ts の jstYmd() と一致します。
- F05 / 問題なし: 仕様の根拠は本日fetchしたmainの写し（1f07223）です。料金や法制度の記述はありません。Webでの再取得はしていません。
- F06 / 該当なし: 本文に原典からの引用文はありません。画面ラベルはF03で確認しました。
- F07 / 問題なし: 関連ガイド（公開URL基準の相対リンク）は今回開け、レッスン記録の説明があることを確認しました。デモ一覧URLも開け、該当カードがありました。英語の名称はスクリーンショットと実装で確認しました。
- F08 / 該当なし: 業界順位や導入数などの訴求はありません。
- F09 / 問題なし: lessonProgressは種別や状態で除外せず、生徒IDの行数を数えます。予約は bey_bookings に保存されます。振替・休講・Zoomは bey_lessons に行を追加します。取得は order(sort).limit(40) です。3回目はtrで未翻訳です。編集・削除の操作がない点は、履歴の描画コードと「削除の設定はありません」の原文、既刊の記述に整合します。
- F10 / 問題なし: 架空の事例や実績はありません。Lesson 3 of 12 は表示例と明記されています。
- F11 / 問題なし: 仕様の説明と、教師や管理者に確認するという助言が区別されています。出席確認の証明ではないことも明記されています。
- F12 / 問題なし: 出典のない断定は見当たりません。40件を超える場合の扱いは、実装から言える範囲（最新とは限らない）にとどめています。
- P01 / 問題あり: タイトル、見出し、本文に矛盾はありません。『total recorded』の用語だけMinorです（finding P01）。サムネイルの見出しは lesson を省いていますが、意味は変わりません。
- P02 / 問題なし: 数値、日付、固有名詞、2本のリンクを照合しました。公開後の200応答や配信の確認は別工程で、未実施です。
- P03 / 問題なし: 仮置きの文章や未確認の主張は、本文とプレビューにありません。
- P04 / 問題なし: 引用や転載はありません。画像は本日生成した業務イメージと記録されており、実社員や顧客とは表示していません。
- P05 / 問題なし: 製品操作の解説で、根拠ファイルはfrontmatterのsourcesに記録されています。外部の統計や研究は使っていません。
- P06 / 問題なし: 元画像、サムネイル、プレビュー全体、冒頭表示、比較シートをReadで確認しました。顔や文字の欠けはなく、製品画面の証拠とも称していません。元画像は棚の青いブロックを手で扱う構図で、手の後ろのブロックが一部隠れる程度です。サムネイルではブロックが切れますが、本文との矛盾はありません。
- P07 / 問題なし: 本人の意見や意図として加えた主張はありません。著者は組織名義です。
- P08 / 問題なし: 体験、実績、顧客の創作はありません。認証後のデモを見たという記述もありません。
- P09 / 問題なし: 重複記録への注意と40件の共通取得は複数箇所に出ますが、予約、履歴の確認、訂正とそれぞれ文脈が違い、支障はありません。
- P10 / 問題なし: 著者表示は Revenue CRM Customer Support で、本人の監修や人間レビュー済みとは表示していません。本人確認は未実施で、確認済みとは扱いません。

Claude明示判定: OK

## 編集レビュー

編集レビュー(S・C・R)の総合判定はOKです。未解決のCritical・Majorと要確認はなく、指摘はMinor 6件です。

Minorを残して公開してよいと判断した理由:
- 中心の説明は冒頭で明示されています。回数は読み込んだレッスン記録の件数で、予約数でも出席数でもなく、休講・振替の記録も含まれます。
- 40件の上限、重複が画面から消せないこと、足し直さないことも書かれています。
- 残る指摘は、照合のしやすさ、用語、重複、配置の改善で、読者を誤った操作へ導くものではありません。

確認の範囲:
- 実装の根拠は、提出された一次原文の写し(commit 1f07223…、取得日時 2026-12-30T04:56:50Z、git fetch)と照合しました。非公開リポジトリのためWebでの再取得はしていません。
- 記事内の相対リンク先(引き継ぎの英語ガイド)とデモ一覧は、今回WebFetchで開きました。WebFetchではカード名が日本語で返ったため、英語名「Online schools」は提出されたデモ画面の画像と実装原文で確認しました。
- 提出画像7点はすべてReadで開きました。写真に本文と矛盾する点は見当たりません。ただし見出し入りサムネイルでは手元の積み木が切れ、「数える」主題は人物の表情だけになります(改善任意)。
- 認証後のCRM操作画面は確認していません。公開後の本番反映確認は別工程です。
- 人間の監修を受けたかは確認していません。著者表示はCustomer Supportという組織名義で、本人監修の表示はありません。

Claude session: `cf064d39-816d-4657-8f92-1132e598a621`

### editorial-1: Minor / C11

> Look at their dates and types before deciding that a lesson is missing.

理由: 照合の章は「記録がない」場合が中心です。回数が実績より多くなる代表的な原因の休講・振替の行は冒頭で触れるだけで、履歴で何を目印に分けるかが示されていません。

修正案: この段落に次の趣旨を足す: "When comparing with attendance, also set aside entries marked as cancelled or rescheduled; they are included in the count." 英語画面の実際のラベル表記は確認してから書く。

確認根拠: reschedule/route.ts 65-69行(type に「（振替）」、status「休講」)、lesson/cancel/route.ts 32-36行(「週1レッスン（休講）」)。render.ts 819行の履歴行は type・月日・note を表示し、status は出さない。英語画面での表示は未実行のため断定しない。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / R06

> **Lesson 3 of 12** means that 12 is the total recorded for that student and 3 is the number of lesson records used in this profile's calculation.

理由: 直後に「lesson records」が続くため、「total recorded」が記録された件数の合計とも読めます。後の章まで読めば登録回数と分かります。

修正案: "12 is the number of lessons registered for that student" に置き換える。

確認根拠: render.ts 998-1008行(分母は bey_students.lesson_count、分子は bey_lessons の件数)。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / C09

> the retrieval is limited by its stored sort order and does not necessarily select the latest 40

理由: stored sort order は内部実装の言い方で、利用者は確認できません。本文の loaded rows も同様です。また「how meetings and other types of records have been recorded」の meetings は、何を指すか説明がありません。

修正案: "the 40 records it loads are not necessarily the most recent ones" とし、rows は records にする。meetings は本文の文脈に合わせて "Zoom-generated records and other lesson types" などに明確化する。

確認根拠: student/detail/route.ts 57行(order("sort").limit(40))、zoom-carte.ts 189-199行(Zoomレッスンの記録)。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / S05

> Do not create an extra record simply to increase the number: that can add another duplicate to reconcile.

理由: 冒頭、予約の段落(Do not add a booking...)、この段落、末尾(do not add another record...)で、同じ趣旨の注意が繰り返されています。

修正案: この文は削り、重複時の注意は末尾の章にまとめる。予約の入れ直しの注意は予約の段落に残す。

確認根拠: 記事本文内の4箇所の比較。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / S04

> A manually entered lesson record is dated on the day it is entered in Japan time, which may differ from the day the lesson took place.

理由: 履歴の日付と実施日を照らすときに必要な注意ですが、照合を指示した後の、重複対応の段落の末尾にあります。

修正案: この文を「Compare it with Lessons & history」の日付確認の文の直後へ移す。あわせて、履歴の日付は月と日だけで年が出ないことも添えるとよい。

確認根拠: lesson/route.ts 49行(lesson_date: jstYmd())、render.ts 819行(lesson_date.slice(5))。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / R05

> To check a saved booking, open **Lessons** and look under **📅 Upcoming** for the student and time.

理由: Upcomingには今日以降の、取消されていない予約だけが表示されます。過去日の予約を探す人は、見つからない理由が分かりません。本文は入れ直す前に担当へ確認するよう案内しているため、二重予約の危険は抑えられています。

修正案: "To check a future booking, ..." とし、必要なら "past and cancelled bookings are not listed there" を添える。

確認根拠: render.ts 1688-1689行(slot_date >= todayIso かつ cancel・休講を除外)。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名「回数が受講実績と合わない」に対し、本文は回数の算出元、合わない理由、照合方法を扱っている。
- S02 / 問題なし: 冒頭2段落で状況を示し、予約とは別の記録件数で出席数ではないと答えている。lessonProgressの原文と一致する。
- S03 / 問題なし: 数字の意味、履歴との照合、分母と40件の制約、次の行動の順で、知りたい情報が先にある。
- S04 / 問題あり: 章の順序は自然だが、手入力記録の日付の注意が照合手順より後の末尾にある(S04の指摘、Minor)。
- S05 / 問題あり: 各章の役割は分かれているが、「数字合わせで足さない」という注意が繰り返される(S05の指摘、Minor)。
- S06 / 問題なし: 読み方と制約の章が厚く、締めの章は行動に絞られていて、情報量の配分は妥当。
- S07 / 問題なし: 読み方、照合、例外と上限、手順で章の構造が異なる。
- S08 / 問題なし: 件数の算出、40件取得、sort順、休講・振替・Zoomでの行追加、編集ボタンがないことは原文の該当箇所で裏付けられる。
- S09 / 問題なし: 数字の一致を記録の完全性や契約消化の証拠とせず、40表示を契約完了の根拠にもしていない。
- S10 / 問題なし: 一般論の前置きはなく、冒頭から具体的な状況に入っている。
- S11 / 問題なし: 分母、3回目表示、40件上限、日付の注意はいずれも回数の読み違いに関係する。
- S12 / 問題なし: 最後の章は1人分の照合と重複発見時の対応を示し、単なる要約ではない。
- C01 / 問題なし: 「さまざま」「多くの」などで根拠を曖昧にする表現はない。
- C02 / 問題なし: Lesson 3 of 12、3回目、Latest 40の実表示例がある。3 of 12は例であり実在の生徒ではないと明記している。
- C03 / 問題なし: 予約数・記録件数・契約消化数を分けるという実務上の示唆がある。
- C04 / 問題なし: 複数の記録経路と取得上限を突き合わせた分析がある。体験や本人の見解は創作していない。
- C05 / 問題なし: 40件がsort順で最新とは限らないこと、履歴と回数が同じ母集合であることなど、固有の判断材料がある。
- C06 / 問題なし: ラベルの例が分子と分母の理解を助けている。
- C07 / 問題なし: 数字の例は表示例と明記され、実話として扱っていない。
- C08 / 問題なし: 分母0、40件上限、編集・削除不可、訂正記録による件数増加、入力日の制約を示している。
- C09 / 問題あり: rows、stored sort order、meetingsが学校の利用者には分かりにくい(C09の指摘、Minor)。
- C10 / 問題なし: 合わない理由を、読み込んだ行の数え方と記録の追加経路で説明している。
- C11 / 問題あり: 照合手順はあるが、履歴で休講・振替の行を見分けて除く具体的な指示がない(C11の指摘、Minor)。
- R01 / 問題なし: スクール版でカルテと契約を確認するスタッフ向けであることが、冒頭と操作の記述から分かる。
- R02 / 問題なし: 数字が合わない理由と確認方法に答えている。
- R03 / 問題なし: 冒頭で無理に数字を合わせると重複するという危険と、数字の正体が伝わる。実プレビューでも確認した。
- R04 / 問題なし: 本文は短く、注意の重複(S05)は離脱を招くほどではない。
- R05 / 問題あり: Upcomingに出るのは今日以降で取消でない予約だけという条件がない(R05の指摘、Minor)。
- R06 / 問題あり: 「12 is the total recorded」が、記録件数なのか登録回数なのか紛らわしい(R06の指摘、Minor)。
- R07 / 問題なし: 予約・記録・契約消化の三つの比較と表示例が理解を助ける。
- R08 / 問題なし: 見出しから、記録件数として読む、履歴と比べる、分母と40件を確認する、1人で照合する、という要点が分かる。
- R09 / 問題なし: 4つの見出しと画面名の太字表示で探しやすい。プレビュー画像で確認した。
- R10 / 問題なし: 担当講師と1人分を照合し、重複は足し直さず共有するという行動が明確。
- R11 / 問題なし: 関連ガイドのリンクは今回開いて内容を確認した。末尾のデモ一覧への導線も自然。英語カード名はデモ画面の画像と実装原文で一致する。

Claude明示判定: OK

## 校正・推敲

総合判定はOKです。Critical・Majorと要確認はありません。残るMinorは4件（J08、J13、J14、J19）で、いずれも言い回しと文の配置の改善です。事実の誤りや、読者に誤った操作をさせる内容ではないため、公開を妨げないと判断しました。

【照合した内容】
- 件数の算出方法、40件の取得上限と並び順、レコードが追加される経路（手動記録・振替・休講・Zoom）を、添付の一次実装の写し（commit 1f07223、2026-12-30取得）と照合し、矛盾はありませんでした。分母0の表示、英語ラベル、編集・削除ボタンがないこと、日本時間の日付も同様です。
- 非公開リポジトリは今回Webで再取得していません。写しでの確認です。
- 相対リンク先の英語記事は、今回公開ドメインで開いて内容を確認しました。
- デモ一覧のURLは今回取得でき、ページは日本語表示で返りました。英語のカード名「Online schools」は、添付の画面画像と実装の写しで確認しました。
- 提供画像7点はすべて開いて確認しました。

【実施していないこと】
- 認証後のCRM画面の実操作。
- 人による監修。
- 公開後の本番反映確認（別工程）。

Claude session: `93806b53-0009-4481-a062-ba3a2256134e`

### copy-1: Minor / J14

> The profile count does not match the sessions you believe a student has taken.

理由: 冒頭の profile count は、プロフィールの件数とも読める。何の回数かは次の段落まで明確にならない。サムネイルの見出しも同じく lesson を省いている。

修正案: The lesson count on a student's profile does not match the sessions you believe the student has taken.（サムネイルは任意で The profile lesson count にそろえる）

確認根拠: 原稿冒頭と、英語サムネイル profile-lesson-count-does-not-match-attendance-2026a.webp の実物。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J08

> The ordinary **Book next lesson** action saves a booking, but rescheduling also has a process that adds a cancelled-lesson record.

理由: has a process that adds は翻訳調。また、直前の操作はレコードを追加しないため、also の対応先が分かりにくい。

修正案: The ordinary **Book next lesson** action only saves a booking, but rescheduling adds a cancelled-lesson record as well as a new booking.

確認根拠: 添付の写し booking/route.ts は bey_bookings への追加のみ。lesson/reschedule/route.ts は予約と bey_lessons の休講行を追加する。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/app/api/school-app/lesson/reschedule/route.ts （非公開のため写しで確認）

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J08

> judge sessions used against the actual lessons and the agreement

理由: judge sessions used against は、何を判断するのかが英語として伝わりにくい。

修正案: work out how many sessions have been used from the lessons actually held and the agreement

確認根拠: 原稿の最終節。表現上の指摘で、外部確認は不要。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J13

> The count and history use the same records, so matching each other does not establish that either is complete.

理由: matching each other の主語がなく、文法上の対応が崩れている。

修正案: The count and history use the same records, so the fact that they match does not establish that either is complete.

確認根拠: 原稿の最終節。同じ取得データを使うことは、添付の写し render.ts の studentDetailFor と lessonProgress で確認した。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J19

> A manually entered lesson record is dated on the day it is entered in Japan time, which may differ from the day the lesson took place.

理由: 日付の注意は履歴と実施日を突き合わせるときに必要な情報だが、重複レコードの扱いを述べる段落の末尾にあり、見落としやすい。

修正案: この文を変えずに、「Compare it with Lessons & history」の第1段落にある Look at their dates and types の文の後、または最終節の照合手順の段落へ移す。

確認根拠: 添付の写し lesson/route.ts（lesson_date: jstYmd()）。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/app/api/school-app/lesson/route.ts （非公開のため写しで確認）

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 英語記事で、日本語の定型表現を対象とする項目。英語でも相当する婉曲な定型句の多用はない。
- J02 / 問題なし: 末尾はデモ一覧への具体的な案内で、定型の締めはない。
- J03 / 問題なし: 冒頭は件数が合わない状況から始まり、時代背景などの前置きはない。
- J04 / 問題なし: also・too などの追加表現は、連続して目立つほどではない。
- J05 / 問題なし: important などの強調表現の反復はない。
- J06 / 問題なし: 過剰な共感や丁寧表現はない。
- J07 / 問題なし: 誇張表現はない。
- J08 / 問題あり: 第1節の rescheduling also has a process that adds と、末尾の段落の judge sessions used against が不自然。J08のfinding（Minor）を参照。
- J09 / 問題なし: Do not などの注意表現は複数あるが、対象が異なり、文型も変化している。
- J10 / 該当なし: 日本語の語尾連続を対象とする項目。
- J11 / 問題なし: 長めの文はあるが、係り受けは追える。
- J12 / 問題なし: 一文の中の主張は関連する内容にまとまっている。
- J13 / 問題あり: 最終節の so matching each other に主語がない。J13のfinding（Minor）を参照。
- J14 / 問題あり: 冒頭の The profile count は、何を数えた値かが初出の時点で分かりにくい。J14のfinding（Minor）を参照。
- J15 / 問題なし: 大きな冗長表現はない。第1節の言い回しはJ08で扱った。
- J16 / 問題なし: 件数は出席確認ではないという説明が複数回出るが、文脈ごとの注意で、単なる反復ではない。
- J17 / 問題なし: 不自然な断片文や疑問形はない。
- J18 / 問題なし: 一文ごとの機械的な改行はなく、プレビューでも段落になっている。
- J19 / 問題あり: 記録の日付の注意が、重複レコードの段落の末尾に入っている。J19のfinding（Minor）を参照。
- J20 / 問題なし: 箇条書きは使われていない。
- J21 / 問題なし: 綴りや誤字の問題は見当たらない。3回目は実際の画面表示を示す意図的な日本語。
- J22 / 該当なし: 敬体・常体は日本語固有の項目。英語の文体は一貫している。
- J23 / 問題なし: lesson record、profile などの用語と cancelled の綴りは一貫している。
- J24 / 問題なし: 3 of 12、40 などの数字表記に不統一はない。
- J25 / 問題なし: Revenue CRM、Zoom、Japan、画面ラベルの大文字・小文字は、実装の写しと一致する。
- J26 / 問題なし: school edition の運用担当者に分かる語彙で、denominator も文脈で理解できる。
- J27 / 問題なし: 目立つ二重表現はない。
- J28 / 問題なし: 句読点、括弧、アポストロフィは一貫し、画面ラベルは太字で統一されている。
- P01 / 問題なし: タイトル、見出し、本文はいずれも、件数は記録件数であり出席回数ではないという内容で一致する。サムネイルの見出しは lesson を省いているが矛盾はなく、J14で触れた。
- P02 / 問題なし: 40件上限（detail/route.ts の limit(40)）、表示形式（lessonProgress と tr の実行結果）、追加経路（lesson、reschedule、cancel、zoom-carte）を写しで照合した。内部リンクは今回開き、デモURLは今回取得した。英語カード名は添付の画像と実装の写しで確認した。コードはWebで再取得していない。
- P03 / 問題なし: 仮置き文や未確認の断定はない。3 of 12 は例であると本文で明示されている。
- P04 / 問題なし: 第三者の引用や転載はない。写真は Recraft API で生成した業務イメージと記録され、製品画面や実在の社員とは表示していない。
- P05 / 問題なし: 製品仕様の解説で、根拠は front matter の sources に記録されている。手順の参照先は本文内のリンクで示されている。
- P06 / 問題なし: カバー、サムネイル、プレビュー2点、デモ一覧、比較画像2点を開いて確認した。件数確認の主題と矛盾せず、目立つ不自然な描写や文字切れはない。プレビュー本文は原稿と一致する。サムネイルの切り抜きでは手元の積み木が見えないが、支障はない。
- P07 / 問題なし: 本人の見解や意向として提示した主張はない。説明は実装の挙動と、担当者への確認の勧めにとどまる。
- P08 / 問題なし: 体験や実績の創作はなく、数値例は実在の生徒やデモの値ではないと明記されている。
- P09 / 問題なし: 各節の役割は、読み方、履歴との照合、分母と上限、照合手順に分かれている。注意の一部再掲は手順上必要な範囲。
- P10 / 問題なし: 著者表示は組織名の Revenue CRM Customer Support で、個人の執筆、体験、監修は表示していない。人による監修は未実施で、実施済みとは扱わない。

