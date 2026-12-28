# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261229/src/content/crm-media/en/audio-homework-has-no-play-button.md
原稿SHA256: `1e65dfcf6afc7d0662de47f9627edbb273f6f8f4f2a6eecdbf4b5d1db2856d12`
実行日時: 2026-12-28T22:12:57.922769+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

障害: [Errno 2] No such file or directory: '/Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261229/src/content/crm-media/en/audio-homework-has-no-play-button.md'

Claude明示判定: 要修正

## 事実検証

総合判定は要修正です。公開不可のCriticalはありませんが、未解決のMajorが2件と要確認項目があります。

**確認できたこと（添付のCRM原典 commit ac0701b の写しで照合。GitHubからの再取得はしていません）**
- 音声の中身はCRMに保存されません。
- ボタンは https://chat.line.biz/ を開き、表示条件はLINE連携が connected であることです。
- カルテの提出は最新20件までです。
- 確認の保存にはレッスン編集権限が必要です。
- 英語のUI名は原典と一致します。

**今回Webで確認したこと**
- LINE公式マニュアルでは、チャットの保存期間は無料範囲で半年、チャットProオプションで5年です。本文はこの制約に触れていません（Major）。
- デモ一覧ページは開けましたが、スクール版デモ内に課題と確認状態の表示があるかは確認できていません（要確認、Major）。
- chat.line.biz はログイン画面への転送を確認しただけで、ログイン後の画面は見ていません。

**画像とプレビュー**
- 表紙、サムネイル、プレビュー、比較画像2点を実際に開きました。顔や文字の切れはなく、主題と合っています。
- プレビューの見出し・本文・著者は原稿と一致します。altが空であることは画像からは確認できず、提出資料の記載に拠ります。

公開後の本番反映確認は別工程で、今回は実施していません。

Claude session: `2dc2d554-3884-483e-a12f-e4f1d5684a7b`

### facts-1: Major / F09

> To listen, open the original message in LINE Official Account Manager.

理由: LINE側で元のメッセージがいつまで残るかに触れていない。公式マニュアルでは、テキスト、画像・動画などのコンテンツ、ファイルの保存期間は無料範囲で半年、チャットProオプションで5年間。音声の明記はないが、同じチャット内のコンテンツとして制限を受ける可能性が高い（この点は推定）。本文はカルテに残る確認済みの提出もLINEで確認するよう案内している。そのため、記録はCRMにあるのに音声は聞けないという場合に、読者が備えられない。

修正案: 原文の後に次を足す。"LINE keeps chat history for a limited period (its manual lists six months on the free plan and five years with the Chat Pro option), so listen while the original is still available." 併せて公式マニュアルへのリンクを置く。音声が対象だと断定したくない場合は "content such as images, video and files" とマニュアルの範囲に合わせて書く。

確認根拠: https://www.lycbiz.com/jp/manual/OfficialAccountManager/chats/ を今回WebFetchで取得。「保存期間は無料範囲では半年、チャットProオプションでは5年間」。https://www.lycbiz.com/jp/service/line-official-account/chat-pro-option/ の比較表でも基本6か月、Pro5年間を確認。

対応状況: 未対応（原稿は変更していない）

### facts-2: Major / F07

> [Explore the Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-school&lang=en) to see the school edition's homework and review-status displays.

理由: URLはデモ一覧に届くが、デモ内に課題と確認状態の表示があることを確認できていない。一覧ページに課題や確認状態の記述はない。提出資料でも認証後の画面には入れておらず、デモの初期データを示す原典（demo.tsなど）も添付されていない。また、今回取得した一覧ページは lang=en を指定しても日本語表記と読み取られた。小型モデル経由の取得のため、表示言語は実ブラウザでの確認が必要。

修正案: スクール版デモの初期データの原典か認証後の画面を添付して、課題と確認状態の表示を確認する。一覧が日本語表示なら、"choose オンラインスクール (Online schools)" のように選ぶ項目を添える。確認できない場合は、表示内容の約束を外して "Explore the Revenue CRM demos, including the one for online schools." とする。

確認根拠: https://crm.consilegy.com/demos?edition=demo-school&lang=en と ?lang=en&edition=demo-school を今回WebFetchで取得。項目名「オンラインスクール」はあるが、homework、submission、review status の記述はない。

対応状況: 未対応（原稿は変更していない）

### facts-3: Minor / F09

> **Homework inbox** on **Home** or **Tasks** shows the unreviewed submissions available to that viewer.

理由: 実装では最初に表示されるのは10枚で、11枚目以降は隠れている。確認が進むと順に出る。描画の上限は50枚。該当の音声カードが見えないときに、確認済みになったと誤解する余地がある。

修正案: "It shows up to 10 cards at a time; more appear as you clear them. If you don't see a card, check the student's profile." を足す。

確認根拠: src/school-app/lib/render.ts の INBOX_VISIBLE = 10、INBOX_RENDERED = 50、data-inbox-spare（添付原典の写し L922-962、commit ac0701b）。

対応状況: 未対応（原稿は変更していない）

### facts-4: Minor / P01

> When **Open profile** appears on a homework card, it takes you to that student's profile.

理由: この文は「未確認カードがなくなった場合」の章にある。カードがない状況では使えない操作で、カルテへの行き方が分かりにくい。

修正案: 章の冒頭を "Open the student's profile from **Students**" とする。カード上の Open profile の説明は、未確認カードを扱う前の章へ移す。

確認根拠: render.ts の inboxCards で「カルテを開く」は届いた課題カード上のボタン（添付原典の写し L969-973）。確認済みは inboxSection の対象外（L988）。

対応状況: 未対応（原稿は変更していない）

### facts-5: Minor / P09

> Choose one recent audio submission. Use its student and time to find the original in LINE, listen, then return to that same record to mark it reviewed.

理由: 直前の章の番号付き手順1〜4とほぼ同じ内容の繰り返し。

修正案: この2文を削り、章を権限と保存エラーの注意から始める。見出しもその内容に合わせる（例："Before you treat it as reviewed"）。

確認根拠: 原稿の "Match the student and submission time in LINE" の手順1〜4と対照。提出プレビュー preview-b2c-en.jpg でも確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: 本文の件数は「latest 20 submissions」と手順内の数だけ。20件は render.ts の mine.slice(0,20)（原典の写し L498-499）と一致。統計・割合・金額はない。
- F02 / 問題なし: CRMの仕様は一次情報である実装原文（commit ac0701b、SHAと行番号付き）で照合できた。LINE側の条件の欠落はF09で扱う。
- F03 / 問題なし: Revenue CRM、LINE Official Account Manager、Homework inbox、Homework submissions、Open profile、Mark as reviewed は i18n-data.ts、html-en.ts、実関数の実行結果と一致。人名・役職名はない。
- F04 / 問題なし: date 2026-12-29 はプレビューの「Published December 29, 2026」と一致。本文に時系列の矛盾はない。
- F05 / 問題あり: CRM側の仕様は原典の写しと一致する。一方、LINEで元の音声を聞けるという案内に、現行のLINEの保存期間の条件がない。F09のfindingを参照。
- F06 / 該当なし: 外部の原典からの引用文はない。太字はUIラベルで、F03で照合した。
- F07 / 要確認: CTAのURLは実在し、デモ一覧に「オンラインスクール」がある。ただしCTAが説明する課題と確認状態の表示は、ページ上でもデモ内でも確認できていない。F07のfinding参照。
- F08 / 該当なし: 業界順位、導入実績、普及度の主張はない。
- F09 / 問題あり: LINEのチャット保存期間の条件が欠けている（Major）。未確認カードの初期表示が10枚である点も説明されていない（Minor）。F09の2件のfinding参照。
- F10 / 問題なし: 架空の事例、人物、調査、実績はない。冒頭の先生の場面は一般的な状況説明で、実話として示していない。
- F11 / 問題なし: 末尾の「The shared rule for the teaching team」は運用上の提案として読め、製品仕様の記述と混同しない。提出記録と視聴の区別も明記されている。
- F12 / 問題なし: 製品の挙動の断定は原典の写しで追える。「CRMの権限はLINEの権限を自動で与えない」も、ボタンが外部のLINEログインへ移る構成と整合する。条件の欠落はF09、CTAはF07で扱う。
- P01 / 問題あり: タイトルと本文の主題は一致する。ただし「カードが消えた場合」の章で、カード上の Open profile を案内しており、前提がかみ合わない。P01のfinding参照。
- P02 / 要確認: 件数、日付、UI名は照合した。CTAの遷移先にあるとする内容は未確認（F07）。記事の公開URLは公開前のため対象外で、本番確認は別工程。
- P03 / 問題なし: 原稿とプレビューに仮置きや未記入の文言はない。未確認のCTA説明はF07で扱う。
- P04 / 問題なし: 本文に引用や転載はない。写真は提出資料によるとRecraft APIで生成した業務イメージで、操作の実証写真としては使っていない。利用規約は今回照合していない。
- P05 / 問題なし: 製品解説で、frontmatterの sources に実装ファイルを記録している。LINEの保存期間を追記する場合は、公式マニュアルへのリンクを添える（F09）。
- P06 / 問題なし: 表紙、サムネイル、プレビュー、比較画像2点を開いた。イヤホンを着けて端末を持つ人物は音声の確認という主題に合う。手や顔に目立つ破綻はなく、見出しの文字切れもない。製品画面の図はなく、表紙を証拠として扱っていない。
- P07 / 問題なし: 著者は組織名義で、特定個人の意見や意図として示した主張はない。
- P08 / 問題なし: 体験、実績、顧客の声の記述はない。
- P09 / 問題あり: 最終章の冒頭が番号付き手順4項目をほぼ繰り返している。P09のfinding参照（Minor）。
- P10 / 問題なし: 著者表示は Revenue CRM Customer Support で、本人の執筆、監修、体験をうたっていない。本人確認済みとは扱わない。

Claude明示判定: 要修正

## 編集レビュー

総合判定は要修正です。Criticalはありませんが、未解決のMajorと要確認が残ります。

**CRM側の記述**
添付の原典（commit ac0701b）の写しと一致することを確認しました。対象は、音声をCRMに保存しないこと、未確認カードの案内文、LINEボタンの表示条件、カルテの最新20件、確認済み操作の権限です。非公開リポジトリをWebで再取得したわけではありません。

**主な不足（Major）**
- LINE側の条件がありません。公式マニュアルでは、無料範囲のコンテンツの保存期間は半年で、チャットは「オン」にする必要があります。
- 元の音声が見つからない場合の次の行動がありません。
- 照合の鍵となるCRMの時刻が日本時間であることを書いていません。
- 音声の記録を一律に「課題が届いた」と扱っています。実装では、生徒が送った音声は提出とみなされます。

**要確認**
- Web版LINE Official Account Managerで受信音声を再生できることは、今回一次情報で確認できませんでした。
- デモ内の課題・確認状態の表示は未確認です。今回の取得で読めたのはデモ一覧ページだけで、本文は日本語でした。

**画像とプレビュー**
表紙、サムネイル、プレビュー、比較画像2点を実際に開きました。文字切れや主題との不一致は見当たりません。altとaria-hiddenは画像からは確認できません。本番反映の確認は公開後の別工程です。本人監修を受けたとする表示はありません。

Claude session: `1cfc3164-2c42-4cf3-af52-874e551b0b67`

### editorial-1: Major / C08

> To listen, open the original message in LINE Official Account Manager.

理由: 元の音声がLINE側にいつでも残っているように読める。公式マニュアルは、コンテンツメッセージの保存期間を無料範囲で半年としている。チャットを使うには「オン」にする必要もある。CRMの記録は残っても、LINEで聞けない場合があり得る。

修正案: 英語で条件を追記する。例: "This works only if chat is turned on for the official account. LINE also keeps chat content for a limited period (six months on the free tier at the time of writing), so listen soon after the work arrives." 音声がこの「コンテンツメッセージ」に含まれることと、チャットがオフの間に届いた分の扱いは、公開前にLINEの公式情報で確かめる。

確認根拠: https://www.lycbiz.com/jp/manual/OfficialAccountManager/chats/ （2026-12-29取得。取得ツールによる引用:「テキストメッセージおよび画像やビデオなどのコンテンツメッセージ、ファイルの保存期間は無料範囲では半年、チャットProオプションでは5年間です。」「チャットを利用するにはチャットを「オン」にする必要があります。」）。同ページに音声の個別記載はない。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Major / R10

> Check that distinction before asking a student to submit the same work again.

理由: 再提出を急がないよう促すだけで、いつ再提出を頼むかがない。該当メッセージがない、期限切れで開けない、権限者も再生できない、という場合に記録が未確認のまま止まる。

修正案: 第2章か最終章に追記する。例: "If the person with chat access cannot find or play the original, leave the submission unreviewed and ask the student to send it again."

確認根拠: 本文全体に該当する分岐がない。CRMは音声を保存しない（添付render.ts L903–909）。LINE側の保存期間は https://www.lycbiz.com/jp/manual/OfficialAccountManager/chats/

対応状況: 未対応（原稿は変更していない）

### editorial-3: Major / C11

> You still need to choose the correct official account and student, then match the message to the submission time shown in CRM.

理由: CRMは提出時刻を日本時間で表示する。日本国外の講師など、端末が別のタイムゾーンだと、LINE側の時刻とずれて別の録音を照合する恐れがある。本文は日本時間に触れていない。

修正案: 例: "CRM shows submission times in Japan time (JST). If your device uses another time zone, convert before matching."

確認根拠: 添付render.ts L501–502（jstStampFull、日本時間で表示）、L941–942（jstStamp）。LINE側の時刻が端末の設定に従うかは今回未確認のため、公開前に確かめる。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Major / S08

> An audio submission record tells you that work arrived;

理由: 実装では、登録済みの生徒から届いた写真・動画・音声・ファイルは、提出として記録される。音声が質問や連絡である可能性があり、記録だけでは課題が届いたとは言えない。

修正案: 例: "An audio submission record tells you that an audio message arrived and was logged as homework;" に改める。続けて "listen to confirm that it is the assigned work." を加える。

確認根拠: 添付 src/app/api/school-app/line/webhook/route.ts L242–263（「写真・動画・音声・ファイルは常に提出とみなす」、MEDIA_KINDS.includes(kind)）。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Major / R02

> Find that student's chat in LINE, match the time and listen to the recording.

理由: 記事の中心となる操作だが、Web版のLINE Official Account Managerで受信した音声を再生できることを、LINEの一次情報で確認できていない。CRMの案内文は、LINE側の動作の裏付けにはならない。これは未確認の指摘であり、再生できないと判定したものではない。

修正案: 実際のアカウントで受信音声を再生して記録を残すか、LINE公式ヘルプの該当箇所を確認する。端末や画面に制限があれば本文に書く。確認できるまでは公開しない。

確認根拠: https://www.lycbiz.com/jp/manual/OfficialAccountManager/chats/ に音声再生の記載なし。2026-12-29のWeb検索でも該当する公式記述を確認できなかった。https://chat.line.biz/ はログイン画面へ転送され、中身は未確認。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / S04

> When **Open profile** appears on a homework card, it takes you to that student's profile.

理由: 章の前提は「未確認カードが消えた」なので、消えたカード上のボタンの説明は行き先の案内にならない。カードがない場合の経路も示されていない。

修正案: 例: "If the card is gone, open Students and choose the student. (While a card is still listed, Open profile takes you there directly.)"

確認根拠: 添付render.ts L973（Open profileは届いた課題のカード上のボタン）、L987–992（確認済みは一覧に含めない）。

対応状況: 未対応（原稿は変更していない）

### editorial-7: Minor / C11

> If students have similar names, verify which conversation is theirs rather than choosing by name alone.

理由: 名前以外の何で確かめるかが示されていない。

修正案: 例: "check the message time and, if still unsure, confirm with the teacher who knows the student before marking it reviewed."

確認根拠: 本文の当該段落。LINEのチャット名とCRMの生徒名が一致するかは添付原典では確認できないため、一致を前提にしない案とした。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名の「再生ボタンがない」に、本文がLINEで聞く手順を示して対応している。サムネイルの見出しとも整合する。LINE側の条件不足はC08で扱う。
- S02 / 問題なし: 第2段落で、CRMは音声を保存せずLINEの元メッセージを開くという答えを示している。
- S03 / 問題なし: 聞く場所、照合手順、カードが消えた場合の順で、必要な情報を優先している。
- S04 / 問題あり: 第3章は「カードが消えた場合」なのに、カード上のOpen profileを説明している（S04のfinding、Minor）。章全体の順序は自然。
- S05 / 問題なし: 状態の理解、照合手順、確認後の参照、実行の4章で役割が分かれている。最終章の手順の再掲は短く、権限と保存失敗の情報を足している。
- S06 / 問題なし: 中心となる照合の章に最も分量があり、手順も置いている。欠けている条件はC08とR05で扱う。
- S07 / 問題なし: 番号付き手順、状況説明、行動提案と、章ごとに構造が異なる。
- S08 / 問題あり: 音声の記録があれば課題が届いた、という断定は実装（webhook route L242–263）より強い（S08のfinding）。
- S09 / 問題なし: 因果や相関の主張は「中身を保存していないためプレビューがない」が中心で、原典のmediaNoteと一致する。
- S10 / 問題なし: 冒頭は状況と答えに直行しており、一般論の前置きはない。
- S11 / 問題なし: テキストや写真などへの言及は、形式の違いを示す短い対比にとどまる。
- S12 / 問題なし: 末尾の「記録は出発点、確認済みは聞いた後」はチームの運用ルールとして整理されており、単なる再掲ではない。
- C01 / 問題なし: 曖昧な量や効果を表す語の多用はない。
- C02 / 問題なし: 画面名、ボタン名、最新20件という実数を示している。20件はrender.ts L499と一致する。
- C03 / 問題なし: 到着と確認を分けること、聞く前に確認済みにしないこと、LINE権限の担当を分けることという実務上の示唆がある。
- C04 / 問題なし: 実装に基づく「記録と中身の所在の違い」の分析がある。体験の創作はなく、著者は組織名義である。
- C05 / 問題なし: 添付の既刊（全文表示、確認取消、未確認の一覧）と比べ、音声の元データへたどる手順は独立した情報になっている。重複は案内文の一部に限られる。
- C06 / 問題なし: 音声1件を最後まで処理する手順が理解を助ける。
- C07 / 問題なし: 冒頭の教師の場面は一般的な状況描写で、実在の事例や体験としては示していない。
- C08 / 問題あり: LINE側の保存期間とチャット設定という適用条件がない（C08のfinding）。CRM側の権限と20件制限は書かれている。
- C09 / 問題なし: 日常的にCRMを使う学校の担当者向けとして適切な深さである。
- C10 / 問題なし: 再生ボタンがない理由と、確認済み操作を後に回す理由を説明している。
- C11 / 問題あり: 時刻照合が手順の鍵だが、CRMの表示が日本時間であることがない（C11のfinding）。似た名前の場合の判別方法もMinorとして指摘した。
- R01 / 問題なし: スクール版で音声課題を確認する教師と運営担当が対象と分かる。英語版は海外在住や外国人の講師も読み得るため、時差の扱いはC11で指摘した。
- R02 / 要確認: 聞く場所という疑問には答えている。ただしWeb版Managerで受信音声を再生できることは、LINEの一次情報で確認できなかった（R02のfinding）。
- R03 / 問題なし: 冒頭2段落で、課題と解決の方向が分かる。
- R04 / 問題なし: 本文は短く、離脱を招く冗長さはない。
- R05 / 問題あり: LINEで見られる条件（C08）と、見つからない場合の対応（R10）が欠けている。R05はC08とR10のfindingで扱う。
- R06 / 問題なし: 記録と中身の違いや、LINE権限の必要性を平易に説明している。画面名は太字で区別されている。
- R07 / 問題なし: テキストと音声などの扱いの対比と、番号付き手順が役立つ。
- R08 / 問題なし: 4つの見出しで、要点と流れが分かる。
- R09 / 問題なし: 状況別の見出しで探しやすい。プレビュー画像でも階層を確認した。
- R10 / 問題あり: 音声が見つからない、または再生できない場合に何をするかがない（R10のfinding）。
- R11 / 要確認: デモへの導線は記事の目的に合う。しかし英語版の学校デモで課題と確認状態の表示を見られることは未確認である。今回の取得ではメール入力を求める一覧ページ（日本語）までで、添付資料にもログイン後の画面やデモのデータはない。https://crm.consilegy.com/demos?edition=demo-school&lang=en

Claude明示判定: 要修正

## 校正・推敲

判定は要修正です。Criticalはありませんが、Major 2件と要確認が残ります。

**確認できたこと(添付のCRM原典の写し、commit ac0701bで照合)**
- 音声の中身をCRMに保存していないこと。
- 英語の案内文とボタン名。
- chat.line.biz が開くこと、ボタンがLINE接続時だけ出ること。
- 確認済みにすると未確認一覧から外れること。
- カルテは最新20件であること。
- 確認の保存にはレッスン編集権限が要ること。

GitHubの原典は今回再取得すると404(非公開)だったため、写しでの照合にとどまります。

**残る問題**
- **Major:** LINE側でチャットがオフだった場合や保存期間を過ぎた場合に、音声が見つからないことがあります。その条件と対処が本文にありません。
- **Major:** CRMの時刻は日本時間ですが、本文に記載がありません。時刻で照合する手順なので、海外の講師が取り違える恐れがあります。
- **要確認:** 生徒が送った音声をLINE公式アカウントのチャット画面で再生できることは、LINEの一次情報でも実機でも確認できていません。根拠は製品内の案内文だけです。

**その他の確認**
- デモのURLは取得できました。
- 提供画像5点はすべて開きました。表紙とサムネイルに文字切れや目立つ不自然さはなく、プレビューは原稿と一致しています。
- 著者は組織名義で、本人監修の表示はありません。
- 本番URLの公開確認は公開後の別工程で、今回は実施していません。

既刊の「続きを読む」記事とは、写真・音声の注意点が一部重なります。ただし、時刻での照合、カルテから辿る方法、権限まで扱っているため、独立した記事として成り立つと判断します。

Claude session: `9d8b2296-6d98-4920-9ae3-9c07e34c286e`

### copy-1: Major / P02

> To listen, open the original message in LINE Official Account Manager.

理由: 元のメッセージが必ずLINEに残っている前提で書かれています。LINEの公式マニュアルでは、チャットの利用には「チャット」をオンにする必要があり、ファイル等の保存期間は無料の範囲で半年です(音声は明記がありません)。解説サイトには、オフの間の受信はチャット画面で確認できないという説明もあります。音声が見つからない場合の対処がないため、手順の途中で行き詰まります。

修正案: 条件と対処を足してください。例: "This works only if chat is turned on for the official account and the message is still within LINE's retention period. If you cannot find the recording, leave the CRM record unreviewed and ask the student to send it again." 期間を数字で書く場合は、LINEの公式ページを出典にし、音声が明記されていない点を踏まえてください。チャットがオフの間の受信の扱いは、公式情報か実機で確認してから断定してください。

確認根拠: https://www.lycbiz.com/jp/manual/OfficialAccountManager/chats/ (今回取得。チャットのオンが必要、保存期間は無料半年・チャットPro 5年) / https://help2.line.me/official_account_jp/web/categoryId/20008263/3/pc?lang=ja (今回取得。保存期間) / https://ligla.jp/blog/line-official/responsemessage/ (二次情報。オフ時は管理画面で確認不可)

対応状況: 未対応（原稿は変更していない）

### copy-2: Major / J14

> then match the message to the submission time shown in CRM.

理由: CRMは提出日時を日本時間で表示します。一方、LINEのチャット画面の時刻は閲覧端末の設定に従うと考えられます(この点は今回未確認です)。英語版の読者には日本国外の講師もあり得ます。時差に気づかないと、別の音声を聞いて確認済みにする恐れがあります。

修正案: 例: "CRM shows submission times in Japan time. If your device uses another time zone, convert before matching."

確認根拠: 添付原典 src/school-app/lib/render.ts L501-502(jstStampFull)、L941-942(jstStamp)。「日本時間で出す」とのコメントがあります。

対応状況: 未対応（原稿は変更していない）

### copy-3: Major / P03

> Find that student's chat in LINE, match the time and listen to the recording.

理由: 記事の核心は、生徒が送った音声をLINE公式アカウント側で聞けることです。根拠はCRM内の案内文だけで、LINE側の仕様は確認できていません。公式マニュアルのチャットのページには、音声の記載がありませんでした。これは誤りの指摘ではなく、未確認の指摘です。

修正案: 実際の公式アカウントで、ユーザー送信の音声を chat.line.biz で再生できるかを確認し、日時、端末、結果を記録してください。公式の説明があれば、それでも構いません。再生にダウンロードが必要なら、手順に書き加えてください。

確認根拠: 未確認。WebSearchで日英の検索をしましたが、LINEの一次情報は見つかりませんでした。https://www.lycbiz.com/jp/manual/OfficialAccountManager/chats/ に音声の記載はありません。添付原典の render.ts L905 は製品側の案内文です。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / P01

> **Homework inbox** on **Home** or **Tasks** shows the unreviewed submissions available to that viewer.

理由: 一覧に一度に見えるのは10枚で、描画されるのも50件までです。カードが見えないのは確認済みだから、とは限りません。

修正案: 例: "It shows up to 10 cards at a time; more appear as you clear them. A card you don't see has not necessarily been reviewed."

確認根拠: 添付原典 render.ts L922-934(INBOX_VISIBLE=10、INBOX_RENDERED=50)

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J19

> When **Open profile** appears on a homework card, it takes you to that student's profile.

理由: 章の見出しは「未確認カードが消えた場合」なので、カード上のボタンは使えません。カードがない場合のカルテの開き方も書かれていません。

修正案: 章の冒頭を "Open Students, choose the student, and look in Homework submissions" とし、Open profile の説明は、カードがまだある前の章へ移してください。

確認根拠: 添付原典 render.ts L973(ボタンはカード上)。既刊の英語版の確認取消記事は Students から開く手順を示しています。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / P02

> If saving fails or a connection error appears, reopen the record and check its status before treating it as reviewed.

理由: 原典では、保存中や通信エラーの文字列が画面側で日本語のまま設定されています。英語画面でも日本語で出る可能性があり、読者がエラーと気づけないおそれがあります。実画面では未確認です。

修正案: 英語表示を実画面で確認してください。日本語で出るなら、"(the message may appear in Japanese, for example 通信エラー)" を補ってください。

確認根拠: 添付原典 MockShell.tsx L858、L869、L878 / submission/review/route.ts、authz.ts L179

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J23

> An audio assignment arrived, but there is no play button

理由: assignment は講師が出す課題とも読めます。本文は audio submission、サムネイルは Audio homework です。

修正案: "An audio submission arrived, but there is no play button" か、"Audio homework arrived, but there is no play button" に揃えてください。

確認根拠: 本文と添付サムネイルの照合

対応状況: 未対応（原稿は変更していない）

### copy-8: Minor / J16

> Choose one recent audio submission. Use its student and time to find the original in LINE, listen, then return to that same record to mark it reviewed.

理由: 番号付きの手順1〜4と同じ内容を繰り返しています。末尾の指針も、前半の「確認済みは最後」と重なります。

修正案: 最終章は、権限と保存失敗時の確認に絞ってください。見出しは "Before you treat it as reviewed" などが考えられます。

確認根拠: 本文の「Match the student and submission time in LINE」章との照合

対応状況: 未対応（原稿は変更していない）

### copy-9: Minor / J08

> CRM does not store the audio content.

理由: 製品を指す場合は the CRM とするのが自然で、製品の英語表示もそうしています。

修正案: "The CRM does not store the audio content." とし、in CRM などの箇所も統一してください。

確認根拠: 添付の英語表示の実行結果 "Audio isn't stored in the CRM."

対応状況: 未対応（原稿は変更していない）

### copy-10: Minor / P05

> [Explore the Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-school&lang=en) to see the school edition's homework and review-status displays.

理由: リンク先は5業種のデモ一覧なので、どれを選ぶかが必要です。今回の取得ではページの文言が日本語で返りました。ブラウザでの英語表示は未確認です。

修正案: "choose Online schools" を足してください。あわせて lang=en の表示をブラウザで確認してください。

確認根拠: https://crm.consilegy.com/demos?edition=demo-school&lang=en (今回取得)。既刊の英語記事は choose Online schools と案内しています。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語の文末表現に固有の項目で、本文は英語。
- J02 / 問題なし: 末尾は指針の一文とデモ導線で、定型の締めはない。
- J03 / 問題なし: 冒頭は再生ボタンがない場面から始まり、時流を語る導入はない。
- J04 / 問題なし: Also や Moreover の連続はない。
- J05 / 問題なし: important などの反復はない。
- J06 / 問題なし: 過剰な共感や丁寧表現はない。
- J07 / 問題なし: 根拠のない誇張はない。
- J08 / 問題あり: 製品を指す CRM が無冠詞で繰り返される。Minorのfinding J08を参照。
- J09 / 問題なし: 命令文は手順の章に自然な範囲で使われている。内容の重複はJ16で扱う。
- J10 / 該当なし: 日本語の語尾に固有の項目。
- J11 / 問題なし: 英文の長さは適切で、読みにくい長文はない。
- J12 / 問題なし: 各文の主張は追える。
- J13 / 問題なし: 全文で主語と動詞の対応に誤りはない。
- J14 / 問題あり: 照合に使う submission time がどのタイムゾーンか示されていない。Majorのfinding J14を参照。
- J15 / 問題なし: 目立つ冗長表現はない。章をまたぐ反復はJ16で扱う。
- J16 / 問題あり: 最終章が手順1〜4をほぼ繰り返している。finding J16を参照。
- J17 / 問題なし: 疑問形の多用はない。
- J18 / 問題なし: 一文ごとの機械的な改行はない。
- J19 / 問題あり: 「カードが消えた場合」の章に、カード上のボタンの説明が入っている。finding J19を参照。
- J20 / 問題なし: 番号付き箇条書きは4手順だけに使われている。
- J21 / 問題なし: 本文、見出し、サムネイルの文字に誤字はない。
- J22 / 該当なし: 敬体・常体の区別は日本語固有。
- J23 / 問題あり: タイトルは assignment、本文は submission、サムネイルは homework となっている。finding J23を参照。
- J24 / 問題なし: 数字は latest 20 submissions と手順番号で、表記は一貫している。
- J25 / 問題なし: Revenue CRM、LINE Official Account Manager、画面ラベルの大文字表記は、原典の英語表示と一致する。
- J26 / 問題なし: スクール運営者に理解できる用語で書かれている。
- J27 / 問題なし: 語句単位の二重表現はない。
- J28 / 問題なし: 句読点、太字、アポストロフィは統一されている。
- P01 / 問題あり: タイトルと本文の主題は一致する。ただし未確認一覧の表示枚数の制限が抜けており、カードがない理由が確認済みだけに読める。Minorのfinding P01を参照。
- P02 / 問題あり: デモURLは取得でき、CRMの仕様は原典の写しと一致した。LINE側の利用条件が本文にない(Major)。英語画面でのエラー表示にも注意がある(Minor)。
- P03 / 要確認: 受信した音声をLINEのチャット画面で再生できることを、LINEの一次情報でも実機でも確認できていない。finding P03を参照。
- P04 / 問題なし: 外部の文章の引用や転載はない。写真は提供資料ではRecraft生成と記録されている。
- P05 / 問題あり: CRM仕様の記述は社内実装に基づく。デモ導線は、どのデモを選ぶかが書かれていない。Minorのfinding P05を参照。
- P06 / 問題なし: 表紙、サムネイル、比較画像2点、プレビューを開いた。主題と合い、文字切れや目立つ破綻はない。写真は操作の実証画像として使われていない。製品画面は画像では確認しておらず、原典の写しで照合した。
- P07 / 問題なし: 本人の見解や意図を装う記述はなく、著者は組織名義。
- P08 / 問題なし: 架空の体験、実績、数値はない。
- P09 / 問題あり: 最終章が手順と指針を繰り返している。finding J16を参照。
- P10 / 問題なし: 著者表示は Revenue CRM Customer Support で、本人の執筆や監修とは表示していない。本人確認済みとは扱わない。

