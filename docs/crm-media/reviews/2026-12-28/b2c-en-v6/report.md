# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261217/src/content/crm-media/en/original-assignment-preparation-waits-unnoticed.md
原稿SHA256: `da124b33a1eec7e021d50d7c01a49b333ea1ffcb200d0c93401bf9761076b172`
実行日時: 2026-12-28T07:07:36.009147+00:00

AI審査完了: True
AI審査上の未解決事項なし: True

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証の工程は公開可（OK）です。Critical・Majorはなく、Minorが3件あります。

**照合できた内容**
- 発火条件（文法を含む種別、Day 25〜28、Original 25〜30と以降の30件ごと、先頭3行、20日の重複抑止）
- ホームの帯とタスク一覧、担当による表示範囲、Dashboard、「対応済みにする」の動作と権限

これらは、添付されたCRM一次原文の写し（コミットb89f0ee・a258e1c、取得日時とSHAの記録あり）と一致しました。GitHubは今回のWebFetchで404だったため、Webでの再取得はしていません。最新性は、12/28付の差分なし確認の記録と取得記録に依拠しています。

**今回Webで開いたもの**
記事内の関連記事2本とデモの入口ページは、リンク先の内容が説明と合っていました。デモの中には入っていないため、実画面は確認していません。

**画像**
提供の5点を開き、本文との矛盾や不自然な描写はありませんでした。

**Minorを残しても公開を妨げない理由**
必要な日本語ラベルは本文に示されており、読者が誤った操作をする恐れは小さいためです。

本番反映の確認は公開後の別工程で、未実施です。本人監修・人間レビュー済みという扱いはしていません。

Claude session: `33ffcd53-75d0-4a19-8761-48bac03e35ce`

### facts-1: Minor / F09

> The Japanese label is **オリジナル課題の作成**, followed by the count.

理由: 英語表示でもこの帯は日本語のまま表示される（件数も「件」付き）。現在の書き方では、英語表示には英語ラベルがあると読める可能性がある。タスクのタイトルについては日本語のままと明記しているが、帯には同じ説明がない。

修正案: 例: "The strip is labelled **オリジナル課題の作成**, followed by the count; it currently appears in Japanese even in the English interface." 手順1の "in Japanese" も合わせて調整する。

確認根拠: 添付の最新翻訳実装の実行記録では、tr("オリジナル課題の作成 2件") の出力が入力と同じ。render.ts 283-285行。コミットa258e1c系の写しで確認し、Web再取得はしていない。

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / F09

> Check the teacher table’s **オリジナル課題** column (original assignments), plus the sections **誰のホームにも出ていないもの** (work absent from everyone’s Home) and **担当の講師がいない生徒の分** (work for students without a teacher), when present.

理由: 講師表の列は、いずれかの講師に該当の件数がある場合にだけ表示される。文末の "when present" は2つの区画だけに掛かるように読め、列がないときに読者が迷う可能性がある。

修正案: 例: "Check the teacher table’s **オリジナル課題** column (original assignments) if it is shown, plus the sections ... when present."

確認根拠: render.ts 1595行の usedCols = COLS.filter((c) => rowsData.some(...)) と1614行。添付の写しで確認。

対応状況: 未対応（原稿は変更していない）

### facts-3: Minor / F09

> The same preparation task for the same student is not created again within 20 days.

理由: 重複の判定は生徒とタスクのタイトル（教科書系列かオリジナル系列か）単位で、番号は問わず、完了済みのタスクも対象になる。"same preparation task" では、番号が変われば再作成されると読む余地がある。

修正案: 例: "For each student, a second task in the same numbering series is not created within 20 days, even if the number has changed."

確認根拠: homework.ts 277-287行。student_id、kind、titleで直近の作成日時を引き、statusでは絞っていない。添付の写し（SHA256 470ab92d…）で確認。https://github.com/seikoymgc/crm/blob/a258e1c9461920a13fa7e651961070f98fdf92c3/src/school-app/lib/homework.ts は今回404（非公開）。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: Day 25–28、25–30、55–60、先頭3行、20日、30個は、homework.tsのparseAssignmentNumber、reachedTopicsAlert、TOPICS_DEDUPE_DAYS、raiseTopicsTaskの関数本体と一致する。添付の写しで照合。
- F02 / 問題なし: 根拠は自社実装の一次原文で、取得元URL、コミット、SHA、取得日時と手段の記録がある。GitHubは今回のWebFetchで404のため、写しでの照合であり、Web再取得はしていない。
- F03 / 問題なし: Revenue CRM、LINE、Manager／Operations／Office、Mark as done、Not assigned to me、Tasks、Dashboardは、html-en.tsとrender.tsの表記に一致する。
- F04 / 問題なし: 公開日2026-12-28はプレビュー表示と一致する。本文の時系列（提出→タスク作成→準備→対応済み）に矛盾はない。
- F05 / 問題なし: 仕様はコミットa258e1cの原文と、12/28付の差分なし確認の記録に基づく。英語画面でタイトル接頭辞が日本語のままという記述は、tr関数の実行記録と一致する。帯のラベルの書き方はF09のMinorで扱う。料金や法令の記述はない。
- F06 / 問題なし: 画面文言の引用（オリジナル課題の作成、2種のタイトル接頭辞、カウンセリングメモを元に30個、Dashboardの列名と見出し）は、render.tsとhomework.tsの文字列と一致する。
- F07 / 問題なし: 担当割り当ての記事、課題確認の記事、school demoの入口を今回WebFetchで開き、説明に合うことを確認した。記事自体の公開URLは公開前のため対象外。
- F08 / 該当なし: 業界順位や導入実績の主張は本文にない。
- F09 / 問題あり: 主要な仕様説明はコードと一致する。補足の余地があるMinorが3件（帯ラベルの英語画面での表示、Dashboard列の表示条件、20日抑止の単位）。findingsのF09を参照。
- F10 / 問題なし: 架空の人物、事例、調査、実績はない。「Day 25」「Original 25」は入力形式の例である。
- F11 / 問題なし: 仕様の説明と運用上の助言（準備後に閉じる、教室の保管・引き渡し手順を確認する）は、文脈で区別できる。
- F12 / 問題なし: 出典不明の断定はない。全校に作業がないとは言えない点などは適切に限定されている。
- P01 / 問題なし: タイトル、見出し、本文、サムネイル見出し「The next assignment is still waiting」は矛盾しない。
- P02 / 問題なし: 数値、日付、固有名詞は写しとの照合を完了し、URLは今回開いて確認した。本番反映の確認は公開後の別工程。
- P03 / 問題なし: 仮置き文はなく、未確認の事実を断定した箇所もない。
- P04 / 問題なし: 引用は自社製品の画面文言のみで、第三者の著作物の転載はない。写真は提供情報ではRecraftのAPIで生成した業務イメージである。
- P05 / 問題なし: 自社製品の操作案内であり、frontmatterに実装ソースが記録され、関連記事へのリンクもある。外部統計など公開出典を要する主張はない。
- P06 / 問題なし: 表紙、サムネイル、プレビュー全画面、2つの比較画像をReadで確認した。手や顔に目立つ不自然さはなく、文字や顔の切れもない。書類を仕分ける業務イメージで本文と矛盾せず、製品画面とは称していない。プレビュー本文は原稿と一致する。altが空でaria-hiddenである点は実装抜粋で確認した。
- P07 / 問題なし: 本人の見解や体験を追加していない。助言は製品サポートとしての内容にとどまる。
- P08 / 問題なし: 事実、体験、実績の創作は認められない。デモ内の画面を見たという主張もない。
- P09 / 問題なし: 対応済みは作成や送付の証拠ではないという注意は2文で補い合う程度で、問題となる重複はない。
- P10 / 問題なし: 著者はRevenue CRM Customer Support（組織名義）で、本人監修や人間レビュー済みとは表示していない。本人確認は行われていないと記録する。

Claude明示判定: OK

## 編集レビュー

総合判定はOKです（編集レビュー工程）。Critical・Majorはなく、要確認の項目もありません。指摘は任意改善のMinorが6件です。

Minorを残しても公開を妨げないと判断した理由は次のとおりです。
- 帯の表示条件、担当による見え方、対応済みボタンの効果と限界は、添付の一次実装原文と一致しています。
- 読者が誤って操作や判断をするおそれは小さいです。
- 残る指摘は、重複、見出し、用語、補足の改善にとどまります。

確認範囲：
- 今回Webで開けたのは、内部リンク2本（タイトルと内容がリンクの説明に合う）とデモ一覧ページです。
- CRMの実装は、添付された原文の写し（取得日時・コミット・SHAの記録あり）で照合しました。私は非公開リポジトリから再取得していません。
- デモ内の実画面は見ていません。
- 翻訳後に適用されるschoolTerms・brandForSchoolの原文は添付にありません。日本語ラベルが残るという点は、添付のtr関数の実行記録までの確認です。
- 表紙、サムネイル、プレビュー、比較画像はReadで開きました。目立つ不自然な描写はなく、プレビューの本文は原稿と一致しています。
- 公開後の本番反映確認は別工程で、今回は実施していません。本人監修済みとは扱っていません。

Claude session: `733244c7-6a36-43e4-a2d6-1b8bdcbc691a`

### editorial-1: Minor / S05

> The details include the submitted assignment number. The instruction

理由: 手順2の「The details identify the student and submitted assignment number.」、手順3の「Read the student name and details…」に続き、同じ内容を3回述べています（R04にも関係します）。

修正案: この段落の「The details include the submitted assignment number.」を削り、「The instruction **カウンセリングメモを元に30個** means…」から始めてください。

確認根拠: 原稿「Open the strip and identify the student and task」の手順2、手順3、直後の段落。preview-b2c-en-v6.jpgでも連続して表示されています。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / R08

> ## The count represents preparation work, not unread submissions

理由: 本文が対比しているのは「未確認（awaiting review）」の提出です。「unread」は未読を意味し、読めば確認済みになると受け取られる可能性があります。

修正案: 「## The count represents preparation work, not unreviewed submissions」に変えてください。

確認根拠: 本文の「count of submitted homework awaiting review」。添付のrender.tsは未確認を reviewed_at の有無で判定しています。公開中の関連記事（今回WebFetchで確認）も確認ボタンで扱う仕組みを説明しています。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / R09

> These tasks are created from text recorded as homework through LINE after the student chooses a homework type.

理由: 帯が出る条件や出ない理由を探す読者は、「件数は準備作業を表す」という見出しからは、作成条件がここにあると分かりにくいです。

修正案: この段落の前に小見出し「### When a preparation task is created」を加えてください。本文の内容は変えません。

確認根拠: 原稿の第1のh2の構成と、preview-b2c-en-v6.jpgの表示。条件の内容は添付のhomework.ts（215–305行）と一致しています。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R06

> If the writing lesson type has no teacher, review that student’s grammar teacher assignment on their profile.

理由: 「writing lesson type」は製品の表示名ではなく、前の節の「名称に文法を含む種別」と同じものだと読者が推測する必要があります。前段の「school administrators」も、直後で使うロール名（Manager、Operationsなど）との対応が示されていません。

修正案: 「If the grammar (文法) lesson type has no teacher, …」のように呼び方をそろえてください。「school administrators」は「people in the Manager or Operations role」にすると対応が分かります。

確認根拠: 添付のhomework.tsのisWritingType（「文法」を含むか）、authz.tsのADMIN=owner/admin、html-en.tsと公開中の担当割り当て記事のロール表記。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R05

> If the action reports a failure or connection error, reload and check whether the work is still listed rather than assuming it completed.

理由: 添付の実装では、ボタンの文字が「失敗」または「通信エラー」に日本語のまま置き換わります。他の日本語表示は原稿で示しているのに、ここは英語の読者が見分けにくいです。

修正案: 「If the button changes to **失敗** (failed) or **通信エラー** (connection error), reload and check…」としてください。

確認根拠: 添付のMockShell.tsx 1125–1137行。クライアント側で翻訳する処理は添付に見当たりません。実画面は未確認です。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / C11

> Check the teacher table’s **オリジナル課題** column (original assignments), plus the sections

理由: この列は、いずれかの講師に該当する作業があるときだけ表示されます。文末の「when present」はセクションだけに掛かるように読めるため、列がないときに読者が迷う可能性があります。

修正案: 「Check the teacher table’s **オリジナル課題** column (original assignments; it appears only when a teacher has such work), plus …」としてください。

確認根拠: 添付のrender.ts 1595行のusedCols（件数のある列だけを残す）と、1612–1616行。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: タイトルは「Homeから教材準備の作業を見つける」です。本文は帯の確認、Tasksでの特定、完了処理を扱い、一致しています。サムネイルの見出しも本文と矛盾しません。
- S02 / 問題なし: 冒頭2段落で、確認と次の教材準備は別の作業であること、Home上部の帯から対象を探すことを示しています。適用条件も添えています。
- S03 / 問題なし: 帯の意味、開き方と対象の特定、完了の順で、操作する人が必要とする情報を優先しています。
- S04 / 問題なし: 件数の意味、特定、準備と完了、最初の一歩という順序は論理的につながっています。
- S05 / 問題あり: 手順2、手順3、直後の段落で、詳細に生徒名と課題番号があることを繰り返しています。S05のfindingを参照してください。
- S06 / 問題なし: 条件と担当による表示範囲には十分な分量があり、締めは短くまとまっています。長さを均等にそろえた形ではありません。
- S07 / 問題なし: 説明段落、番号手順、注意の段落、行動提案と、章ごとに構造が異なります。
- S08 / 問題なし: 確認と教材準備が別であること、ボタンは状態を変えるだけであることは、render.ts、homework.ts、task/route.tsの原文で裏付けられます。飛躍はありません。
- S09 / 問題なし: 因果や相関の主張はありません。作成条件は実装の条件分岐として説明されています。
- S10 / 問題なし: 導入は短く、すぐ具体的な内容に入ります。一般論による水増しはありません。局所的な反復はS05で扱います。
- S11 / 問題なし: 担当割り当てと課題確認の関連記事は、別工程として短くリンクするだけです。脱線はありません。
- S12 / 問題なし: 「Start with one preparation task」は本文の要約の繰り返しではなく、1件から始める行動を示しています。
- C01 / 問題なし: 曖昧語の過用はありません。25〜28、25〜30、先頭3行、20日など具体的で、homework.tsの関数本体と一致します。
- C02 / 問題なし: Day 25、Original 25、55–60、30個、実際の日本語ラベルという具体例があります。いずれも原文にある値で、創作はありません。
- C03 / 問題なし: 確認と準備を同じ完了として扱わないこと、引き渡しまで未完了にしておくことなど、実務上の示唆があります。
- C04 / 問題なし: 実装条件を整理し、担当不在で誰のHomeにも出ない場合まで分析しています。組織名義で、体験の創作はありません。
- C05 / 問題なし: 作成条件、重複抑止、英語画面に日本語が残る点、Dashboardでの全体確認は、この記事固有の判断材料です。
- C06 / 問題なし: 番号の例と指示文の引用は、条件と作業内容の理解に役立ちます。
- C07 / 問題なし: 架空の事例を実話として紹介する記述はありません。
- C08 / 問題なし: 文法を含む種別に限ること、LINE経由の文章提出に限ること、担当や権限の制約、生成も送信もしないことを明示しています。
- C09 / 問題なし: 帯がすでに出ている学校の担当者向けとして、深さは適切です。用語の揺れはR06で扱います。
- C10 / 問題なし: 件数が未確認数と違う理由、ボタンが完了の証拠にならない理由、自分の画面に出なくても作業がないとは言えない理由を説明しています。
- C11 / 問題あり: 手順と判断基準はありますが、Dashboardの列が条件付き表示である点が曖昧です。C11のfindingを参照してください。
- R01 / 問題なし: 冒頭で、作文課題を使い、準備タスクがすでに表示されているスクールと示しています。
- R02 / 問題なし: 何の件数か、誰の分か、何を準備し、いつ対応済みにするかに答えています。
- R03 / 問題なし: 第1段落で、確認済みでも次の教材準備が残りうるという価値が伝わります。
- R04 / 問題あり: 手順の前後で同じ説明が重なります。S05のfindingで対応します。離脱を強く招く長さではないためMinorです。
- R05 / 問題あり: 失敗時に画面に出る文言が、英語の読者向けに示されていません。R05のfindingを参照してください。
- R06 / 問題あり: 「writing lesson type」「grammar」「school administrators」の対応関係が、やや分かりにくいです。R06のfindingを参照してください。
- R07 / 問題なし: 未確認提出の件数との対比と番号の例が、理解を助けています。
- R08 / 問題あり: 見出しの「unread」が、本文の「awaiting review」とずれています。R08のfindingを参照してください。
- R09 / 問題あり: タスクの作成条件が、件数の意味を述べる見出しの下にあり、探しにくいです。R09のfindingを参照してください。
- R10 / 問題なし: 1件を確認し、引き渡しまで未完了にしておくという次の行動が明確です。
- R11 / 問題なし: 担当割り当て、課題確認、デモへの導線は文脈に合います。内部リンク2本は今回開いて内容を確認し、デモ一覧ページも表示できました。

Claude明示判定: OK

## 校正・推敲

総合判定はOKです。校正・推敲の範囲でCritical・Major・要確認はありません。Minorが6件あります（J08、J12、J13、J14・J26の語と指示対象、J16、J23）。いずれも読みやすさと表記の改善で、操作や事実の理解を誤らせる程度ではないため、公開を妨げないと判断しました。J16はP09の重複にも対応します。

確認の範囲は次のとおりです。
- 操作仕様は、添付されたCRM実装原文の写し（コミットb89f0eeおよびa258e1c、取得日時と手段の記録あり）と照合しました。今回、非公開GitHubから再取得はしていません。
- 関連記事リンク2本は今回Webで開き、内容が説明と合うことを確認しました。デモのURLは一覧ページが開くことまでで、認証後の画面は確認していません。
- 画像5点はReadで確認しました。本番反映の確認は公開後の別工程で、実施していません。

Claude session: `acb14034-fee3-4d2a-8f0b-29776d0a053d`

### copy-1: Minor / J08

> Treating both jobs as one completion makes it easy to finish the review and miss the preparation.

理由: 「as one completion」は英語として不自然で、直訳調に読める。

修正案: If you treat the two as a single job, it is easy to finish the review and miss the preparation.

確認根拠: 本文の表現上の判断。外部URLでの確認は不要。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J12

> Check the teacher table’s **オリジナル課題** column (original assignments), plus the sections **誰のホームにも出ていないもの** (work absent from everyone’s Home) and **担当の講師がいない生徒の分** (work for students without a teacher), when present.

理由: 3つの確認先が1文に入り、文末の「when present」が列にもかかるのか分かりにくい。実装では、列も該当するタスクを持つ講師がいるときだけ表示される。

修正案: Check the teacher table for an **オリジナル課題** (original assignments) column. Then check two sections: **誰のホームにも出ていないもの** (work absent from everyone’s Home) and **担当の講師がいない生徒の分** (work for students without a teacher). The column and each section appear only when they have items.

確認根拠: 添付のrender.ts写し1595行（usedColsは項目のある列だけ）と1617〜1622行（各セクションは件数があるときだけ）。取得元 https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/src/school-app/lib/render.ts （今回のWeb再取得はしていない）。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J13

> No preparation strip on your own Home screen does not establish that the whole school has no work waiting.

理由: 否定の主語と否定の述語が重なり、一読で意味を取りにくい。

修正案: Even if your own Home screen shows no preparation strip, work may still be waiting elsewhere in the school.

確認根拠: 本文の構文上の判断。意味はrender.tsの担当範囲による絞り込み（scopeToMyTypes）と一致する。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J14

> It is separate from the count of submitted homework awaiting review.

理由: 直前の文は20日以内の再作成抑止の話で、「It」が何を指すか追いにくい。

修正案: The preparation count is separate from the count of submitted homework awaiting review.

確認根拠: 本文の前後関係による判断。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J16

> Read the student name and details to establish which assignment this follows and what needs preparing.

理由: 手順2の「The details identify the student and submitted assignment number.」、手順3、直後の「The details include the submitted assignment number.」が、ほぼ同じことを3回述べている。

修正案: 直後の段落の「The details include the submitted assignment number.」を削り、手順2の詳細欄の説明は手順3にまとめる。30個の指示の説明は残す。

確認根拠: 本文内の重複。詳細欄の構成は添付のhomework.ts写し294行と一致する。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J23

> Work for a student with no teacher assigned may appear for school administrators.

理由: 「school administrators」はロール名ではなく、後段の「Manager, Operations or Office」との関係が分からない。Officeも含むと読まれる可能性がある。

修正案: Work for a student with no teacher assigned may appear for people in the Manager and Operations roles.

確認根拠: 添付のauthz.ts写し（ADMINはowner・admin）とsupabase.ts写し495〜499行。ロール名の対応は既刊 https://consilegy.com/en/crm/media/b2c/nobody-knows-who-checked-the-homework/ の「Manager and Operations roles」（今回開いて確認）。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J26

> These tasks are created from text recorded as homework through LINE after the student chooses a homework type. The lesson-type name must contain 文法 (grammar).

理由: 「homework type」と「lesson-type」が同じ選択肢を指すことが読者に伝わりにくい。また「original assignment」は英語では「最初の課題」とも読めるが、教科書の番号と対になる意味だと説明されていない。

修正案: 2文目を「The name of the chosen homework type must contain 文法 (grammar).」にする。番号系列の説明では「original assignments (topics prepared by the school, as distinct from textbook assignments)」のように一度だけ意味を添える。

確認根拠: 添付のwebhook/route.ts写し（選んだ種別をlessonTypeとして記録）とhomework.ts写し（bookとoriginalの2系統、isWritingType）。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語特有の文末表現の項目。本文は英語で、過剰な婉曲表現も見当たらない。
- J02 / 問題なし: 末尾は「Start with one preparation task」の具体的な行動とデモ案内で、定型の締めはない。
- J03 / 問題なし: 冒頭は提出物の確認と次の課題準備の違いから入り、時流に触れる前置きはない。
- J04 / 問題なし: Also、Furthermoreなどの接続語の連続はない。
- J05 / 問題なし: important、keyなどの強調語の反復はない。
- J06 / 問題なし: 過剰な丁寧表現や共感表現はない。
- J07 / 問題なし: 根拠のない誇張表現はない。
- J08 / 問題あり: 「Treating both jobs as one completion」が英語として不自然。J08のfindingを参照。
- J09 / 問題なし: 手順は命令形、説明は平叙文で、機械的な反復は目立たない。内容の重複はJ16で扱う。
- J10 / 該当なし: 日本語の語尾の連続を見る項目で、英語記事には当てはまらない。
- J11 / 問題なし: 長い文はDashboardの確認箇所を並べる1文などに限られ、長さだけで理解を妨げる文はない。詰め込みはJ12で扱う。
- J12 / 問題あり: Dashboardの確認先を並べる1文で「when present」のかかり先が曖昧。J12のfindingを参照。
- J13 / 問題あり: 「No preparation strip … does not establish」が二重否定に近い構文。J13のfindingを参照。
- J14 / 問題あり: 「It is separate from the count」のItの指す対象が直前の文から追いにくい。J14のfindingを参照。
- J15 / 問題なし: 目立つ冗長な言い回しはない。内容の重複はJ16で扱う。
- J16 / 問題あり: 詳細欄で分かる内容を、手順2、手順3、直後の段落で繰り返している。J16のfindingを参照。
- J17 / 問題なし: 不自然な断片文や疑問形はない。
- J18 / 問題なし: 原稿とプレビューのどちらにも、一文ごとの機械的な改行はない。
- J19 / 問題なし: 作成条件、確認手順、担当範囲、完了操作が段落と見出しで分かれている。
- J20 / 問題なし: 箇条書きは3段階の番号付き手順だけで、用途に合っている。
- J21 / 問題なし: 英語の綴りの誤りはない。引用した日本語UI表記も実装原文の文字列と一致する。
- J22 / 該当なし: 敬体・常体は日本語の項目。英語の文体はガイド調でそろっている。
- J23 / 問題あり: 「school administrators」が、本文や関連記事で使うロール名と揃っていない。J23のfindingを参照。
- J24 / 問題なし: Day 25–28、25–30、55–60、20 days、30の表記はそろっている。数値はhomework.tsの関数本体と一致する。
- J25 / 問題なし: Revenue CRM、LINE、Home、Tasks、Dashboard、Manager、Operations、Officeの大文字表記は適切。
- J26 / 問題あり: 「original assignment」の意味が定義されず、homework typeとlesson-typeも併用されている。J26のfindingを参照。
- J27 / 問題なし: 語句単位の二重表現はない。説明の重複はJ16で扱う。
- J28 / 問題なし: 曲線の引用符とアポストロフィ、ダッシュ、太字のUI表記は一貫している。
- P01 / 問題なし: タイトル、見出し、本文はHomeから準備タスクを見つけて完了するまでで一致する。サムネイルの見出し「The next assignment is still waiting」も本文と合う。
- P02 / 問題なし: 作成条件の数値はhomework.tsの写しと一致し、日付はfront matterとプレビューで一致する。関連記事2本は今回開けた。デモURLは一覧ページが開く。任意の改善として、既刊と同じく「Choose Online schools」を案内文に添えるとよい。
- P03 / 問題なし: 仮置き文はない。操作の説明は添付の実装原文で裏付けられ、本文は未確認の画面状態を断定していない。
- P04 / 問題なし: 第三者の文章の転載はない。写真はRecraftで生成したものと記録されている。
- P05 / 問題なし: 自社製品の操作ガイドで、外部の統計や引用はない。根拠ファイルはfront matterのsourcesに記録され、関連記事へのリンクもある。
- P06 / 問題なし: 表紙、サムネイル、プレビュー、2つの比較画像を確認した。女性が色分けされた紙を仕分ける業務イメージで、手や顔に不自然な点や文字切れはない。製品画面には見せかけておらず、本文もそう扱っていない。altは空と記録されている。
- P07 / 問題なし: 著者はRevenue CRM Customer Supportで、個人の見解や監修を装う記述はない。説明は実装の挙動の範囲にとどまる。
- P08 / 問題なし: 架空の事例、体験、実績はない。「Day 25」「Original 25」は書式の例として示されている。
- P09 / 問題あり: 詳細欄の内容の説明が重複している。J16のfindingで対応する（Minor）。
- P10 / 問題なし: 組織名義の製品ガイドとして文体は一貫し、署名は実際の扱いと合う。本人確認済みという表示はない。

