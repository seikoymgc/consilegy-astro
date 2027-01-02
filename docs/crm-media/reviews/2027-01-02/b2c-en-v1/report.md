# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20270102/src/content/crm-media/en/withdrawal-reasons-copied-from-each-student-profile.md
原稿SHA256: `ae73c8abbf9d712fab5b7d087d307f51aae2b7e05e835dd0c7aa61c5cac13bf1`
実行日時: 2027-01-02T02:26:43.988365+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: 要修正

## 事実検証

事実検証の結果は「要修正」です。未解決のMajorが1件あります（F09）。

**指摘の要点:** 原稿は「退会日」で期間を絞るよう案内しています。しかし添付の実装では、カルテから退会にした場合、退会日は利用者が指定するものではなく、操作した日（日本時間）が自動で入ります。実際の退会日とずれることがあり、「退会」を押し直すと日付と理由が上書きされます。この説明がないため、読者が対象期間を誤る恐れがあります。

**照合できたこと:**
- CSVの列と状態の値、ファイル名、権限（owner/adminのみ）、画面の絞り込みが反映されないこと、退会以外への変更で日付と理由が消えることは、添付の原文（commit 1f07223、2027-01-02取得）と一致します。
- GitHubは今回404で、原文をWebから再取得してはいません。添付の写しでの照合です。
- デモ一覧のリンクは今回開け、オンラインスクールの選択肢があります。
- 役割名「Operations／Manager」は、対応させるコード（render.tsの該当部分）が添付にありません。添付のtr()出力、export.tsのコメント、今回開いた自社の公開記事（school-data-locked-inside-the-app、英語版）で照合しました。

**画像:** カバー、サムネイル、プレビュー、比較画像を目視し、本文との不一致や文字切れは見当たりません。alt文は提出されていないため、確認していません。本番反映の確認は公開後の別工程です。

**任意の改善（指摘には数えません）:** モバイルでは「More → Export data」と経路を書くと迷いにくくなります。

Claude session: `908dc838-835d-47d1-ba37-172a6196d1bb`

### facts-1: Major / F09

> Open a working copy in a spreadsheet, select rows whose **状態** (Status) is **退会** (Withdrawn), then narrow **退会日** (Withdrawal date) to the period being reviewed.

理由: カルテで「退会」を選ぶと、入力を求められるのは理由だけで、退会日には操作した日（日本時間）が自動で入る。記録が後日になれば、実際の退会日と違う期間に分類される。すでに退会の生徒でもう一度「退会」を選ぶと、日付はその日に、理由は今回の入力（空欄なら空）に置き換わる。原稿にはこの説明がなく、読者は退会日を実際に辞めた日と受け取り、振り返りの対象を誤る恐れがある。

修正案: 引用文の直後に次を加える。"When Withdrawn is selected on the student profile, 退会日 is filled automatically with that day’s date in Japan, so it can differ from the day the student actually left. Selecting Withdrawn again replaces both the date and the reason. Check against your original records where the timing matters."

確認根拠: 添付原文 src/app/api/school-app/student/status/route.ts 21〜23行（withdrawn_at = jstYmd()、withdrawal_reasonを上書き）。MockShell.tsx 1104〜1118行（理由のpromptのみで日付入力はなく、選択中の状態の再送信も止めていない）。render.ts 849行（退会のチップは退会済みでも押せる要素）。取得元は https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/app/api/school-app/student/status/route.ts （2027-01-02取得の写しで照合。今回のWebからの再取得はしていない）。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 該当なし: 本文に統計・割合・金額・件数の主張はない。
- F02 / 問題なし: 仕様の主張は添付の実装原文（export.ts、route.ts、authz.ts、student/status/route.ts、csv.ts、render.ts、MockShell.tsx。取得元URL・SHA・取得日時あり）と照合した。GitHubは今回404で再取得していない。
- F03 / 問題なし: Revenue CRM、Export data／Export、Students、状態・退会日・退会理由は原文と一致する。Operations／Managerは添付のtr()出力、export.tsのコメント（owner/adminのみ）、今回開いた公開記事で照合した。役割の表示対応コードそのものは添付にない。
- F04 / 問題なし: 公開日2027-01-02はプレビュー表示と一致し、時系列の矛盾はない。退会日の意味の説明不足はF09で指摘した。
- F05 / 問題なし: 2027-01-02取得のmain（1f07223）の原文に基づき、執筆時点の仕様と一致する。料金や法制度の主張はない。今回のWeb再取得ではない。
- F06 / 該当なし: 原典からの引用文はない。
- F07 / 問題なし: 本文の唯一のリンクであるデモ一覧を今回開き、オンラインスクールの選択肢を確認した。英語表示の「Online schools」は提供されたデモ画面で確認した。
- F08 / 該当なし: No.1や導入実績などの主張はない。
- F09 / 問題あり: 退会日が操作日で自動記録され、再選択で上書きされる点が欠けたまま、退会日で期間を絞るよう案内している。F09のfindingを参照。その他の仕様説明（書き出し対象、権限、見出しの言語、退会以外への変更で消去）は原文と一致する。
- F10 / 問題なし: 架空の人物・事例・調査・実績はない。冒頭は一般的な課題の描写にとどまる。
- F11 / 問題なし: 仕様の説明と、欠損の扱いや会議資料に関する助言は、命令形や条件の書き方で区別できる。
- F12 / 問題なし: 原因の自動分類や定着率の改善は否定的に限定しており、出典のない効果の断定はない。
- P01 / 問題なし: タイトル、見出し4本、本文は、プロフィールを写さず学生CSVで退会理由を確認するという内容で一貫している。
- P02 / 問題なし: 日付、固有名詞、ファイル名school_students_DATE.csv、URLを照合した。役割名の照合根拠の範囲はF03に記録した。内容の不足はF09で扱う。
- P03 / 問題なし: 仮置き文はない。ファイル名の「DATE」は日付部分を示す表記である。
- P04 / 問題なし: 第三者の文章の引用・転載はない。写真は提出資料上Recraft製のイラスト素材で、実在の社員や顧客の証拠としては扱っていない。
- P05 / 問題なし: 自社製品の操作説明で、著者表示と「画面と製品の挙動に基づく」という注記がプレビューにある。外部の統計や引用はなく、参考文献は必須ではない。
- P06 / 問題なし: カバー（付箋を整理する女性）、サムネイルの文言、プレビュー2枚、比較画像、デモ認証画面をReadで確認した。本文との矛盾、目立つ描写の破綻、文字切れはない。alt文は未提出で、評価していない。
- P07 / 問題なし: 本人の見解を装う主張はない。助言は組織名義の編集内容として書かれている。
- P08 / 問題なし: 体験談や実績の記述はなく、CSVをダウンロードして確認したとも書いていない。
- P09 / 問題なし: スナップショットで履歴ではないという点は冒頭と最終章で触れるが、後者は消去の挙動と分母の話を加えている。末尾は行動の提示である。
- P10 / 問題なし: 著者はRevenue CRM Customer Supportの組織名義で、本人監修や人間レビュー済みの表示はない。

Claude明示判定: 要修正

## 編集レビュー

判定は要修正です。Majorが1件、Minorが3件、要確認がC11の1件あります。

**Major**: 記事は「退会日」で対象期間を絞る手順を示していますが、この日付がプロフィールで「退会」を選んだ日（日本時間）として自動記録されることを説明していません。退会を再選択すると日付と理由が上書きされることも書かれていません。実装原文（status/route.ts、MockShell.tsx）で確認しました。

**要確認（C11）**: 書き出し権限が owner/admin に限られることは実装原文で確認できました。ただし owner/admin が画面上の「Operations／Manager」に当たる対応表は、添付原文にありません。確認できたのは、コードのコメント（owner/admin＝マネージャー）、tr()出力の訳語、自社の公開済み関連記事との整合までです。Web検索でも裏づけは見つかりませんでした。再提出時は役割ラベル定義の原文を添付してください。

**確認できたこと**
- 添付原文との照合: CSVの列と日本語の見出し・状態値、ファイル名、ADMIN限定、画面の絞り込みが書き出しに反映されないこと、退会以外への変更で退会日と理由が消えること。GitHubは今回再取得していません。
- 今回Webで取得: デモ一覧に「Online schools」があること、関連する公開記事の役割の記述。
- 画像: 提供された7点を開きました。カバーとサムネイルに、文字切れや目立つ不自然な描写はありません。付箋を扱うイメージ写真として本文と矛盾しません。

公開後の本番反映は、この審査の対象外です。

参照URL
- https://crm.consilegy.com/demos?edition=demo-school&lang=en
- https://consilegy.com/en/crm/media/b2c/school-data-locked-inside-the-app/

Claude session: `eba03c5a-6b95-4b73-b37a-d3f866e6bd82`

### editorial-1: Major / C08

> Open a working copy in a spreadsheet, select rows whose **状態** (Status) is **退会** (Withdrawn), then narrow **退会日** (Withdrawal date) to the period being reviewed.

理由: 退会日は、生徒が実際に辞めた日や申し出た日を入力する欄ではありません。プロフィールで『退会』を選んだ日（日本時間）が自動で入ります。登録が遅れた生徒は別の学期に集計され得ます。また、退会を再選択すると日付がその日に上書きされ、理由も入力内容（空欄なら消去）に置き換わります。読者が欠けた理由を補うために再選択すると、元の日付を失います。R05にも該当します。

修正案: この段落の後に次の趣旨を追加する: "退会日 is set automatically to the date (Japan time) on which Withdrawn was selected in the profile, which may differ from the day the student actually left. Check records near the start or end of the period against your original records. Do not select Withdrawn again just to add a missing reason: doing so replaces the date with today's."

確認根拠: 添付原文 src/app/api/school-app/student/status/route.ts 21–27行（patch.withdrawn_at = jstYmd()、withdrawal_reasonの上書き）、MockShell.tsx 1104–1117行（statusの押下ごとに理由を尋ねてPOSTする）。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/app/api/school-app/student/status/route.ts（添付の写しで照合し、今回は再取得していない）

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / S01

> Withdrawal reviews start with copying every student profile

理由: 課題を表すタイトルのつもりでも、英語では『退会レビューは全プロフィールの転記から始めるもの』という事実や手順の記述に読めます。本文は転記を不要にする内容で、サムネイルの『without copying profiles』とも向きが逆です。

修正案: 例: "Review withdrawal reasons without copying every student profile"。課題型を保つなら "Your withdrawal review is stuck on copying student profiles"。

確認根拠: 本文第2段落とプレビュー画像（preview-b2c-en.jpg）のタイトル・サムネイルを照合。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / R06

> It is not an append-only log of status changes.

理由: append-only logは技術用語で、スクール運営者には通じにくい表現です。

修正案: "It does not keep a separate entry for each status change."

確認根拠: 本文の対象読者（スクール版利用者）に照らした編集判断。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R11

> Select **Online schools** from the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo-school&lang=en).

理由: デモで何を確認するのかが示されていません。既存の関連記事は、共有デモでは書き出し画面を見るだけにするよう案内しています。本記事の手順を読んだ直後の読者は、デモでダウンロードを試す可能性があります。

修正案: 末尾に目的を添える。例: "to see where Export data is. On the shared demo, view the options without downloading files."

確認根拠: https://crm.consilegy.com/demos?edition=demo-school&lang=en（今回取得し、Online schoolsの存在を確認）。添付の関連記事 en/term-end-lesson-records-copied-profile-by-profile の末尾。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題あり: タイトルが『レビューは全プロフィールの転記から始まる』と読め、本文の解決策とずれる（S01のMinor指摘）。
- S02 / 問題なし: 第2段落で、生徒CSVに状態・退会日・理由があることと、現時点の記録であることを示している。
- S03 / 問題なし: 書き出し、絞り込み、欠損の扱い、限界の順で、知りたい情報が先に来る。
- S04 / 問題なし: 4つの見出しは作業順に並び、最後に解釈の限界を置いている。
- S05 / 問題なし: 各章の役割は分かれている。snapshotは冒頭で要約し、最終章で具体化しており、重複は許容範囲。
- S06 / 問題なし: 絞り込みと限界の章に十分な分量があり、不自然な均等化はない。
- S07 / 問題なし: 章ごとに構成が異なる。
- S08 / 問題なし: 空欄の理由が『一度も退会していない』証明にならないことは、status/route.tsの消去処理が根拠になる。率の母数についての説明にも飛躍はない。退会日の意味の欠落はC08で扱う。
- S09 / 問題なし: CSVは原因の分類も継続率改善の立証もしないと明記し、因果を主張していない。
- S10 / 問題なし: 導入は2段落で課題と答えに入り、一般論の水増しはない。
- S11 / 問題なし: 個人情報の絞り込みと退会率の注意は、会議資料を作る目的に直接関係する。
- S12 / 問題なし: 末尾は『1期間から始め、要約を会議に持つ』という行動の指示で、単なる繰り返しではない。
- C01 / 問題なし: 結論を曖昧にする語の多用はない。
- C02 / 問題なし: 列名、状態値、ファイル名など固有の情報があり、数字の創作はない。
- C03 / 問題なし: 現時点の記録と履歴の違い、母数の定義という実務上の示唆がある。
- C04 / 問題なし: 状態変更で理由が消える実装と、退会分析の限界を結びつけた分析がある。本人の体験や見解の創作はない。
- C05 / 問題なし: 日本語のままの見出し、画面の絞り込みが反映されないこと、理由の消去など、製品固有の判断材料がある。export.ts、route.ts、status/route.tsで確認した。
- C06 / 問題なし: 似た表現でも事情が異なり得るという例は、原文を読む理由の理解に役立つ。
- C07 / 該当なし: 架空の事例や実話としての物語は本文にない。
- C08 / 問題あり: 退会日の自動記録と上書きという、期間集計の重要な制約が抜けている（C08のMajor指摘）。
- C09 / 問題なし: スクール運営者向けの深さとして適切。用語1点はR06で指摘する。
- C10 / 問題なし: 空欄を分ける理由や、率として扱わない理由を説明している。
- C11 / 要確認: 手順は具体的だが、実行者を示す『Operations or Manager』と実装のowner/adminの対応表が添付原文にない。確認できたのはexport.tsのコメント、tr()出力、公開済み関連記事との整合まで。期間の絞り込みの不足はC08の指摘を参照。
- R01 / 問題なし: 学期末の退会振り返りを準備するスクール版利用者が対象と分かる。日本語の見出しと値を英語利用者向けに説明している。
- R02 / 問題なし: 一人ずつ転記する課題に、生徒CSVの一括書き出しで答えている。
- R03 / 問題なし: 冒頭2段落で価値と限界が伝わる。
- R04 / 問題なし: 短く、離脱を招く冗長さはない。
- R05 / 問題あり: 退会日が何の日付かの説明がない（C08の指摘を参照）。
- R06 / 問題あり: append-only logが説明なしで使われている（R06のMinor指摘）。
- R07 / 問題なし: 現時点のCSVと過去の記録、在籍者を含む全行と退会行の対比が理解を助ける。
- R08 / 問題なし: H2の4つで、選択、絞り込み、欠損の分離、率にしないという要点が分かる。タイトルの問題はS01で扱う。
- R09 / 問題なし: 作業ごとの見出しと列名の太字で探しやすい。プレビュー画像でも確認した。
- R10 / 問題なし: 末尾で、1期間を選び、欠損を分け、個人情報を除いた要約を持つ行動が示されている。
- R11 / 問題あり: デモへの導線は開けてOnline schoolsもあるが、そこで何を確認するかがない（R11のMinor指摘）。

Claude明示判定: 要修正

## 校正・推敲

未解決のMajorが2件あり、公開不可の判定です（Criticalはなし）。
(1) 「退会日」はプロフィールで「退会」を選んだ日（日本時間）が自動で入る値です。この説明がないまま期間で絞り込む手順を示しているため、読者が集計期間を誤るおそれがあります。
(2) 「teacher permission settings」は製品の役割体系と合いません。

Minorは4件です。

これとは別に、P06は画像のalt文字列が提供されていないため要確認です。alt文字列かビルドHTMLの該当部分を添えて再提出してください。

CSV列、値の日本語表記、ADMIN限定の権限、ファイル名、退会以外への状態変更で日付と理由が消える挙動は、添付の実装原文の写しと照合して一致しました。GitHubの再取得はしていません。CSVの実ダウンロードも実施されていません。

デモ一覧のリンクは今回WebFetchで開け、オンラインスクールの項目がありました。取得結果は日本語表示で、英語表示は提供スクリーンショットで確認しました。本番反映の確認は公開後の別工程です。

Claude session: `a9c9f95d-703c-4f35-90f9-698409092d5f`

### copy-1: Major / P02

> then narrow **退会日** (Withdrawal date) to the period being reviewed.

理由: プロフィールで「退会」を選ぶと、退会日には操作した当日（日本時間）が自動で入ります。実際に辞めた日とは限らず、期末にまとめて登録した場合は別の期間に入ります。退会済みの生徒で「退会」をもう一度選んで確定すると、日付はその日に上書きされ、理由も入力内容（空欄なら空）に置き換わります。本文は空欄の日付にしか注意していないため、期間別の振り返りを誤るおそれがあります。

修正案: この段落の後に次を追加する: "When set from the student profile, 退会日 is the date (Japan time) on which Withdrawn was selected, which may differ from the day the student actually left. Selecting Withdrawn again replaces the date and reason. Check dates near the period boundaries, or entries recorded late, against your original records."

確認根拠: 添付の実装原文の写し（取得2027-01-02、main 1f07223）で照合。student/status/route.ts 21〜23行は patch.withdrawn_at = jstYmd() と理由の上書き。MockShell.tsx 1104〜1117行は、選択中の状態かどうかに関係なくPOSTする。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/app/api/school-app/student/status/route.ts （今回Webでは再取得していない）

対応状況: 未対応（原稿は変更していない）

### copy-2: Major / J23

> Changing the ordinary teacher permission settings does not open it.

理由: 製品の権限設定は役割（英語表示ではOfficeとStaffなど）ごとです。講師（LEADERS）は役割ではなくフラグなので、"teacher permission settings" という設定は特定できません。講師を兼ねるManagerなどは書き出せるため、読者が誰に使えないのかを誤解します。

修正案: "Office and Staff accounts cannot use this export, and changing their settings in Permissions does not open it."

確認根拠: 添付のhtml-en.ts 302〜313行（"Teachers (LEADERS) are a flag, not a role"、Office/Staff）、export/[dataset]/route.ts 36行の guard(ADMIN)、authz.ts 132行。いずれも原文の写しで照合。既存の英語記事 school-data-locked-inside-the-app もOffice/Staffと表記している。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / P01

> title: "Withdrawal reviews start with copying every student profile"

理由: 課題を示す型のタイトルですが、英語では「退会レビューは全プロフィールの転記から始まるもの」という事実や推奨にも読めます。サムネイルの "without copying profiles" と本文の趣旨とも向きが逆です。

修正案: "Review withdrawal reasons without copying every student profile"。pain欄の扱いは媒体の規則に合わせる。

確認根拠: 原稿の本文と、提供されたサムネイル・プレビュー画像の比較。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J08

> Withdrawal reason is stored free text.

理由: "stored free text" は名詞の連なりとして不自然で、as が抜けたように読めます。

修正案: "The withdrawal reason is stored as free text."

確認根拠: 英語表現の校正。事実はroute.ts 23行（入力文字列をtrimして保存）と一致。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J08

> Do not treat this snapshot as a historical withdrawal rate

理由: スナップショット（ファイル）を「率」として扱う、という対応になっていて不自然です。

修正案: "Do not use this snapshot to calculate a historical withdrawal rate"

確認根拠: 英語表現の校正。見出しと直後の本文の対応を確認。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J26

> It is not an append-only log of status changes.

理由: "append-only log" は開発者向けの用語で、教室運営の読者には伝わりにくい表現です。

修正案: "It does not keep a running history of status changes."

確認根拠: 対象読者（スクール運営者）に照らした用語の確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語の定型語尾に関する項目で、本文は英語です。
- J02 / 問題なし: 末尾は具体的な次の行動とデモ案内で、英語の定型の締めはありません。
- J03 / 問題なし: 冒頭は期末レビューの課題から始まり、時流を述べる前置きはありません。
- J04 / 問題なし: also は個人情報の段落などに限られ、追加の接続語は連続していません。
- J05 / 問題なし: important などの強調語の反復はありません。
- J06 / 問題なし: 過剰な丁寧表現や共感表現はありません。
- J07 / 問題なし: 誇張はありません。分類や定着率改善は自動ではないと限定しています。
- J08 / 問題あり: stored free text と見出しの snapshot as a rate が不自然です（J08のfinding 2件）。
- J09 / 問題なし: keep や Do not は手順上の使用で、単調な反復とまではいえません。
- J10 / 該当なし: 日本語の語尾に関する項目で、本文は英語です。
- J11 / 問題なし: 英文の長さは適切で、読みにくい長文はありません。
- J12 / 問題なし: 各文の主張は追える範囲にまとまっています。
- J13 / 問題なし: 主語と動詞の対応に誤りはありません。
- J14 / 問題なし: open it は直前の export、It is a snapshot は CSV を指すと読めます。
- J15 / 問題なし: 目立つ冗長表現はありません。
- J16 / 問題なし: snapshot の説明は導入と末尾の章にありますが、後者は履歴と率の制約に展開しています。
- J17 / 問題なし: 断片文や疑問形の多用はありません。
- J18 / 問題なし: プレビューで、機械的な一文改行はないことを確認しました。
- J19 / 問題なし: 段落は操作、絞り込み、欠損、制約ごとに分かれています。
- J20 / 問題なし: 箇条書きはありません。
- J21 / 問題なし: 綴りの誤りは見当たりません。
- J22 / 該当なし: 敬体と常体は日本語固有の項目です。
- J23 / 問題あり: Operations と Manager の役割名の後に、製品の役割にない teacher を権限設定の呼称に使っています（J23のfinding）。
- J24 / 問題なし: 数値はほぼなく、DATE の表記はファイル名の置き換え部分として読めます。
- J25 / 問題なし: Revenue CRM、Export data、Students の大文字小文字は、添付の訳出力と一致します。
- J26 / 問題あり: append-only log は教室運営者には専門的です（J26のfinding）。
- J27 / 問題なし: 二重表現はありません。
- J28 / 問題なし: 句読点と太字の使い方は統一されています。日本語の列名には英語を併記しています。
- P01 / 問題あり: タイトルが、全件転記がレビューの必須の出発点であるように読め、本文の解決策とずれます（P01のfinding）。
- P02 / 問題あり: 列名、ファイル名、権限、URLは照合できましたが、退会日の意味の説明が欠けています（P02のfinding）。
- P03 / 問題なし: 仮置きの文章はありません。DATE はファイル名の可変部分です。
- P04 / 問題なし: 外部の引用や転載はありません。画像は提出資料でRecraft生成のイメージとされています。
- P05 / 問題なし: 製品の挙動を説明する記事で、外部の統計や制度への依拠はありません。根拠は添付の実装原文で照合しました。
- P06 / 要確認: カバー、サムネイル、プレビュー、比較画像は確認しました。付箋を扱う人物は振り返りの主題と矛盾せず、顔や文字の欠けもありません。手指に明らかな破綻もありません。ただしalt文字列が提供されておらず、画像との一致は未確認です。
- P07 / 問題なし: 著者は組織名義で、本人の見解や監修を示す表示はありません。
- P08 / 問題なし: 架空の事例、顧客、体験、実績、数値はありません。
- P09 / 問題なし: 末尾は手順の要約を会議準備の行動にまとめたもので、過度な重複はありません。関連する書き出し記事とは目的が異なります。
- P10 / 問題なし: Revenue CRM Customer Support名義の実務解説として一貫しています。本人確認済みとは表示していません。

