# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261230/src/content/crm-media/en/overdue-invoices-get-buried-among-drafts.md
原稿SHA256: `15aeb48f254d3a55d9cc2b866240bd557f806bb944f8b051484d3de9d52cfbbb`
実行日時: 2026-12-30T05:15:32.602691+00:00

AI審査完了: True
AI審査上の未解決事項なし: True

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

総合判定はOKです。未解決のCritical・Majorと要確認はありません。Minorは1件（F09：冒頭の定義に「発行済み」の限定がない）だけです。同じ記事の「The due date itself is still within the deadline」の章で、下書きと取消は先に別扱いになると明記されています。読者が誤操作する恐れは小さいため、公開は妨げないと判断しました。

主な仕様（絞り込みの条件、期限当日の扱い、会社のタイムゾーン、列とスマホ表示、発行後のロック、Mark as paid、閲覧権限と書込席、ページ送りがないこと）は、添付の一次実装の写しと一致しました。写しはcommit 1f072235、2026-12-30T04:56Z取得、git fetchによる取得です。非公開リポジトリのためWebでは再取得しておらず、SHA256も再計算していません。

デモ一覧のURLは今回開き、ページの実在を確認しました。ただし今回の取得は日本語表示でした。英語のカード名は、添付ソースと提出スクリーンショットの写しで照合しています。

公開後の本番反映確認は別工程で、未実施です。本人の監修や人間によるレビューを確認したものではありません。

Claude session: `a70ff3f3-2729-44c6-beb6-83000793c09f`

### facts-1: Minor / F09

> In Revenue CRM, **Overdue** narrows the **Invoices** list to invoices whose recorded due date has passed and whose payment date has not been recorded.

理由: この一文だけを読むと、期限が過ぎた下書きや取消もOverdueに含まれるように読めます。実装ではdraftとvoidを先に除くため、対象は発行済みの請求書だけです。後の章に説明があるので、改善は任意です。

修正案: In Revenue CRM, **Overdue** narrows the **Invoices** list to issued invoices whose recorded due date has passed and whose payment date has not been recorded.

確認根拠: 添付の一次実装の写し src/lib/invoices/calc.ts 90–94行（commit 1f072235、2026-12-30取得）。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/lib/invoices/calc.ts は非公開のため、Webでの再取得はしていません。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 該当なし: 本文に統計・割合・金額の主張はありません。状態の横の件数は画面仕様の説明で、invoices-view.tsxのrows.filter(...).lengthと一致します。
- F02 / 問題なし: 製品仕様は一次実装の原文の写し（取得元URL・commit・日時・手段の記録あり）と照合しました。非公開のためWebでの再取得はしていません。
- F03 / 問題なし: Revenue CRM、Invoices、Draft / Awaiting payment / Overdue / Paid / Void、列名、Paid on、Mark as paidはソースの英語ラベルと一致します。Software & web developmentはdemos-client.tsxと提出された英語画面の写しで一致を確認しました。
- F04 / 問題なし: 公開日2026-12-30は、プレビューの表示と一致します。添付の更新履歴では請求書機能が12-22で、矛盾はありません。
- F05 / 問題なし: 2026-12-30取得の最新mainの写しで、絞り込み・期限判定・権限・発行後ロックを照合しました。本番の取得上限の数値は本文で断定していません。料金や法制度の主張はありません。
- F06 / 該当なし: 本文に外部からの引用文はありません。
- F07 / 問題なし: 本文の唯一のリンク（demo list）を今回WebFetchで開き、業態カードと「デモを見る」があるデモ一覧であることを確認しました。取得は日本語表示です。英語のカード名は添付の画面とソースで確認しました。edition=demoは標準版カードを先頭にする指定と、ソースで一致します。
- F08 / 該当なし: 業界順位や導入規模などの主張はありません。
- F09 / 問題あり: Minorのfinding F09が対応します（冒頭の定義に発行済みの限定がない）。そのほかの判定条件、列表示、発行後の修正方法、paid_onの扱い、閲覧範囲、ページ送りがないことは、calc.ts、invoices-view.tsx、invoice-detail.tsx、304_invoices.sql、page.tsxと一致します。
- F10 / 問題なし: 架空の顧客事例・調査結果・実績はありません。「If a customer has paid...」は条件を示した仮定です。
- F11 / 問題なし: 仕様の説明と、「ask whoever checks...」「The point is...」などの運用上の提案は、文面で区別できます。
- F12 / 問題なし: 出所のない断定は見当たりません。銀行への入金の有無や全件の不在は、証明できないと限定しています。
- P01 / 問題なし: タイトル、見出し、本文は、下書きに埋もれた期限超過の請求書を絞って確認する内容で一貫しています。冒頭の定義の補足はF09のMinorで扱います。
- P02 / 問題なし: 固有名詞と画面名はソースの写し、日付はプレビュー、URLは今回の取得で確認しました。
- P03 / 問題なし: 本文とプレビュー全体に、仮置きや未確認を示す文はありません。
- P04 / 問題なし: 外部の文章や図の転載はありません。画像は提出記録ではRecraftで生成した業務イメージで、実社員・顧客や操作の証拠とは表示していません。
- P05 / 問題なし: 自社製品の操作説明で、外部の統計や文献に依拠していません。根拠はfront matterのsourcesに記録され、著者欄には画面と製品の動作に基づく旨が表示されています。
- P06 / 問題なし: 画像7点をReadで確認しました。棚の封筒から1通を選ぶ写真で、請求書を絞り込む主題と合います。手や顔に不自然な描写はなく、英語サムネイルの文字も欠けていません。サムネイルではオレンジの封筒が切れて見えませんが、本文と矛盾しないため指摘にしていません。最近の写真との構図の重複もありません。プレビュー本文は原稿と一致します。altが空であることは提出記録による情報で、DOMのalt属性は直接確認していません。装飾画像扱いで、本文の理解に必要な情報は画像にありません。
- P07 / 問題なし: 組織名義の製品説明で、本人の意図や見解を装う主張はありません。
- P08 / 問題なし: 体験談や実績の記述はありません。画像も実例とは表示していません。
- P09 / 問題なし: 件数の限定（Select Overdueの章）と全社確認の注意（Check the invoiceの章）は関連しますが、役割が異なります。結びは1件の照合という行動を示し、本文の単純な繰り返しではありません。
- P10 / 問題なし: 著者はRevenue CRM Customer Supportの組織名義で、本人の監修や体験を表示していません。本人確認済みとは扱いません。

Claude明示判定: OK

## 編集レビュー

編集レビューの総合判定はOKです。未解決のCritical・Majorと要確認はありません。

**照合した内容**
- 絞り込み条件、期限当日と期限空欄の扱い、draft/void/paidの優先順、列とスマホ表示、発行後の編集ロック、閲覧・編集権限は、添付のCRM一次実装の写し（commit 1f07223、2026-12-30取得）と一致しました。GitHubは今回再取得していません。
- デモ一覧URLは今回WebFetchで開けました。取得できたのは日本語表示です。英語のカード名「Software & web development」は、添付の実画面とdemos-clientの原文で確認しました。
- 提出画像7点はすべて開いて確認しました。写真は製品の操作画面ではなくイメージで、題材とも矛盾しません。サムネイルではオレンジの封筒が切れていますが、公開を妨げる問題ではありません。

**残るMinor（3件）**
長い段落の整理、全件照合の依頼先と照合先の具体性、スマホで期限空欄を確かめる方法です。いずれも誤操作や事実誤認を招くものではなく、本文には「確認前に連絡しない」「0件を期限超過なしの証拠にしない」という安全側の限定があります。そのため公開を妨げないと判断しました。

公開後の本番反映確認は別工程で、今回は実施していません。本人または人間による監修の確認もしていません。著者表示は組織名義で、本人監修とは表示されていません。

Claude session: `bcf1d16a-7e67-46a3-bfdd-416f40c2b67d`

### editorial-1: Minor / R04

> Issued amounts and due dates cannot be edited in place; correction involves voiding and creating a new invoice, so do not proceed on your own. Once you have confirmed that the invoice has been paid in full, enter the payment date in **Paid on** and select **Mark as paid**.

理由: 1つの段落に、入金の照合、金額や期限の訂正、入金日の記録、権限の4つが続くため、流し読みで区切りを見失いやすくなっています。「proceed」と、段落末の「Updating it」の指す対象も少し曖昧です。

修正案: "Once you have confirmed …" の前で段落を分けてください。あわせて "so do not proceed on your own" を "so do not void it on your own" に、"Updating it requires" を "Recording a payment date requires" にする案があります。

確認根拠: 本文第3節の第3段落と、preview-b2b-en-v3.jpgの該当段落を確認。内容自体はinvoice-detail.tsxと304_invoices.sqlの写しに一致します。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / C11

> For a full check that includes older invoices, ask an administrator to verify the retrieved range against the underlying records.

理由: 「retrieved range」と「underlying records」が何を指すかが読者には分かりにくく、管理者に何を頼むのかが具体的ではありません。添付資料には、管理者がこの画面で全件を確認できる機能は示されていません。

修正案: 製品機能を足さずに、"For a full check that includes older invoices, do not rely on this screen alone. Ask an administrator to help you compare it with your company's complete billing records." のように言い換える案があります。

確認根拠: 添付のinvoices/page.tsxには範囲指定や反復取得がなく、page-table.tsxにはページ送りUIがありません。本番の取得上限は未取得で、本文も上限の数は断定していません。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / R05

> After checking **Overdue**, also look at **Awaiting payment** for blank due dates.

理由: スマホではDue列が隠れるため、一覧だけでは期限空欄を見分けられません。列が隠れる説明は後の節にありますが、この指示の箇所からは分かりません。

修正案: 直後に "On a phone, open each invoice to check this, because the Due column is hidden." を加える案があります。

確認根拠: 添付のinvoices-view.tsxで、due_date列はhideOnMobile: trueです。スマホで番号の下に出るのは請求先と件名だけです。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名の「下書きに埋もれる期限超過請求書」に対し、導入と各節はOverdueでの絞り込みと確認に一貫しています。
- S02 / 問題なし: 第1段落で状況を示し、第2段落でOverdueが絞る条件と用途をすぐに答えています。
- S03 / 問題なし: 操作、判定条件、連絡前の確認、次の行動の順で、必要な情報が先に出ます。
- S04 / 問題なし: 4つの見出しは、選ぶ、境界条件を知る、確認する、1件を照合する、の順につながります。
- S05 / 問題なし: 各節の役割は分かれています。最終節は前節の照合を「まず1件」の行動に落としており、実質的な重複ではありません。
- S06 / 問題なし: 誤連絡のリスクがある確認の節が最も厚く、最終節は短くなっています。
- S07 / 問題なし: 節ごとに段落の数と構成が異なります。
- S08 / 問題なし: 「絞り込みは入金がないことの証明ではない」「0件は不在の証明ではない」という限定は、paid_onで判定する実装と、ページ送りのないクエリに基づいています。飛躍はありません。
- S09 / 問題なし: 記録上の状態と実際の銀行入金を区別しています。因果や相関の混同はありません。
- S10 / 問題なし: 導入は読者の状況の提示にとどまり、一般論による水増しはありません。
- S11 / 問題なし: Stripeへの言及は範囲外を示す1文だけです。発行手順などへの脱線はありません。
- S12 / 問題なし: 最終節は1件を選んで担当者と次の行動を決める内容で、本文の単純な繰り返しではありません。
- C01 / 問題なし: 本文に「さまざまな」「多くの」に当たる曖昧語の過用はありません。
- C02 / 問題なし: 画面名、状態名、列名、ボタン名、期限当日の例が具体的に示され、数字の創作はありません。
- C03 / 問題なし: 期限空欄の見落とし、一部入金での誤記録、取得範囲の限界という実務上の示唆があります。
- C04 / 問題なし: 判定順、取得範囲、記録と実入金の違いを一次実装から分析しています。実体験の主張はありません。
- C05 / 問題なし: Overdueに入らない請求書の条件と、件数や0件の読み方は、この記事固有の判断材料です。
- C06 / 問題なし: 当日期限はAwaiting paymentのままという例と、支払済みでも未入力なら超過表示になる例が理解を助けます。
- C07 / 該当なし: 実話として示す架空事例や人物は本文にありません。説明はすべて仕様か条件文です。
- C08 / 問題なし: 権限、書込可能な席、取得範囲、一部入金の禁止、発行後の編集不可が示されています。
- C09 / 問題なし: 請求書機能を使うチーム向けとして深さは適切です。
- C10 / 問題なし: 日付だけでは分類が決まらない理由や、部分入金で使わない理由が説明されています。
- C11 / 問題あり: 判断基準と手順は足りています。ただし全件照合の依頼内容が抽象的です（findingsのC11、Minor）。
- R01 / 問題なし: 第2段落に対象の3エディションが明記され、プレビューの「For:」表示とも一致します。
- R02 / 問題なし: 期限超過分をどう探し、何を確かめてから連絡するかに答えています。
- R03 / 問題なし: 冒頭2段落で課題と解決手段が伝わります。
- R04 / 問題あり: 第3節の支払確認の段落に複数の話題が詰まっています（findingsのR04、Minor）。
- R05 / 問題あり: 主要な説明はそろっています。スマホで期限空欄を確かめる方法だけ、直接の説明がありません（findingsのR05、Minor）。
- R06 / 問題なし: Overdueと各状態の意味は本文で説明されています。seatは「書き込みを許可する席」という文脈で理解できます。
- R07 / 問題なし: デスクトップとスマホの比較、当日と前日以前の期限の区別が理解を助けます。
- R08 / 問題なし: 見出しだけで、選ぶ場所、期限当日の扱い、連絡前の確認、次の一歩が分かります。
- R09 / 問題なし: 見出しと太字の画面名で、情報を探しやすい構成です。実プレビューでも確認しました。
- R10 / 問題なし: Overdueから1件を選び、入金担当者と照合して、連絡か記録修正かを決めると明示しています。
- R11 / 問題なし: 末尾のデモ一覧リンクは目的に合っています。今回URLを開けました。開発向けのカード名の補足も、実画面と原文に一致します。

Claude明示判定: OK

## 校正・推敲

総合判定はOKです。CriticalとMajorはなく、要確認の項目もありません。指摘はすべてMinor（英語の自然さ、指示語、段落の区切り、用語）で、事実の誤認や誤操作につながるものではないため、公開を妨げないと判断しました。

照合の区分は次のとおりです。
- **実装の記述**: 添付された一次実装の原文の写し（commit 1f07223、2026-12-30T04:56:49Z取得、git fetch後のローカル実ファイル）で照合しました。対象は状態判定、期限当日の扱い、会社のタイムゾーン、件数、列とスマホ表示、発行後のロック、入金日の記録、閲覧・編集の権限、閲覧のみの席の制限です。GitHubは非公開との説明のため、Webでの再取得はしていません。
- **デモ一覧のリンク**: 今回WebFetchで開けました（取得結果は日本語表示）。英語のカード名「Software & web development」は、添付画像と demos-client の原文で照合しました。
- **画像とプレビュー**: 提供された7点をすべてReadで開きました。人物や手に不自然な描写は見当たらず、題字の欠けもありません。
- **確認していないこと**: 認証後の実操作画面は見ていません。本番の行数上限は未取得ですが、本文は数値を断定していません。公開後の本番反映確認は別工程で、未実施です。

任意の改善として、実装の原文から次の2点に気づきました。指摘件数には含めていません。
- Overdueが0件のときも、画面には「No invoices yet」と出ます（emptyTextが絞り込み後も同じ）。本文の「0件は不在の証明にならない」の箇所で触れると親切です。
- スマホではDue列が隠れます。そのため、期限が空欄かどうかは詳細を開いて確認することになります。

Claude session: `581314ee-3b39-4d67-80ce-9a7f3e5307fe`

### copy-1: Minor / J08

> The due date itself is still within the deadline

理由: 見出しとして不自然です。due date と deadline がほぼ同じ意味のため同語反復に読め、見出しだけでは「当日は期限超過ではない」という要点が伝わりにくくなっています。直後の本文で意味は分かります。

修正案: An invoice due today is not yet overdue

確認根拠: 原稿の第2見出しと本文、calc.ts 89〜94行の写し（due_date < today のときだけ overdue）。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J08

> or when checking across a date change.

理由: "checking across a date change" は直訳調で、いつ再読み込みするのかが一読で分かりにくい表現です。

修正案: Reload the page after payment records change, or if the date has changed since you opened it.

確認根拠: 原稿の第3章末尾。英文としての自然さの判断で、外部URLによる確認は不要です。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J08

> correction involves voiding and creating a new invoice, so do not proceed on your own.

理由: "proceed" が何を進めることか分かりにくく、前半の説明と "so" のつながりも不自然です。

修正案: Correcting them means voiding the invoice and creating a new one, so agree on this with the invoice owner before you do either.

確認根拠: 304_invoices.sql の guard_issued_invoice の写し（発行後は金額や期限を変更できない）。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J14

> This changes the rows displayed.

理由: 章の最初の文で、"This" の先行詞が本文にありません。見出しを読まないと対象が分かりません。

修正案: Selecting Overdue changes only which rows are displayed. It does not send a reminder or mark anything paid.（次の文と統合）

確認根拠: invoices-view.tsx 36〜57行の写し（絞り込みは画面上の表示状態だけを変える）。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J14

> Updating it requires edit access and a seat that permits writes.

理由: "it" が請求書、入金日、Overdueの状態のどれを指すのか迷います。

修正案: Recording a payment date requires edit access to the invoice and a seat that permits writes.

確認根拠: 304_invoices.sql の invoices_update と seat_viewer_no_update の写し。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J19

> If a customer has paid but the payment date has not been entered on this invoice, the row may still be overdue.

理由: この文で始まる段落に、入金の照合、金額や期限の誤りへの対応、入金の記録、必要な権限がまとめて入っています。長くて手順を追いにくく、入金を記録する場所が詳細画面であることも読み取りにくくなっています。

修正案: "If the amount or due date seems wrong" と "Once you have confirmed" の前で段落を分けます。入金記録の段落は "Once you have confirmed that the invoice has been paid in full, open its detail, enter the payment date in **Paid on** and select **Mark as paid**." で始めます。

確認根拠: プレビュー画像の第3章、invoice-detail.tsx 269〜283行の写し（Paid on と Mark as paid は詳細画面にある）。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J26

> This screen does not page through every invoice.

理由: "page through" は、ページ送りがないことなのか、全件を取得しないことなのかが利用者に伝わりにくい表現です。後続の文で全件確認に使えないことは分かります。

修正案: This screen is not guaranteed to load every invoice, so older ones may be missing.

確認根拠: invoices/page.tsx 6〜9行と page-table.tsx の写し（作成日の新しい順に一度だけ取得し、ページ送りや範囲の反復はない）。本番の行数上限は未取得のため、数値は加えません。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語の定型表現を対象とする項目で、英語記事には当てはまりません。
- J02 / 問題なし: 末尾は1件を照合する行動とデモ一覧への導線で、定型の締め文句はありません。
- J03 / 問題なし: 冒頭は請求書一覧を開く具体的な場面から始まり、時流を述べる前置きはありません。
- J04 / 問題なし: Also や Moreover にあたる接続語の連続はありません。
- J05 / 問題なし: important などの強調の反復はありません。
- J06 / 問題なし: 過剰な共感や丁寧表現はありません。
- J07 / 問題なし: 誇張語はなく、フィルターは入金の有無を証明しないと限定しています。
- J08 / 問題あり: 第2見出し、"across a date change"、"do not proceed on your own" が直訳調です。J08の指摘3件を参照してください。
- J09 / 問題なし: 命令形と説明文が混ざっていて、目立つ同型の反復はありません。
- J10 / 該当なし: 日本語の語尾を対象とする項目です。
- J11 / 問題なし: 英文の長さは読める範囲です。最も長いセミコロン文は、J08の指摘で分割案を示しています。
- J12 / 問題なし: 各文の主張は追えます。訂正手順の文はJ08の修正案で分けられます。
- J13 / 問題なし: 全段落で主語と動詞の対応に誤りはありません。
- J14 / 問題あり: 第1章冒頭の "This" と、第3章の "Updating it" の指す対象が曖昧です。J14の指摘2件を参照してください。
- J15 / 問題なし: 削るべき大きな冗長表現はありません。
- J16 / 問題なし: 期限超過の定義は冒頭と第2章に出ますが、第2章ではタイムゾーンと当日の扱いが加わり、役割が異なります。
- J17 / 問題なし: 疑問形や断片文の多用はありません。
- J18 / 問題なし: 原稿とプレビューで、一文ごとの機械的な改行はありません。
- J19 / 問題あり: 第3章の2段落目に、入金照合、金額や期限の訂正、入金の記録、権限が詰め込まれています。J19の指摘を参照してください。
- J20 / 問題なし: 箇条書きは使っておらず、本文は段落で読めます。
- J21 / 問題なし: 本文、見出し、サムネイルの文字に誤字脱字は見当たりません。
- J22 / 該当なし: 日本語の敬体と常体を対象とする項目です。
- J23 / 問題なし: 状態名（Draft、Awaiting payment、Overdue、Paid、Void）と画面の項目名は、実装の英語ラベルと一致し、表記もそろっています。デモ上の別の版名は本文で説明されています。
- J24 / 問題なし: 本文に統一が必要な金額や単位はありません。"tax incl." は実装ラベルどおりです。
- J25 / 問題なし: Revenue CRM、Stripe、各UIラベルの大文字と小文字は、原文と一致します。
- J26 / 問題あり: "does not page through every invoice" は一般の利用者に意味が伝わりにくい表現です。J26の指摘を参照してください。
- J27 / 問題なし: 明確な二重表現はありません。見出しの言い回しはJ08で扱います。
- J28 / 問題なし: コンマ、セミコロン、アポストロフィ、UI名の太字の使い方は一貫しています。
- P01 / 問題なし: 題名、サムネイル、3つの見出し、本文は、下書きに埋もれた期限超過分を絞り込んで確認するという主題で一致しています。
- P02 / 問題なし: 状態判定、列、ラベル、権限はcommit 1f07223の原文の写しで照合しました。日付の2026-12-30はプレビュー表示と一致します。デモ一覧のURLは今回開けました。英語のカード名は添付画像と原文で確認しました。
- P03 / 問題なし: 仮置きの文章はありません。未取得の本番行数上限については、本文で数値を断定せず、全件確認に使わないよう限定しています。
- P04 / 問題なし: 外部の引用や転載はありません。写真は提出資料によるとRecraftで生成した業務イメージで、製品画面の証拠としては使われていません。
- P05 / 問題なし: 製品の操作説明で、外部の統計や制度の主張はありません。根拠の実装ファイルは原稿のsources欄に記録されています。
- P06 / 問題なし: 表紙の原画像、サムネイル、全体と冒頭のプレビューを確認しました。封筒の棚から1通を選ぶ写真は主題に合い、不自然な描写や文字切れはありません。サムネイルの題は本文の題の短縮形で、矛盾しません。
- P07 / 問題なし: 実装にある挙動と慎重な運用上の助言にとどまり、特定の個人の意図や見解として提示した主張はありません。
- P08 / 問題なし: 架空の顧客、体験、実績、数値はありません。
- P09 / 問題なし: 各章は、絞り込み、判定条件、連絡前の確認、最初の行動と役割が分かれています。
- P10 / 問題なし: 著者表示は組織名義の Revenue CRM Customer Support で、本人の執筆、監修、体験は表示していません。

