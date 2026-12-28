# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261217/src/content/crm-media/en/original-assignment-preparation-waits-unnoticed.md
原稿SHA256: `b51284a0ed0ab3219d5e73d8ce7597caa2b9fe759214aeb574010688ed846ff8`
実行日時: 2026-12-28T06:52:27.798849+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証の工程は合格（OK）です。Critical・Major・要確認はありません。

**確認した方法**
- 機能の主張は、添付された一次実装の写し（CRM b89f0ee、取得元URL・SHA・日時あり）と照合しました。12/28の再取得でこれらのファイルに差分がないことは、資料の記録によるものです。非公開GitHubは今回Webから取り直していません。
- 照合した内容は、作成条件（文法を含む種別、Day 25–28、30件区切りの25–30、先頭3行、20日以内は再作成なし）、帯の表示、英語画面で日本語のまま残るラベル、担当による表示の絞り込み、完了操作です。
- 内部リンク2件とデモURLは、今回実際に開きました。
- 画像5点はReadで確認しました。

**未実施**
- 認証後のデモ画面は確認していません。本文の操作説明は実装原文との照合です。
- 公開後の本番反映確認は別工程です。
- 本人監修はありません。記事は組織名義で、監修済みとも表示していません。

**Minorを残してOKとする理由**
指摘は4件で、完了ボタンが出る担当条件の明示、失敗時の日本語表示、番号ラベルの例示、同じ説明の重複です。いずれも本文の記述を誤りにするものではありません。担当条件は「Not assigned to me の行にはボタンがない」「表示は担当で変わる」という本文の説明で大筋が分かるため、公開を妨げないと判断しました。

Claude session: `97e5f8b2-4a98-4bd0-8f54-6c155668b5aa`

### facts-1: Minor / F09

> You need permission to edit tasks.

理由: 完了ボタンが出るには、編集権限とは別に、その生徒の該当する課題種別の担当であることが必要です。担当のない生徒の行は、管理者にも「Not assigned to me」と表示されます。本文はこの表示にボタンがないことは書いていますが、いつそう表示されるかと、解消方法を直接は結び付けていません。

修正案: この文の後に次を足す: "The button also appears only if you are assigned to that student for the relevant lesson type. Otherwise the row reads Not assigned to me, even for an administrator."

確認根拠: 添付原文の render.ts 106–116行（canCloseTask）と1022行、supabase.ts 386–389行、page.tsx 68–80行。https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/src/school-app/lib/render.ts（非公開。写しで照合し、今回Webからの再取得はしていない）

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / F09

> If the action reports a failure or connection error, reload and check whether the work is still listed rather than assuming it completed.

理由: 失敗時にボタンへ入る文字列は、実装上「失敗」「通信エラー」です。英語画面の利用者は英語表示を探すおそれがあります。他のラベルでは日本語を併記しています。

修正案: 英語画面の実表示を確認したうえで、日本語のままなら "If the button changes to 失敗 (failed) or 通信エラー (connection error), reload and check …" とする。

確認根拠: 添付原文の MockShell.tsx 1125–1137行。クライアント側で後から翻訳する処理の有無は抜粋から確認できず、実画面は未確認。

対応状況: 未対応（原稿は変更していない）

### facts-3: Minor / F09

> The assignment label and number must be readable in the first three non-empty lines of the submitted text.

理由: どのラベルが読み取られるかが書かれておらず、読者は生徒に何と書かせればよいか判断できません。

修正案: 文末に例を足す: "— for example, "Day 25" for the book track or "Original 25" for original assignments."

確認根拠: 添付原文の homework.ts 215–225行（parseAssignmentNumber の正規表現）。

対応状況: 未対応（原稿は変更していない）

### facts-4: Minor / P09

> The details include the submitted assignment number.

理由: 直前の手順2にある「The details identify the student and submitted assignment number.」と同じ内容の繰り返しです。

修正案: この一文を削除し、段落を "The instruction カウンセリングメモを元に30個 in the details means …" から始める。

確認根拠: 提出原稿の「Open the strip and identify the student and task」節と、プレビュー画像の同じ箇所。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: 本文の数値は Day 25–28、30件区切りの25–30（例 55–60）、先頭の非空3行、20日、30個です。homework.ts 215–305行の定数と関数本体に一致します。55→区切り内25、60→30も計算で確認しました。統計や金額はありません。
- F02 / 問題なし: 根拠は製品の一次実装（render.ts、homework.ts、supabase.ts、task/route.ts、authz.ts、html-en.ts、MockShell.tsx、page.tsx）の写しで、取得元・SHA・日時があります。写しとの照合であり、今回Webからの再取得はしていません。
- F03 / 問題なし: Revenue CRM、Tasks、More → Dashboard、Mark as done、Not assigned to me、日本語ラベル「オリジナル課題の作成」「オリジナル課題を作る」「追加のオリジナル課題を作る」「誰のホームにも出ていないもの」は、実装の文字列と英訳辞書に一致します。最新tr関数の実行記録で日本語のまま残ることも照合しました。
- F04 / 問題なし: 公開日2026-12-28は、プレビュー表示の December 28, 2026 と審査日に一致します。作業→完了の順序や20日の条件にも矛盾はありません。
- F05 / 問題なし: 料金や法制度の記述はありません。仕様は12/17取得の原文写しと、12/28の差分なしの記録（根拠ファイル単位）に基づきます。本番環境の実画面は未確認で、公開後検証とは区別します。
- F06 / 問題なし: 引用は画面ラベルと指示文「カウンセリングメモを元に30個」のみで、render.ts と homework.ts の原文に一致します。人物の発言引用はありません。
- F07 / 問題なし: 今回WebFetchで開きました。/en/crm/media/b2c/nobody-is-assigned-to-each-student/ は担当割り当ての記事、/en/crm/media/b2c/nobody-knows-who-checked-the-homework/ は課題確認の記事で、リンク文言に合います。デモURLは、メール入力とオンラインスクールの選択肢があるページでした。記事自体のURLは公開前のため404判定の対象外です。
- F08 / 該当なし: 業界順位、導入実績、普及度の主張が本文にありません。
- F09 / 問題あり: 作成条件、件数の分離、担当による表示、Dashboard、ボタンは状態変更のみという説明は実装と一致します。raiseTopicsTaskの呼び出し元は抜粋にありませんが、関数は提出データを受け取り「〜を提出」のタスクを作るため、本文の作成元の説明は支持できます。完了ボタンの担当条件、失敗時の表示言語、番号ラベルの例示に説明の補足余地があります（Minorのfinding F09、3件）。
- F10 / 問題なし: 架空の生徒、事例、調査、実績はありません。55–60は条件を示す計算例です。
- F11 / 問題なし: 仕様の説明と運用上の助言（Do not close…、Start with one preparation item）は命令形で区別できます。「makes it easy to … miss the preparation」は編集上の分析で、調査結果のようには示していません。
- F12 / 問題なし: 出典不明の事実の断定はありません。表示の有無は may や適用条件で限定しています。保管や配布の方法は各スクールの取り決めに委ね、製品機能として創作していません。
- P01 / 問題なし: タイトル、3つの見出し、本文は、Homeの帯から準備タスクを見つけて完了する流れで一貫しています。サムネイル文言「The next assignment is still waiting」も冒頭と一致します。
- P02 / 問題なし: 数値、日付、固有名詞、3つのリンクを上記の原文写しとWebFetchで確認しました。認証後の画面と本番反映は確認済みに含めません。
- P03 / 問題なし: 仮置き文、TODO、未確定の数値は本文とプレビューにありません。
- P04 / 問題なし: 第三者の著作物の引用や転載はありません。写真は資料上、Recraftで生成した業務イメージで、実在の顧客や社員、製品画面としては示していません。
- P05 / 問題なし: 自社製品の操作案内で、外部の統計や文献を使っていません。関連手順は内部リンクで示し、実装ソースは内部記録（frontmatterのsources）にあります。
- P06 / 問題なし: 表紙、サムネイル、プレビュー、比較画像2点をReadで確認しました。女性が色紙を仕分ける写真で、手や顔に目立つ不自然さはなく、教材準備の題材と合います。文字切れや顔切れの支障はありません。プレビューの題名、日付、署名、本文は原稿と一致し、写真は装飾扱い（alt空）です。製品画面の図はなく、その代用ともしていません。
- P07 / 問題なし: 本人の体験や見解として示す記述はありません。署名は Revenue CRM Customer Support（組織）で、個人の監修を装っていません。
- P08 / 問題なし: 事実、体験、実績の創作は見当たりません。デモで準備タスクが見えるとは断定せず、帯が出ない場合も明記しています。
- P09 / 問題あり: 手順2の「The details identify the student and submitted assignment number」と直後の段落冒頭がほぼ同じ内容です（Minorのfinding P09）。
- P10 / 問題なし: 媒体の既刊英語記事と同じ操作案内の文体で、組織名義と実際の関与は矛盾しません。本人確認は行われておらず、確認済みとは扱いません。

Claude明示判定: 要修正

## 編集レビュー

総合判定は「要修正」です。未解決のMajorが1件（R06）あります。タスクが作られる条件の段落で、「book track」「positions」が説明なしに使われ、認識される番号の書き方も示されていません。Minorは4件で、単独では公開を妨げません。

主張の照合: 表示条件、Day 25〜28と25〜30の判定、20日の重複抑止、担当不在時の見え方、「Mark as done」の挙動、編集権限は、提出された一次実装の写し（CRMのb89f0ee。本日の確認記録ではa258e1cまで差分なし）と一致しました。非公開のソースは、今回Webから再取得していません。

リンクと画像: 関連記事2本は今回WebFetchで開き、内容がリンクの説明に合うことを確認しました。デモは入口ページ（メール入力と業種選択）だけを確認し、デモ内の画面は未確認です。記事はデモ内の表示を断定していません。表紙、サムネイル、実ビルドのプレビュー、比較画像2枚は実物を開き、本文との食い違いや不自然な描写は見当たりませんでした。公開後の本番反映確認は別工程です。

Claude session: `864da474-bbb3-4654-b3ff-410e39c8a95f`

### editorial-1: Major / R06

> The book track triggers at Day 25–28. Original assignments trigger at positions 25–30 in each block of 30, such as 55–60 in the next block. The assignment label and number must be readable in the first three non-empty lines of the submitted text.

理由: 「book track」は実装内部の区分名（track: "book"）で、本文のどこにも説明がありません。番号に2系統あることも分かりません。「positions」も提出番号のことだと読み取りにくいです。どのラベルなら認識されるかがないため、読者はタスクが出る理由を理解できず、生徒に番号の書き方を案内することもできません。手順2の2種類のタイトルとの対応も示されていません。

修正案: 原文の条件を変えずに、次のように書き換える。「There are two numbering series. Textbook assignments, labelled like “Day 25”, trigger a task at Day 25–28. Original assignments, labelled like “Original 25” or “オリジナル25”, trigger one when the number is 25–30, or at the same point in later sets of 30 (for example, 55–60). The label and number must appear within the first three non-empty lines of the submitted text.」必要なら、前者のタスク名は「オリジナル課題を作る」、後者は「追加のオリジナル課題を作る」で始まることも添える。

確認根拠: 提出された一次実装の写し homework.ts 215–244行（parseAssignmentNumber、reachedTopicsAlert）と274–276行（系統別のタイトル）。https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/src/school-app/lib/homework.ts（非公開のため、今回Webからは再取得していない）

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / R05

> The details include the submitted assignment number.

理由: コードを読むと、詳細の番号は「Day25を提出」や「オリジナル25を提出」という日本語のままで、帯の内訳も「本Day25 1件」のように日本語で出ると考えられます。英語版の読者には、どこが番号なのか分かりにくいです。

修正案: 例として「The number appears in Japanese, for example “Day25を提出” (Day 25 submitted).」を補う。帯の内訳も日本語で出ることは、実画面かtr関数の実行で確かめてから添える。

確認根拠: homework.ts 289・294行、render.ts 268–284行、html-en.ts 276–294行の写しを読んで判断した。帯の内訳と詳細のこの部分は、提出された翻訳の実行記録に含まれていない。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / C02

> means to prepare 30 items using the counselling notes, not a single question.

理由: 「30 items」が何の30個かが分かりにくいです。実装の英語タイトルでは original topics です。末尾の「one preparation item」は1件のタスクを指すため、30個のうち1個とも読めます。「not a single question」の対比も唐突です。

修正案: 「means to prepare 30 original topics based on the counselling notes.」とする。末尾は「Start with one preparation task」と「for one task」に改める。

確認根拠: homework.ts 293–294行の写し（title_en「Create original topics…」、detail「カウンセリングメモを元に30個」）。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R10

> Work for a student with no teacher assigned may appear for school administrators. Ask the school’s operations staff to check the student, lesson type and teacher assignment.

理由: 担当のいない生徒の行を見るのは管理者なので、誰が運営担当に依頼するのかが曖昧です。「Not assigned to me」との関係と、担当を付けた後にどうなるかも読み取りにくいです。

修正案: 「School administrators may see work for a student with no teacher assigned, marked Not assigned to me. Check the student and lesson type, then have someone with permission assign the grammar teacher; after a reload, the task should be handled from that teacher’s screen.」のように、行動する人と結果をつなげる。

確認根拠: render.ts 106–116行と1022行、supabase.ts 386–389行と495–499行の写し。関連記事 https://consilegy.com/en/crm/media/b2c/nobody-is-assigned-to-each-student/ は今回確認した。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R11

> [View the Revenue CRM school demo](https://crm.consilegy.com/demos?edition=demo-school&lang=en).

理由: デモの入口はメール入力と業種の選択がある一覧ページです。本文には「Online schools」を選ぶ案内がありません。関連の既刊記事には案内があります。

修正案: リンクの後に「Enter your email address and choose Online schools.」を添える。実際の英語表示のボタン名に合わせる。

確認根拠: 今回WebFetchで https://crm.consilegy.com/demos?edition=demo-school&lang=en を開き、メール入力と5つの業種の選択肢を確認した。取得結果は日本語表示で、ブラウザでの英語表示とURL指定による事前選択は未確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: タイトルの「Homeから教材作成の作業を見つける」に、帯を開く手順と対象タスクの見分け方が対応している。
- S02 / 問題なし: 冒頭2段落で、確認済みの提出と次の教材作成は別の作業であること、Homeの帯で探せること、適用対象を示している。
- S03 / 問題なし: 件数の意味、開き方、完了操作の順で、実務に必要な情報が先に来る。
- S04 / 問題なし: 見出しは「件数の意味→帯を開いて特定→準備してから完了→最初の一歩」と論理的に並ぶ。
- S05 / 問題なし: 各章の役割は分かれている。冒頭と第1章の「確認と作成は別」は、件数の区別を説明するための再提示にとどまる。
- S06 / 問題なし: 中心の手順と担当割り当ての例外に分量がある。条件説明の不足は分量ではなく説明の問題としてR06で指摘した。
- S07 / 問題なし: 説明、番号付き手順、注意の段落と、章ごとに構成が異なる。
- S08 / 問題なし: 「担当種別がなければ誰のHomeにも出ないことがある」「完了操作は作成や送付の証拠ではない」は、render.ts、supabase.ts、task/route.tsから導ける。
- S09 / 問題なし: 相関と因果を混同する記述はない。
- S10 / 問題なし: 不要な前置きや一般論はない。
- S11 / 問題なし: 担当割り当てと提出確認は関連記事へのリンクにとどめ、脱線していない。
- S12 / 問題なし: 末尾は本文の繰り返しではなく、1件を確認する次の行動とデモへの導線になっている。
- C01 / 問題なし: 曖昧な量や効果を表す語の多用はない。「may」は担当条件による表示の違いを示している。
- C02 / 問題あり: 日数、番号範囲、ラベル名は具体的。ただし「30 items」が何の30個か不明確で、末尾の「one preparation item」と語が重なる（C02のfinding）。
- C03 / 問題なし: 提出の確認と教材作成を分けること、自分のHomeに帯がなくても学校全体の作業がゼロとは言えないことなど、実務上の示唆がある。
- C04 / 問題なし: 実装の比較分析に基づき、2つの作業の区別と担当の抜けを扱っている。本人の体験や見解の創作はなく、署名は組織名義。
- C05 / 問題なし: 作成条件、20日の抑止、誰のHomeにも出ない場合など、画面の文言だけでは分からない判断材料がある。homework.tsとrender.tsで照合した。
- C06 / 問題なし: 55〜60の例はreachedTopicsAlertの計算と一致し、理解を助ける。
- C07 / 該当なし: 架空の事例や人物を使った例がない。
- C08 / 問題なし: 権限、担当条件、ボタンが生成や送付をしないこと、完了済みが一覧に出ないこと、英語表示でも日本語が残るタイトルを示している。
- C09 / 問題なし: スクールの運営者と講師向けの深さとして概ね適切。内部用語の未説明はR06で扱う。
- C10 / 問題なし: 件数が未確認の提出と違う理由や、完了操作が作業完了の証拠にならない理由を説明している。
- C11 / 問題なし: 番号付き手順と、作成と受け渡しを終えるまで閉じないという判断基準がある。
- R01 / 問題なし: 作文課題を使い、準備タスクがすでに表示されているスクール、と対象を明示している。
- R02 / 問題なし: どの生徒の何を準備するかを、どこで確認するかに答えている。
- R03 / 問題なし: 冒頭の「確認は済んでも次の課題の準備が残る」で価値が伝わる。
- R04 / 問題なし: 短く、離脱を招くほどの冗長さはない。
- R05 / 問題あり: 英語表示でも日本語のまま出る帯の内訳と詳細の文言が説明されていない（R05のfinding）。番号の書き方の不足はR06のfindingで扱う。
- R06 / 問題あり: 「book track」「positions」が未定義で、作成条件の段落が理解しにくい（R06のfinding、Major）。
- R07 / 問題なし: 提出の確認と教材作成の比較、55〜60の例が理解を助ける。
- R08 / 問題なし: 見出しだけで、件数の意味、開いて特定する手順、準備してから完了することが分かる。
- R09 / 問題なし: 見出しと番号付き手順で、必要な情報を探せる。実ビルドのプレビューでも確認した。
- R10 / 問題あり: 全体の次の行動は明確。ただし「Not assigned to me」の行で誰が何をすればよいかが分かりにくい（R10のfinding）。
- R11 / 問題あり: 関連記事2本の導線は適切で、今回開いて確認した。デモのリンクには業種の選び方の案内がない（R11のfinding）。

Claude明示判定: 要修正

## 校正・推敲

総合判定は「要修正」です。未解決のMajorが1件（J26）あります。作成条件の段落にある「book track」は実装内部の呼び名に近く、本文で説明されていません。認識される提出文の表記（Day／Original／オリジナル／Topic／トピック）も示されていないため、読者はタスクが作られる条件を判断できません。ほかはMinorで、指示語、重複、言い回し、ロール名と表記の統一です。

操作と条件の主張は、添付されたCRM一次原文の写し（コミットb89f0ee、2026-12-16取得。12-28にa258e1c9との差分なしと記録）と照合し、矛盾は見つかりませんでした。非公開GitHubは今回Webから再取得していません。raiseTopicsTaskの呼び出し元は抜粋に含まれていません。

記事内の関連記事2本とデモ一覧ページは今回WebFetchで開き、説明どおりの内容であることを確認しました。デモの認証後の画面は未確認ですが、記事はそこで帯が表示されるとは断定していません。提出画像5点はすべて開いて確認しました。公開後の本番反映確認は別工程です。

Claude session: `51d86d21-79ee-4b29-ad74-abfe305069e6`

### copy-1: Major / J26

> The book track triggers at Day 25–28. Original assignments trigger at positions 25–30 in each block of 30, such as 55–60 in the next block. The assignment label and number must be readable in the first three non-empty lines of the submitted text.

理由: 「book track」は本文のどこにも説明がなく、実装の内部区分（track: "book"）に近い呼び名です。「label」もどの語を指すのか分かりません。実装はDay、またはoriginal／オリジナル／topic／トピックに番号が続く形だけを読み取ります。たとえば「Assignment 25」ではタスクが作られません。読者は条件を自校の提出ルールに当てはめられません。

修正案: 例: "Two kinds of submission can create a task. Book assignments must be labelled “Day” plus a number, and qualify at Day 25–28. Original assignments must be labelled “Original”, “オリジナル”, “Topic” or “トピック” plus a number, and qualify at 25–30 in each block of 30 (for example, 55–60). The label and number must appear in the first three non-empty lines of the submitted text."

確認根拠: 添付写し src/school-app/lib/homework.ts 215–244行（parseAssignmentNumber、reachedTopicsAlert）。非公開リポジトリのため、今回Webでの再取得はしていません。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J14

> It is separate from the count of submitted homework awaiting review.

理由: 直前の文は20日以内の再作成の話で、段落の先頭の「It」が何を指すか一読で分かりません。

修正案: "The preparation count is separate from the count of submitted homework awaiting review."

確認根拠: 原稿の段落構成。render.ts 250行と283–284行では、2つは別の件数です。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J14

> The same preparation task for the same student is not created again within 20 days.

理由: 実装の重複判定は、生徒とタスクのタイトル（book系かoriginal系か）の単位で、番号は見ません。「same preparation task」は同じ番号のことと読まれる可能性があります。

修正案: "For each student, at most one book-based and one original-based preparation task is created in any 20-day period, even if the assignment number differs."

確認根拠: 添付写し homework.ts 261行、274–287行。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J16

> The details include the submitted assignment number.

理由: 手順2の「The details identify the student and submitted assignment number.」と同じ内容です。手順3も詳細を読むことを繰り返しています。

修正案: この一文を削除し、続く段落を "The instruction カウンセリングメモを元に30個 …" から始めます。

確認根拠: 原稿の手順2、手順3、直後の段落の比較。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J08

> means to prepare 30 items using the counselling notes, not a single question.

理由: それまで「question」は出ておらず、「not a single question」が唐突です。「items」も何を30個作るのかが曖昧です。

修正案: "means to prepare 30 original topics based on the counseling notes, not just one."

確認根拠: 添付写し homework.ts 293–294行（title_enは "Create original topics"、detailは「カウンセリングメモを元に30個」）。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J08

> No preparation strip on your own Home screen does not establish that the whole school has no work waiting.

理由: 否定が重なり、読み取りにくい英文です。

修正案: "Even if you see no preparation strip on your own Home screen, work may still be waiting elsewhere in the school."

確認根拠: 原稿の英文上の判断。内容はrender.ts 2213–2220行の表示範囲の制限と合っています。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J23

> Work for a student with no teacher assigned may appear for school administrators. Ask the school’s operations staff to check the student, lesson type and teacher assignment.

理由: 「school administrators」と「operations staff」が同じ人か別の人か分かりません。関連記事はManager／Operationsといったロール名を使っています。

修正案: "Work for a student with no teacher assigned may appear for users in the Manager or Operations roles. Ask one of them to check …" とし、Dashboardの段落でも使えるロール名（Manager、Operations、Office）を示します。

確認根拠: 添付写し authz.ts 132–133行（ADMIN／STAFF）と関連既刊原文のロール表記。ロール名の対応は、これらからの読み取りです。

対応状況: 未対応（原稿は変更していない）

### copy-8: Minor / J23

> If the action reports a failure or connection error, reload and check whether the work is still listed rather than assuming it completed.

理由: 他の未翻訳ラベルは日本語を併記していますが、ここにはありません。添付の実装では、ボタンに日本語の「失敗」「通信エラー」が直接表示されます。英語表示の利用者が見分けにくくなります。

修正案: "If the button changes to 失敗 (failed) or 通信エラー (connection error), reload and check …"

確認根拠: 添付写し MockShell.tsx 1125–1137行。クライアント側で別に翻訳する処理は、抜粋の範囲では確認できません。

対応状況: 未対応（原稿は変更していない）

### copy-9: Minor / J23

> using the counselling notes

理由: 英語版UIと関連記事は米国式の「Counseling」で、ここだけ英国式の綴りです。

修正案: "using the counseling notes"（あわせて「labelled」を「labeled」にすると揃います）。

確認根拠: 添付写し html-en.ts 45行（"Counseling"）と、関連既刊 nobody-is-assigned-to-each-student の英語版。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語の文末表現に固有の項目で、本稿は英語。過剰な婉曲表現の反復も見当たりません。
- J02 / 問題なし: 末尾の「Start with one preparation item」は具体的な行動とデモ導線で、定型の締めはありません。
- J03 / 問題なし: 冒頭は審査と準備が別の作業であることから始まり、時流を述べる前置きはありません。
- J04 / 問題なし: Also／Moreoverなどの接続語の連続はありません。
- J05 / 問題なし: important等の強調語の反復はありません。
- J06 / 問題なし: 過剰な共感や丁寧表現はありません。
- J07 / 問題なし: 根拠のない誇張表現はありません。
- J08 / 問題あり: 「not a single question」と「No preparation strip … does not establish」が英語として不自然です。J08のMinor 2件を参照。
- J09 / 問題なし: 命令文と説明文が手順に応じて使われ、目立つ文型の反復はありません。内容の重複はJ16で扱います。
- J10 / 該当なし: 日本語の語尾の連続に関する項目で、本稿は英語です。
- J11 / 問題なし: 最長の部類である手順2や担当不在の段落の各文も、読める長さです。
- J12 / 問題なし: 各文の主張はおおむね一つで、読解を妨げる詰め込みはありません。
- J13 / 問題なし: 全文で主語と述語の一致に文法上の誤りはありません。
- J14 / 問題あり: 「It is separate from…」の指す対象と、「The same preparation task」の「same」の範囲が曖昧です。J14のMinor 2件を参照。
- J15 / 問題なし: 個々の語句に目立つ冗長表現はありません。文どうしの重複はJ16で扱います。
- J16 / 問題あり: 詳細欄に提出番号があるという説明が、手順2・手順3・直後の段落で繰り返されます。J16のfindingを参照。
- J17 / 該当なし: 日本語の体言止め・疑問形の項目です。英語本文に不自然な断片文や疑問文の多用はありません。
- J18 / 問題なし: プレビュー上、一文ごとの機械的な改行はありません。
- J19 / 問題なし: 段落は作成条件、件数の区別、担当、完了操作のまとまりで区切られています。
- J20 / 問題なし: 箇条書きは操作手順の番号付き3項目だけです。
- J21 / 問題なし: 英語の綴りと、引用された日本語ラベル（homework.ts・render.tsと照合）に誤字は見当たりません。英米綴りの混在はJ23で扱います。
- J22 / 該当なし: 敬体・常体の統一は日本語固有の項目です。
- J23 / 問題あり: counsellingの綴り、ロールの呼び名、エラー表示ラベルの扱いに不統一があります。J23のMinor 3件を参照。
- J24 / 問題なし: Day 25–28、25–30、55–60、20 days、30 itemsの表記は揃っており、homework.tsの値と一致します。
- J25 / 問題なし: Revenue CRM、Home、Tasks、Dashboard、Mark as doneの大文字表記は、html-en.tsの表記と合っています。
- J26 / 問題あり: 「book track」が未説明で、認識される提出ラベルも示されていません。J26のMajorを参照。
- J27 / 問題なし: 同一語句内の二重表現はありません。文単位の重複はJ16で扱います。
- J28 / 問題なし: アポストロフィ、範囲のダッシュ、括弧の使い方は本文内で揃っています。
- P01 / 問題なし: タイトル、4つの見出し、本文は一致しています。件数が準備タスクの数で、未確認の提出数ではないことも、render.ts 263–285行と304行に合います。
- P02 / 問題なし: 日付はプレビューのDecember 28, 2026と一致します。数値と条件はhomework.ts 215–305行の写しと照合しました。関連記事2本とデモ一覧は今回開けました。デモ一覧は5種から選ぶ画面で、学校向けはOnline schoolsです。非公開ソースのWeb再取得はしていません。
- P03 / 問題なし: 仮置き文はありません。操作の主張は添付の一次原文で照合でき、デモで帯が必ず表示されるとは書いていません。
- P04 / 問題なし: 外部著作物の引用や転載はなく、引用は自社製品のUI文言だけです。
- P05 / 問題なし: 製品仕様の解説で、根拠ファイルがfront matterのsourcesに記録され、関連手順へのリンクもあります。外部統計の主張はありません。
- P06 / 問題なし: 写真、サムネイル、比較画像2点、プレビューを開いて確認しました。女性が色紙を仕分ける業務イメージで、手や顔に不自然な点はなく、文字や顔の切れもありません。製品画面を装っていません。プレビューの本文は原稿と一致します。altは空でaria-hiddenです。
- P07 / 問題なし: 本人の見解や意図とする記述はなく、手順上の注意は組織名義の解説として書かれています。
- P08 / 問題なし: 架空の事例、体験、実績、数値の記述はありません。
- P09 / 問題あり: 詳細欄の内容の説明が3か所で重複します。J16のfindingを参照。
- P10 / 問題なし: 著者はOrganizationのRevenue CRM Customer Supportで、個人の体験や本人監修の表示はありません。本人確認済みとは扱っていません。

