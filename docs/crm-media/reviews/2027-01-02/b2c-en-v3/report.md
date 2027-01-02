# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20270102/src/content/crm-media/en/withdrawal-reasons-copied-from-each-student-profile.md
原稿SHA256: `e0d6c7fde49dcbcd8fa609f5dcd21319b8c3d5c6c5e83fa1c5e0b2b46e4a8dfd`
実行日時: 2027-01-02T02:30:51.306033+00:00

AI審査完了: False
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: 要修正

## 事実検証

総合判定は要修正です。未解決のMajorが1件あります。権限の説明にある「ordinary teacher permission settings」は、製品の役割体系と合っていません（講師は役割ではなくフラグで、内部の役割値 teacher は画面上「管理部／Office」です）。ほかに任意改善のMinorが1件（タイトル）あります。

確認できた内容は次のとおりです。CSVの列、書き出しの権限、ファイル名、日本語の見出しと状態値、退会日の自動記録と上書き、状態変更時の消去は、添付の実装原文と一致しました。添付原文には取得元URL・SHA256・2027-01-02の取得記録があります。

GitHubのURLは今回のWebFetchでは404（非公開とみられる）でした。実装の照合は添付の写しによるもので、Webでの再取得ではありません。デモ一覧のリンクは今回開けて、オンラインスクールの掲載を確認しました。取得結果は日本語表示で、英語の「Online schools」という表記は提供画像と翻訳原文で確認しています。

提供画像7点はすべてReadで確認しました。公開後の本番反映確認は別工程で、未実施です。

Claude session: `ba7833d5-03e4-4cbf-ab49-65a828557109`

### facts-1: Major / F09

> Changing the ordinary teacher permission settings does not open it.

理由: 製品には、利用者が変更する『teacher』の権限設定がない。役割はManager・Operations・Office（管理部）・Staff（一般）で、講師かどうかは役割ではなくLEADERSのフラグで決まる。内部の役割値teacherは画面では管理部（Office）にあたり、原稿は内部名を利用者向けの講師設定として書いているとみられる。読者は存在しない設定を探したり、制限が講師だけの話でOfficeの事務担当は設定次第で使えると誤解したりするおそれがある。

修正案: 次のように直す。「Office and Staff users cannot export, and changing the settings on the Permissions screen does not open it for them.」

確認根拠: 添付原文の写しで照合した（今回のWeb再取得はGitHubが404）。render.tsのroleLabel（teacher→管理部、viewer→一般、LEADERSは役割ではなくフラグ）、route.tsのguard(ADMIN)、html-en.tsの説明文（Staff／Office、Teachers (LEADERS) are a flag, not a role）。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/school-app/lib/render.ts

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / P01

> title: "Withdrawal reviews start with copying every student profile"

理由: 英語の平叙文のため、『退会の振り返りは全カルテの転記から始めるもの』という一般的な事実や手順に読める。本文の結論（CSVを一度書き出す）やサムネイルの『without copying profiles』とは向きが逆になる。課題を題名にする形式としては理解できるので、公開を妨げるものではない。

修正案: 任意で「Still copying every student profile before a withdrawal review?」のように、課題の提示だと分かる形にする。変える場合はpainやプレビュー表示との整合も確認する。

確認根拠: 本文の第2段落『Export it once』と、サムネイル画像の文言（Readで確認）との対比。公開URLは公開前のため、提供プレビューで確認した。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 該当なし: 本文に統計・割合・金額・件数の主張はない。ファイル名の DATE は日付の置き換え表記で、数値の主張ではない。
- F02 / 問題なし: 製品仕様は一次情報の実装原文（export.ts、route.ts、authz.ts、status/route.ts、render.ts、jst.ts、csv.ts）の写しで照合した。取得元URL・SHA256・取得日時の記録がある。GitHubは今回404で、Webでの再取得はしていない。
- F03 / 問題なし: Revenue CRM、Students、Export data、Export、Withdrawnは翻訳原文と一致する。Operations（owner）とManager（admin）はroleLabelと翻訳出力で一致する。『teacher permission settings』の不正確さはF09の指摘で扱う。
- F04 / 問題なし: 公開日2027-01-02はプレビューと一致する。退会日は記録操作時の日本の日付という説明は、jstYmdと状態変更APIに一致し、時系列の矛盾はない。
- F05 / 問題なし: 仕様の記述は、本日2027-01-02に取得されたcrm main 1f07223の原文の写しと一致する。料金や法制度の主張はない。今回Webでの再取得はしていない。
- F06 / 該当なし: 原典からの引用文はない。UIの見出し語（状態・退会・退会日・退会理由）はexport.tsと一致する。
- F07 / 問題なし: https://crm.consilegy.com/demos?edition=demo-school&lang=en を今回開き、オンラインスクールを含むデモ一覧を確認した。取得結果は日本語表示だった。英語表示の『Online schools』は提供画像demo-auth-state.jpgで確認した。
- F08 / 該当なし: 業界順位や導入数などの主張はない。
- F09 / 問題あり: 権限の段落にある『ordinary teacher permission settings』が、製品の役割体系と合わない（F09の指摘）。CSV列、全件出力、画面の絞り込みが反映されないこと、退会日・理由の上書きと消去は原文と一致する。
- F10 / 問題なし: 架空の事例・人物・調査・実績はない。冒頭は一般的な課題の提示で、実話や顧客の体験として書かれていない。
- F11 / 問題なし: 製品仕様の記述と、運用上の助言（欠損の別管理、推測で月を割り当てない、退会率の母数）は、命令形や条件付きの表現で区別できる。CSVが原因分類や改善効果を示さないことも明記している。
- F12 / 問題なし: 出典不明の断定はない。退会率や空欄の解釈は限定して述べている。アプリ内の完了表示がない点は、書き出し画面がdownload属性付きのリンクだけである原文と整合する。
- P01 / 問題あり: 見出しと本文の内容は整合する。ただし題名は平叙文で、転記が必須の工程であるかのように読める（P01の指摘、Minor）。
- P02 / 問題なし: ファイル名school_students_日付.csv（csvHeaders）、固有名詞、デモURL、公開日を照合した。役割体系の説明の問題はF09で扱う。
- P03 / 問題なし: 本文とプレビューに仮置きや未記入はない。DATEはファイル名の可変部分を示す表記である。
- P04 / 問題なし: 外部の文章の引用・転載はない。画像は提供資料上Recraft V4.1の生成イラスト写真で、実在の顧客や運用の証拠として使っていない。
- P05 / 問題なし: 自社製品の操作説明で、外部の統計や引用に依存しない。根拠の実装ファイルはfrontmatterのsourcesに記録され、本文にはデモへの導線がある。
- P06 / 問題なし: カバー、サムネイル、全体プレビュー、表示切り抜き、比較シートをReadで確認した。付箋を整理する人物は理由の整理という主題に合う。顔と文字は切れておらず、目立つ不自然な描写はない。本文内の実画面はREADMEの例外扱いで、画面を確認済みとはしていない。
- P07 / 問題なし: 著者は組織名義（Revenue CRM Customer Support）で、本人の見解や監修を装う記述はない。助言は製品仕様の範囲にとどまる。
- P08 / 問題なし: 事実・体験・実績の創作はない。CSVをダウンロードして確認したという記述もない。
- P09 / 問題なし: 末尾の段落は欠損と不明日付の扱いを行動手順としてまとめ直したもので、過度な重複はない。
- P10 / 問題なし: 組織名義の製品解説として、表示と実際の関与は矛盾しない。本人確認済み・本人監修済みという表示はなく、本人の確認は行われていない。

Claude明示判定: 要修正

## 編集レビュー

判定は要修正です。未解決のMajorが1件（C08）あります。権限制限の説明にある「ordinary teacher permission settings」は、内部の役割コード teacher を画面上の意味と取り違えた表現です。実際の表示は管理部（Office）で、講師は役割ではなくフラグ（LEADERS）です。ほかにMinorが4件（S01、C03、R08、R11）あり、いずれも単独では公開を妨げません。

確認の区別は次のとおりです。
- **製品仕様**: 添付の原文写し（main 1f07223、取得記録 2027-01-02T02:25〜02:30Z）と照合しました。GitHubは今回再取得していません。CSVの列、ファイル名、権限、退会日の自動記録と上書き、他の状態に変えたときの消去は本文と一致します。
- **デモ一覧のリンク**: 今回WebFetchで到達し、スクール版の選択肢があることを確認しました。取得結果は日本語表示でした。英語の「Online schools」表記は提供スクリーンショットで確認しています。
- **画像とプレビュー**: 提供画像をすべて開きました。カバーとサムネイルに目立つ描写の破綻や文字の欠けはなく、プレビュー本文は原稿と一致します。altは資料に含まれず未確認です。画像は実在の利用者や操作の証拠ではなくイメージとして扱っています。
- **公開後の本番反映**: 公開前のため別工程です。

本人監修や人間レビュー済みという表示はありません。CSVのダウンロードなど実機操作の完了を主張する記述もありません。

Claude session: `b037f129-7a1e-4af7-806e-6723765c85a1`

### editorial-1: Major / C08

> This export is restricted by role. Changing the ordinary teacher permission settings does not open it.

理由: 製品に「teacher」という利用者向けの役割の権限設定はありません。コード上の役割値 teacher の画面表示は管理部（英語UIでは Office）で、viewer は一般（Staff）です。講師（LEADERS）は役割ではなくフラグです。このままでは読者が講師向けの設定を探したり、Office や Staff の権限を変えれば開けるのかを判断できなかったりします。

修正案: 「This export is limited to the Operations and Manager roles. Changing Permissions for the Office or Staff roles does not open it.」に直す。

確認根拠: 添付原文 render.ts roleLabel（admin→マネージャー、owner→運営、viewer→一般、それ以外→管理部）。authz.ts の ADMIN=["owner","admin"] と export/route.ts の guard(ADMIN)。html-en.ts の説明文（Office / Staff、"Teachers (LEADERS) are a flag, not a role"）。関連記事 en/school-data-locked-inside-the-app も Office and Staff と記載。いずれも添付写しで照合（取得記録 2027-01-02、GitHubは今回再取得していない）。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / S01

> Withdrawal reviews start with copying every student profile

理由: 英語では、課題の訴えではなく「退会の振り返りは全カルテの転記から始める」という一般的な手順や事実に読めます。検索結果やタブなど題名だけの場面では、本文の趣旨と逆に受け取られるおそれがあります。本文とサムネイルで誤解は解けるため、改善任意とします。

修正案: 例：「Review withdrawal reasons without copying every student profile」。pain 欄の扱いは媒体の規則に合わせる。

確認根拠: 本文第2段落の「Export it once」と、提供サムネイルの「Withdrawal reasons, without copying profiles」との比較。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / C03

> To examine past changes, including students who returned, compare with records retained at the time or other original records.

理由: 状態変更は監査ログにも生徒名と変更後の状態が残るため、過去を確かめる具体的な手がかりになります。ただし理由は記録されず、画面に出るのは最新40件です。この情報がないと、読者は製品内の手がかりを見落とす可能性があります。

修正案: 次の文を追加する。「The in-app Audit log also records status changes with the student's name and new status, but not the withdrawal reason, and the screen shows only the latest 40 entries.」

確認根拠: 添付原文 status/route.ts の logAudit（action「ステータス変更」、target_name は生徒名、detail は状態名）。i18n-data.ts の監査ログ説明「最新40件」。添付写しで照合。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R08

> Do not treat this snapshot as a historical withdrawal rate

理由: snapshot はデータであり、rate（率）として扱うという対応が英語として不自然です。見出しだけでは「この時点のデータから過去の退会率を出さない」という要点がやや伝わりにくくなります。

修正案: 「Do not use this snapshot to calculate a past withdrawal rate」に直す。

確認根拠: 同じ章の「A rate also needs a defined population for the period.」との照合。提供プレビューで見出し表示を確認。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R11

> Select **Online schools** from the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo-school&lang=en).

理由: 結びの段落から唐突にデモの指示に移り、デモで何を確かめられるのかが分かりません。

修正案: 「To see where the Students export is, select **Online schools** from the [Revenue CRM demo list](…) and open More → Export data.」のように目的を添える。共有デモでダウンロードを控えてもらう方針なら、関連記事と同じ注意を加える。

確認根拠: リンクは今回WebFetchで到達を確認（スクール版の選択肢あり、取得結果は日本語表示）。英語表記は提供の demo-auth-state.jpg で確認。関連記事 en/term-end-lesson-records-copied-profile-by-profile の結びと比較。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題あり: 題名が「振り返りは全カルテの転記から始まる」という手順の断定に読め、CSVで転記を避ける本文の趣旨が題名だけでは伝わらない。S01のMinor指摘を参照。
- S02 / 問題なし: 第1段落で課題を示し、第2段落で生徒CSVに状態・退会日・退会理由が含まれることと、現時点の記録であるという限界を答えている。
- S03 / 問題なし: どの書き出しを使うか、権限、絞り込み、注意点の順で、読者が必要な情報を先に示している。
- S04 / 問題なし: 書き出し、絞り込み、欠損の扱い、解釈の限界の順に論理的につながる。
- S05 / 問題なし: 4章の役割が分かれている。関連記事（全データの書き出し、レッスン記録の書き出し）とも、退会理由の振り返りという焦点が異なる。
- S06 / 問題なし: 誤操作や誤読の危険が大きい絞り込みと日付の章に分量を割いており、長さは不自然に均等ではない。
- S07 / 問題なし: 各章は内容に応じて手順、注意、解釈と形が異なる。
- S08 / 問題なし: 「空欄は退会していない証拠ではない」は、status/route.ts が退会以外への変更で日付と理由を null にする処理と整合する。母数の指摘にも飛躍はない。
- S09 / 問題なし: CSV出力は原因の分類や継続率改善の実証にならないと明記し、因果を主張していない。
- S10 / 問題なし: 導入は2段落で要点に入り、水増しの一般論はない。
- S11 / 問題なし: 個人情報の絞り込みや母数の説明は、会議資料を作るという目的に直接関係する。
- S12 / 問題なし: 末尾の段落は一部を繰り返すが、1期間から始めて要約を会議に持参するという次の行動にまとめている。
- C01 / 問題なし: 「other fields」「other statuses」は直前に具体例があり、曖昧語の過用はない。
- C02 / 問題なし: ファイル名、列名（状態・退会日・退会理由）、状態値（退会）、メニュー経路を具体的に示し、export.ts と一致する。数字の創作はない。
- C03 / 問題あり: 過去の状態変更を確かめる手段として、製品が状態変更を監査ログに残すことに触れていない。C03のMinor指摘を参照。
- C04 / 問題なし: 実装の挙動から、上書き、消去、母数という読み違いの点を導いた分析がある。個人の体験は装っていない。
- C05 / 問題なし: 再選択で日付と理由が置き換わる、退会以外への変更で消えるという、判断に直結する固有の情報がある。
- C06 / 問題なし: 似た表現でも予定、コース内容、別の事情を指し得るという例は、原文を読んでから分類する理由の理解に役立つ。
- C07 / 該当なし: 架空の事例や顧客の話を本文で使っていない。
- C08 / 問題あり: 権限の適用条件で、存在しない役割を想起させる「teacher permission settings」を使っている。C08のMajor指摘を参照。
- C09 / 問題なし: スクール運営者向けに、表計算での絞り込みや母数の考え方を過不足なく説明している。
- C10 / 問題なし: 日付がずれる理由（記録した日が自動で入る）と、空欄が証拠にならない理由（状態変更で消える）を説明している。
- C11 / 問題なし: 状態で行を選び、退会日で期間を絞る手順と、欠損や不明日を分ける判断基準がある。jstYmd と studentsCsv の原文と整合する。
- R01 / 問題なし: スクール版の利用者で、期末の退会振り返りを準備する人が対象だと冒頭から分かる。
- R02 / 問題なし: 一人ずつ写さずに退会理由を集める方法と、その限界に答えている。
- R03 / 問題なし: 第2段落で、1回の書き出しで必要な3項目が得られることが分かる。サムネイルも趣旨を示している。題名の問題はS01で扱う。
- R04 / 問題なし: プレビュー上も短い段落で構成され、離脱を招く冗長さはない。
- R05 / 問題なし: メニュー経路、対象の役割、日本語の見出し、日付の性質が説明されている。役割説明の誤りはC08で扱う。
- R06 / 問題なし: 状態、退会日、退会理由に英訳を添えている。snapshot の意味も直後で説明している。
- R07 / 問題なし: 生徒の書き出しと請求・レッスンの書き出しの比較、画面の絞り込みとCSVの違いが理解を助ける。
- R08 / 問題あり: 第4見出しが「スナップショットを過去の退会率として扱う」という不自然な対応になっている。R08のMinor指摘を参照。
- R09 / 問題なし: 書き出し先、絞り込み、欠損、退会率の順に見出しで探せる。プレビューで確認した。
- R10 / 問題なし: 1期間を選び、理由を読み、欠損と不明日を分け、個人情報を除いた要約を会議に持参すると明示している。
- R11 / 問題あり: デモへの導線は到達できるが、デモで何を確かめるのかが書かれていない。R11のMinor指摘を参照。

