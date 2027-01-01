# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20270101/src/content/crm-media/en/graduating-students-are-missing-from-the-active-list.md
原稿SHA256: `0b9f61dc95a9e759135924b81426d21fae78a0ef32fb820ecb10232453ca7653`
実行日時: 2027-01-01T02:30:06.463687+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: 要確認

## 事実検証

要確認が1点あるためOKにしません。「Students」が下部ナビにあるという操作案内（F05のfinding、Major）は、添付された原文抜粋にナビのマークアップがなく、今回のWebFetchと検索でも確認できませんでした。該当の語句を削るか、ナビ実装の原文を追加すれば解消できます。

その他の製品挙動は、添付の原文写し（crm main 1f07223、2027-01-01取得と記録）と一致しました。確認したのは次の点です。
- ActiveとGraduatingは別の絞り込みである。
- Graduatingは0件でも表示される。
- 件数は読み込んだ名簿から数えている。
- 日付範囲の検索はない。
- 絞り込みは表示の切替だけである。
- カルテに卒業予定日・ヒアリング項目・履歴が表示される。

この写しはWebで再取得していません。認証後のデモ画面も確認していません。本文の2リンク（デモ一覧、回数の解説記事）は今回開いて確認しました。公開前の対象記事の404は想定内で、公開後の反映確認は別工程です。重複表現のMinor（P09）は任意改善です。

Claude session: `c0de936e-e0ee-4a05-acb0-af60c150901b`

### facts-1: Major / F05

> Open **Students** in the bottom navigation and select **Graduating**.

理由: 添付の原文抜粋にはナビゲーションのマークアップがなく、「Students」が下部ナビにあることを照合できない。tr()の結果はラベルの英訳を示すだけで、配置は示さない。公開中の関連記事（unconfirmed friends）も「Open Students」とだけ書いている。別の公開記事の下書きにはPCではサイドバーを使うという記述があり、画面幅で導線が異なる可能性がある。

修正案: 配置の説明を外し、「Open **Students** and select **Graduating** above the list.」とする。下部ナビの案内を残すなら、ナビ実装（学校版の画面テンプレート）の原文をコミットと行番号付きで追加し、PC表示での導線も確認して再審査する。

確認根拠: 添付のb2c-evidence.md（render.ts、MockShell.tsx、html-en.tsの抜粋）にナビ定義がない。https://consilegy.com/en/crm/media/b2c/unconfirmed-line-friends-mixed-with-trial-bookings/ を今回開いたが、下部ナビやサイドバーの記述はなかった。WebSearchでも該当情報は見つからなかった。認証後のデモは未確認。

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / P09

> You do not need to change a student's status to investigate where they are listed.

理由: 冒頭の「without changing the student's status just to make the record appear」とほぼ同じ注意の繰り返しになっている。同様に、第2節の末尾「This list has no date-range search for expected graduation dates.」も同節冒頭の説明と重なる。

修正案: 引用した文を削除し、直後の「Start by checking the current view and the saved classification.」につなげる。第2節の末尾の重複文も削除を検討する。

確認根拠: 原稿の冒頭第2段落、第1節第3段落、第2節の第1段落と末尾段落を比較した。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 該当なし: 本文に統計・割合・金額の主張はない。件数への言及（フィルター横の数、0件表示）は画面の挙動であり、render.ts 342・360・363行の写しと一致する。
- F02 / 問題なし: 製品の主張は一次情報の実装（render.ts、MockShell.tsx、authz.ts、detail/route.ts、hearing-labels.ts）の原文写しで照合した。取得元URL、SHA256、取得日時の記録がある。Webでの再取得はしていない。写しに含まれない下部ナビの点はF05で扱う。
- F03 / 問題なし: Revenue CRM、Students、Active、Graduating、All、Graduated、Paused、Online schoolsの表記は、html-en.ts、tr()の実行結果、demos-client.tsx、デモ画面の画像と一致する。著者は組織名のRevenue CRM Customer Supportで、人名はない。
- F04 / 問題なし: frontmatterの2027-01-01とプレビューの「Published January 1, 2027」が一致する。本文に矛盾する時系列はない。
- F05 / 要確認: フィルターの仕様は当日取得の原文写しと一致する。ただし「Students in the bottom navigation」のナビ配置は写しにも今回のWeb確認にも根拠がない。F05のfindingを参照。
- F06 / 該当なし: 本文に原典からの引用文はない。
- F07 / 問題なし: 今回2リンクを開いた。回数の解説記事（/en/crm/media/b2c/profile-lesson-count-does-not-match-attendance/）は実在し、回数と履歴の読み方という説明に合う。デモ一覧はオンラインスクールのカードを表示した（取得結果は日本語表示）。英語の「Online schools」はdemos-client.tsx 98行と提出画像で確認した。公開前の正規URLの404は対象外。
- F08 / 該当なし: 業界順位や導入実績などの主張はない。
- F09 / 問題なし: Graduatingは保存されたstatusの一致で判定する（render.ts 352行）。Activeは別の値（349行）。0件でも表示する（359〜360行、3番目のバケツ）。日付検索はない。studentScopeはnullで全生徒が対象。絞り込みは表示の切替のみ（MockShell 742〜752行）。40件上限とvisible historyの扱いもdetail/route.ts 57行と整合する。ナビ配置はF05で扱う。
- F10 / 問題なし: 架空の人物・事例・調査・実績はない。冒頭の場面は読者への状況設定で、実話とはされていない。
- F11 / 問題なし: 画面の挙動（status filter）と運用上の提案（講師と相談する、担当者に確認する）が区別されている。「can have」「does not establish」と適切に限定している。
- F12 / 要確認: 下部ナビの配置を、確認できる出典なしに断定している。F05のfindingを参照。それ以外に出典不明の断定はない。
- P01 / 問題なし: タイトル、4つの見出し、本文は、ActiveにいないGraduatingの生徒を探すという主題で一貫している。サムネイルの文言「Graduating students missing from Active」とも矛盾しない。
- P02 / 要確認: 日付、固有名詞、本文の2リンクは確認した。Studentsの下部ナビ配置だけが未確認（F05）。
- P03 / 要確認: 仮置き文章はない。F05の未確認の記述が1点残る。
- P04 / 問題なし: 本文に引用や転載はない。画像は作業記録上Recraftで生成した挿絵で、実在のスタッフや画面写しとして提示していない。生成の経緯自体は作業記録に依拠する。
- P05 / 問題なし: 製品の操作ガイドで、外部の統計や引用はない。関連する回数の解説記事を本文で案内し、frontmatterに実装ファイルを記録している。
- P06 / 問題なし: 提出画像7点をReadで確認した。カバーとサムネイルは2人が小卓で資料を挟んで話す構図で、終了前の面談という本文に合う。顔、手、文字の破綻や見切れは目立たず、800x420の切り抜きでも読める。比較画像で他の表紙と重複しない。demo-auth-stateは未認証の画面で、操作の証拠には使っていない。装飾画像の空altは作業記録による説明で、HTMLは検査していない。
- P07 / 問題なし: 本人の見解や意図を名乗る主張はない。組織名義の操作案内で、料金停止や状態変更などの操作を勝手に勧めていない。
- P08 / 問題なし: 体験談、顧客の声、成果の創作はない。例示は実績として提示されていない。
- P09 / 問題あり: 状態を変えなくてよいという注意と、日付検索ではないという説明が繰り返されている。P09のMinor findingを参照。公開は妨げない。
- P10 / 問題なし: 著者表示はRevenue CRM Customer Supportの組織名で、本人監修や人間レビュー済みとは表示していない。文体は既存の関連記事と整合する。本人確認は受けていないため、確認済みとは扱わない。

Claude明示判定: 要修正

## 編集レビュー

総合判定は「要修正」です。Critical 0件、Major 1件、Minor 5件です。

フィルターの挙動、件数0でもGraduatingが表示されること、日付範囲検索がないこと、フィルター切替が料金停止や送信をしないことは、添付のcrm原文（commit 1f07223、2027-01-01取得の写し）と一致しました。この原文は今回Webで再取得していません。

Majorは、プロフィールの「Change status」にGraduatingの選択肢がない点が書かれていないことです。読者が生徒をActiveに変えると、その画面ではGraduatingに戻せません。この1件を直して再審査してください。Minorは単独では公開を妨げません。

画像は提出された7点をすべて開き、本文との矛盾や目立つ破綻は見当たりませんでした。内部リンクは公開ページを開いて内容を確認しました。デモURLは取得できましたが、メール登録後の画面は確認していません。公開後の本番反映確認は別工程です。本人監修や人間レビュー済みとは扱っていません。

Claude session: `4a26fd44-fe4e-4d1f-bbc6-8ae719398aa3`

### editorial-1: Major / C08

> You do not need to change a student's status to investigate where they are listed.

理由: 本文は状態を変える必要はないと述べ、日付の不一致でGraduatedやPausedにしないよう求めている。しかし、変えた場合に何が起きるかがない。プロフィールの状態変更の選択肢はTrial booked、Active、Paused、Graduated、Withdrawnだけで、Graduatingがない。題名の悩みを持つ読者は、生徒をActiveに変えて一覧に出そうとする可能性がある。そうすると、この画面ではGraduatingに戻せない。

修正案: この段落に次の趣旨を足す。"Do not change a Graduating student to Active to make the record appear. The profile's ⚙ Change status section has no Graduating option, so you cannot switch the record back there." 別の画面や自動処理でGraduatingになるかどうかは、根拠を確認するまで書かない。

確認根拠: 添付原文 src/school-app/lib/render.ts 842-850行（data-statusはtrial/active/paused/graduated/withdrawnのみ）。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/school-app/lib/render.ts 。非公開リポジトリのため今回Webでは再取得せず、2027-01-01取得の写しで照合した。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / R09

> Open the learner's profile and check the expected graduation date against the course period your school has agreed.

理由: 英語画面の項目名は、3か月コースの場合「Graduation (+3 months)」で、「expected graduation date」という表示はない。読者が該当欄を探しにくい。

修正案: "Open the learner's profile and check the graduation date (labelled Graduation (+3 months) for a three-month course) against the course period your school has agreed." 3か月以外の英語表示は、確認せずに書かない。

確認根拠: 添付原文 render.ts 832行、html-en.ts 112行、ローカル実行した tr() の出力「卒業予定（+3ヶ月）→Graduation (+3 months)」。写しでの照合。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / R05

> Open **Students** in the bottom navigation and select **Graduating**.

理由: 同じスクール版の既存記事は、PCではサイドバーから開くと案内している。PCの読者には下部ナビがない可能性がある。

修正案: "Open **Students** and select **Graduating** above the list." のようにナビの位置を限定しないか、PCの表示を確認して併記する。

確認根拠: 添付の既存記事 en/intake-fields-written-for-an-english-school（bottom navigation / desktop sidebar の併記）。PC表示の「Students」項目そのものは、今回の原文抜粋と画像では確認していない。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R04

> It shows students whose saved status is Graduating; Active does not include those records as well.

理由: 否定文の末尾の「as well」は英語として不自然で、「Activeも含まない」のか「追加では含まない」のかが読み取りにくい。

修正案: "It shows students whose saved status is Graduating. The Active filter does not include them."

確認根拠: 英文の編集判断。挙動は添付原文 render.ts 349行・352行で一致を確認した。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / S05

> Graduating remains available even when its count is zero. You do not need to change a student's status to investigate where they are listed. Start by checking the current view and the saved classification.

理由: 状態を変えない旨は冒頭にもあり、件数0の話は第2章の「A zero count under Graduating」で再び出る。末尾の一文も冒頭の助言の繰り返しになっている。

修正案: 末尾の "Start by checking …" を削る。件数0の説明は第2章の段落にまとめる。状態を変えない段落は、C08の制約の説明に置き換える。

確認根拠: 本文の冒頭、第1章、第2章の比較。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / R11

> Select **Online schools** from the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo-school&lang=en).

理由: デモで何を確かめるのかがなく、直前の障害対応の段落から唐突に移る。

修正案: "To try the Active, Graduating and All filters, select **Online schools** from the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo-school&lang=en)."

確認根拠: 提供画像 demo-auth-state.jpg の Online schools カードに Active と Graduating のフィルターが見える。URLはWebFetchで取得でき、オンラインスクールの項目を確認した。メール登録後の画面は未確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: タイトルの「Activeにいない卒業間近の生徒」に、本文全体（Graduating/Allでの確認、日付の照合）が対応している。
- S02 / 問題なし: 冒頭2段落で状況を示し、GraduatingとActiveは別フィルターなのでGraduating、Allの順に見るという答えを出している。render.ts 349・352行と一致。
- S03 / 問題なし: 探し方、フィルターの限界、面談準備、最初の行動の順で、読者が急ぐ情報が先にある。
- S04 / 問題なし: 4つの見出しは「探す→限界を知る→準備する→実行する」の順につながる。
- S05 / 問題あり: 件数0の扱いと状態を変えない旨が、複数の章で重複する。S05のMinor指摘を参照。
- S06 / 問題なし: 誤解しやすい「状態と日付の違い」の章に最も紙幅がある。必要な補足の欠落はC08で扱う。
- S07 / 問題なし: 操作、制約の説明、準備、最初の一歩と、章ごとに構成が異なる。
- S08 / 問題なし: 件数が月内の面談数を示さないという結論は、状態の一致で絞るコード（352行、742-751行）から導ける。
- S09 / 問題なし: 状態と終了時期を同一視せず、因果の主張もしていない。
- S10 / 問題なし: 一般論の前置きはなく、冒頭から具体的な場面に入る。重複はS05で扱う。
- S11 / 問題なし: レッスン回数バッジと料金・送信の注記は、終了面談の判断に関係する範囲にとどまる。
- S12 / 問題なし: 最終章は要約の繰り返しではなく、1人を選んで照合する行動を示している。
- C01 / 問題なし: 「さまざま」「多くの」型の曖昧語の多用はない。
- C02 / 問題なし: Active、Graduating、All、今月の終了予定といった具体名と例があり、数字の創作はない。画面上の日付ラベルはR09で扱う。
- C03 / 問題なし: 件数0は該当者なしの証明にならない、バッジは消化回数ではない、という実務上の示唆がある。
- C04 / 問題なし: 保存された状態と終了予定日を分けて読むという分析がある。個人の体験は創作していない。
- C05 / 問題なし: 先頭3つのフィルターは0件でも残る、日付範囲検索はないなど、実装に基づく判断材料がある。
- C06 / 問題なし: 終了日が近いのにActiveのままの受講者という例が、主張の理解に役立つ。
- C07 / 問題なし: 二人称の場面設定と一般的な例だけで、実話や実績として示した箇所はない。
- C08 / 問題あり: 状態を変えた場合にGraduatingへ戻せないという制約が欠けている。C08のMajor指摘を参照（render.ts 842-850行）。
- C09 / 問題なし: 学校の運営担当者に合った深さで、内部実装の説明に寄りすぎていない。
- C10 / 問題なし: 件数が信頼できない理由は、状態と日付の違いとして説明されている。状態を変えない理由の補強はC08の指摘で扱う。
- C11 / 問題なし: Graduating、All、終了予定日の照合、担当者への確認という手順と判断基準がある。
- R01 / 問題なし: 終了前面談を準備するスクール担当者が対象だと冒頭で分かる。
- R02 / 問題なし: Activeにいない理由と、次に見る場所に答えている。
- R03 / 問題なし: 冒頭で、削除や退会を疑う前にフィルターを確認するという価値が伝わる。
- R04 / 問題あり: 第1章に、意味が取りにくい英文がある。R04のMinor指摘を参照。全体の長さは適切。
- R05 / 問題あり: ナビの説明がモバイル表示だけを前提にしている。R05のMinor指摘を参照。
- R06 / 問題なし: status filter、date-range searchは文脈で意味が分かり、難しい専門用語はない。
- R07 / 問題なし: 状態フィルターと日付検索の対比が理解を助ける。
- R08 / 問題なし: 見出しだけで、Graduatingを選ぶ、日付検索ではない、プロフィールで準備する、1人から始める、が分かる。
- R09 / 問題あり: 本文の「expected graduation date」が、英語画面の項目名と対応付けられていない。R09のMinor指摘を参照。
- R10 / 問題なし: 終了が近い1人についてフィルターと日付を照合し、必要な連絡は別に手配する、と明示されている。
- R11 / 問題あり: 末尾のデモ案内に目的が書かれていない。R11のMinor指摘を参照。関連記事へのリンクは開いて内容の一致を確認した。

Claude明示判定: 要確認

## 校正・推敲

総合判定は「要確認」です。「Students」が下部ナビにあるという記述を、添付の一次ソースでも今回の公開ページでも確認できませんでした（P02/P03、Major）。ほかに英語表現・重複・用語のMinorが4件あります。

確認できたこと：
- Active と Graduating が別のフィルターであること、件数が0でも Graduating が表示されること、件数が読み込んだ名簿から数えられること、ステータスによる絞り込みで日付範囲検索がないことは、添付の render.ts と MockShell.tsx の原文写し（取得記録 2027-01-01T02:28:42Z、commit 1f07223）と一致しました。GitHubの非公開原本は今回Webで再取得していません。
- 内部リンクの記事とデモ一覧は今回実際に開けました。デモ一覧の取得結果は日本語表示でしたが、提出画像では英語の「Online schools」を確認しました。
- 提出画像7点はすべて開いて確認しました。
- 記事の公開URLは公開前のため対象外です。本番反映の確認は公開後の別工程です。

参考（指摘には数えていません）：添付の render.ts 845–849行では、プロフィールのステータス変更に「Graduating」の選択肢がありません。一度ほかの状態に変えると、この画面からは戻せない可能性があります。本文の「状態を変えない」という注意の理由になり得ますが、変更APIの挙動は未確認です。

Claude session: `2a2fe374-52b3-4930-9c91-16f02db647aa`

### copy-1: Major / P02

> Open **Students** in the bottom navigation and select **Graduating**.

理由: 「Students」が下部ナビにあることを裏づける原文がありません。添付の render.ts と MockShell.tsx の抜粋には、ナビの定義が含まれていません。また公開中の関連記事（intake fields）はPCではサイドバーを使うと説明しているため、この書き方はPC利用者に当てはまらない可能性があります。

修正案: 「Open **Students** and select **Graduating** above the student list.」のように位置の指定を削ります。位置を残す場合は、ナビ定義の原文（スマホの下部ナビとPCのサイドバー）を取得元・日時つきで添付し、両方の表示に合う書き方にして再審査してください。

確認根拠: 添付 b2c-evidence.md の render.ts 341–400行・813–864行、MockShell.tsx 273–312行・739–754行に下部ナビの定義はありません。https://consilegy.com/en/crm/media/b2c/unconfirmed-line-friends-mixed-with-trial-bookings/ を今回開きましたが、「Open Students」とあるだけでナビの位置は書かれていません。非公開リポジトリは再取得していません。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J08

> It shows students whose saved status is Graduating; Active does not include those records as well.

理由: 否定文と「as well」の組み合わせが不自然で、「Active にも重ねて含まれるわけではない」という意味が一読で伝わりにくいです。

修正案: It shows students whose saved status is Graduating. Those students do not also appear under Active.

確認根拠: 原稿第1節。挙動は添付 render.ts 349行と352行（status の完全一致で別々に判定）で確認しました。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J16

> This list has no date-range search for expected graduation dates.

理由: 同じ節の見出し「not a date-range search」と第1文で、すでに同じことを述べています。また導入の「without changing the student's status just to make the record appear」と、第1節末の「You do not need to change a student's status to investigate where they are listed. Start by checking the current view and the saved classification.」も導入の繰り返しです。

修正案: 節末のこの1文を削除します。第1節末は「Graduating remains available even when its count is zero.」だけを残し、後の2文を削る案があります。

確認根拠: 原稿の導入、第1節、第2節の照合によります。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J23

> Open the learner's profile and check the expected graduation date against the course period your school has agreed.

理由: 同じ日付を「expected graduation date」「expected end date」「scheduled end date」と呼び分けています。英語画面の項目名は、3か月コースの場合「Graduation (+3 months)」で、本文の呼び方と一致しません。人の呼び方も learner と student が混在しています。

修正案: 日付は「expected graduation date」に統一し、初出で「(shown as **Graduation (+3 months)** for a three-month course)」のように画面の項目名を添えます。人は原則として student に統一します。

確認根拠: 添付 render.ts 832行、html-en.ts の「卒業予定（+3ヶ月）」→「Graduation (+3 months)」、添付の tr() 実行結果で確認しました。3か月以外の期間の英語表示は未確認のため、本文で断定しないでください。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J26

> refresh the browser and ask the school operator to check which school workspace you are viewing

理由: 「school operator」は電話交換手や運営会社とも読め、誰に頼めばよいか分かりにくいです。

修正案: ask the person who manages your school’s account to check which school workspace you are viewing

確認根拠: 原稿の最終節の表現によります。新しい役職や権限は追加しない言い換えです。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語の「ではないでしょうか」「と言えるでしょう」に固有の項目で、本文は英語です。英語でも過剰なぼかし表現の多用はありません。
- J02 / 問題なし: 末尾はデモ一覧への案内1文で、定型の締め句はありません。
- J03 / 問題なし: 冒頭は具体的な場面から始まり、時代背景などの前置きはありません。
- J04 / 問題なし: also、additionally などの接続語の連続はありません。
- J05 / 問題なし: important などの強調の反復はありません。
- J06 / 問題なし: 過剰な共感や丁寧表現はありません。
- J07 / 問題なし: 全文に根拠のない誇張はありません。
- J08 / 問題あり: 第1節の「does not include those records as well」が不自然です。J08の指摘を参照してください。
- J09 / 問題なし: 「does not establish」などの留保表現は繰り返されますが、対象がそれぞれ異なります。同じ内容の反復はJ16で扱います。
- J10 / 問題なし: 語尾の反復は日本語向けの項目です。英語として、同一の文型が3回以上機械的に続く箇所はありません。
- J11 / 問題なし: 各文は短〜中程度で、読解の負担になる長文はありません。
- J12 / 問題なし: セミコロンや接続詞で結んだ文も、関連する内容にまとまっています。
- J13 / 問題なし: 主語と動詞の一致や対応に誤りはありません。
- J14 / 問題なし: It（Graduating）、They（日付と受講期間）、that learner などの指示対象は文脈で特定できます。
- J15 / 問題なし: 語句単位の著しい冗長さはありません。文単位の反復はJ16で扱います。
- J16 / 問題あり: 日付範囲検索ではないという説明と、状態を変えないという説明が繰り返されています。J16の指摘を参照してください。
- J17 / 問題なし: 不自然な断片文や疑問形の多用はありません。
- J18 / 問題なし: 一文ごとの機械的な改行はありません。
- J19 / 問題なし: 原稿と全体プレビューで、段落が意味のまとまりで区切られていることを確認しました。
- J20 / 問題なし: 本文に箇条書きはなく、連続する説明として読めます。
- J21 / 問題なし: 本文・見出し・表紙画像の文字に誤字脱字は見当たりません。
- J22 / 該当なし: 敬体・常体は日本語固有の項目で、本文は英語です。
- J23 / 問題あり: 終了予定日の呼び方と、learner/student の呼び方が揺れています。J23の指摘を参照してください。
- J24 / 問題なし: 本文に表記の揺れる数値や単位はありません。
- J25 / 問題なし: Revenue CRM、Active、Graduating、All、Graduated、Paused、Online schools の大文字表記は一貫しています。html-en.ts の訳語とデモ画面の表記とも合っています。
- J26 / 問題あり: 「school operator」が誰を指すか読者に分かりにくいです。J26の指摘を参照してください。
- J27 / 問題なし: 語句の二重表現はありません。「as well」の不自然さはJ08、文の反復はJ16で扱います。
- J28 / 問題なし: 句読点と引用符は一貫しています。プレビューのアポストロフィも統一されています。
- P01 / 問題なし: タイトル・4つの見出し・本文は一貫しています。表紙の短縮見出し「Graduating students missing from Active」も内容と一致します。
- P02 / 要確認: 内部リンクとデモURLは開けました。フィルターの挙動は原文写しと一致します。ただし「bottom navigation」の位置は、添付ソースの抜粋に該当箇所がなく未確認です。P02の指摘を参照してください。
- P03 / 要確認: 仮置き文章はありません。下部ナビの記述が未確認のまま残っています（P02の指摘を参照）。
- P04 / 問題なし: 本文に引用や転載はありません。写真は資料上 Recraft API による生成で、第三者のロゴや実在の画面の写り込みは見当たりません。生成の記録そのものは資料の記載に依拠しています。
- P05 / 問題なし: 自社製品の操作説明で、外部統計や第三者の主張はありません。関連ガイドへのリンクは開いて内容が一致することを確認しました。製品事実の根拠は front matter の sources と添付原文にあります。
- P06 / 問題なし: 表紙原画、サムネイル、全体プレビュー、800×420の切り抜き、比較画像2点、デモ画面を確認しました。面談する2人の写真は終了時の面談という本文と合い、顔と見出しの欠けはありません。直近の画像との重複も目立ちません。写真は操作画面の証明ではありません。alt が空の装飾扱いという点は資料の記載で、HTMLでは確認していません。
- P07 / 問題なし: 本人の見解として提示した新しい主張はありません。著者は組織名の Revenue CRM Customer Support で、本人監修の表示はありません。
- P08 / 問題なし: 冒頭は「You are preparing」という想定場面で、顧客事例・体験・実績・数値の創作はありません。
- P09 / 問題あり: 日付範囲検索の説明と、状態を変えないという説明が重複しています。J16の指摘を参照してください。
- P10 / 問題なし: 組織の操作ガイドとして文体は一貫しています。プレビューにも人間の監修済みという表示はありません。本人の確認は行われたものとして扱っていません。

