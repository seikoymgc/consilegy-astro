# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20270102/src/content/crm-media/en/company-addresses-get-retyped-from-paper.md
原稿SHA256: `e28dbb940050cbdaaf9172c560c4557601af1bc8b31c7ba16a71d39a58ef27db`
実行日時: 2027-01-02T02:26:43.988347+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: 要修正

## 事実検証

総合判定は要修正です。未解決のMajorが2件あります。(1)「Transcribing…」が画面に表示されるように読めますが、実装ではボタンのtitle（ツールチップ）だけで、見えるのは回転アイコンです。(2)「demo organizations do not spend fuel」は、提出された一次資料の原文に根拠がなく、公開ページでも確認できませんでした。

そのほかの操作手順は、提出資料の実装原文の写しと一致しました。対象は、編集権限、所在地の欄構成、追記の動作、保存、音声認識の言語、燃料の消費が1回1単位であることです。非公開GitHubは今回再取得しておらず、写し（取得記録2027-01-02T02:25Z、main 1f07223）で照合しました。SHA256値は再計算していません。

今回Webで取得できたのは、デモ一覧、公開の更新履歴、/en/crm/ の3ページです。録音、文字起こし、認証後の画面の実操作は行っていません。画像は提出された7点をすべて開きました。本番反映の確認は公開後の別工程です。

Claude session: `693cb5b5-e6c1-44e4-81c3-a613cd3d1607`

### facts-1: Major / F09

> After speaking, select **Stop recording**. That sends the recording for transcription; **Transcribing…** appears before the result is added to the field.

理由: voice-button.tsxでは、「Stop recording」と「Transcribing…」はどちらもbuttonのtitle属性だけで、画面に文字としては表示されない。録音中は赤く点滅する打ち消し線付きマイク、解析中は回転アイコンが出る。記事はスマホでの入力を想定しており、ツールチップは通常見えないため、読者は存在しない文字表示を探したり、処理中かどうかを誤解したりするおそれがある。

修正案: 「After speaking, select the microphone button again (Stop recording). While recording, it pulses red; after you stop, a spinner appears while the audio is transcribed, and then the result is added to the field.」のように、実際の見た目で説明する。見出しのStop recordingは、ボタン名として残してよい。

確認根拠: 提出資料の src/components/voice-button.tsx 54〜66行の写し（https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/components/voice-button.tsx 、取得記録2027-01-02T02:25Z）。buttonの子要素はアイコンのみ。非公開リポジトリのため今回は再取得していない。実機での表示確認もしていない。

対応状況: 未対応（原稿は変更していない）

### facts-2: Major / F12

> For ordinary organizations on the fuel system, a request uses one fuel unit; demo organizations do not spend fuel.

理由: 後半の「demo organizations do not spend fuel」を裏づける原文がない。ai-quota.tsの写しはis_demoを取得してensureMonthlyFuelに渡すだけで、spendFuelにデモを除外する分岐はない。ai-fuel-grants.tsとconsume_ai_fuelの定義は提出されていない。review-contextの「demo0」は作業者の説明にすぎない。誤りであれば、読者が利用枠を消費しないと考えて試すことになる。

修正案: 「; demo organizations do not spend fuel」を削除する。残すなら、デモの扱いを定めた実装原文（ai-fuel-grants.tsやconsume_ai_fuelのSQLなど）を取得元と日時を付けて提出し、再審査する。

確認根拠: 提出資料の src/lib/ai-quota.ts 62〜79行、119〜152行と src/lib/ai-fuel.ts の写しで確認した。今回のWeb確認では、https://consilegy.com/en/crm/ にデモの燃料消費の記載はなく、検索でも該当する情報は見つからなかった。非公開の実装は再取得できていない。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題あり: 「a request uses one fuel unit」はai-fuel.ts 33行（voice_transcribe: FUEL_LIGHT=1）の写しで一致。デモ組織は消費しない（0単位）という記述は根拠がない。F12のfindingを参照。
- F02 / 要確認: 操作と仕様の大半は実装原文の写し（一次情報）で照合した。デモの燃料免除を示す原文（ai-fuel-grants.tsやconsume_ai_fuelの定義など）は提出されていない。F12のfindingを参照。
- F03 / 問題なし: Revenue CRM、Street / building、Location、City、State / prefecture、Voice input、Stop recording、Save、Editは、company-form-fields.tsx、voice-button.tsx、translations.ts、詳細画面の写しと表記が一致する。
- F04 / 問題なし: 本文に年号や時系列の主張はない。公開日2027-01-02はプレビュー表示と一致し、公開更新履歴の音声入力（2026-12-16）とも矛盾しない。
- F05 / 要確認: 言語、追記、燃料1単位、組織のAI設定は2026-01-02取得ではなく2027-01-02取得の実装写しと一致する。デモ組織の燃料の扱いは現行仕様を確認できない。F12のfindingを参照。
- F06 / 該当なし: 本文に原典からの引用文はない。太字はUIラベルで、F03とF09で確認した。
- F07 / 問題なし: 本文末尾のhttps://crm.consilegy.com/demos?edition=demo&lang=enを今回WebFetchで開き、エディション選択のデモ一覧であることを確認した。提供画像demo-auth-state.jpgとも一致する。デモへの登録や入場はしていない。
- F08 / 該当なし: 業界順位、導入数、普及度に関する主張はない。
- F09 / 問題あり: 録音停止後の画面表示の説明が実装と合わない。F09のfindingを参照。追記（joinSpoken）、plainモード、言語追随（route.ts 37〜40行）、住所が自動分割されない点、保存の動作、編集権限は写しと一致した。
- F10 / 問題なし: 架空の事例、人物、調査結果、実績はない。冒頭は一般的な作業場面の説明で、実話としては提示していない。
- F11 / 問題なし: 仕様の記述と、録音場所の選び方や最初に短い部分で試すといった助言は、命令形の提案として区別できる。
- F12 / 問題あり: 「demo organizations do not spend fuel」を出典のないまま断定している。F12のfindingを参照。
- P01 / 問題なし: タイトル、4つの見出し、本文、サムネイル文言「Read the address, enter it by voice」は、いずれも住所の音声入力という内容で矛盾しない。
- P02 / 要確認: UI名、日付、リンクは確認した。デモの燃料消費の主張は確認が完了していない。F12のfindingを参照。
- P03 / 問題あり: 仮置き文はないが、未確認の情報（デモ組織の燃料免除）が断定形で残っている。F12のfindingを参照。
- P04 / 問題なし: 本文に引用や転載はない。画像はreview-contextの記録ではRecraft V4.1で生成したイラストで、実在の社員、顧客、操作の証拠とは表示していない。利用規約そのものは今回確認していない。
- P05 / 問題なし: 製品の操作説明で、外部の統計や文献に依拠した主張はない。デモへのリンクがある。デモ燃料の根拠不足はF12で扱う。
- P06 / 問題なし: カバー原画、サムネイル、全体プレビュー、カバー表示、比較シート2枚、デモ状態の画像を開いた。原画は紙片とスマホを持つ人物で本文の場面と合い、目立つ不自然な描写はない。サムネイルとヒーローの切り抜きではスマホと紙片がほぼ見えないが、本文とは矛盾せず、公開を妨げない。文字や顔の欠けはなく、直近の写真と構図の重複は目立たない。日英で同じ写真を使うのは言語版の対応である。altは提出資料に含まれず、未確認。
- P07 / 問題なし: 著者表示は組織名義のRevenue CRM Customer Supportで、本人の見解や監修を示す記述はない。
- P08 / 問題なし: 体験や実績の記述はない。実録音や認証後の操作を実施したとも述べていない。
- P09 / 問題なし: 照合と保存の注意は導入、各手順、締めで繰り返されるが、それぞれ手順上の役割があり、公開を妨げる重複ではない。
- P10 / 問題なし: サポート組織名義の操作案内として文体と内容が一致する。本人確認や人間の監修が済んだという表示はなく、本人確認済みとも扱わない。

Claude明示判定: 要修正

## 編集レビュー

編集レビュー（S・C・R）の総合判定は「要修正」です。

**公開を止める指摘**
- **Major（C11）**：録音ボタンはアイコンだけで、「Voice input」「Stop recording」「Transcribing…」はコード上 title 属性（ホバー時の説明）にしかありません。記事は「Transcribing… appears」と画面に文字が出るように書いています。冒頭で想定しているスマホ利用では、読者がその文字やボタン名を見つけられません。
- **要確認（S08）**：「demo organizations do not spend fuel」は、添付された原文では裏付けられません。この節を削れば解消します。

ほかは改善任意の Minor です。

**確認の範囲**
- 製品の挙動は、添付のソース原文の写し（commit 1f07223、取得記録 2027-01-02T02:25Z）と照合しました。非公開リポジトリのため、Web での再取得はしていません。
- デモ一覧のリンクは今回開き、メールアドレスを入力してエディションを選ぶ形式であることを確認しました。
- 提供画像7点はすべて開きました。サムネイルの文言は本文と一致し、文字切れや目立つ不自然な描写はありません。サムネイル版は切り抜きでスマホが外れています。altは提供されていないため未確認です。
- 実機での録音や保存は行っていません。公開後の本番反映確認は別工程です。
- 著者表示は組織名で、本人監修や実体験を装う記述は本文にありません。

Claude session: `1403d406-d314-422b-ba2f-03741f0ae3d1`

### editorial-1: Major / C11

> After speaking, select **Stop recording**. That sends the recording for transcription; **Transcribing…** appears before the result is added to the field.

理由: voice-button.tsx のボタンの中身はアイコンだけです（Mic、録音中は赤く点滅する MicOff、解析中は回転する Loader2）。「Voice input」「Stop recording」「Transcribing…」は title 属性にしかありません。VoiceField 側にも可視ラベルはありません。記事が想定するスマホではホバーの説明が出ないため、「Transcribing… appears」は実際の画面と合いません。読者は録音を止める場所が分からなかったり、反応がないと考えて操作をやり直したりするおそれがあります。

修正案: 例：「Tap the microphone icon to start. While recording, the button turns red and pulses; tap it again to stop (its hover label reads Stop recording). A spinning icon shows while the audio is transcribed, then the result is added to the field.」第2見出しも「Tap the microphone, then tap it again when finished」のように合わせます。

確認根拠: 添付原文 src/components/voice-button.tsx 53〜66行、src/components/voice-field.tsx 53〜63行（https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/components/voice-button.tsx）。写しでの照合で、Web での再取得と実機確認はしていません。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Major / S08

> demo organizations do not spend fuel.

理由: 添付の ai-quota.ts には is_demo を取得する行はありますが、デモ組織の消費を除外する分岐はありません。除外があるとすれば ai-fuel-grants.ts やデータベースの関数側で、どちらも添付されていません。作業者の説明だけでは確認済みにできません。デモで試す読者の判断にも必須の情報ではありません。

修正案: この節を削り、「For ordinary organizations on the fuel system, a request uses one fuel unit.」で文を終えます。残す場合は、除外処理の原文を添付して再審査します。

確認根拠: 未確認。添付原文 src/lib/ai-quota.ts 62〜79行と119〜153行に除外処理がありません。ai-fuel-grants.ts と consume_ai_fuel の定義は未提供で、非公開リポジトリのため Web でも確認できません。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / C11

> allow microphone access in the browser if you can use it.

理由: 「if you can use it」の it がマイクなのかブラウザなのか分からず、英語として不自然です。

修正案: 「and, if your browser asks, allow microphone access.」

確認根拠: 本文の読解。権限が得られない場合の挙動は voice-button.tsx 25〜26行。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R03

> Updating a company address on a phone means switching your attention between a printed notice and a long street or building name.

理由: 長い番地や建物名は通知に書かれている内容なので、「通知」と「建物名」の間を行き来するという対比が成り立ちません。実際の行き来は、紙と電話の画面の間です。

修正案: 「Updating a company address on a phone from a printed notice means looking back and forth between the paper and the screen, especially with a long street or building name.」

確認根拠: 本文の論理の読解。外部確認は不要です。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / S05

> This field transcribes what you say. It does not research the company, verify the address or fill missing building details.

理由: 冒頭の「This is text entry, rather than address research or automatic address splitting.」とほぼ同じ内容です。

修正案: この2文を削り、言語設定の文から段落を始めます。照合の注意は第3章の「Compare building names…」にまとめます。

確認根拠: 本文内の比較。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / C08

> Recognition follows the interface language, so use an English interface when speaking English.

理由: 日本の会社の住所では、建物名などが日本語の資料に書かれていることがあります。英語画面では認識言語が英語に指定されるため、その場合にどうするかの判断材料があると役立ちます。

修正案: 文の後に「With the English interface, recognition is set to English, so check Japanese place and building names carefully, or type them from the source.」を足します。

確認根拠: 添付原文 src/app/api/voice/transcribe/route.ts 37〜40行。日本語名の認識精度は実測していないため、精度については断定しない案にしています。

対応状況: 未対応（原稿は変更していない）

### editorial-7: Minor / R05

> Say only the part you want in the selected field.

理由: 住所全体を更新する読者には、City、State / prefecture、Country にもそれぞれマイクがあり、Postal code にはマイクがないことが分かりません。

修正案: 直後に「City, State / prefecture and Country have their own microphones; type the Postal code.」を足します。

確認根拠: 添付原文 src/components/company-form-fields.tsx 223〜242行。

対応状況: 未対応（原稿は変更していない）

### editorial-8: Minor / R06

> For ordinary organizations on the fuel system, a request uses one fuel unit

理由: 「fuel」はこの製品の利用枠の呼び名ですが、説明がなく、「ordinary organizations on the fuel system」は内部向けの区分に読めます。

修正案: 「If your organization's AI allowance is counted in AI Fuel, each request uses one unit」

確認根拠: 添付原文 src/lib/ai-fuel.ts 1〜33行、src/lib/ai-quota.ts 145〜153行。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名（紙から住所を打ち直す）に対し、冒頭と本文は会社の住所欄への音声入力を扱っていて一致する。サムネイルの「Read the address, enter it by voice」とも合う。
- S02 / 問題なし: 第2段落で、Street / building に直接話して入力し、照合して Save するという答えと、住所調査や自動分割はしないという条件を示している。冒頭1文の言い回しは R03 の finding で扱う。
- S03 / 問題なし: 欄の場所、録音操作、追記の挙動、保存の順で、利用者に必要な情報が先に来ている。利用枠の話は後半にある。
- S04 / 問題なし: 編集画面を開く、録音する、追記を確認する、保存する、という操作順に見出しが並んでいる。
- S05 / 問題あり: 「調査・検証はしない」と「照合が必要」という趣旨が、冒頭、第2章、第3章で繰り返される。S05 の Minor finding を参照。
- S06 / 問題なし: 追記の挙動と保存の章に必要な量があり、各章の長さを機械的にそろえた様子はない。
- S07 / 問題なし: 各章は操作、挙動、保存と利用枠で中身の組み立てが違い、同一の型の反復はない。
- S08 / 要確認: 利用枠の段落の「demo organizations do not spend fuel」を裏付ける処理が、添付の ai-quota.ts と ai-fuel.ts にない。S08 の finding を参照。1回1単位は FUEL_LIGHT=1 で確認し、短い録音でも枠が引かれうることは処理順で確認した。
- S09 / 問題なし: 因果の主張は「追記されるので2回話すと重複しうる」が中心で、joinSpoken の処理と一致する。相関と因果の混同はない。
- S10 / 問題なし: 定型の導入はなく、冒頭から住所入力の具体的な場面に入る。
- S11 / 問題なし: 権限、マイク、周囲の会話、利用枠の記述はいずれもこの操作に関係する。デモ組織の記述の根拠は S08 で扱う。
- S12 / 問題なし: 独立したまとめ章はない。末尾の「Start with a short part of an address」の段落は、最初に試す行動を示している。
- C01 / 問題なし: さまざま・多くの等に当たる曖昧な量の表現に頼っていない。
- C02 / 問題なし: 欄名、ボタン名、追記の区切り（空白）、燃料1単位など具体的で、創作した数字はない。
- C03 / 問題なし: 追記でカーソル位置は置き換わらない、録音停止は保存ではない、短い録音でも枠が使われうる、という一般論を超えた実務情報がある。
- C04 / 問題なし: 実装の挙動を読み解いた組織名義の分析で独自性がある。活動メモの音声入力の既存記事とは対象欄も整形の有無も異なる。本人の体験は装っていない。
- C05 / 問題なし: 住所欄では整形せず聞き取ったまま末尾に足す（plain モード）など、判断に使える固有の情報がある。
- C06 / 問題なし: 同じ住所を2回話すと重複する、住所全体を読んでも欄に分かれない、という例が理解を助ける。
- C07 / 該当なし: 架空の事例や人物は本文に登場しない。写真はイラスト用途で、実話として説明されていない。
- C08 / 問題あり: 権限、追記、未保存、利用枠の制約は示されている。ただし、英語画面で日本語の建物名を扱う場合の制約がなく、日本市場の読者には不足する。C08 の Minor finding を参照。
- C09 / 問題なし: CRM を日常的に使う担当者向けの粒度で、浅すぎも深すぎもない。内部用語の fuel system は R06 で扱う。
- C10 / 問題なし: 分けて話す理由（欄が別）、重複の理由（末尾追記）、再試行を避ける理由（枠を使いうる）が説明されている。
- C11 / 問題あり: 録音中と解析中の画面の説明が実装の表示と合わない（C11 の Major finding）。マイク許可の文も意味が取りにくい（C11 の Minor finding）。
- R01 / 問題なし: 会社レコードの住所を更新する利用者が対象で、本文と対象エディションの表示から分かる。
- R02 / 問題なし: 紙から打ち直す手間に対し、直接の音声入力という答えと手順を示している。
- R03 / 問題あり: 冒頭1文の対比の相手が不自然で、困りごとが一読で伝わりにくい。R03 の Minor finding を参照。価値自体は第2段落で伝わる。
- R04 / 問題なし: 全体は短く、離脱を招く長さではない。軽い反復は S05 で扱う。
- R05 / 問題あり: 住所の更新なのに、City などにも個別のマイクがあることと、Postal code は手入力であることが書かれていない。R05 の Minor finding を参照。
- R06 / 問題あり: 「ordinary organizations on the fuel system」「one fuel unit」が説明なしに出る。R06 の Minor finding を参照。
- R07 / 問題なし: 空欄と入力済みの欄の結果の違い、置き換えと追加の使い分けを比べて示している。
- R08 / 問題あり: 第2見出しは「Stop recording」という見えるボタンがある前提になっている。C11 の Major finding の修正に合わせて直す。ほかの見出しは要点が分かる。
- R09 / 問題なし: 操作順の見出しと欄名の太字で、必要な箇所を探しやすい。
- R10 / 問題なし: 末尾で、空の Street / building 欄で短く試し、確認して保存するという次の行動が明確。録音操作の表示の誤りは C11 で扱う。
- R11 / 問題なし: デモ一覧へのリンクは今回開き、エディションを選ぶページであることを確認した。プレビューのデモ・商談の導線も自然。

Claude明示判定: 要修正

## 校正・推敲

総合判定は「要修正」です。未解決のMajorが3件、未確認が残ります。

**公開前に直す点**
- 冒頭文の論理が壊れています（P02とは別件、J13）。
- 「Transcribing…」が画面に文字で表示されるように読めますが、添付コードではアイコンの回転表示だけです。文言はツールチップ（title属性）にしかありません（P02）。
- 「デモ組織は燃料を消費しない」の根拠が、添付原文にも今回取得できたWebページにもありません（P03、要確認）。

**その他**
Minorは、マイク許可の文、カーソル位置の文、利用枠の言い回し、用語の揺れ、注意書きの重複、利用枠段落の配置です。

**確認できたこと（添付原文の写しで照合）**
Street / building欄の素の音声入力、末尾への追記、Saveが別操作であること、編集権限、画面言語に追従する認識、音声1回が1 Fuelであることは一致しました。GitHubからの再取得はしていません（1件試した別ファイルは404）。

**今回Webで確認したこと**
- デモ一覧リンクは到達でき、内容も説明と合っています。
- 公開の更新履歴ページで、音声入力が日本語・英語・中国語に対応することを確認しました。

**画像**
提供画像7点はすべてReadで開きました。手や構図に目立つ不自然さはありません。alt属性は提供されていないため未確認です。実際の録音操作と、公開後の本番反映は未実施で、別工程です。

**任意の改善（指摘には数えていません）**
日本市場との接点は「State / prefecture」程度です。認識言語は画面言語に従うので、日本語の住所やビル名を読み上げる場合の一言があると、日本で使う英語話者に役立ちます。

Claude session: `3ea9e5ee-0dad-43db-91b0-19f32dc784a0`

### copy-1: Major / J13

> Updating a company address on a phone means switching your attention between a printed notice and a long street or building name.

理由: 長い通り名やビル名は、その印刷物に書かれている内容です。「印刷物」と「住所名」の間で注意を行き来するという対比は成り立ちません。記事の第1文で課題が伝わらなくなっています。

修正案: Updating a company address on a phone from a printed notice means looking back and forth between the paper and the screen to retype a long street or building name.

確認根拠: 原稿の冒頭段落とプレビュー preview-b2b-en.jpg の本文で確認。

対応状況: 未対応（原稿は変更していない）

### copy-2: Major / P02

> That sends the recording for transcription; **Transcribing…** appears before the result is added to the field.

理由: 実装のボタンはアイコンだけです。文字起こし中は回転アイコンになり、「Transcribing…」は title 属性（ホバー時のツールチップ）にしかありません。冒頭で想定するスマートフォンでは文字が出ないため、読者が失敗と誤解して録音を繰り返し、利用枠を使うおそれがあります。「Stop recording」も同じく title のみで、録音中の見た目は赤く点滅するマイクオフのアイコンです。

修正案: After speaking, select the same button again (Stop recording), which pulses red while recording. A spinner shows while the audio is transcribed, and then the result is added to the field.

確認根拠: 添付原文 src/components/voice-button.tsx 53-66行（title と描画アイコン）、voice-field.tsx 53-63行（周囲に文言なし）。取得元は https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/components/voice-button.tsx（記録日時 2027-01-02T02:25:44Z）。写しでの照合で、今回の再取得はしていない。実機の表示も未確認。

対応状況: 未対応（原稿は変更していない）

### copy-3: Major / P03

> For ordinary organizations on the fuel system, a request uses one fuel unit; demo organizations do not spend fuel.

理由: 1回1単位は ai-fuel.ts の voice_transcribe: FUEL_LIGHT で確認できます。デモ組織が燃料を使わないことは、添付原文のどこにも示されていません。ai-quota.ts は is_demo を取得して ensureMonthlyFuel に渡すだけで、免除の処理は未添付の部分にあるはずです。作業メモの「demo0」は根拠の代わりになりません。

修正案: デモの免除を定める原文（ai-fuel-grants.ts または consume_ai_fuel の定義）を取得元と日時を付けて添付し、照合する。示せない場合は「; demo organizations do not spend fuel」を削除する。

確認根拠: 添付の src/lib/ai-fuel.ts 22-33行、src/lib/ai-quota.ts 62-79行と117-153行。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/lib/ai-fuel-grants.ts は404。https://consilegy.com/en/crm/updates/ にもデモの燃料の記載はなかった。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J14

> Select the field's **Voice input** microphone and allow microphone access in the browser if you can use it.

理由: 「if you can use it」の it が何を指すか分からず、許可するかどうかの条件にも読めます。

修正案: Select the field's **Voice input** microphone. If your browser asks for microphone access, allow it.

確認根拠: 原稿第2節の文面による判断。使えない場合の代替は同節の末尾に既にある。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J08

> It does not replace only the text at the cursor.

理由: 「カーソル位置の文字だけを置き換えるのではない」とも読め、意図が伝わりにくい英語です。

修正案: It is not inserted at the cursor, and it does not replace selected text.

確認根拠: 添付の voice-field.tsx 22-28行と46-50行で、既存値の末尾に連結することを確認。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J15

> A short recording or failed transcription is not a guarantee that no allowance was used.

理由: 否定が重なる翻訳調の構文で、結論が取りにくい文です。

修正案: A short recording or a failed transcription may still use some of the allowance.

確認根拠: 添付の transcribe/route.ts 16-30行で、長さの確認より前に利用枠を消費することを確認。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J23

> Transcription uses the organization's AI allowance.

理由: 同じ段落で AI allowance、fuel system、fuel unit、fuel、allowance が混在します。製品の呼称は AI Fuel です。

修正案: Transcription uses the organization's AI allowance, called AI Fuel. 以後は AI Fuel に統一する。

確認根拠: 添付の ai-quota.ts 204行のエラー文「Not enough AI Fuel」と、添付の関連記事の「AI Fuel」表記。

対応状況: 未対応（原稿は変更していない）

### copy-8: Minor / J16

> This field transcribes what you say. It does not research the company, verify the address or fill missing building details.

理由: 冒頭の「This is text entry, rather than address research or automatic address splitting.」と内容がほぼ重なります。

修正案: 冒頭の該当文を残し、第2節は「It does not verify the address or fill in missing building details.」程度に短くする。

確認根拠: 原稿の第2段落と第2節の第2段落の比較。

対応状況: 未対応（原稿は変更していない）

### copy-9: Minor / J19

> Transcription uses the organization's AI allowance. For ordinary organizations on the fuel system

理由: 利用枠と録音失敗の注意は録音する前に知りたい情報ですが、「Review the text, then save the company form」の節に置かれています。

修正案: この段落を第2節「Select Voice input, then Stop recording when finished」の末尾へ移す。

確認根拠: 原稿の見出し構成とプレビュー preview-b2b-en.jpg で確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語の定型表現の項目で、英語記事には適用しない。全文に同種の過度な婉曲表現もない。
- J02 / 問題なし: 末尾は最初の一歩とデモ一覧への案内で、定型の締めはない。
- J03 / 問題なし: 冒頭は具体的な作業場面から始まり、時流を述べる前置きはない。
- J04 / 問題なし: Also や Furthermore などの連続使用はない。
- J05 / 問題なし: important や key point の反復はない。
- J06 / 問題なし: 過剰な丁寧表現や共感表現はない。
- J07 / 問題なし: 根拠のない誇張語はない。
- J08 / 問題あり: 第3節「It does not replace only the text at the cursor.」と、第4節の「is not a guarantee that…」が不自然（findings J08、J15）。
- J09 / 問題なし: 確認と保存の再掲はJ16で扱う。それ以外に目立つ同一文型の反復はない。
- J10 / 該当なし: 日本語の語尾の連続を見る項目で、英語記事には適用しない。
- J11 / 問題なし: 各文は一読で追える長さ。
- J12 / 問題なし: 一文に過剰な主張を詰め込んだ箇所はない。
- J13 / 問題あり: 冒頭第1文の between A and B の対象が論理的に対応していない（finding J13）。
- J14 / 問題あり: 第2節の「if you can use it」の it と条件の意味が不明（finding J14）。
- J15 / 問題あり: 第4節の利用枠の文が二重否定的で回りくどい（finding J15）。
- J16 / 問題あり: 冒頭の「住所調査ではない」旨が第2節でほぼ繰り返される（finding J16）。
- J17 / 問題なし: 不自然な断片文や疑問文の多用はない。
- J18 / 問題なし: 一文ごとの機械的な改行はない。
- J19 / 問題あり: 録音時の利用枠の段落が「保存」の節に置かれている（finding J19）。
- J20 / 問題なし: 箇条書きは使っていない。手順は短い段落で追える。
- J21 / 問題なし: 全文を確認し、誤字脱字は見当たらない。
- J22 / 該当なし: 敬体・常体の統一は日本語特有の項目。
- J23 / 問題あり: AI allowance、fuel system、fuel unit、fuel、allowance が混在する（finding J23）。
- J24 / 問題なし: 数量は one fuel unit のみ。画面名の「 / 」や「…」は添付コードの表記と一致する。
- J25 / 問題なし: Revenue CRM と、画面項目名 Street / building、City、State / prefecture、Location の表記は添付原文と一致する。AI Fuelの呼称はJ23で扱う。
- J26 / 問題なし: 業務ユーザー向けの平易な語彙。利用枠の用語揺れはJ23で扱う。
- J27 / 問題なし: 語句単位の二重表現はない。内容の反復はJ16で扱う。
- J28 / 問題なし: 句読点、太字による画面名の示し方、英語の引用符類は統一されている。
- P01 / 問題なし: 題名、4つの見出し、本文、サムネイルの「enter it by voice」は矛盾しない。
- P02 / 問題あり: 「Transcribing…」の表示の記述が、voice-button.tsx の実装（アイコンのみ、文言は title）と合わない（finding P02）。デモ一覧リンクは今回アクセスして確認した。
- P03 / 要確認: 「demo organizations do not spend fuel」の根拠となる原文がない。ai-fuel-grants.ts と消費RPCは未添付で、GitHubの取得は404だった（finding P03）。
- P04 / 問題なし: 外部文章の引用や転載はない。
- P05 / 問題なし: 自社製品の操作説明で、外部統計などの出典表示が必要な記述はない。内部の根拠はfrontmatterのsourcesに記録されている。デモ燃料の根拠不足はP03で扱う。
- P06 / 問題なし: カバー、サムネイル、プレビュー2点、認証画面、比較画像2点をReadで確認した。紙片とスマートフォンを持つ人物は主題に合う。サムネイルの切り抜きではスマートフォンが外れるが、文字切れや不整合はない。画面の実写とは称していない。altは未提供のため未確認。
- P07 / 問題なし: 著者は組織名義で、本人の見解や監修を装う主張の追加はない。
- P08 / 問題なし: 架空の顧客事例、実績、統計、体験談はない。実操作を行ったとも述べていない。
- P09 / 問題あり: 住所の調査や分割をしない旨の説明が重複する。対応する指摘は finding J16。
- P10 / 問題なし: Revenue CRM Customer Support の組織名義で、製品の挙動に基づく説明の文体。本人確認済みや人間監修済みとの表示はない。本人の確認は得ていない。

