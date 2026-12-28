# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261229/src/content/crm-media/en/photo-homework-shows-no-image.md
原稿SHA256: `b263a79e68f881cc1d72d471ca393ae6bf6536f0811dd1b318a91f03716fc14c`
実行日時: 2026-12-28T22:19:36.121802+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: 要修正

## 事実検証

総合判定は要修正です。未解決のMajorが1件（F09）、要確認が1件（F05）あります。

**Major（F09）**: 英語表示の写真カードとカルテの案内文は、日本語のまま表示される可能性が高いのに、本文は触れていません。
- 添付の html-en.ts 抜粋にある案内文の翻訳パターンは、音声用だけです。
- 実関数のローカル実行も音声しか試していません。
- 2026-11-24付の既刊英語記事は、写真などの案内は日本語のままの場合があると書いています。

**確認できた内容（添付のCRM原典の写し、commit ac0701b で照合。GitHubからの再取得はしていません）**
- 写真の中身をCRMに保存しないこと
- 未確認カードは一度に10枚まで表示し、担当種別で絞ること
- カルテは最新20件まで表示すること
- JST表示
- LINEボタンの表示条件
- レッスン編集権限が必要なこと

**今回Webで再取得した内容**
- LINE公式チャットマニュアル（2026.08.18更新）: 保存期間は半年とチャットPro 5年で、チャットは「オン」が必要です。
- デモ一覧: 取得できた表示は日本語で、「オンラインスクール」のカードがあります。英語名「Online schools」は添付の demos-client.tsx で確認しました。

**画像とプレビュー**: 5点すべてを開いて確認しました。プレビューの本文は原稿と一致し、残る指摘は改善任意（Minor 2件）です。

公開後の本番反映の確認は別工程で、今回は実施していません。

Claude session: `ca45247b-c125-4e24-a567-6f5ffcf81830`

### facts-1: Major / F09

> For photo submissions, the card explains that the content is not stored in CRM and asks you to select the student in LINE Official Account Manager.

理由: 英語記事の読者は、英語画面に英語の案内が出ると理解する。しかし提供された html-en.ts の抜粋にある案内文の翻訳は「音声の中身は…」のパターンだけで、写真用は見当たらない。ローカル実行の確認も音声だけである。既刊の英語記事（long-homework-looks-cut-off-before-the-last-paragraph）は、写真、動画、ファイルの案内は日本語のままの場合があると明記している。そのとおりなら、読者は案内を見つけられないか読めない。カルテについての「Photo entries there also direct you to LINE to check the content.」にも同じ問題がある。

修正案: ac0701bの tr() に写真の案内文「写真の中身はCRMに保存していません。LINE公式アカウントマネージャーのチャットで、〇〇 さんを選んで確認してください。」を通して確認する。日本語のままなら、該当文の直後に次を加える。「On the English screen, this photo notice may still appear in Japanese. It begins 写真の中身はCRMに保存していません (“The photo content is not stored in CRM”).」第3章のカルテの説明にも適用する。英訳されることが確認できた場合は、その実行結果を証拠に追加し、本文は変えない。

確認根拠: 添付evidenceの src/school-app/lib/html-en.ts L200–216（L206–207は音声のみ）、「英語表示の実関数をローカル実行」の結果（音声のみ）、既刊 en 記事の「The on-screen instructions for photo, video, and file submissions may still be in Japanese.」。html-en.ts の全文は提供されておらず、非公開リポジトリのため今回の再取得はしていない。

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / P09

> Text stored in CRM can be read there. Photos, audio, videos and files have a different route because their content is not stored in CRM. Knowing which format you are checking prevents a search for an in-app preview that does not exist.

理由: 冒頭と第1章で説明した内容の繰り返しで、「未確認カードが消えた場合」という章の主題からも少し外れる。理解を誤らせるものではないため、公開は妨げない。

修正案: 最後の一文を削るか、段落を「Text submissions can be read in the profile; photo, audio, video and file content cannot.」の一文にまとめる。

確認根拠: 原稿の冒頭第2段落、第1章第2段落、第3章の比較。内容自体は render.ts L503–508 と一致する。

対応状況: 未対応（原稿は変更していない）

### facts-3: Minor / P06

> title: "Photo homework arrived, but the image is missing"

理由: 表紙写真は、人物が壁際の色面パネルをスマートフォンで撮影している場面に見える。記事の主題である、届いた写真をLINEで確認する場面とは少しずれる。サムネイルでは斜めの区切りがスマートフォンの端にかかる。装飾画像であり、製品画面や実例とは示していないため、公開は妨げない。

修正案: 差し替えや調整をする場合は、講師が手元の画面を見ている構図にするか、サムネイルの写真位置を右へ寄せてスマートフォン全体を見せる。

確認根拠: covers/photo-homework-shows-no-image.webp、thumb/en の2026a画像、preview-b2c-en.jpg を Read で確認した。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: 数値は10枚（render.ts の INBOX_VISIBLE=10）、最新20件（slice(0,20)）、半年と5年（LINE公式マニュアルを今回取得）の4つで、いずれも根拠と一致する。コードは添付の原典の写しで照合した。
- F02 / 問題なし: 製品の挙動はCRM実装の原文の写し（commit・SHA・行番号・取得日時あり）、LINEの仕様は公式マニュアルを根拠にしている。
- F03 / 問題なし: Revenue CRM、LINE Official Account Manager、Homework inbox、Homework submissions、Mark as reviewed、Open profile は i18n-data.ts と実行結果に一致する。Online schools は demos-client.tsx の CARD_TITLE に一致する。人名と役職名はない。
- F04 / 問題なし: 公開日2026-12-29は、原典の取得（12-28 UTC）およびマニュアルの更新日（2026.08.18）と矛盾しない。JSTの記述は jst.ts と一致する。
- F05 / 要確認: LINEの保存期間とチャット設定は今回の取得で確認した。一方、ac0701bの英語画面で写真の案内文がどの言語で出るかは、提供された抜粋と実行結果（音声のみ）では確定できない。対応は F09 の指摘。
- F06 / 該当なし: 本文に原典からの直接引用文はない。LINEマニュアルは要約で、内容は原文と一致する。
- F07 / 問題なし: LINE公式マニュアルとデモ一覧（crm.consilegy.com/demos?edition=demo-school&lang=en）を今回開き、説明に合うページであることを確認した。デモの認証後の画面は未確認だが、本文はそこまでを約束していない。
- F08 / 該当なし: 業界順位や導入実績などの主張はない。
- F09 / 問題あり: 英語画面での写真の案内文について、日本語表示の可能性を示さず、英語で説明されるように読める。同IDの指摘（Major）を参照。そのほかの操作説明は render.ts、review/route.ts、webhook/route.ts と一致する。
- F10 / 問題なし: 冒頭の教師の場面は一般的な状況の説明で、実話、人物、調査結果、実績としては示していない。
- F11 / 問題なし: 記録の意味（到着を示すだけで内容確認ではない）と運用上の助言は、命令形などで仕様の記述と区別できる。
- F12 / 問題なし: 保存期間は公式マニュアルへのリンク付き。音声の再生手順など、裏付けのない操作は書いていない。
- P01 / 問題なし: タイトル、見出し、本文、サムネイルの見出し「Where is the image?」は、画像がCRMになくLINEで見るという内容で一貫している。
- P02 / 問題なし: 数値、日付、固有名詞、本文の2つのURLは照合した。画面の表示言語の未確認は F05 と F09 に記録した。
- P03 / 問題なし: 原稿とプレビューに仮置きの文章はない。表示言語に関する未確認は F05 に記録した。
- P04 / 問題なし: 長文の転載はなく、LINE資料は要約とリンクのみ。画像は提出資料の記録では Recraft API による生成で、実在の顧客や提出物として扱っていない。
- P05 / 問題なし: LINEの保存期間には公式マニュアルを明記している。製品仕様は自社の操作解説で、内部の根拠は front matter の sources にある。
- P06 / 問題あり: プレビュー、表紙、サムネイル、比較画像2点を Read で確認した。文字切れや不自然な描写はないが、写真は課題を見る場面ではなく撮影する場面に見える。同IDの指摘（Minor）を参照。製品画面の証拠としては使っていない。
- P07 / 問題なし: 個人の見解や意図を示す記述はなく、運用上の助言は組織名義の製品解説の範囲にある。
- P08 / 問題なし: 体験談や実績の創作はない。写真は本文の操作証拠として掲載していない。
- P09 / 問題あり: 「中身はCRMにないのでLINEで見る」という説明が、冒頭、第1章、第3章で繰り返される。同IDの指摘（Minor）を参照。既刊記事とは主題が異なり、独立記事として成り立つ。
- P10 / 問題なし: 著者は Revenue CRM Customer Support の組織名義で、本人の執筆や監修とは表示していない。本人確認済みとも扱わない。

Claude明示判定: 要修正

## 編集レビュー

判定は要修正です。Criticalはなく、Majorが1件、Minorが5件あります。

**Major（R05）**
- 英語画面では、写真提出の案内文が日本語のまま表示される可能性が高いのに、本文が触れていません。
- 添付の html-en.ts の抜粋にある案内文の英訳パターンは音声用だけです。実関数の実行記録も音声のみです。
- 同じ媒体の既刊英語記事は「写真・動画・ファイルの案内は日本語のままの場合がある」と明記しています。
- 写真の文言で実表示を確認し、日本語なら注記を足してください。英訳されると確認できた場合は、その記録を添えて再提出してください。

**照合できた点（添付のCRM原典の写し ac0701b による。今回Webで再取得したものではありません）**
- 写真の中身はCRMに保存されません。
- 未確認カードは10枚まで表示され、担当種別で絞られます。
- LINEボタンは接続済みのときに chat.line.biz を開きます。
- 時刻はJSTで表示され、カルテは最新20件です。
- 確認済みの保存にはレッスン編集の権限が必要です。

**今回Webで取得した点**
- LINE公式チャットマニュアル（2026.08.18更新）の保存期間（無料は半年、チャットProは5年）とチャットのオンが必要という記述は、本文と一致します。
- デモ一覧にはオンラインスクールのカードがあります。取得結果は日本語表示で、英語名「Online schools」はコードの写しで確認しました。

**画像とプレビュー**
- 表紙・サムネイル・比較画像・プレビューはReadで確認し、目立つ不自然な描写や本文との矛盾は見当たりません。
- 表紙は作品を撮影している構図ですが、装飾写真の範囲と判断しました。

本番公開後の反映確認は別工程で、未実施です。

Claude session: `9e01b32d-7a6e-4d1e-ae2a-631ea2462029`

### editorial-1: Major / R05

> For photo submissions, the card explains that the content is not stored in CRM and asks you to select the student in LINE Official Account Manager.

理由: 英語版の読者は、英語の案内文が出ると受け取る。しかし添付の英訳コードの抜粋では、この案内文の英訳パターンは音声用しか確認できない。写真の文は生徒名を含むため、固定の辞書では一致しない。日本語のまま表示されると、読者は本文の言う案内を見つけられず、読むこともできないおそれがある。カルテの写真行（本文の「Photo entries there also direct you to LINE」）も同じ文を使う。

修正案: 写真の文言（写真の中身はCRMに保存していません。…）を英語表示の実関数に通すか、英語プレビューで実表示を確認する。日本語のままなら、該当文の後に次を足す。「In the English interface, this instruction may still appear in Japanese. It tells you that the photo is not stored in CRM and to check it in that student's chat in LINE Official Account Manager.」英語で表示されると確認できた場合は、その記録を審査資料に添える。

確認根拠: 添付原典 https://github.com/seikoymgc/crm/blob/ac0701bcf638ffd470b70462ecfed02d067b67a1/src/school-app/lib/html-en.ts のL200-216（音声のパターンのみ。L217-268は未提供）、同L276-294のtr()、render.ts L905・L957。実行記録も音声のみ。既刊 en/long-homework-looks-cut-off-before-the-last-paragraph に「The on-screen instructions for photo, video, and file submissions may still be in Japanese.」とある。写真の実表示は今回未確認（非公開リポジトリ・認証画面のため）。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / C11

> Return to the same submission in CRM and select **Mark as reviewed**.

理由: 本文は、写真が指定の課題とは限らないと述べている。しかし手順は写真を見たら確認済みにする流れだけで、課題でない写真だった場合や、元の写真が見つからない場合にどうするかが書かれていない。冒頭の再提出を頼む前の確認という話も、判断の終点がない。

修正案: 手順の後に、本文の範囲で分岐を足す。例：「If the photo is not the assigned work, or you cannot find the original, leave the submission unreviewed and check with the responsible teacher before asking the student to send it again.」

確認根拠: 本文第1章「It does not prove that the image is the assigned work」との照合。webhook route.ts L260により、写真・動画などは常に提出として記録される（添付原典の写し）。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / S04

> When **Open profile** appears on a homework card, it takes you to that student's profile.

理由: 章の前提は未確認カードが消えた場合なのに、カード上のボタンを説明していて、読者が一瞬混乱する。

修正案: この1文を第1章の「If a card is missing, open the profile from **Students** to check.」の近くへ移す。第3章は「The profile shows only the latest 20 submissions, …」から続ける。

確認根拠: render.ts L969-973（Open profileは未確認カード内のボタン）とL988（確認済みは一覧から外れる）。添付原典の写しで確認。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / S05

> Knowing which format you are checking prevents a search for an in-app preview that does not exist.

理由: メディアの中身はCRMに保存されないという説明は、冒頭と第1章で済んでいる。この段落は同じ内容の繰り返しで、第3章の主題（カルテでの探し方）からも外れる。

修正案: 「Text stored in CRM can be read there.」から始まる段落を削るか、形式による違いの1文だけを第1章に統合する。

確認根拠: 本文の冒頭2段落と第1章との照合。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R06

> This guide concerns one-to-one chats.

理由: 限定する理由が分からない。公式マニュアルではグループ・複数人トークの保存期間が大きく短い。また、英語記事から張るリンク先が日本語ページであることも示されていない。

修正案: 「These periods apply to one-to-one chats; group chats have much shorter periods.」とし、リンク文言を「official LINE chat manual (in Japanese)」にする。

確認根拠: https://www.lycbiz.com/jp/manual/OfficialAccountManager/chats/ を今回WebFetchで取得。グループ・複数人トークは画像・動画が2週間、ファイルが1週間。更新日は2026.08.18。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / R11

> Choose **Online schools** in the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo-school&lang=en).

理由: デモで何を見るのかが示されておらず、記事の作業とのつながりが弱い。下に共通のCTAもあるため、本文の1文は唐突に読める。

修正案: 確認済みの範囲にとどめて目的を添える。例：「To explore the school edition, choose **Online schools** in the Revenue CRM demo list.」写真カードが見られるとは約束しない。

確認根拠: https://crm.consilegy.com/demos?edition=demo-school&lang=en を今回取得し、オンラインスクールのカードを確認した。認証後の画面は未確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名の「写真が届いたが画像がない」に、冒頭と手順でLINEの元メッセージを見るという答えが対応している。サムネイルの見出しとも整合する。
- S02 / 問題なし: 第2段落で、CRMは写真を保存せずLINE公式アカウントマネージャーで開くと答えている。
- S03 / 問題なし: 所在、照合手順、カードが消えた場合の順で、必要な情報を優先している。
- S04 / 問題あり: 「カードが消えた場合」の章に、カード上のOpen profileの説明が入っている。finding S04を参照。
- S05 / 問題あり: 第3章の形式説明が冒頭・第1章と重複している。finding S05を参照。
- S06 / 問題なし: 中心となる照合手順と、権限・接続の条件に十分な分量がある。
- S07 / 問題なし: 説明、番号手順、例外対応、最初の一歩と、章の構造は一様ではない。
- S08 / 問題なし: 受信記録は内容確認の証明にならないという主張は、webhook（L260-272）とreview APIの分離から導ける。
- S09 / 問題なし: 因果や相関を推定する記述はない。
- S10 / 問題なし: 前置きや一般論による水増しはない。章内の反復はS05で指摘した。
- S11 / 問題なし: 保存期間や権限の説明は、元の写真を確認する作業に関係している。
- S12 / 問題なし: 末尾は、1件を通して試す行動と権限・保存エラー時の対応を加えており、単なる反復ではない。
- C01 / 問題なし: 曖昧な量や効果の語を多用していない。
- C02 / 問題なし: 画面名、10枚、20件、JST、半年・5年が具体的で、原典の写しおよび今回取得したLINEマニュアルと一致する。
- C03 / 問題なし: 時刻と生徒の照合、CRMとLINEの権限が別であること、保存期間など実務上の示唆がある。
- C04 / 問題なし: 到着記録と内容確認を分けて扱うという分析があり、実装とLINE公式資料を組み合わせている。本人の体験は装っていない。
- C05 / 問題なし: 既刊の全文展開記事にも写真はLINEで見るという短い記述はある。本稿は時刻照合、権限、ボタンが出る条件、保存期間を加えていて、独立した情報価値がある。
- C06 / 問題なし: 1件の写真提出を追う番号手順が理解を助ける。
- C07 / 該当なし: 架空の事例を実話として紹介していない。冒頭の場面は一般的な状況の提示である。
- C08 / 問題なし: 閲覧者による表示条件、20件の上限、LINEの権限、保存期間、保存エラーを示している。
- C09 / 問題なし: 教室の講師向けとして難度は適切である。
- C10 / 問題なし: 中身がCRMに保存されないという理由と、記録と確認が別である理由を説明している。
- C11 / 問題あり: 写真が課題でない場合や、元の写真が見つからない場合の扱いがない。finding C11を参照。
- R01 / 問題なし: スクール版で課題を確認する講師が対象であることが冒頭から分かる。
- R02 / 問題なし: 画像がどこにあり、どう確認して記録するかに答えている。
- R03 / 問題なし: 最初の2段落で、待っても表示されない理由と確認先が伝わる。
- R04 / 問題なし: 全体は短く読み切れる。部分的な反復はS05のMinorとした。
- R05 / 問題あり: 英語画面で写真の案内文が日本語表示になりうることの説明がない。実表示は未確認である。finding R05を参照。
- R06 / 問題あり: 1対1チャットに限る理由と、リンク先が日本語であることの説明がない。finding R06を参照。
- R07 / 問題なし: テキストとメディアの確認経路の比較と番号手順が理解を助ける。
- R08 / 問題なし: 4つの見出しで、未表示は未提出ではない、時刻で照合、カルテを使う、1件通すという要点が分かる。
- R09 / 問題なし: 状況別の見出しと番号手順で情報を探しやすい。プレビューでも確認した。
- R10 / 問題なし: 通常の流れでは、元の写真を見てから確認済みにする行動が明確である。例外の分岐はC11で指摘した。
- R11 / 問題あり: 末尾のデモ導線に目的の説明がない。finding R11を参照。

Claude明示判定: 要修正

## 校正・推敲

校正・推敲の総合判定は「要修正」です。未解決のCriticalはありません。Majorが1件、確認不能な点が残っています。

**Major（P02・P03）**
- 本文は、写真提出のカードに「CRMに保存していないのでLINEで生徒を選ぶ」という案内が出ると書いています。
- 英語画面でこの案内が英語になるかは、添付原典で確認できません。抜粋にある英訳パターンと実行結果は音声の分だけです。
- 既刊の英語記事は、写真・動画・ファイルの案内は日本語のままかもしれないと明記しています。英語読者が案内を読めない可能性があります。

**今回確認できたこと**
- LINE公式チャットマニュアルは今回Webで再取得し、保存期間（半年／チャットProオプションで5年）とチャットをオンにする前提を照合しました。
- デモ一覧も今回取得し、オンラインスクールのカードがあることを確認しました。取得結果は日本語表示で、英語表記「Online schools」は添付原典で照合しました。
- CRMの実装は、添付の原文写し（commit ac0701b）で照合しました。WebでのGitHub再取得はしていません。
- 提供画像5点はすべてReadで開きました。

**Minor**
指示語、LINEの呼び方、言い回し、重複、日本語の出典であることの明示です。公開を妨げませんが、Majorの修正と一緒に直すことを勧めます。

公開後の本番反映確認は別工程で、今回は実施していません。

Claude session: `4fb5ea18-e54c-4e0c-ad38-0cf12d158fbd`

### copy-1: Major / P02

> For photo submissions, the card explains that the content is not stored in CRM and asks you to select the student in LINE Official Account Manager.

理由: 英語版の読者は英語画面を使う想定です。添付の html-en.ts の抜粋にある英訳パターンは音声の案内だけで、実関数の実行結果も音声のみです。写真の案内が英訳される根拠がありません。既刊の英語記事は、写真・動画・ファイルの画面案内は日本語のままかもしれないと書いています。日本語で表示される場合、読者は本文の言う説明を画面で読み取れません。第3節の Photo entries there also direct you to LINE も同じ前提です。

修正案: 最新の原典で、写真の案内文を英訳関数（tr / translateHtmlEn）に通して出力を記録してください。日本語のままなら、この文の後に次の一文を足します。"In the English interface, this instruction may still appear in Japanese." 英訳されると確認できた場合は、現文のままで構いません。その場合は実行結果を証拠に追加してください。

確認根拠: 添付原典 src/school-app/lib/html-en.ts L205–207（音声専用パターン）、render.ts L905・L957（案内文は日本語の原文）、「英語表示の実関数をローカル実行」（写真の例なし）、既刊 en/long-homework-looks-cut-off-before-the-last-paragraph の記述。https://github.com/seikoymgc/crm は非公開のため、今回Webでは再取得していません。抜粋外の行に写真用パターンがあるかは未確認です。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J14

> Check the content as well as its arrival.

理由: its が content を指すようにも読め、何の到着かが分かりにくいです。

修正案: "Check what the image shows, not just that it arrived."

確認根拠: 本文第1節第1段落（文面上の確認）。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J14

> Text stored in CRM can be read there.

理由: 段落の冒頭にある there の指す先が、直前の文にありません。

修正案: "Text stored in CRM can be read in the student profile."

確認根拠: 本文第3節。render.ts L506–508（カルテで本文を表示）。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J14

> This guide concerns one-to-one chats.

理由: 直前が公式マニュアルの話なので、This guide がマニュアルとも本記事とも読めます。マニュアルはグループトークも扱っています。

修正案: "This article covers one-to-one chats only."

確認根拠: https://www.lycbiz.com/jp/manual/OfficialAccountManager/chats/ （今回取得。グループ・複数人トークの別の保存期間も記載）。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J23

> Find that student's chat in LINE, match the time and look at the photo.

理由: ここで開くのは LINE Official Account Manager です。LINE だけだと、個人のLINEアプリと混同するおそれがあります。

修正案: "Find that student's chat in LINE Official Account Manager, match the time and look at the photo."

確認根拠: 本文第2節の手順2・3と、render.ts L898–901（https://chat.line.biz/ を開く）。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J08

> Check that distinction before asking a student to submit the same work again.

理由: distinction を check するという組み合わせは不自然です。

修正案: "Keep that distinction in mind before asking a student to submit the same work again."

確認根拠: 本文冒頭第2段落（文面上の確認）。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J08

> The shared rule for the teaching team is straightforward:

理由: 読者の教室にすでに共通ルールがあるように読めます。実際には記事からの提案です。

修正案: "A simple rule to share with your teaching team:" とし、後半の文は変えません。

確認根拠: 本文最終節（添付資料に、そのような既定ルールの根拠はありません）。

対応状況: 未対応（原稿は変更していない）

### copy-8: Minor / P09

> Photos, audio, videos and files have a different route because their content is not stored in CRM.

理由: 内容がCRMに保存されないことは、冒頭と第1節で説明済みです。写真の記事の第3節で繰り返すと、流れが少し戻ります。

修正案: この段落を次の一文にまとめます。"Unlike text, photos cannot be previewed in the profile, so use the same LINE route there."

確認根拠: 本文冒頭第2段落、第1節第2段落、第3節第3段落の比較。

対応状況: 未対応（原稿は変更していない）

### copy-9: Minor / P05

> The [official LINE chat manual](https://www.lycbiz.com/jp/manual/OfficialAccountManager/chats/) lists

理由: 英語記事からのリンク先は日本語ページです。そのことが書かれていないため、読者は開くまで分かりません。

修正案: "The [official LINE chat manual](https://www.lycbiz.com/jp/manual/OfficialAccountManager/chats/) (in Japanese) lists"

確認根拠: 同URLを今回取得し、日本語のページで、保存期間の記述が本文と一致することを確認しました。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 「ではないでしょうか」等は日本語特有の表現。英語本文にも同種の曖昧な問いかけや推量の多用はない。
- J02 / 該当なし: 日本語の定型の締めの項目。英語の末尾はデモ一覧の案内で、定型句はない。
- J03 / 該当なし: 「近年」等の日本語導入の項目。冒頭は教師の具体的な場面から始まり、不要な時代背景はない。
- J04 / 問題なし: also や in addition などの累加語の連続は全4節にない。
- J05 / 問題なし: important や the point is の反復はない。check の反復はJ09で扱う範囲だが、意味は通る。
- J06 / 問題なし: 過剰な共感や丁寧表現はない。
- J07 / 問題なし: 誇張表現はない。straightforward は手順の性質を述べる程度。
- J08 / 問題あり: 第2段落末の Check that distinction と、最終節の The shared rule が不自然。J08のfindingを参照。
- J09 / 問題なし: Check で始まる指示文が冒頭から第1節に続くが、対象が異なり理解を妨げない。指示語の問題はJ14で扱う。
- J10 / 該当なし: 日本語の語尾連続の項目で、英語記事には適用しない。
- J11 / 問題なし: 英文の最長級はHomework inboxの段落と保存期間の文だが、構造は追える。
- J12 / 問題なし: 各文の主張は概ね一つ。CRMの時刻の文はセミコロンで関連事項を適切に分けている。
- J13 / 問題なし: 全段落で主語と動詞の対応・数の一致に誤りはない。
- J14 / 問題あり: its arrival、read there、This guide の指す対象が曖昧。J14のfinding参照。
- J15 / 問題なし: 目立つ冗長表現はない。内容の繰り返しはP09で扱う。
- J16 / 問題なし: 同義文の直接の反復はない。節をまたぐ説明の重なりはP09のMinorとする。
- J17 / 問題なし: 不自然な断片文や疑問文はない。サムネイルの疑問形は見出しとして自然。
- J18 / 問題なし: 段落は複数の文でまとまっており、機械的な改行はない。プレビューでも確認した。
- J19 / 問題なし: 段落は意味ごとに区切られている。
- J20 / 問題なし: 箇条書きは第2節の4手順の番号リストだけで適切。
- J21 / 問題なし: 全文とプレビューで綴り・文法の誤りは見当たらない。
- J22 / 該当なし: 敬体・常体は日本語の項目。英語の文体は二人称と命令文で一貫している。
- J23 / 問題あり: LINE Official Account Manager を手順内で単に LINE と呼んでおり、一般のLINEアプリと混同し得る。J23のfinding参照。
- J24 / 問題なし: 10 cards、latest 20、six months、five years、JSTの表記は文脈上一貫している。
- J25 / 問題なし: Revenue CRM、LINE Official Account Manager、画面名の大小文字は、添付の英訳辞書（Homework inbox、Homework submissions、Mark as reviewed、Open profile）と一致する。
- J26 / 問題なし: スクール運営者向けの語彙で、JSTは Japan time と併記している。
- J27 / 問題なし: 二重表現は見当たらない。
- J28 / 問題なし: アポストロフィ、ハイフン、列挙のコンマの使い方は本文内で揃っている。
- P01 / 問題なし: タイトル、4見出し、本文、サムネイルの見出しは「写真はCRMになく、LINEで確認する」で一致する。
- P02 / 要確認: 英語画面で写真の案内文がどう表示されるかが未確認（P02のfinding）。保存期間は今回Webで照合した。10件・20件・権限・JSTは添付原典の写しで照合した。
- P03 / 要確認: 仮置き文言はないが、写真の案内が英語画面で読めるという前提が未確認。P02のfindingに対応する。
- P04 / 問題なし: LINEマニュアルは要約とリンクで、長い引用や転載はない。
- P05 / 問題あり: 出典リンクは実在し内容も合うが、日本語ページであることを英語読者に示していない。P05のfinding参照。
- P06 / 問題なし: 画像5点をReadで確認した。サムネイルの文字切れはなく、本文と一致する。右側の写真は端末が斜線で一部隠れる程度。元写真は小さな作品を撮影する構図だが、掲載に使うサムネイルでは作品は写らない。製品画面の証拠としては扱っていない。比較画像上も反復構図の問題はない。
- P07 / 問題なし: 本人の見解や体験として追加した主張はない。著者表示は組織名義。
- P08 / 問題なし: 実話めかした事例や実績はなく、冒頭の教師の場面は一般的な状況説明。
- P09 / 問題あり: 第3節のText stored段落が、冒頭と第1節の「内容は保存しない」を繰り返している。P09のfinding参照（Minor）。
- P10 / 問題なし: Revenue CRM Customer Support名義で、本人監修済みとは表示していない。本人確認済みとは扱わない。

