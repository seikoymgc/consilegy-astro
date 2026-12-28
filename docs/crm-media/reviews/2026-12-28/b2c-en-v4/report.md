# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261217/src/content/crm-media/en/original-assignment-preparation-waits-unnoticed.md
原稿SHA256: `0c63440ede7f6a9c17168386774ebeaab4e35fb96f0b83f73f1248f4db31652b`
実行日時: 2026-12-28T07:01:24.737013+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: 要確認

## 事実検証

提出された一次実装の写しと照合した範囲では、課題作成タスクの条件（文法を含む種別、Day25〜28、オリジナル25〜30と以降のセット、先頭3行、20日以内の重複防止）、表示範囲、完了操作に誤りは見つからなかった。これは写しでの確認で、非公開ソースは今回Webから再取得していない。内部リンク2件とデモURLは今回開いて確認した。画像・サムネイル・プレビューは本文と一致している。

公開を止めている理由は1点。「共有デモ」という仕様を一次情報で確認できていない。根拠を添付するか、「shared」を外せば解消できる。

ほかに任意の改善が3点ある（失敗表示の日本語ラベル、ダッシュボード列の表示条件、課題番号の説明の重複）。これら3点だけなら公開は妨げない。公開後の本番反映確認は別工程で、未実施。

Claude session: `392cf9a7-899e-466d-8b2b-d7ab99a246ef`

### facts-1: Major / F05

> Browse only in the shared demo; do not complete tasks or send notifications.

理由: デモが閲覧者間で共有されるという仕様を、今回は一次情報で確認できなかった。根拠は同サイトの既刊記事の記述だけで、デモ実装の原文は添付されていない。

修正案: src/lib/demo.tsなど共有を示す原文を、取得元と日時つきで添付して再審査する。添付できない場合は「Browse only in the demo; do not complete tasks or send notifications.」に改める。

確認根拠: 今回 https://crm.consilegy.com/demos?edition=demo-school&lang=en と https://consilegy.com/en/crm/ を開いたが、共有の記載はなかった。https://consilegy.com/en/crm/media/b2c/students-with-no-next-lesson-booked-drift-away/ には「The demo is shared」とあるが、自社の既刊記述であり一次原文ではない。

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / F03

> If the action reports a failure or connection error, reload and check whether the work is still listed rather than assuming it completed.

理由: 添付のMockShell抜粋では、失敗時の表示は日本語の「失敗」「通信エラー」をブラウザ側で直接設定している。サーバー側の英訳は通らないため、英語画面の読者が失敗と気づけない可能性がある。

修正案: 「If the button changes to 失敗 (failed) or 通信エラー (connection error), reload and check whether the work is still listed rather than assuming it completed.」とする。

確認根拠: MockShell.tsx 1125–1137行と、page.tsxのtranslateHtmlEn適用箇所（提出された原文の写し）。抜粋外に別の翻訳処理があるかは確認していない。

対応状況: 未対応（原稿は変更していない）

### facts-3: Minor / F09

> Check the teacher table’s **オリジナル課題** column (original assignments), plus the sections

理由: この列は、いずれかの講師に該当タスクがある場合だけ表示される。本文の「when present」はセクションにしかかからず、列がないと読者が迷う。

修正案: 「Check the teacher table’s **オリジナル課題** column (original assignments; it appears only when at least one teacher has such a task), plus the sections」とする。

確認根拠: render.ts 1595行のusedCols、1612–1616行の表の生成（提出された原文の写し）。

対応状況: 未対応（原稿は変更していない）

### facts-4: Minor / P09

> The details include the submitted assignment number.

理由: 手順2の「The details identify the student and submitted assignment number」と同じ内容で、手順3とも重なる。

修正案: この一文を削り、次の文を「In the details, the instruction **カウンセリングメモを元に30個** means …」とつなぐ。

確認根拠: 本文「Open the strip and identify the student and task」の手順2、手順3、直後の段落。プレビュー画像でも同じ並びを確認した。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: Day 25–28、25–30、55–60、30件セット、先頭3行、20日、30個を、homework.tsの関数本体（parseAssignmentNumber、reachedTopicsAlert、raiseTopicsTask）の写しと照合して一致した。
- F02 / 問題なし: 機能の主張はCRM実装の原文抜粋（取得元URL、コミット、SHA、取得日時、手段の記録あり）で照合した。写しでの確認で、今回Webからの再取得はしていない。デモの共有仕様だけは一次原文がなく、F05で扱う。
- F03 / 問題あり: Revenue CRM、Mark as done、Not assigned to me、Dashboard、日本語の帯名と見出しは原文と一致した。失敗時のボタン表示が日本語であることは本文にない（findings F03）。
- F04 / 問題なし: 公開日2026-12-28はfrontmatterとプレビューで一致する。12/16取得の抜粋は、12/28の記録でb89f0eeから差分なしとされ、時系列に矛盾はない。
- F05 / 要確認: 課題作成の仕様は最新main a258e1c9の写し（差分なしの記録を含む）と整合する。「shared demo」は今回開いたデモページとCRM製品ページに記載がなく、src/lib/demo.tsも添付されていない（findings F05）。なお表示直前に適用されるschoolTerms関数の原文は未添付で、ラベル照合はrender.tsとtr関数の範囲に限る。
- F06 / 問題なし: オリジナル課題の作成、オリジナル課題を作る、追加のオリジナル課題を作る、カウンセリングメモを元に30個、誰のホームにも出ていないもの、担当の講師がいない生徒の分は、実装の文字列と一致する。外部文献の引用はない。
- F07 / 問題なし: 担当割り当て記事と課題受信箱記事は公開URLを基準に解決して今回開き、説明どおりの内容だった。デモURLも開き、Online schoolsを含むデモ入口であることを確認した。認証後の画面は確認していない。
- F08 / 該当なし: 業界順位や導入実績などの訴求は本文にない。
- F09 / 問題あり: タスク生成、担当の絞り込み、担当不在時の非表示、ステータス変更のみという説明は実装と一致する。ダッシュボードの列が条件付き表示である点が抜けている（findings F09）。
- F10 / 問題なし: 架空の事例、人物、調査結果、実績はない。Day 25やOriginal 25は書式の例示である。写真は業務イメージで、altは空。
- F11 / 問題なし: 製品の動作と運用上の助言（完了前に保存・受け渡し手順を確認する、未完了は閉じない）は文面で区別できる。
- F12 / 要確認: 「Browse only in the shared demo」の共有という点は、同サイトの既刊記事の記述以外に根拠を確認できていない（findings F05）。ほかの断定は実装の写しで裏付けられる。
- P01 / 問題なし: タイトル、見出し、本文、サムネイルの「The next assignment is still waiting」は、次の教材作成が残るという同じ内容で、矛盾はない。
- P02 / 要確認: 数値、日付、内部URL、デモURLは確認した。デモが共有であるという仕様の一次確認が残る（findings F05）。
- P03 / 要確認: 仮置き文章はない。共有デモの記述が未確認のまま残っている（findings F05）。
- P04 / 問題なし: 第三者の文章や図表の転載はない。画像は同じ未公開記事用にAPI生成したものの再利用と記録されており、実顧客や製品画面とは表示していない。
- P05 / 問題なし: 自社製品の操作ガイドで、外部の統計や文献への依拠はない。関連手順への内部リンクがあり、実装の根拠はfrontmatterのsourcesに記録されている。
- P06 / 問題なし: カバー、英語サムネイル、全画面プレビュー、写真比較、サムネイル比較をReadで開いた。手や顔に目立つ不自然さや文字切れはない。色カードを仕分ける女性は教材準備の業務イメージとして本文と整合する。プレビューの本文、題名、日付、署名は原稿と一致し、製品画面とは偽っていない。
- P07 / 問題なし: 本人の体験や確定見解を追加していない。著者は組織のRevenue CRM Customer Supportで、本人監修や人間レビュー済みの表示はない。
- P08 / 問題なし: 事実、体験、実績の創作は見当たらない。実画面を撮影したという主張もない。
- P09 / 問題あり: 詳細に生徒名と提出番号が含まれる旨が、手順2、手順3、直後の段落で繰り返される（findings P09）。
- P10 / 問題なし: サポート組織名義の実務ガイドの文体で、署名は実際の扱いと一致する。本人確認済みとは表示していない。

Claude明示判定: 要修正

## 編集レビュー

総合判定は要修正です。未解決のMajorが1件あります（R05）。「30個」が、30問を含む1つの課題なのか、次の30本分（1セット）のオリジナル課題・トピックなのかが読み取れません。読者が誤った成果物を作るおそれがあります。ほかはMinor6件で、単独では公開を妨げません。

確認できたこと
- 本文の作成条件（文法を含む種別、Day25〜28、オリジナル25〜30と以降の同位置、先頭3行、20日の重複抑止）は、添付された実装原文の写しと一致しました。
- 担当外の表示、ダッシュボードの区分、対応済みの挙動、編集権限も同じ写しと照合しました。CRMのソースは今回Webで再取得していません。
- 本文の相対リンク2本は公開URL基準で開け、説明と合っています。
- デモのURLも開けました。ただしページ上に「共有」の記載はありません。
- 提供画像5点はすべて開きました。表紙、サムネイル、プレビューのタイトル・日付・署名に不整合は見当たりません。

公開後の本番反映確認は別工程で、今回は実施していません。

Claude session: `061af2f6-4163-44d0-8753-9e468717878e`

### editorial-1: Major / R05

> The instruction **カウンセリングメモを元に30個** means to prepare 30 items using the counselling notes, not a single question.

理由: 「30 items ... not a single question」は、30問を含む1つの課題を作るようにも読める。冒頭は「their next original assignment」と単数で、この読みを強める。実装では独自課題の番号が30本で1セット（ORIGINAL_SET=30）で、作成タスクの英語名は「original topics」である。何を30個作るのかと、なぜ25番の時点で出るのかが分からないため、読者が誤った成果物を準備したり、1問・1課題で完了にしたりするおそれがある。

修正案: 例：「The instruction カウンセリングメモを元に30個 means to prepare a set of 30 original topics based on the counselling notes, not just the next one.」。あわせて、独自課題の番号は30本で1セットであり、タスクはセットの25番（教材はDay 25、最終はDay 28）の提出で作られることを一文で添える。冒頭の「their next original assignment」も「their next set of original assignments」にそろえる。「30個」の単位が「30本の課題・トピック」でない運用なら、運営側に確認した定義を書く。最終節の「one preparation item」は「one preparation task」にして、30個の「items」と区別する。

確認根拠: 添付原文 homework.ts（コミット b89f0ee、本日版 a258e1c と同一とされる写し）231–244行の TOPICS_ALERT_AT=25、BOOK_LAST_DAY=28、ORIGINAL_SET=30、274–294行の title_en「Create original topics / Create more original topics」と detail「カウンセリングメモを元に30個」。https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/src/school-app/lib/homework.ts （非公開のため今回Webでは再取得していない）

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / R06

> If the writing lesson type has no teacher, review that student’s grammar teacher assignment on their profile.

理由: 作成条件は種別名に「文法」を含むことである。「writing lesson type」という別の呼び方を使うと、作文系の別種別も対象だと受け取られる余地がある。

修正案: 「If the grammar (文法) lesson type that received the submission has no teacher, review that student’s grammar teacher assignment on their profile.」のように用語をそろえる。同じ段落の「relevant writing lesson type」も合わせる。

確認根拠: 添付原文 homework.ts 228行 isWritingType（「文法」を含むか）、render.ts 97–116行。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / S04

> It is separate from the count of submitted homework awaiting review.

理由: 直前の段落は作成条件と20日の重複抑止で終わる。そのため「It」が帯の件数を指すことがすぐには分からない。

修正案: 「The preparation count is separate from the count of submitted homework awaiting review.」と主語を明示する。

確認根拠: 本文第1節の段落順。render.tsでもtopicsTasksの件数と未確認課題の件数は別に算出される（250行、263行）。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R09

> On Home, choose the original-assignment preparation strip, labelled **オリジナル課題の作成** in Japanese.

理由: 添付の翻訳実行結果では、帯のラベルは英語表示でも日本語のままである。「in Japanese」だけだと、英語表示では英語のラベルが出ると読める。タスク名については「remain Japanese」と書いているが、帯には無い。

修正案: 「On Home, choose the strip labelled オリジナル課題の作成 (original-assignment preparation). This label stays in Japanese in the current English interface.」とする。

確認根拠: 添付のtr実行記録（「オリジナル課題の作成 2件」は入力と出力が同じ）、render.ts 283–284行、html-en.ts 276–294行。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R08

> ## Open the strip and identify the student and task

理由: この節の後半には、帯が出ない場合や学校全体を確かめる方法がある。帯が見えない読者は、見出しからその説明を探せない。

修正案: 「What appears for a person depends on…」の段落の前に、「If the strip is missing from your Home screen」などの小見出しを置く。

確認根拠: 本文の見出し構成と提供プレビュー（preview-b2c-en-v3.jpg）。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / C08

> Then choose **Mark as done** below the details of the matching task.

理由: 添付の実装では、押すと確認画面を挟まずに更新される。また失敗時の表示は「失敗」「通信エラー」という日本語で、英語の読者には本文の「failure or connection error」と対応づけにくい。

修正案: 「There is no confirmation step.」を加える。失敗の説明は「If the button changes to 失敗 (failed) or 通信エラー (connection error), reload…」とする。

確認根拠: 添付原文 MockShell.tsx 1125–1137行。

対応状況: 未対応（原稿は変更していない）

### editorial-7: Minor / C11

> Check the teacher table’s **オリジナル課題** column (original assignments), plus the sections

理由: この列は、いずれかの講師がその種類の未対応を持つ場合にだけ表示される。担当不在で誰にも出ていないときは列が無いことがあり、読者が迷う。

修正案: 「Check the teacher table’s オリジナル課題 column if it is shown (it appears only when a listed teacher has such work), plus the sections … when present.」とする。

確認根拠: 添付原文 render.ts 1595行（usedColsは講師の行に1件以上ある列だけ）、1612–1622行。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: タイトルはHome画面から準備作業を見つける内容で、本文の帯→Tasks→完了の流れと一致する。render.tsのtopicsBannerでも確認した。
- S02 / 問題なし: 冒頭2段落で、確認と準備が別の作業であること、Homeの帯から対象者を開けること、適用条件を示している。
- S03 / 問題なし: 帯の意味、開き方、完了操作の順で、読者が必要とする情報を先に扱っている。
- S04 / 問題あり: 第1節で作成条件の長い段落の直後に「It is separate」が来て、つながりが切れる。指摘S04（Minor）。
- S05 / 問題なし: 件数の意味、対象の特定、完了判断、最初の行動という役割が分かれている。末尾の「完了まで開いたままにする」は短い再確認にとどまる。
- S06 / 問題なし: 作成条件、表示範囲、完了操作の章に必要な分量があり、最終節は短い。長さは不自然にそろっていない。
- S07 / 問題なし: 説明段落、番号手順、注意段落、最初の一歩と、章ごとに構成が異なる。
- S08 / 問題なし: 「帯が無くても学校全体に作業が無いとは言えない」「ボタンは完成や配信の証拠ではない」は、scopeToMyTypes、dashboard、task/route.tsで裏づけられる。飛躍はない。
- S09 / 問題なし: 相関を因果として述べた箇所はない。作成条件はraiseTopicsTaskの分岐に対応する。
- S10 / 問題なし: 定型の前置きや一般論による水増しはない。
- S11 / 問題なし: 担当割り当てと提出確認は関連記事へのリンクにとどめ、脱線していない。
- S12 / 問題なし: 最終節は1件を対象にした行動と、別作業へのリンク、デモの注意を示す。本文全体の繰り返しではない。
- C01 / 問題なし: 根拠のない量や効果を示す曖昧語の多用はない。「may」は権限や担当で表示が変わる箇所に使われている。
- C02 / 問題なし: Day 25、Original 25、55–60、3行、20日、UIラベルが示され、homework.tsと一致する。
- C03 / 問題なし: 提出の確認と教材準備を分けて管理する、完了ボタンを成果の証拠にしないという実務上の示唆がある。
- C04 / 問題なし: 実装の表示範囲と完了処理を比較した組織名義の分析がある。個人の体験や本人監修は装っていない（著者はRevenue CRM Customer Support）。
- C05 / 問題なし: 誰のHomeにも出ない条件と、Dashboardで確かめる場所は、この記事固有の判断材料である。
- C06 / 問題なし: 番号の例は作成条件の理解に役立つ。「30個」の説明不足はR05で扱う。
- C07 / 該当なし: 架空の事例や人物を使った記述がない。番号の例は仕様の例示である。
- C08 / 問題あり: 完了操作に確認画面が無いことと、失敗時の表示が日本語であることが書かれていない。指摘C08（Minor）。
- C09 / 問題なし: この帯が出ている学校の利用者向けと明示され、深さはおおむね適切。用語と成果物の不足はR05・R06で扱う。
- C10 / 問題あり: Day 25や25番で作業が発生する目的と、30個が次の何を指すのかが説明されていない。指摘R05（Major）で対応する。
- C11 / 問題あり: Dashboardの列は条件つきで表示されるが、常にあるように書かれている。指摘C11（Minor）。作る成果物の基準はR05。
- R01 / 問題なし: 作文課題を使い、準備タスクがすでに出ているスクール版の利用校と明示している。
- R02 / 問題なし: どこで準備作業を見つけ、誰の分かを確かめ、いつ完了にするかに答えている。
- R03 / 問題なし: 冒頭の1段落目で、確認済みでも次の課題の準備が残りうるという価値が伝わる。
- R04 / 問題なし: 全体が短く、離脱を招く冗長さはない。
- R05 / 問題あり: 「30個」の成果物が何かが分からず、誤った準備につながる。指摘R05（Major）。
- R06 / 問題あり: 作成条件は「文法を含む種別」なのに、後段で「writing lesson type」と呼び替えている。指摘R06（Minor）。
- R07 / 問題なし: 教材の番号と独自課題の番号の2系統を比べる例が、条件の理解を助ける。
- R08 / 問題あり: 帯が出ない場合の確認手順が、「帯を開く」という見出しの下に埋もれている。指摘R08（Minor）。
- R09 / 問題あり: 帯のラベルが英語表示でも日本語のままであることが明記されておらず、探しにくい。指摘R09（Minor）。
- R10 / 問題なし: 1件の生徒・番号・詳細を確かめ、準備と受け渡しが終わるまで開いたままにすると明示している。成果物の中身はR05。
- R11 / 問題なし: 担当割り当て記事と提出確認記事は今回WebFetchで開け、内容が説明と合う。デモURLも開けた。閲覧のみにする注意もある。デモの共有性はページ上に記載が無く、既刊記事の記述と整合することを確認した。

Claude明示判定: OK

## 校正・推敲

総合判定はOKです。Critical・Majorと要確認はありません。指摘はすべてMinorです。内容は表現の明瞭さ、重複、用語のゆれ、英語UIで日本語のまま出る表示の補足で、いずれも事実を誤らせず手順も止めないため、公開を妨げないと判断しました。公開前に直すなら、二重否定の文、指示対象が曖昧な「This opens」、詳細の説明の重複を先に直してください。

確認の範囲は次のとおりです。
・製品の挙動（作成条件25〜28・25〜30、20日の重複防止、表示先、担当外、完了操作、ダッシュボード、翻訳結果）は、添付の一次実装の写し（コミット・SHA・取得日時あり）で照合しました。非公開リポジトリのため、Webでの再取得はしていません。
・page.tsxが呼ぶschoolTerms／brandForSchoolの実装は添付されていません。
・内部リンク2件とデモ入口は、今回WebFetchで開けることを確認しました。デモの認証後の画面は確認していません。
・画像と実ビルドのプレビューはReadで確認し、本文との不一致はありませんでした。
・公開後の本番反映確認は別工程で、未実施です。

Claude session: `9586340f-015a-4c92-bbd8-1d26617034ce`

### copy-1: Minor / J14

> This opens the task list, not a list filtered to preparation work, so distinguish it from the other entries.

理由: 直前の文はタスク詳細の話なので、「This」が帯の選択を指すと分かりにくい。「it」も何を区別するのか曖昧。

修正案: この文を手順1の末尾へ移し、「The strip opens the full task list, not a list filtered to preparation work.」とする。手順2には、見出しで他のタスクと区別する指示を残す。

確認根拠: 添付render.tsのtopicsBannerはonclick="go('tasks')"で、絞り込みの指定はない。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J08

> No preparation strip on your own Home screen does not establish that the whole school has no work waiting.

理由: 「No … does not establish … no work」と否定が重なり、大事な注意が一読で取りにくい。

修正案: 「Even if your own Home screen shows no preparation strip, other work may still be waiting elsewhere in the school.」

確認根拠: 本文の表現の指摘。内容はsupabase.tsのfetchAllとrender.tsのscopeToMyTypesと整合する。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J08

> Treating both jobs as one completion makes it easy to finish the review and miss the preparation.

理由: 「as one completion」は英語として不自然。

修正案: 「If you treat the two jobs as one, it is easy to finish the review and miss the preparation.」

確認根拠: 本文の表現の指摘のため、外部確認は不要。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J13

> Check the teacher table’s **オリジナル課題** column (original assignments), plus the sections **誰のホームにも出ていないもの** (work absent from everyone’s Home) and **担当の講師がいない生徒の分** (work for students without a teacher), when present.

理由: 「when present」が2つの区画だけにかかるように読める。講師別表の列も、該当する件がある場合にしか表示されない。

修正案: 文末の「when present」を削り、続けて「Each of these appears only when it has items.」と書く。

確認根拠: 添付render.tsのdashboard()で、usedColsは講師の行に1件以上ある列だけを残す。orphanBlockとadminOnlyBlockも件数がある場合だけ出力する。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J15

> means to prepare 30 items using the counselling notes, not a single question.

理由: 本文に「question」の話はそれまで出ておらず、「not a single question」が唐突。

修正案: 「means to prepare 30 items based on the counselling notes.」

確認根拠: 添付homework.tsのdetailは「カウンセリングメモを元に30個」。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J16

> The details include the submitted assignment number.

理由: 手順2の「The details identify the student and submitted assignment number.」と同じ内容で、手順3も詳細を読む指示を繰り返している。

修正案: この1文を削除する。手順2の詳細の説明は手順3へまとめる。

確認根拠: 本文内の重複。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J19

> A row marked **Not assigned to me** has no completion button.

理由: 詳細の指示内容の段落の中で、担当と権限の話へ切り替わっており、探しにくい。

修正案: この文の前で段落を分け、担当の話は次の「What appears for a person…」の段落群とまとめる。

確認根拠: 本文の構成の指摘。表示自体はrender.tsのtasks()とcanCloseTaskで確認した。

対応状況: 未対応（原稿は変更していない）

### copy-8: Minor / J23

> If the writing lesson type has no teacher, review that student’s grammar teacher assignment on their profile.

理由: 作成条件は「文法」を含む種別だが、ここでは「writing lesson type」と「grammar」が併用され、別の種別に見える。役割も「school administrators」「operations staff」「Manager, Operations or Office」と呼び方が揺れている。

修正案: 種別は「the grammar (文法) lesson type」に揃える。役割は実装に合う画面上の役割名で書き、「school administrators」はManagerとOperationsに置き換える。

確認根拠: 添付homework.tsのisWritingTypeは「文法」を含むかで判定する。authz.tsのADMINはowner/admin。

対応状況: 未対応（原稿は変更していない）

### copy-9: Minor / J26

> A student’s submission may have been reviewed while the work of preparing their next original assignment is still waiting.

理由: 「original assignment」が何かの説明がなく、英語では「最初の課題」や「元の課題」と読まれる余地がある。

修正案: 初出の直後に、教科書の課題とは別に用意する課題であることを短く補う。例：「original assignment (one prepared separately from the textbook)」。

確認根拠: 添付homework.tsはbook（Day）とoriginalの2系統を区別している。

対応状況: 未対応（原稿は変更していない）

### copy-10: Minor / P01

> The Japanese label is **オリジナル課題の作成**, followed by the count.

理由: この帯は英語表示でも日本語のまま出る。「The Japanese label」だけだと、英語表示では英語のラベルが出ると読める。手順2のタイトルの説明と扱いも揃っていない。

修正案: 「The strip is labelled オリジナル課題の作成, followed by the count; it stays in Japanese in the current English interface.」とする。手順1の「in Japanese」も合わせて直す。

確認根拠: 添付のtr()実行記録で、「オリジナル課題の作成 2件」は入力と出力が同じ。

対応状況: 未対応（原稿は変更していない）

### copy-11: Minor / P01

> If the action reports a failure or connection error, reload and check whether the work is still listed rather than assuming it completed.

理由: 失敗時にボタンに出る文字は日本語固定で、英語の読者はどれがエラー表示か判別しにくい。

修正案: 「If the button changes to 失敗 (failed) or 通信エラー (connection error), reload and check…」と実際の表示を併記する。

確認根拠: 添付MockShell.tsxの1133〜1136行は、翻訳を通さず「失敗」「通信エラー」を直接設定する。

対応状況: 未対応（原稿は変更していない）

### copy-12: Minor / P09

> pain: "Find original-assignment preparation work from the school Home screen"

理由: painは記事のdescriptionとして出力されるが、タイトルと同文で、読者の困りごとや記事で分かることが加わっていない。

修正案: 例：「A submission has been reviewed, but the next original assignment has not been prepared. How to find that work from the school Home screen.」

確認根拠: 添付の記事共通実装で、description={a.data.pain}。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語固有の文末表現の項目。英語本文全体に、同種の弱い推量表現の多用もない。
- J02 / 問題なし: 末尾の「Start with one preparation item」とデモ案内は具体的な行動で、定型の締めではない。
- J03 / 問題なし: 冒頭は提出の確認と次の課題の準備の違いから直接始まり、時代背景などの前置きはない。
- J04 / 問題なし: Also・Moreover等の接続語の連続はない（「The strip also」の1か所程度）。
- J05 / 問題なし: important・key等の強調の反復はない。
- J06 / 問題なし: 全節とも過剰な丁寧さや共感表現はない。
- J07 / 問題なし: 根拠のない誇張表現はない。
- J08 / 問題あり: 二重否定の文と「as one completion」が不自然な英語。J08のfinding参照。
- J09 / 問題なし: 「preparation」の反復は多いが、同じ対象を指す用語として意味は明確。内容の重複はJ16で扱う。
- J10 / 該当なし: 日本語の語尾の項目。英語では同一の文型が3回以上機械的に続く箇所はない。
- J11 / 問題なし: Ask someone…やThese title prefixes周辺を含め、読解を妨げる長文はない。
- J12 / 問題なし: 各文の主張はおおむね一つに絞られている。
- J13 / 問題あり: Dashboardの確認文で「when present」のかかり先が曖昧。J13のfinding参照。
- J14 / 問題あり: 手順2の「This opens the task list」の指示対象が不明確。J14のfinding参照。
- J15 / 問題あり: 「not a single question」が唐突で余分。J15のfinding参照。
- J16 / 問題あり: 詳細に生徒名と提出番号が出る説明が、手順2・手順3・直後の段落で繰り返される。J16のfinding参照。
- J17 / 問題なし: 体言止め風の断片文や疑問形の多用はない。
- J18 / 問題なし: プレビューでも一文ごとの機械的な改行はない。
- J19 / 問題あり: 「The details include…」の段落に、指示内容、担当外、担当不在、リンクが混在している。J19のfinding参照。
- J20 / 問題なし: 番号付きリストは操作手順の3項目だけで適切。
- J21 / 問題なし: 本文とプレビューに誤字脱字は見当たらない。日本語のUIラベルもrender.ts・homework.tsの文字列と一致する。
- J22 / 該当なし: 敬体・常体は日本語固有の項目。英語の文体は統一されている。
- J23 / 問題あり: 役割の呼び方と、文法種別の呼び方が揺れている。J23のfinding参照。
- J24 / 問題なし: Day 25–28、25–30、55–60、20 days、30 itemsの表記は一貫し、homework.tsの関数本体と一致する。
- J25 / 問題なし: Revenue CRM、LINE、Home、Tasks、Dashboard、Manager等の大文字表記は適切。
- J26 / 問題あり: 中心語の「original assignment」が定義されていない。J26のfinding参照。
- J27 / 問題なし: 語句単位の二重表現はない。文をまたぐ重複はJ16で扱う。
- J28 / 問題なし: アポストロフィ、引用符、ダッシュ、括弧の使い方は統一されている。
- P01 / 問題あり: タイトル・見出しと本文に矛盾はない。ただし英語UIでも日本語で出る表示の説明が一部不足し、扱いが揃っていない。P01の2件のfinding参照。
- P02 / 問題なし: 数値と条件はhomework.ts、表示と権限はrender.ts・supabase.ts・task/route.tsの添付原文で照合した。内部リンク2件とデモ入口は今回WebFetchで確認した。日付2026-12-28はプレビューと一致。非公開ソースはWebで再取得していない。
- P03 / 問題なし: 仮置き文はない。適用条件（作成条件、権限、帯が出ない場合）は添付原文で裏づけがある。
- P04 / 問題なし: 外部著作物の引用・転載はなく、引いているのは自社UIのラベルのみ。
- P05 / 問題なし: 自社製品の操作説明で、外部統計や制度の主張はない。関連記事とデモへのリンクがある。
- P06 / 問題なし: 表紙・サムネイル・プレビューをReadで確認した。色紙を仕分ける業務イメージで、手や顔に目立つ不自然さはない。見出し「The next assignment is still waiting」は本文と一致し、文字や顔の欠けもない。比較画像でも既刊の基準から外れない。製品画面や実在社員とは表示していない。
- P07 / 問題なし: 筆者の体験や見解として新しい主張は足していない。作業を終える前に閉じないという助言は、ボタンがstatus更新だけを行う実装に基づく。
- P08 / 問題なし: 架空の事例、人物、実績、体験の記述はない。
- P09 / 問題あり: タスク詳細の内容説明が重複している。J16のfindingで対応する。frontmatterのpainがタイトルと同文である点はP09のfinding参照。
- P10 / 問題なし: 著者表示は組織名義のRevenue CRM Customer Supportで、本人の執筆・監修・体験とは表示していない。本人確認済みとは扱っていない。

