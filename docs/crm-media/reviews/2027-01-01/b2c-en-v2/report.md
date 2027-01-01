# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20270101/src/content/crm-media/en/graduating-students-are-missing-from-the-active-list.md
原稿SHA256: `690f439007025b65bd2597c47eda4267273e43516a210a09fca4cbdc46a06d01`
実行日時: 2027-01-01T02:35:39.197385+00:00

AI審査完了: True
AI審査上の未解決事項なし: True

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証（F01〜F12、P01〜P10）では、Critical・Major・Minorの指摘はなく、要確認の項目もありません。

本文の製品仕様は、添付された一次資料の原文の写しと照合し、一致しました。確認した内容は、ActiveとGraduatingの分離、0件でも表示される絞り込み、プロフィールの状態変更にGraduatingがないこと、表示の切替が記録を変えないことなどです。

原文の出所はcrmのmain 1f0722356e4459bea4d6d32f70c5129e26df68e4で、取得日時は2027-01-01T02:28:42Z、SHA256が付いています。今回GitHubから再取得はしておらず、ハッシュの再計算もしていません。

今回Webで実際に開いたのは次の2件です。
- 内部リンク先の出席回数ガイド（本文の説明と一致）。
- デモ一覧（取得結果は日本語表示で、オンラインスクールのカードを確認）。英語表記「Online schools」は、添付のスクリーンショットとdemos-client.tsxの写しで確認しました。

画像は提出された7点をすべて開いて確認しました。

次の点は実施しておらず、確認済みとはしていません。
- デモにログインした後の画面操作。製品挙動はソース原文で判断しています。
- 実HTMLでのalt属性。
- 公開後の本番反映（公開後の別工程）。

本人や人間の監修を受けた記事とは扱っていません。

Claude session: `adb88dea-6297-46bf-b094-35eb1b336351`

### 全項目の判定

- F01 / 問題なし: 本文の数値は「Graduation (+3 months)」と三か月コースの説明だけで、render.ts 832行の卒業予定（+pack_months ?? 3ヶ月）とhtml-en.ts 112行の写しに一致する。統計・金額・割合の主張はない。
- F02 / 問題なし: 根拠はcrm実装の原文の写し（commit 1f07223、取得日時とSHA256あり）と公開ページで、一次情報にあたる。GitHubの再取得はしていない。
- F03 / 問題なし: Revenue CRM、Students、Active、Graduating、All、Graduated、Paused、Online schoolsの表記は、html-en.ts、render.ts、demos-client.tsxの写しと一致する。実在の人名・役職名の主張はない。
- F04 / 問題なし: 公開日2027-01-01は本日およびプレビューの「Published January 1, 2027」と一致する。本文内に矛盾する時系列はない。
- F05 / 問題なし: 2027-01-01に取得したmainの原文の写しで確認した。students()の絞り込み、studentDetailFor()の状態選択肢（trial/active/paused/graduated/withdrawnのみ）、onChip()の表示切替が本文と一致する。原文の写しでの照合であり、Webでの再取得はしていない。料金・法制度の主張はない。
- F06 / 該当なし: 本文に引用文はない。画面ラベルはF03で確認した。
- F07 / 問題なし: 内部リンク /en/crm/media/b2c/profile-lesson-count-does-not-match-attendance/ は今回開け、回数と履歴の読み方という説明に合う。デモ一覧URLも今回開け、オンラインスクールのカードがある（取得結果は日本語表示。英語表示は添付スクリーンショットで確認）。本記事の公開URLの404は公開前のため想定内。
- F08 / 該当なし: 業界順位や導入実績をうたう表現はない。
- F09 / 問題なし: Graduatingが保存状態の一致による絞り込みで日付検索ではないこと（render.ts 352行）、先頭3つのチップは0件でも出ること（360行）、状態変更の選択肢にGraduatingがないこと（842〜850行）、表示切替が料金停止や送信をしないこと（MockShell.tsx 742〜752行）を確認した。回数バッジと履歴の注意は公開中のリンク先の説明とも整合する。
- F10 / 問題なし: 冒頭の場面は二人称の想定状況で、実話・顧客・調査結果・実績としては示していない。
- F11 / 問題なし: 仕様の説明と、確認や連絡を勧める助言（Ask、Compare、Do not）は文面で区別できる。推測を事実として書いた箇所はない。
- F12 / 問題なし: 日付の一致や授業の有無は「does not establish」「not proof」などで限定している。出典のない断定は見当たらない。
- P01 / 問題なし: タイトル、3つの絞り込みの見出し、本文は一致する。画像内の見出し「Graduating students missing from Active」も同じ趣旨。
- P02 / 問題なし: 数値、日付、製品名、画面名、本文の2つのURLを照合した。確認手段の区別はsummaryとF05、F07に記した。
- P03 / 問題なし: 本文とプレビューに仮置き文や未記入欄はない。本文の事実で未確認のまま残るものはない。
- P04 / 問題なし: 本文に引用・転載はない。画像はreview-contextの記録ではRecraft APIによる生成のイメージ写真で、実在の生徒・職員や操作画面の証拠としては使っていない。
- P05 / 問題なし: 自社製品の操作案内で、根拠ファイルはfrontmatterのsourcesに記録され、関連ガイドへのリンクがある。外部の統計や第三者の主張はなく、追加の参考文献は不要。
- P06 / 問題なし: カバー原画、サムネイル、800×420の切り抜き、全ページプレビュー、比較画像2点、デモ画面を開いて確認した。2人が書類を挟んで向き合う構図は終了前の面談という本文に合う。顔や見出しの欠けはなく、目立つ不自然な描写もない。デモ画面の画像は未ログインの一覧で、操作の証拠には使っていない。altの実HTMLは今回確認していない。
- P07 / 問題なし: 筆者表示は組織名のRevenue CRM Customer Supportで、個人の見解・体験や本人監修の表示はない。助言はソース原文の挙動の範囲内。
- P08 / 問題なし: 体験談、顧客の成果、実績の記述はない。
- P09 / 問題なし: 日付検索でないことと状態を変えないことは複数箇所で触れるが、定義、0件時の対処、日付不一致時の対処と役割が異なり、公開を妨げる重複ではない。
- P10 / 問題なし: 組織名義の操作案内として著者表示と内容が一致する。本人による確認は記録されておらず、本人監修済みとは扱っていない。本文にもそうした表示はない。

Claude明示判定: OK

## 編集レビュー

編集レビューの総合判定はOKです。Critical、Major、要確認はありません。

**Minorを残しても公開を妨げないと判断した理由**
指摘は5件で、段落のまとまり、軽い重複、担当者の呼び方、確認手順の言い回し、デモ導線の補足です。どれも事実の誤りや、生徒の記録を誤って変更させる記述ではありません。状態を変えない注意と、プロフィールからGraduatingに戻せない制約は本文に明記されています。

**確認したこと**
- 製品の挙動は、添付の原文抜粋（取得記録 2027-01-01T02:28Z、コミット1f07223、render.ts・MockShell.tsx・authz.ts・html-en.tsなど）と照合しました。非公開のGitHubは今回Webで再取得していません。
- 関連ガイドの公開ページとデモ一覧は、今回WebFetchで開けました。デモ内の画面操作はしていません。
- 提出画像7点はすべてReadで開きました。表紙とサムネイルに顔や文字の欠けは見当たらず、プレビュー本文は原稿と一致しています。
- 公開後の本番反映確認は別工程で、今回は実施していません。

Claude session: `c8cf4ba5-ea47-42ef-bb30-719a515871e6`

### editorial-1: Minor / S04

> Graduating remains available even when its count is zero. Start by checking the current view and the saved classification.

理由: 0件でもボタンが出る話、確認の開始点、状態を戻せない制約が1段落に続き、つながりが弱い。「saved classification」は前後の「saved status」と呼び方も違う。

修正案: 1文目を前の段落に移す。戻せない制約は独立した段落にし、2文目は削るか「saved status」にそろえる。

確認根拠: 本文第1章。0件でも表示されることはrender.ts 359〜360行の添付原文と一致する。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / S05

> This list has no date-range search for expected graduation dates.

理由: 同じ章の見出し「not a date-range search」と第1段落で、すでに同じ内容を述べている。

修正案: この末尾の1文を削る。直前の「Return to All and compare the roster with the course periods you already know.」は残す。

確認根拠: 本文第2章の見出し、第1段落、最終段落。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / R06

> Ask the school operator to check the record instead of changing its status just to find it in a list.

理由: 「school operator」が、教室内の運営担当なのか、サービス提供側なのかが読者に分かりにくい。

修正案: 意図が教室内の管理担当なら「Ask the person who manages your school's records to check it …」のように書く。特定の役割が状態を復元できるとは書き足さない。

確認根拠: 本文第1章と末尾。添付資料には、この画面でGraduatingに戻せる役割を示す根拠がない。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R10

> Check whether the record appears in Active, Graduating or All, then compare the profile's expected end date with the school's agreed course period.

理由: 登録がある生徒はAllにも出るため、3つを並列にすると判別の仕方が曖昧になる。ActiveにもGraduatingにもない場合に何を見るかも示されていない。

修正案: 「Check whether the record appears under Active or Graduating. If it is in neither, find it under All and check the status shown in the profile without changing it. Then compare …」とする。

確認根拠: render.ts 362行（Allは全件）、381行（各フィルターの対応）、829行（プロフィール上部の状態表示）の添付原文。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R11

> Select **Online schools** from the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo-school&lang=en).

理由: デモで何を確かめるのかが示されず、導線が唐突。共有デモで状態を変えない注意もここにはない。

修正案: 「To see the Graduating and All filters, select **Online schools** from the … demo list. Switch views without changing student statuses.」とする。

確認根拠: https://crm.consilegy.com/demos?edition=demo-school&lang=en を今回WebFetchで開けた。demo-auth-state.jpgでもOnline schoolsのカードを確認した。デモ内は未操作。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名の「Activeにいない卒業間近の生徒」に、冒頭、Graduatingの絞り込み、Allでの確認が対応している。
- S02 / 問題なし: 冒頭2段落で状況を示し、「Graduating、次にAllを見る。状態は変えない」という答えを出している。
- S03 / 問題なし: 探し方、フィルターの限界、面談準備、最初の行動の順で、必要な情報が先にある。
- S04 / 問題あり: 章の順序は妥当だが、第1章の第3段落に別の話題がまとまっている。S04のMinor参照。
- S05 / 問題あり: 日付の範囲検索ではないという説明が、第2章の見出し・第1段落・末尾で重なる。S05のMinor参照。
- S06 / 問題なし: 誤解しやすい状態と日付の違いを扱う第2章が最も厚く、他の章は役割に見合う分量。
- S07 / 問題なし: 操作、判別、準備、行動で章の作りが異なる。
- S08 / 問題なし: 別フィルターであることはrender.tsのbuckets（349・352行）、戻せないことは状態変更の選択肢（845〜849行）が根拠で、飛躍はない。
- S09 / 問題なし: 状態と終了日を区別し、件数0や履歴の欠落を不存在の証明にしていない。
- S10 / 問題なし: 一般論の前置きがなく、具体的な場面から始まる。
- S11 / 問題なし: レッスン回数バッジや料金・送信の注意は、終了前面談の準備で起きる誤判断に関係している。
- S12 / 問題なし: 末尾は要約の繰り返しではなく、1人分を確認する行動と、見つからない場合の対応を示している。
- C01 / 問題なし: 根拠を曖昧にする量や効果の表現はない。
- C02 / 問題なし: 画面名、フィルター名、3か月コースの表示名Graduation (+3 months)を示している（html-en.ts 112行）。数字の創作はない。
- C03 / 問題なし: 件数を月内の面談件数とみなせないこと、状態を戻せないことなど、実務上の示唆がある。
- C04 / 問題なし: 状態による絞り込み、終了日、状態変更の制約を突き合わせた分析がある。体験談の創作はない。
- C05 / 問題なし: プロフィールの状態変更にGraduatingがないという製品固有の判断材料がある。
- C06 / 問題なし: 終了日が近いのにActiveのままという例が、状態と日付の違いの理解に役立つ。
- C07 / 問題なし: 「A learner can have」などの一般的な想定として書かれ、実話の体裁ではない。
- C08 / 問題なし: 日付検索がないこと、状態を戻せないこと、件数は読み込んだ名簿の範囲であることを示している。
- C09 / 問題なし: スクール運営の担当者向けの深さで適切。英語は概ね自然で、日本市場固有の制度や価格の主張はない。担当者の呼称はR06で扱う。
- C10 / 問題なし: 見つからない理由と、件数が当てにならない理由を説明している。
- C11 / 問題なし: Graduating、All、プロフィールの日付、合意した受講期間の順で確認する基準がある。
- R01 / 問題なし: 終了前の面談を準備するスクール担当者が対象だと冒頭で分かる。
- R02 / 問題なし: Activeにいない理由と探し方に答えている。
- R03 / 問題なし: 削除や退会を疑う前に表示条件を確認する、という価値が第1段落で伝わる。
- R04 / 問題なし: 短い記事で、軽い重複（S05）は離脱を招くほどではない。
- R05 / 問題なし: 理解に必要なフィルターの条件、件数の意味、状態変更の制約がそろっている。Graduatingが設定される経緯は資料になく、本文も断定していない。
- R06 / 問題あり: 「school operator」が誰を指すかの説明がない。R06のMinor参照。
- R07 / 問題なし: 状態フィルターと日付検索の対比が理解を助ける。
- R08 / 問題なし: 4つの見出しで、選ぶ操作、限界、準備、最初の行動が分かる。
- R09 / 問題なし: 見出し、太字の画面名、短い段落で探しやすい。プレビュー画像でも確認した。
- R10 / 問題あり: 次の行動は示されているが、「Active, Graduating or All」の判別と、Allだけにある場合の見方が曖昧。R10のMinor参照。
- R11 / 問題あり: デモ一覧へのリンクは今回開けたが、開く目的の説明がない。R11のMinor参照。

Claude明示判定: OK

## 校正・推敲

校正・推敲工程の総合判定はOKです。Critical・Majorと要確認はなく、Minorが3件あります。

Minorの内容は、用語の揺れ、同じ趣旨の繰り返し、硬い英語表現1か所です。いずれも読者の操作や事実の理解を誤らせないため、公開は妨げないと判断しました。

事実の照合:
- 製品挙動は、提出された原文抜粋（crm 1f072235、取得日時・SHA256・行番号付き）で照合しました。対象は絞り込みの条件、Graduatingの常時表示、プロフィールの状態の選択肢、画面の英語表記などです。
- 非公開リポジトリのため、私がWebで再取得したものではありません。
- 内部リンク先の記事とデモ一覧は、今回Webで開きました。デモ一覧の英語表示は、提出画像で確認しました。

画像は7点すべてを開き、構図、顔や文字の欠け、見出しと本文の一致に問題がないことを確認しました。alt属性、OGなどのHTMLと、公開後の本番反映は今回の確認範囲外で、別工程です。

この審査は人の監修や本人確認の代わりではありません。

Claude session: `4d572d19-1e04-47e7-b52c-0d0e2e7d889b`

### copy-1: Minor / J23

> Start by checking the current view and the saved classification.

理由: 同じ「状態」を saved status、recorded status、saved classification と呼び分けています。classification は別の項目があるように読める余地があります。終了日も expected graduation date、scheduled end date、expected end date と揺れています。

修正案: この文は「Start by checking the current view and the student's saved status.」にします。状態は saved status、日付は expected graduation date にそろえると読みやすくなります。

確認根拠: 本文内の表記を比較しました。状態の値は提出原文 render.ts 348-357行の status です。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/school-app/lib/render.ts （非公開のためWebでは再取得せず、提出された写しで確認）

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / P09

> This list has no date-range search for expected graduation dates.

理由: 同じ章の見出しと冒頭で、日付範囲の検索ではないことをすでに説明しています。状態を変えて探さないという注意も、冒頭と最初の章でほぼ同じ言い回しです。

修正案: この一文を削除します。状態変更の注意は、復元できないという理由を示している最初の章を残し、冒頭は「Look in Graduating, then All.」程度に短くできます。安全上の念押しとして残すことも可能です。

確認根拠: 本文内の比較です。日付検索がないこと自体は、提出原文 render.ts 347-364行の絞り込み定義と矛盾しません。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/school-app/lib/render.ts （写しで確認）

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J08

> to decide that the contracted lessons have been consumed.

理由: レッスンについての consumed は硬く、直訳調に読めます。意味は通じます。

修正案: 「to decide that all the contracted lessons have been used.」にします。

確認根拠: 英語表現の判断のため、外部URLはありません。リンク先の記事でも sessions used という表現を使っています。https://consilegy.com/en/crm/media/b2c/profile-lesson-count-does-not-match-attendance/

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語の定型句の項目で、英語記事には当てはまりません。英語側にも過度なぼかし表現は見当たりません。
- J02 / 問題なし: 末尾はデモ一覧への具体的な案内で、定型の締めはありません。
- J03 / 問題なし: 冒頭は生徒がActiveにいない場面から始まり、時代背景のような前置きはありません。
- J04 / 問題なし: Also、Furthermoreなどの追加の接続語は連続していません。alsoは単発の使用です。
- J05 / 問題なし: importantなどの強調句の反復はありません。
- J06 / 問題なし: 過剰な共感や丁寧表現はありません。
- J07 / 問題なし: 誇張表現はありません。件数の限界は not a reliable count などと控えめに書かれています。
- J08 / 問題あり: レッスン回数の段落の consumed がやや直訳調です。J08のMinor指摘を参照してください。ほかの英文は自然です。
- J09 / 問題なし: Do not で始まる注意文は複数ありますが、対象が異なり、単調な反復にはなっていません。
- J10 / 該当なし: 日本語の語尾の項目です。
- J11 / 問題なし: 英文は概ね短く、長い括弧を含む日付確認の文も一読で理解できます。
- J12 / 問題なし: 一文に過度な主張を詰め込んだ箇所はありません。
- J13 / 問題なし: 全段落で主語と動詞の対応を確認しました。
- J14 / 問題なし: That learner、Those students、those controls、If they differ の指示先は文脈で特定できます。
- J15 / 問題なし: 語句の単位で目立つ冗長さはありません。内容の反復はP09で扱います。
- J16 / 問題あり: 日付範囲検索がないことと、状態を変えないという注意が繰り返されています。P09のMinor指摘を参照してください。
- J17 / 該当なし: 日本語の体言止め・疑問形の項目です。英文に不自然な断片文や疑問文はありません。
- J18 / 問題なし: 一文ごとの機械的な改行はありません。プレビューでも確認しました。
- J19 / 問題なし: 段落と見出しは、絞り込み、日付、プロフィール、最初の一件の順に区切られています。
- J20 / 問題なし: 箇条書きは使われていません。
- J21 / 問題なし: 本文、見出し、サムネイルの文字に誤字脱字は見当たりません。
- J22 / 該当なし: 日本語の敬体・常体の項目です。英語の文体は二人称と命令形で一貫しています。
- J23 / 問題あり: 状態と終了日を指す語が揺れています。J23のMinor指摘を参照してください。
- J24 / 問題なし: three-month と画面ラベルの +3 months は用途に応じた表記で、矛盾しません。
- J25 / 問題なし: Revenue CRM、Active、Graduating、All、Graduated、Paused、Students の大文字表記は一貫しています。提出原文の英語辞書とデモ画像の表記にも合います。
- J26 / 問題なし: roster、status filter、workspace は学校の運営担当者に理解できる水準です。
- J27 / 問題なし: 句の中の二重表現はありません。
- J28 / 問題なし: 句読点と括弧は一貫しています。画面名は太字で示されています。
- P01 / 問題なし: タイトル、3つの見出し、本文は一致しています。サムネイルの短縮見出し missing from Active も趣旨が同じです。
- P02 / 問題なし: 絞り込み条件（render.ts 348-360行）、状態の選択肢（844-850行）、ラベル（html-en.ts 42行・112行）を提出原文の写しで照合しました。内部リンク先とデモ一覧は今回Webで開き、日付2027-01-01はプレビューと一致します。
- P03 / 問題なし: 仮置きの文章はなく、本文の製品挙動の主張は提出原文で裏づけられます。
- P04 / 問題なし: 外部からの引用や転載はありません。画像は提出資料でRecraft APIによる生成と説明された挿絵写真で、実在の顧客や画面写真としては提示されていません。
- P05 / 問題なし: 製品の操作説明で、外部の統計や文献に依拠する主張はありません。関連ガイドへのリンクがあり、frontmatterに実装の出典が列挙されています。
- P06 / 問題なし: カバー、サムネイル、800x420の切り抜き、全体プレビュー、比較画像2点、デモ画像を開きました。面談らしい2人の場面は本文と合い、顔や文字の欠けはありません。alt属性はHTMLが未提供のため、この判定に含めていません。
- P07 / 問題なし: 著者は組織名義で、個人の見解や本人監修の表示はありません。
- P08 / 問題なし: 架空の顧客、体験、実績、数値はありません。冒頭は You で始まる一般的な場面設定です。
- P09 / 問題あり: 日付範囲検索でないことと、状態を変えない注意に重複があります。P09のMinor指摘を参照してください。
- P10 / 問題なし: Customer Support名義の操作ガイドとして文体と内容が一致しています。本人確認済みという表示はなく、本人の確認は受けていないものとして扱います。

