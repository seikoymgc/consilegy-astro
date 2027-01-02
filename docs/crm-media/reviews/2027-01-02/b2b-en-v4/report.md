# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20270102/src/content/crm-media/en/company-addresses-get-retyped-from-paper.md
原稿SHA256: `bb45f842c05c6fca34f8f8d79cddbdd2f570090bd93e2744142035e18e042a99`
実行日時: 2027-01-02T02:33:45.122457+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証（F01〜F12、P01〜P10）の総合判定はOKです。Critical、Major、Minorの指摘はありません。本文のUI表示名、編集権限、音声入力の挙動（末尾追記・録音停止は保存ではない）、画面の言語に合わせた認識、AI Fuelの消費（1回1単位、許可後の短すぎる録音や失敗でも消費）は、添付のCRMソース原文の写しと一致しました。

確認方法の区別：
- **原文の写しで照合**：CRM実装。証拠ファイルの記録はmain 1f072235、2027-01-02T02:25:44Z取得で、各ファイルの取得元URLとSHA256が付いています。GitHubからの再取得とハッシュの再計算はしていません。
- **今回Webで取得**：デモ一覧（crm.consilegy.com）と更新履歴（consilegy.com/en/crm/updates/）。更新履歴では、2026-12-16の音声入力（日本語・英語・中国語対応）を確認しました。
- **画像**：提出された7点をReadで開きました。

未実施の事項：実機での録音、メール入力後のデモ内の操作、公開後の本番反映確認（別工程）。本文はこれらを実施済みと述べていないため、判定は妨げません。本人や人間による監修があったとは扱っていません。

Claude session: `68248d4d-8ea7-4c9f-8b18-f32bcbf11f89`

### 全項目の判定

- F01 / 問題なし: 本文の数量は「each request uses one unit」だけです。ai-fuel.tsのFUEL_LIGHT=1とvoice_transcribe: FUEL_LIGHTで確認しました。plainモードではroute.tsの整形処理（voice_format）が走らないため、追加の消費はありません。統計・割合・料金の記載はありません。
- F02 / 問題なし: 仕様の主張は自社製品の実装原文（company-form-fields.tsx、voice-field.tsx、voice-button.tsx、route.ts、ai-quota.tsなど）で照合しました。取得元URLと日時の記録があります。これは写しでの照合で、GitHubの再取得はしていません。
- F03 / 問題なし: Revenue CRM、AI Fuel、Street / building、City、State / prefecture、Location、Edit、Saveは、実装のラベルと一致します。人名・役職名はありません。
- F04 / 問題なし: 公開日2027-01-02はプレビューの「Published January 2, 2027」と一致します。操作順（開く→Edit→録音→停止→確認→Save→詳細に戻る）はcompany-edit-form.tsxと矛盾しません。音声入力の公開（更新履歴の2026-12-16）より後の記事です。
- F05 / 問題なし: 本日取得と記録されたmainの原文で、仕様とFuel消費を照合しました。音声入力の提供と英語対応は、今回取得した公開の更新履歴とも整合します。料金額や法制度の記載はありません。
- F06 / 問題なし: 外部の引用文はありません。UI文言のVoice input、Stop recording、Transcribing…はvoice-button.tsxのtitle属性と一致し、本文がツールチップであると述べている点も正しいです。
- F07 / 問題なし: 本文の唯一のリンク https://crm.consilegy.com/demos?edition=demo&lang=en を今回開きました。5エディションのデモ一覧で、メールアドレス入力とエディション選択の案内があり、「Choose your edition」の説明に合います。
- F08 / 該当なし: 業界順位、導入社数、利用の広がりを示す主張は本文にありません。
- F09 / 問題なし: 次の点を原文で確認しました。欄の右側のアイコン（right-1）、録音中の赤い点滅（animate-pulse）、処理中のスピナー。空欄には結果がそのまま入り、既存の値には空白を挟んで末尾に追記されます（joinSpoken）。認識言語はreqLangに従います（route.tsの対応表とコメント）。Fuelは音声サイズの検査より前に消費されます。AIをオフにした組織は消費前に拒否されます。reqLang本体の原文は未添付ですが、呼び出し箇所と実装コメントで本文の範囲は裏付けられます。
- F10 / 該当なし: 事例・人物・調査結果・実績の記述はありません。冒頭の紙の通知は一般的な利用場面の説明で、実話としては提示されていません。
- F11 / 問題なし: 仕様の説明と、助言（録音場所の選び方、元の値の控え、短く区切る入力、保存前の照合）は、命令形や文脈で区別できます。個人の見解を事実のように述べた箇所はありません。
- F12 / 問題なし: 出典のない断定は見当たりません。Fuel消費の記述は「AI Fuelで数える組織」と「利用枠の確認を通過した後」に限定されており、ai-quota.tsとroute.tsの処理順に一致します。
- P01 / 問題なし: タイトル（紙から住所を打ち直す課題）、4つの見出し、本文は矛盾しません。サムネイルの「Read the address, enter it by voice」も本文と合い、住所の自動分割や調査はしないと明記されています。
- P02 / 問題なし: 公開日、固有名詞、UI名、数量、本文のURLを照合しました。プレビュー下部の共通テンプレートのボタンは提出原稿の本文外で、画像からはリンク先を辿れないため、この判定の対象に含めていません。
- P03 / 問題なし: 原稿とプレビューに仮置き文章や未確認の断定はありません。実機で録音した結果を述べた箇所もありません。
- P04 / 問題なし: 第三者の文章の引用や転載はありません。写真は、提出資料ではRecraft V4.1で生成したイメージとされ、実在の社員・顧客や操作の証拠としては提示されていません。Recraftの利用規約そのものは今回の審査対象外です。
- P05 / 問題なし: 自社製品の操作説明で、外部の統計や第三者の主張に依存していません。読者向けの導線としてデモ一覧が示されています。根拠ファイルはfrontmatterのsourcesに記録されています。
- P06 / 問題なし: 原写真、サムネイル、プレビュー2点、比較画像2点、デモ画面を開きました。原写真は無地のカードとスマートフォンを持つ人物で、顔と手に目立つ不自然さはなく、住所を見ながら入力する場面のイメージとして本文と矛盾しません。表示用サムネイルではスマートフォンが切れていますが、顔と文字は欠けておらず、内容の不一致とは判断しません。altは提出原稿とスクリーンショットに含まれないため、この判定の範囲外で未照合です。
- P07 / 問題なし: 著者は組織名義の「Revenue CRM Customer Support」で、本人の意図や見解を述べた箇所はありません。本人監修や人間レビュー済みとの表示もありません。
- P08 / 問題なし: 体験談、顧客事例、成果の数字はありません。写真も実際の利用場面の証拠としては扱われていません。
- P09 / 問題なし: Saveが必要である点は冒頭と保存の章に出ますが、冒頭は要約、後者は手順で役割が異なります。末尾の段落は、短く区切る場合に不完全な住所を保存しないという追加の判断基準を示しています。
- P10 / 問題なし: 組織名義の実務ガイドとして、画面と仕様に基づく文体で一貫しています。本人確認済みとはしていません（本人の確認は行われていません）。

Claude明示判定: 要修正

## 編集レビュー

総合判定は要修正です。未解決のMajorが1件（R05）、Minorが3件（C09・C10・R09）あります。構成は手順の順で分かりやすく、追記される挙動、住所が分割されないこと、保存が別操作であること、失敗しても燃料を使うことは、読者の判断に役立ちます。

Major: 冒頭は「会社の住所を更新する」場面ですが、郵便番号に一度も触れておらず、保存前の確認もStreet / buildingの1欄に限られます。新しい番地と古い郵便番号・市区町村が混ざって保存されるおそれがあります。

確認の範囲
- 製品仕様は、添付された原文の写し（取得日時2027-01-02T02:25:44Z、コミット1f072235、URL・SHA256の記録あり）と照合しました。GitHubからの再取得はしておらず、SHA256も再計算していません。
- 記事内のデモ一覧リンクは今回WebFetchで開け、エディションを選ぶ一覧であることを確認しました。
- 提供画像7点はすべて開きました。サムネイルは切り抜きでスマホと紙がほぼ見えませんが、顔と文字は欠けていません（P06は今回の対象外）。
- 公開後の本番反映は別工程で、未実施です。録音の実操作もしていません。

対象記事外の参考情報: 添付された既存の商談記録の記事（日英）は「文字起こしは日本語固定」としています。添付のroute.tsは画面の言語に合わせる実装で、本稿の説明と一致します。既存記事は別途確認してください。

Claude session: `ae74f9cc-6122-45ea-b74f-cabec1aa3ba3`

### editorial-1: Major / R05

> Before selecting Save, make sure the field contains all the address information it needs and matches your source.

理由: 冒頭の課題は会社住所の更新ですが、保存前の確認は「the field」の1欄だけです。本文はCityとState / prefectureが別欄だと述べるものの、変更があれば直すようには案内していません。郵便番号欄には一度も触れておらず、この欄にはマイクがありません。番地だけを直して保存すると、古い郵便番号や市区町村が残った住所になるおそれがあります。

修正案: 該当文を次のように改める。"Before selecting Save, check every field under Location against your source. If the city, prefecture or postal code has changed, update those fields too. Postal code has no microphone, so type it."

確認根拠: 添付原文の写し company-form-fields.tsx 221–244行。address・city・state・countryのInputにはvoice指定があるが、zip（236–238行）にはない。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/components/company-form-fields.tsx （今回Webでの再取得はしていない）

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / C09

> Recognition follows the interface language, so use an English interface when speaking English.

理由: 日本の会社の住所を扱う英語読者は、日本語の通知を日本語で読み上げる場合があります。英語の場合だけが案内されているため、英語画面のまま日本語の住所を読み上げるおそれがあります。本文の日本市場との接点も、この点で具体化できます。

修正案: 直後に1文を足す。"If you are reading a Japanese address aloud in Japanese, switch the interface to Japanese before recording."

確認根拠: 添付原文の写し src/app/api/voice/transcribe/route.ts 37–40行（画面の言語をCookie、Accept-Languageの順で判定し、文字起こしの言語に指定）。今回Webでの再取得はしていない。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / C10

> Start by dictating in short sections in an empty Street / building field.

理由: 短く区切る理由が示されていません。録音は1回ごとに1リクエストで、AI Fuelの組織では1単位を消費し、結果は空白を挟んで末尾に足されます。区切ることの利点と代償を読者が判断できません。

修正案: 理由と代償を添える。例: "Start with a short recording in an empty Street / building field so that errors are easy to spot. Each additional recording is a separate request and is added after a space." 区切りを勧める意図がなければ "in short sections" を削る。

確認根拠: 添付原文の写し voice-field.tsx 23–27行（空白を挟んで追記）、route.ts 15–18行（1リクエストにつき利用枠を1回消費）、ai-fuel.ts 33行（voice_transcribeは1）。今回Webでの再取得はしていない。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R09

> Transcription uses the organization's AI allowance.

理由: 利用枠と失敗時の対応は録音前に知りたい情報ですが、「Review the text, then save the company form」の章にあります。見出しから探せず、保存の手順の流れも途切れます。

修正案: この段落を録音の章の末尾へ移すか、"AI allowance and failed recordings" のような小見出しを付けて分ける。文意は変えない。

確認根拠: 本文の見出し構成と、プレビュー画像 preview-v4-b2b-en.jpg で確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名は紙からの住所の打ち直しという課題で、本文はStreet / buildingへの音声入力から確認・保存までを扱っており一致する。
- S02 / 問題なし: 第1段落で状況を示し、第2段落で直接音声入力して照合し保存するという答えと、住所調査や自動分割ではないことを示している。
- S03 / 問題なし: 開く場所、録音の操作、追記の挙動、保存の順で、操作に必要な情報が先に来る。
- S04 / 問題なし: 4つの見出しは編集画面を開く、録音する、追記結果を確かめる、保存するという順につながっている。
- S05 / 問題あり: 保存の章にAI利用枠と失敗時の対応の段落が入り、章の役割が混ざっている。R09の指摘を参照。
- S06 / 問題なし: 誤操作が起きやすい録音と追記の章に十分な説明があり、章の長さも不自然にそろえていない。保存時の欠落はR05で扱う。
- S07 / 問題なし: 各章は操作、挙動の注意、保存と利用枠で内容も組み立ても異なる。
- S08 / 問題なし: 「二重に入る」は末尾に追記する仕様から導かれる（voice-field.tsx 23–27行）。根拠を超える効果の主張はない。短く区切る理由の欠落はC10で扱う。
- S09 / 問題なし: 相関や因果を主張する統計・効果の記述はない。
- S10 / 問題なし: 冒頭は具体的な場面から始まり、一般論の前置きはない。
- S11 / 問題なし: 録音場所、重複レコード、利用枠はいずれもこの操作を安全に行うための情報で、脱線はない。
- S12 / 問題なし: 末尾は最初に試す行動とデモへの導線で、本文の単純な繰り返しではない。
- C01 / 問題なし: 「さまざまな」「多くの」などの曖昧語の多用はない。「supported company fields」はStreet / buildingを具体例に挙げている。
- C02 / 問題なし: 欄名、ボタン名、追記時の空白、1回につき1単位など具体的で、創作した数字はない。
- C03 / 問題なし: 追記の挙動、分割されない点、停止と保存の違い、失敗時の燃料消費という実務上の示唆がある。
- C04 / 問題なし: 実装の挙動を読者の作業に当てはめた分析（二重入力の危険、不完全な住所を保存しない）がある。本人の体験は装っていない。
- C05 / 問題なし: この製品の欄に固有の挙動と消費条件が判断材料になる。会社欄への直接入力は、添付の既存の活動記録記事とも主題が異なる。
- C06 / 問題なし: 長い番地やビル名を紙と画面で見比べる場面、同じ住所を2回読み上げる場合の例が理解を助ける。
- C07 / 問題なし: 架空の人物や事例を実話として紹介していない。
- C08 / 問題なし: 編集権限、マイク許可、調査や補完をしないこと、認識言語、利用枠、手入力の代替を示している。
- C09 / 問題あり: 日本の住所を扱う英語読者に必要な、日本語で読み上げる場合の画面言語の案内がない。C09の指摘（Minor）を参照。
- C10 / 問題あり: 短く区切って入力する理由がなく、区切るほど利用枠を消費することとの関係も示していない。C10の指摘（Minor）を参照。
- C11 / 問題なし: 開く、録音、停止、照合、Saveという手順と、置き換える前に原文を控えるという判断基準がある。保存前の確認範囲の不足はR05で扱う。
- R01 / 問題なし: 会社の住所をスマホで更新する担当者が対象だと冒頭で分かる。プレビューにも対象業種が表示されている。
- R02 / 問題なし: 紙を見ながらの打ち直しと別アプリからの貼り付けに対し、欄へ直接音声入力する方法を示している。郵便番号などの不足はR05で扱う。
- R03 / 問題なし: 第2段落で、できることとできないことの両方が分かる。
- R04 / 問題なし: 短い段落で進み、離脱を招く冗長さはない。
- R05 / 問題あり: 郵便番号の扱いと、保存前にLocationの全欄を確かめる案内が欠けている。R05の指摘（Major）を参照。
- R06 / 問題なし: tooltipは常時表示ではないと説明している。AI Fuelは利用枠を数える単位だと文脈で分かる。
- R07 / 問題なし: 別のメモアプリを使う場合との比較と、空欄・入力済みの欄の違いが理解を助ける。
- R08 / 問題なし: 4つの見出しを読めば、編集画面を開く、マイクを2回押す、末尾に追加される、保存する、という要点が分かる。
- R09 / 問題あり: 利用枠の情報が保存の見出しの下にあり、探しにくい。R09の指摘（Minor）を参照。
- R10 / 問題あり: 次の行動は示されているが、保存前の判断がStreet / buildingの1欄に限られる。R05の指摘を参照。
- R11 / 問題なし: 末尾のデモ一覧リンクは今回開けた（メールアドレス入力とエディション選択）。プレビューのCTAとも矛盾しない。

Claude明示判定: OK

## 校正・推敲

校正・推敲工程の総合判定は OK です。Critical と Major はなく、対象IDに要確認もありません。指摘はすべて任意改善の Minor で、誤操作や事実の誤解を招かないため、公開を妨げないと判断しました。

確認範囲は次のとおりです。
- **デモ一覧リンク:** 今回 WebFetch で開き、エディション一覧のページであることを確認しました。
- **画面ラベルと挙動:** 添付されたソース原文の写し（取得元URL・SHA256・取得日時 2027-01-02）と照合しました。GitHub からの再取得はしていません。
- **画像:** 提供された画像はすべて Read で確認しました。
- **実施していないもの:** 実機での録音・保存、公開後の本番反映確認は行っていません。本番反映は別工程です。
- **alt:** 審査資料に含まれないため判定していません。表示・ビルド確認で扱ってください。
- **人の確認:** 本人監修と人による全文確認は、行われたとは扱っていません。

Claude session: `974b405d-8f1c-4778-aae2-02df2810e54e`

### copy-1: Minor / J08

> If saving shows an error, verify the result instead of assuming the update succeeded.

理由: saving shows an error はやや不自然。エラーが出た場面で「成功と思い込まない」と述べる流れも少し回りくどい。

修正案: If an error appears when you save, check the company record before assuming the change went through.

確認根拠: 添付のcompany-edit-form.tsx原文の写し（52〜59行）: 保存失敗時はフォームにエラーが表示される。今回Webでの再取得はしていない。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J12

> That sends the audio for transcription; a spinner appears while it is processed, then the result is added to the field.

理由: セミコロンの後がカンマと then でつながり、送信、待機、反映が一文に詰まっている。

修正案: That sends the audio for transcription. A spinner appears while it is processed, and then the result is added to the field.

確認根拠: 本文の文法確認。挙動は添付のvoice-button.tsx原文の写し（32〜46行）と一致する。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J14

> Compare building names, numbers, punctuation and floor information with a confirmed source and correct them by hand.

理由: them が列挙した項目すべてを指すように読め、誤りのない箇所まで直すように聞こえる。

修正案: Compare building names, numbers, punctuation and floor information with a confirmed source, and correct any errors by hand.

確認根拠: 本文の文脈による確認。外部事実の照合は不要。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J15

> Transcription uses the organization's AI allowance. If your organization’s AI allowance is counted in AI Fuel, each request uses one unit.

理由: 連続する2文で organization's AI allowance を繰り返し、the と your も切り替わっていて冗長。

修正案: Transcription uses your organization's AI allowance. If that allowance is counted in AI Fuel, each request uses one unit.

確認根拠: 本文の表現確認。1単位の根拠は添付のai-fuel.ts原文の写し（voice_transcribe: FUEL_LIGHT = 1）。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J23

> a transcription failure still consumes fuel.

理由: 直前では製品用語の AI Fuel を使っているのに、ここは小文字の fuel で表記が揺れている。

修正案: a transcription failure still consumes AI Fuel.

確認根拠: 本文内の表記の比較。添付のai-quota.tsのエラー文でも AI Fuel と表記している。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / P06

> Updating a company address on a phone from a printed notice means looking back and forth between the paper and the screen

理由: 元写真にはスマホと紙片の両方が写るが、サムネイル（記事のカバー）ではスマホが切れ、紙片もほとんど見えない。本文の場面が伝わりにくい。顔と文字は欠けておらず、本文とも矛盾しない。

修正案: 写真の位置か縮尺を調整し、手元のスマホと紙片が見えるようにする。調整しない場合も公開は妨げない。

確認根拠: 提供画像のcovers版、thumb/en版、preview-v4-b2b-en-cover.jpgをReadで比較した。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / P09

> This is text entry, rather than address research or automatic address splitting.

理由: 同じ制約が後の「It does not research the company, verify the address or fill missing building details.」と、City欄などへ分配されないという説明で再び述べられる。

修正案: 冒頭のこの一文を削り、各節の具体的な説明に任せる。冒頭で範囲を示す意図があれば、現状維持でもよい。

確認根拠: 本文の冒頭、第1節、第2節の比較。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 「ではないでしょうか」等は日本語特有の表現。英文全体にも同種の修辞的な推量の多用はない。
- J02 / 問題なし: 末尾は完全な住所を確認してから保存する指示とデモ一覧への案内で、定型の締めはない。
- J03 / 問題なし: 冒頭は紙と画面を見比べる具体的な場面から始まり、時代論などの前置きはない。
- J04 / 問題なし: also、moreover、furthermore などの追加接続語の連続はない。
- J05 / 問題なし: important などの強調語の反復はない。
- J06 / 問題なし: 命令文中心の簡潔な手順文で、過剰な丁寧さや共感はない。
- J07 / 問題なし: 根拠のない誇張語はなく、住所の調査・分割をしないなど限界も明記している。
- J08 / 問題あり: 英文はおおむね自然。保存エラー時の一文だけ言い回しがやや不自然（J08のfinding、Minor）。
- J09 / 問題なし: If で始まる条件文や check は複数あるが、手順の分岐を示すもので、単調さは目立たない。
- J10 / 該当なし: 日本語の語尾の連続に関する項目で、英語記事には適用しない。
- J11 / 問題なし: 全段落を確認した。読解を妨げるほど長い文はない。
- J12 / 問題あり: 録音停止後の処理を述べる一文が、複数の出来事をカンマと then でつないでいる（J12のfinding、Minor）。
- J13 / 問題なし: 主語と動詞の数と対応を全文で確認し、誤りはない。
- J14 / 問題あり: 照合段落の correct them の指示対象がやや曖昧（J14のfinding、Minor）。
- J15 / 問題あり: AI利用枠の段落で organization's AI allowance を連続して繰り返している（J15のfinding、Minor）。
- J16 / 問題なし: 連続する同義文の反復はない。離れた箇所の再説明はP09で扱う。
- J17 / 該当なし: 体言止めは日本語特有。英文本文に疑問形はない。
- J18 / 問題なし: 一文ごとの機械的な改行はなく、段落は複数の文でまとまっている。
- J19 / 問題なし: 権限、録音、追記、保存、利用枠が意味ごとに段落分けされている。プレビューでも確認した。
- J20 / 問題なし: 本文に箇条書きはなく、短い手順は段落で読める。
- J21 / 問題なし: 本文、見出し、画像内の英語テキストに綴りの誤りや脱字は見当たらない。
- J22 / 該当なし: 敬体と常体の統一は日本語特有の項目。英文の文体は一貫している。
- J23 / 問題あり: AI Fuel と単独の fuel が同じ段落で混在している（J23のfinding、Minor）。他のUIラベルは統一されている。
- J24 / 問題なし: 数量は one unit のみで、Street / building などの記号表記も一貫している。
- J25 / 問題なし: Revenue CRM、AI Fuel、Edit、Location、Street / building、City、State / prefecture、Save の大文字小文字は、添付のソース原文（company-form-fields.tsx、translations.ts）と一致する。小文字の fuel はJ23で扱う。
- J26 / 問題なし: tooltip や AI allowance は業務利用者が理解できる水準で、AI Fuel は利用枠の数え方として文脈で示されている。
- J27 / 問題なし: 意味が二重になる語法はない。語句の繰り返しはJ15で扱う。
- J28 / 問題なし: 原稿には直線と曲線のアポストロフィが混在するが、プレビューでは曲線に揃って表示される。カンマの付け方と太字の使い方も一貫している。
- P01 / 問題なし: 題名の紙からの再入力、冒頭の音声入力、各見出し、サムネイルの「Read the address, enter it by voice」に矛盾はない。
- P02 / 問題なし: 日付2027-01-02はプレビューと一致する。画面ラベル、追記の挙動、保存、利用枠1単位は添付のソース原文の写しで照合した（Web再取得はしていない）。本文唯一のリンクのデモ一覧は今回WebFetchで開けた。
- P03 / 問題なし: 本文とプレビューに仮置き文や未記入はない。録音の実機操作はしていないが、本文に実施したとする記述はない。
- P04 / 問題なし: 外部の引用や転載はなく、使っているのは自社製品のUIラベルのみ。画像は資料上、生成イラストである。
- P05 / 問題なし: 外部の統計や制度に依拠する主張はなく、自社製品の操作説明である。著者欄に製品の画面と挙動に基づく旨が表示されている。
- P06 / 問題あり: 元写真は紙片とスマホを持つ人物で本文の場面と合い、目立つ不自然さはない。サムネイルではスマホが切れる（P06のfinding、Minor）。altは資料にないため判定対象外とし、表示確認の工程に残す。
- P07 / 問題なし: 製品の挙動と注意にとどまり、個人の意図や見解を足した箇所はない。著者は組織名義である。
- P08 / 問題なし: 顧客事例、体験談、実績、数値の創作はない。冒頭は一般的な作業場面の説明である。
- P09 / 問題あり: 住所の調査や分割をしないという説明が冒頭と後続の節で重なる（P09のfinding、Minor）。
- P10 / 問題なし: 著者表示はRevenue CRM Customer Supportの組織名義で、本人監修や人間レビュー済みとは表示していない。本人確認は未実施のままで、確認済みとは扱わない。

