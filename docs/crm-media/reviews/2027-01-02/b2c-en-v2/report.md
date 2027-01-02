# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20270102/src/content/crm-media/en/withdrawal-reasons-copied-from-each-student-profile.md
原稿SHA256: `e0d6c7fde49dcbcd8fa609f5dcd21319b8c3d5c6c5e83fa1c5e0b2b46e4a8dfd`
実行日時: 2027-01-02T02:30:05.354995+00:00

AI審査完了: False
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

総合判定はOKです。Critical・Majorと要確認項目はありません。

**照合できたこと**
- 次の仕様は、添付された実装原文（CRM main 1f07223、2027-01-02取得、取得元URL・SHA256の記録あり）と一致します。
  - 生徒CSVの列
  - 書き出しの権限と導線
  - ファイル名
  - 全生徒が出力されること
  - 退会日の自動入力と上書き
  - 退会以外の状態に変えたときの日付・理由の消去
- デモ一覧のURLは今回開けました。

**確認の範囲**
- GitHub原文の今回のWeb再取得は404（非公開とみられる）で、できていません。実装の照合は添付の原文の写しによるものです。
- CSVの実ダウンロードや状態変更などの実機操作はしていません。
- altは提出物に含まれず、未確認です。
- 公開後の本番反映確認は別工程です。
- 人による監修・本人監修は確認していません。記事もそうした表示はしていません。

**残るMinor（1件）**
CSV見出しが日本語のままという説明は、学校が改名したヒアリング項目の見出しには当てはまりません。本文が案内する「状態」「退会日」「退会理由」は固定の日本語見出しで、操作を誤らせないため、公開を妨げないと判断しました。

Claude session: `20bc9a1e-c05b-4b29-81c0-a654cbf92876`

### facts-1: Minor / F09

> CSV headers and status values remain Japanese even when the application is in English.

理由: 生徒CSVのヒアリング5項目の見出しは、学校が項目名を変更している場合はその名前になる。英語で改名していれば見出しは英語になるため、全見出しが日本語とは限らない。本文が案内する状態・退会日・退会理由は固定の日本語見出しなので、手順への影響はない。

修正案: The built-in CSV headers and status values remain Japanese even when the application is in English.（必要なら「Renamed intake fields use your school’s own names.」を添える）

確認根拠: 添付の src/school-app/lib/export.ts 51–57行。isCustomLabel の場合は hearingLabel が見出しになる。取得元は https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/school-app/lib/export.ts（今回の再取得は404のため、添付原文で照合）。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 該当なし: 本文に統計・割合・金額・件数の主張はない。ファイル名 school_students_DATE.csv は仕様の表記で、route.ts の school_${ds.file} と csv.ts の csvHeaders に一致する。
- F02 / 問題なし: 製品仕様は一次情報である実装原文（export.ts、route.ts、authz.ts、status/route.ts、render.ts、MockShell.tsx、csv.ts、jst.ts）の写しで照合した。取得元URL・日時・SHA256の記録がある。GitHubの今回の再取得は404で未実施（写しでの照合と区別）。SHA256の再計算はしていない。
- F03 / 問題なし: Revenue CRM、Students、Export data、Export、Operations、Manager、Online schools の名称は、html-en.ts の訳、tr() 出力の記録、デモ画面の画像と一致する。
- F04 / 問題なし: 公開日2027-01-02と原文取得日は整合する。退会日は状態を記録した日（日本時間）で、実際の退会日と異なり得るという説明は jstYmd() の実装と矛盾しない。
- F05 / 問題なし: 仕様は本日取得の main 1f07223 の原文に基づく。料金・法制度の主張はない。Web再取得ではなく写しでの照合。
- F06 / 該当なし: 外部文献の引用文はない。画面ラベルとCSV見出し（状態・退会日・退会理由・退会）は export.ts の文字列と一致する。
- F07 / 問題なし: 唯一の本文リンク https://crm.consilegy.com/demos?edition=demo-school&lang=en は今回WebFetchで開け、スクール向けの項目がある。取得結果は日本語表示だったため、英語の「Online schools」表記は提供画像 demo-auth-state.jpg で確認した。公開前の正規URLの404は想定どおり。
- F08 / 該当なし: 業界順位や導入実績などの主張はない。
- F09 / 問題あり: 主要な仕様説明は実装と一致する。ただし「CSV headers … remain Japanese」は、改名されたヒアリング項目の見出しを考慮していないやや広い表現（findingのF09、Minor）。
- F10 / 問題なし: 架空の事例・人物・調査・実績はない。冒頭は課題の状況説明で、実話や顧客事例としては書かれていない。
- F11 / 問題なし: 仕様の説明と、運用上の助言（必要な列だけを共有する、推測で月を割り当てない）は文面から区別できる。自動分類や継続率改善はできると述べていない。
- F12 / 問題なし: 出典不明の事実の断定はない。空欄理由や過去の退会については、証明できないと限定している。
- P01 / 問題なし: 題名の転記の悩み、見出し4つ、本文の手順と限界に矛盾はない。サムネイルの「without copying profiles」も本文の内容と一致する。
- P02 / 問題なし: 日付、固有名詞、ファイル名、デモURLを上記の方法で確認した。本文に統計値はない。
- P03 / 問題なし: 仮置き文章はない。ファイル名の DATE は日付部分を示す意図的な表記。未確認の仕様を断定した箇所はない。
- P04 / 問題なし: 第三者の文章の引用・転載はない。画像は提供資料で Recraft V4.1 のイラストとされ、実在の顧客や操作の証拠としては提示されていない。利用条件そのものは今回の審査範囲で検証していない。
- P05 / 問題なし: 自社製品の操作説明で、外部の統計や文献に依拠していない。根拠の実装ファイルは frontmatter の sources に記録され、読者向けのデモ導線もある。
- P06 / 問題なし: 原画、サムネイル、全体プレビュー、カバー表示、比較一覧をReadで確認した。女性が付箋を整理する写真は理由を整理する題材と矛盾せず、顔や文字の欠けはない。目立つ不自然な描写も見当たらない。写真は実画面や実例として示されていない。altは提出物になく未確認。
- P07 / 問題なし: 組織名義の操作説明で、個人の意見や本人の主張を追加していない。
- P08 / 問題なし: 体験・実績・顧客の声の記述はない。CSVを実際にダウンロードしたとは主張していない。
- P09 / 問題なし: スナップショットである点は導入で示し、終盤で状態変更による消去と率の母数へ展開している。末尾の手順のまとめは次の行動の提示で、過度な重複ではない。
- P10 / 問題なし: 著者は Revenue CRM Customer Support の組織表示で、本人監修や人間レビュー済みとの表示はない。本人確認済みとは扱わない。

Claude明示判定: 要修正

## 編集レビュー

総合判定は要修正です。未解決のMajorが1件あります（R06）。権限の説明にある「ordinary teacher permission settings」は、製品の役割の仕組みと合いません。この1文を直せば、Critical・Majorは残りません。ほかはMinorで、公開を妨げません。

原稿と照合して一致した内容は次のとおりです。
- 生徒CSVの列
- 書き出せる役割
- ファイル名
- 日本語の見出しと状態値
- 退会日の自動記録と、再選択での上書き
- 他の状態に変えると退会日と理由が消えること
- 画面の絞り込みが書き出しに反映されないこと

照合先は、添付のコード原文の写しです（commit 1f072235、取得日時2027-01-02）。非公開のGitHubは今回Webから再取得していません。CSVの実ダウンロードも行っていません。

デモ一覧のURLは今回開けました。取得結果は日本語表示で、英語表示の「Online schools」は添付の画面画像で確認しました。

提供画像7点はすべてReadで開きました。人物や手に目立つ破綻はなく、文字の欠けもありません。写真はイメージとして本文と矛盾しません。プレビューの本文は原稿と一致しています。公開後の本番反映は別工程です。

Claude session: `b5d2dc8a-07f3-4f41-a916-7c2febb33123`

### editorial-1: Major / R06

> Changing the ordinary teacher permission settings does not open it.

理由: この製品では、講師（LEADERS）は役割ではなくフラグで、「講師の権限設定」に当たるものは確認できない。コード内の役割キー'teacher'は講師を指す表示名ではない（製品の英語説明ではOffice／Staffの役割が別にある）。読者は、講師向けの設定がある、あるいは制限が講師だけの話だと誤解し得る。書き出せないという結論自体は正しい。

修正案: 「Changing settings on the Permissions screen does not open it.」に差し替える。

確認根拠: 添付原文：export/[dataset]/route.ts はguard(ADMIN)のみで、権限マトリクスを参照しない。authz.ts は ADMIN=["owner","admin"]。html-en.ts のBLOCKSに「Teachers (LEADERS) are a flag, not a role」と「Office can ... Staff」の記述がある。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/school-app/lib/authz.ts （写しで照合。Webでの再取得はしていない）

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / S01

> Withdrawal reviews start with copying every student profile

理由: 英語では「退会の振り返りは全カルテの転記から始まるもの」という一般的な事実や手順に読める。本文の趣旨は、転記せずCSVで確認することにある。カバー画像の文言（without copying profiles）とも向きが逆。媒体の「困りごと型」の題として理解できるため、任意の改善とする。

修正案: 例：「Stop copying withdrawal reasons from one student profile at a time」。変える場合はfrontmatterのtitleとpainの整合も確認する。

確認根拠: 原稿の第2段落と、添付のサムネイル画像「Withdrawal reasons, without copying profiles」。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / S05

> Start with one review period. Read the exported reasons for withdrawn records, keep missing reasons and unknown dates separate, and bring a summary with unnecessary personal information removed to the meeting.

理由: 記事全体の次の行動が「退会率として扱わない」の章に入っている。欠損と不明日付を分ける点や個人情報を減らす点は、前の章の繰り返しでもある。

修正案: この段落の前に「Start with one review period」などの短い見出しを置く。本文は、期間を1つ選んで会議に出すという行動に絞る。

確認根拠: 原稿の第2章末尾と第3章の内容との照合。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R04

> Withdrawal reason is stored free text.

理由: 「stored free text」は英語として不自然で、asが抜けたように読める。

修正案: 「The withdrawal reason is stored as free text.」

確認根拠: 英文の校読。自由入力であることは、MockShell.tsxのwindow.promptとstatus/route.tsの原文で確認した。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R08

> Keep missing reasons separate from confirmed reasons

理由: 本文には理由を「確認する」工程がなく、CSVにある理由は記録された自由入力にすぎない。「confirmed」は検証済みの理由という印象を与える。

修正案: 「Keep missing reasons separate from recorded reasons」

確認根拠: 原稿の同章本文と、status/route.tsの自由入力の保存処理（添付原文）。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題あり: 本文の主題（生徒CSVで退会理由を確認する）とは対応する。ただしタイトルは、転記が必須の手順であるかのように読める（S01のMinor指摘）。
- S02 / 問題なし: 第2段落で、生徒CSVに状態・退会日・退会理由が含まれることと、現時点の記録であることを示している。
- S03 / 問題なし: 書き出す場所、絞り込み、欠損の扱い、限界の順で、読者が必要とする情報が先に来る。
- S04 / 問題あり: 見出しの順は自然だが、全体の次の行動が「退会率」の章の末尾に置かれている（S05のMinor指摘）。
- S05 / 問題あり: 最終段落が、前章の欠損の扱いと重なる（S05のMinor指摘）。
- S06 / 問題なし: 誤読しやすい退会日の自動記録と上書きを厚く説明しており、章の分量は内容に見合う。
- S07 / 問題なし: 操作、絞り込み、解釈、限界で各章の組み立てが異なる。
- S08 / 問題なし: 空欄でも退会歴がないとは言えないという結論は、status/route.tsが退会日と理由をnullにする処理から導ける。
- S09 / 問題なし: CSVは原因を分類せず、改善効果も示さないと明記している。
- S10 / 問題なし: 冒頭は課題の提示だけで、一般論の水増しはない。
- S11 / 問題なし: 個人情報の絞り込みと退会率の母数は、会議資料の作成に直接関係する。
- S12 / 問題あり: 締めは次の行動を示すが、欠損と不明日付を分ける点は前章の繰り返し（S05のMinor指摘）。
- C01 / 問題なし: 対象の列、状態値、役割名、ファイル名が具体的に書かれている。
- C02 / 問題なし: 状態・退会日・退会理由の日本語見出しと、school_students_DATE.csvを示している。数字の創作はない。
- C03 / 問題なし: スナップショットの限界、母数の定義、個人情報の最小化という実務上の示唆がある。
- C04 / 問題なし: 書き出しと状態変更の実装を組み合わせ、過去の分析に使えない理由を示した分析がある。体験の創作はない。
- C05 / 問題なし: 再選択で日付と理由が上書きされる点や、状態を戻すと消える点は、この記事固有の判断材料。
- C06 / 問題なし: 似た理由の文言が日程・内容・事情のどれを指すか分かれる例は、原文を読む必要性の理解に役立つ。
- C07 / 該当なし: 架空の事例や人物の話はない。
- C08 / 問題なし: 役割の制限、日本語の見出し、日付のずれ、履歴がないこと、退会率の制約を示している。
- C09 / 問題なし: 表計算で絞り込むスクール運営者に適した深さ。
- C10 / 問題なし: 日付がずれる理由と、空欄が退会なしを意味しない理由を、操作の挙動で説明している。
- C11 / 問題なし: メニュー経路、絞り込み列、欠損の扱い、会議資料の作り方がある。経路はrender.tsと一致。
- R01 / 問題なし: 期末に退会理由を振り返る、スクール版の利用者と分かる。
- R02 / 問題なし: 一人ずつ写さずに理由を一覧にする方法に答えている。
- R03 / 問題なし: 第2段落までで、一括書き出しできる価値と限界が伝わる。
- R04 / 問題あり: 冗長さは小さいが、英文に読みが引っかかる箇所がある（R04のMinor指摘）。
- R05 / 問題なし: 書き出し元、権限、日本語見出し、日付の意味が説明されている。経路はadminMenuとdeskNavの原文で確認した。
- R06 / 問題あり: 日本語の列名には英訳がある。一方、権限の説明が製品の役割の仕組みと合わない（R06のMajor指摘）。
- R07 / 問題なし: 請求・レッスン記録の書き出しとの違いと、画面の絞り込みとの違いが理解を助ける。
- R08 / 問題あり: 見出しで要点は追えるが、「confirmed reasons」の意味が本文で定義されていない（R08のMinor指摘）。
- R09 / 問題なし: 操作、絞り込み、欠損、限界が見出しで分かれていて探せる。末尾の配置はS05で指摘した。
- R10 / 問題なし: 1つの期間を選んで理由を読み、不明分を分けて会議に出す行動が明確。
- R11 / 問題なし: 末尾のデモ一覧への導線は目的に合う。URLは今回開け、Online schoolsの表示は添付画像で確認した。

