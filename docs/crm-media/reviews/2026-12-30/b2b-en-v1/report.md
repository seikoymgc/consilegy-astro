# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261230/src/content/crm-media/en/overdue-invoices-get-buried-among-drafts.md
原稿SHA256: `d8a1daff588aaf5774a1e74d37265e9e3781a9ae6f034ae14367fc709015e537`
実行日時: 2026-12-30T04:59:00.906075+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証工程の総合判定はOKです。Critical・Majorと要確認はありません。Minor 4件は改善任意で、公開は妨げません。理由は次のとおりです。冒頭の定義で下書き・取消の除外が抜けている点は、後の節で正しく説明されています。行の開き方、見出しの表現、内部の出典欄は、読者に誤った請求や顧客連絡をさせるものではありません。

検証の範囲は区別して記録します。
- **一次実装の写し:** 添付の原文（commit 1f072235、2026-12-30取得、取得方法とSHA256の記載あり）と照合しました。GitHubの非公開リポジトリは今回再取得しておらず、SHA256も再計算していません。
- **Webで今回取得:** 英語版の更新履歴（12/22の請求書機能と対象エディション）、英語版の既刊の請求記事（Stripeの「Send invoice」は単独では記録を残さない）、デモ一覧を取得しました。
- **画像:** 提供された6点をすべてReadで開きました。
- **未実施:** 公開後の本番反映確認は別工程で、実施していません。認証済みの製品画面の操作確認と、人による監修も行っていません。

Claude session: `71e1ec62-68c1-48d4-be1c-120a8cf471e9`

### facts-1: Minor / F09

> **Overdue** narrows the **Invoices** list to invoices whose recorded due date has passed and whose payment date has not been recorded.

理由: この条件だけを読むと、期限が過ぎて入金日のない下書きや取消も含まれるように読めます。実装では下書きと取消は先に別の状態になります。第2節で補足されていますが、下書きが主題の記事なので、冒頭で正確にしたほうが親切です。

修正案: **Overdue** narrows the **Invoices** list to issued invoices whose recorded due date has passed and whose payment date has not been recorded.

確認根拠: 添付のsrc/lib/invoices/calc.ts 90-95行（commit 1f072235の写し）。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/lib/invoices/calc.ts は非公開のため今回再取得していません。

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / F09

> Open the matching row to check its detail.

理由: 詳細へのリンクは先頭列（請求書番号）だけに付いています。行のほかの部分を押しても開きません。

修正案: Select the invoice number in the matching row to open its detail.（続くスマホの説明の「open the row」も「open the invoice from its number」にそろえる。）

確認根拠: 添付のsrc/components/page-table.tsx 62行と75-78行（TableRowにonClickがなく、j === 0のセルだけがLink）。原文の写しで確認し、実画面での操作確認はしていません。

対応状況: 未対応（原稿は変更していない）

### facts-3: Minor / P01

> The due date itself is still within the deadline

理由: due dateとdeadlineがほぼ同じ意味なので、見出しだけでは「期限当日はまだ期限超過ではない」という要点が伝わりにくくなっています。

修正案: An invoice due today is not overdue yet

確認根拠: 本文の「An invoice due today remains Awaiting payment.」と、添付のcalc.tsの89行のコメントと94行（due_date < today）。

対応状況: 未対応（原稿は変更していない）

### facts-4: Minor / P05

> sources: "src/app/(dashboard)/invoices/page.tsx / src/app/(dashboard)/invoices/invoices-view.tsx / src/lib/invoices/calc.ts / src/lib/region/context.tsx / src/lib/i18n/format-date.ts / supabase/migrations/304_invoices.sql"

理由: 行のリンク動作の根拠であるpage-table.tsxと、詳細画面の表示項目の根拠であるinvoice-detail.tsxが出典の記録にありません。後で仕様を再確認するときに漏れる可能性があります。

修正案: sourcesに src/components/page-table.tsx と src/app/(dashboard)/invoices/[id]/invoice-detail.tsx を追加する。

確認根拠: 添付の一次実装の写し（page-table.tsx、invoice-detail.tsx 208-212行）。原稿のfrontmatterと照合しました。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 該当なし: 本文に統計・割合・金額・外部の件数の主張はありません。「The number beside a state is a count」は画面仕様で、invoices-view.tsx 56行のfilter(...).lengthと一致します。
- F02 / 問題なし: 製品仕様は一次実装の原文の写し（page.tsx、invoices-view.tsx、calc.ts、format-date.ts、304_invoices.sql、page-table.tsx）と照合しました。公開の更新履歴は今回Webで取得し、請求書の絞り込みと対象エディションを確認しました。GitHubは今回再取得していません。
- F03 / 問題なし: Draft / Awaiting payment / Overdue / Paid / Void（calc.ts 99-105行）、All、Billed to / Subject / Total (tax incl.) / Due / Status（invoices-view.tsx）、Software & web development（demos-client.tsx 99行）が一致します。人名・役職名の主張はありません。
- F04 / 問題なし: 公開日2026-12-30は、機能の公開日12/22（更新履歴#615/#616、Webで確認）より後で、プレビューの日付表示とも一致します。期限の当日は期限内という時系列の説明はcalc.ts 94行と一致します。
- F05 / 問題なし: 仕様は2026-12-30取得のmain（commit 1f072235）の写しで照合しました。更新履歴の今回の取得内容とも矛盾しません。法律・料金の主張はありません。
- F06 / 該当なし: 原典からの引用文はありません。太字は画面ラベルで、F03で照合しました。
- F07 / 問題なし: https://crm.consilegy.com/demos?edition=demo&lang=en を今回取得し、5つのエディションのカードがあるデモ一覧に遷移することを確認しました。今回の取得では表示が日本語でした。実装コメントではlangをCookieに移す方式なので、取得ツール側の制約と推定します。英語名「Software & web development」はWeb表示ではなく、demos-client.tsxの原文の写しで確認しました。
- F08 / 該当なし: 業界順位や導入実績を示す表現はありません。
- F09 / 問題あり: 判定条件（期限が会社タイムゾーンの今日より前で入金日なし、下書き・取消・入金済みが優先、期限空欄は対象外）、閲覧権限（RLSのinvoices_select）、スマホで列が隠れる点は実装と一致します。Stripeとの区別は、一覧がinvoicesテーブルを読むことと、既刊の公開記事（12/28更新、今回取得）の「送信だけでは記録が残らない」で確認しました。StripeのAPIルートの原文は未添付です。改善任意の点が2件あります（F09のMinor 2件）。
- F10 / 問題なし: 架空の顧客・事例・調査・実績はありません。「If a customer has paid…」は条件を示す説明で、実話の体裁ではありません。
- F11 / 問題なし: 仕様の説明と、「Use it to choose…」「makes it easier to decide」「The point is…」などの助言は読み分けられます。フィルタが未入金を証明しないことも明記しています。
- F12 / 問題なし: 出典のない外部情報の断定はありません。製品の挙動は実装の原文または公開ページで裏付けられます。
- P01 / 問題あり: タイトルと本文の内容は一致します。第2節の見出しは言い回しが分かりにくいため、Minorを付けました（P01のfinding）。
- P02 / 問題なし: 日付・固有名詞・URLは上記の方法で照合しました。原文の写しでの確認とWebでの再取得はsummaryとF07に区別して記録しています。
- P03 / 問題なし: 原稿とプレビューに仮置き・未記入の文言や、未確認のまま断定した記述はありません。
- P04 / 問題なし: 外部著作物の引用・転載はありません。写真はreview-contextの記録ではRecraftで生成した業務イメージです。製品画面や実在の顧客として表示していません。生成の記録自体は今回独自に検証していません。
- P05 / 問題あり: 自社製品の操作説明で、frontmatterに主な実装ファイルを記録しています。行を開く操作と閲覧権限の根拠の一部が漏れているため、Minorを付けました（P05のfinding）。
- P06 / 問題なし: 6画像をすべてReadで開きました。封筒の棚から1通を扱う女性の写真は請求書の確認という主題に合い、手指や顔に目立つ破綻はありません。サムネイルと800x420の冒頭表示は、見出し・区分に文字切れや顔切れがありません。サムネイルではオレンジの封筒がトリミングで見えませんが、本文と矛盾しません。比較画像で構図の重複は目立ちません。altは提出記録では空（装飾扱い）で、HTMLは今回直接確認していません。プレビュー本文は原稿と一致します。
- P07 / 問題なし: 本人の見解や意図とされる主張の追加はありません。組織名義の製品ガイドで、実装にない機能（催促の送信や入金処理）は、行わないことを正しく述べています。
- P08 / 問題なし: 体験・実績・数値の創作はありません。
- P09 / 問題なし: 冒頭の定義と第2節の条件は、要約と詳細の関係です。公開を妨げる重複はありません。
- P10 / 問題なし: 著者表示は「Revenue CRM Customer Support」の組織名義で、本人の執筆・体験・監修を称していません。本人による確認は行われていないので、本人確認済みとは扱いません。

Claude明示判定: 要修正

## 編集レビュー

総合判定は要修正です。未解決のMajorが2件あり、そのうちC08は本番設定が未確認です。

【Major】
1. R10：記事は「記録を直す」「空欄の期限を探す」よう促しますが、直し方を示していません。発行済み請求書は期限や金額を編集できないことも書かれていません。
2. C08：一覧の取得にページ分割や件数指定がありません。Supabaseの既定上限（1,000行）が本番で有効なら、作成が古い請求書（超過分を含みうる）が一覧と件数から漏れます。

ほかにMinorが5件あります。

【照合できたこと】
状態の優先順位、期限当日は期限内、期限空欄はOverdueに入らないこと、会社のタイムゾーン、状態名と列名、スマホで隠れる列は、添付の一次実装の写し（commit 1f07223、取得日時2026-12-30T04:56:49Z）と一致しました。GitHubは非公開とのことで、Webでの再取得はしていません。

デモ一覧はWebFetchで開けましたが、日本語表示で返りました。英語名「Software & web development」は、Webではなく demos-client.tsx の写し（99行目）で確認しました。

【画像とプレビュー】
6点すべてをReadで開きました。本文はプレビューと一致し、人物や手に目立つ破綻はありません。サムネイルでは、写真の要であるオレンジの封筒が切れて見えません（任意の改善点で、公開は妨げません）。altの実装は画像だけでは確認していません。公開後の本番反映確認は別工程です。

本人の監修や体験を装う記述はありません。著者表示は組織名です。

参考（検索結果で確認し、本番設定は未確認）：[Supabase discussion #3765](https://github.com/orgs/supabase/discussions/3765)、[Supabase Fetch data](https://supabase.co/docs/library/get)

Claude session: `561a50ea-5a93-44da-9b61-5bc848ee2ffa`

### editorial-1: Major / R10

> Decide whether the next action is to contact the customer or correct a record before taking that action.

理由: 本文は入金日の未入力、金額や期限の誤り、期限の空欄を挙げて記録の訂正を促すが、直し方がない。入金日は詳細画面で記録できる。一方、発行済み請求書の内容は編集できず、取消と作り直しになる。これを知らないと、Awaiting paymentで見つけた期限空欄を追記できると考えて行き詰まる。

修正案: この段落の後か連絡前確認の章に、次の趣旨を足す。「If the money has arrived, open the invoice, enter **Paid on** and select **Mark as paid** (view-only seats cannot). An issued invoice's amount and due date cannot be edited; correcting them means voiding it and creating a new one, so confirm with its owner first.」取消手順の詳細は増やさなくてよい。

確認根拠: 添付の invoice-detail.tsx 269〜281行（status が issued のとき Paid on と Mark as paid を表示）。添付の既刊 en/retyping-quote-items-to-create-an-invoice の「Once issued, it cannot be edited; you would have to void it and create a new one.」。編集禁止を定めるDB側の定義は、今回の抜粋には含まれていない。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/app/(dashboard)/invoices/[id]/invoice-detail.tsx （非公開のためWebでは未取得）

対応状況: 未対応（原稿は変更していない）

### editorial-2: Major / C08

> The number beside a state is a count of matching invoices, not a sum of the amounts due.

理由: 一覧は created_at の降順で取得し、range や limit、ページ分割がない。Supabaseの既定では1回の取得が1,000行で打ち切られ、エラーも出ない。これが本番で有効なら、作成が古い請求書が一覧にもOverdueの件数にも入らず、超過分の見落としになる。本番の Max rows 設定は未確認。

修正案: 本番の Max rows 設定と実際の取得件数を確認して記録する。上限が適用されない場合は本文を変えない。適用される場合は、確認した上限と「それを超える分は一覧と件数に含まれない」ことを本文に明記する。確認前に本文へ数値を書き足さない。

確認根拠: 添付の page.tsx 6〜9行（件数指定なし）と invoices-view.tsx 40〜56行（取得済み配列から件数を算出）。既定上限は今回のWebSearch結果で確認：https://github.com/orgs/supabase/discussions/3765 、https://supabase.co/docs/library/get 。このプロジェクトの設定値は未確認。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / S02

> **Overdue** narrows the **Invoices** list to invoices whose recorded due date has passed and whose payment date has not been recorded.

理由: 下書きや取消は、期限を過ぎ入金日がなくてもOverdueに入らない。下書きに埋もれることが主題なのに、冒頭の条件だけでは下書きも含むように読める。第2章で補足はされる。

修正案: 「to issued invoices whose recorded due date has passed and …」のように issued を加える。

確認根拠: 添付の calc.ts 91〜94行。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / S04

> This changes the rows displayed.

理由: 章の最初の文で、This の指示対象が見出ししかない。操作の説明より先に結果が来るため、流れも唐突になる。

修正案: この2文を操作の段落の後ろへ移し、「Selecting the filter changes only the rows displayed. It does not send a reminder or mark anything paid.」とする。

確認根拠: 本文の第1章と、preview-b2b-en.jpg の表示。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / S08

> Invoices with no due date will not appear as overdue merely because they have no payment date.

理由: 実装では期限が空欄の請求書は決してOverdueにならない。「merely because」があると、ほかの条件次第で入るように読める。

修正案: 「Invoices with no due date never appear under **Overdue**, even if no payment date is recorded.」

確認根拠: 添付の calc.ts 94行（inv.due_date && inv.due_date < today）。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / R08

> ## The due date itself is still within the deadline

理由: 「期日当日はまだ超過ではない」という要点が、due date と deadline の言い換えのため一読で伝わりにくい。

修正案: 「## An invoice due today is not overdue yet」

確認根拠: 本文の第2章と、calc.ts 89〜94行。

対応状況: 未対応（原稿は変更していない）

### editorial-7: Minor / R09

> Open the matching row to check its detail.

理由: 詳細へのリンクは先頭列（請求書番号、下書きは(Draft)）だけで、行全体は押せない。Billed to や Total を押しても開かない。

修正案: 「Select the invoice number in the matching row to open its detail.」とし、スマホの説明の「open the row」もそろえる。

確認根拠: 添付の page-table.tsx 61〜81行（j === 0 のセルだけをLinkで包む）。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名の「下書きに埋もれる期限超過」に対し、冒頭と第1章がOverdueでの絞り込みを説明しており一致する。
- S02 / 問題あり: 冒頭第2段落で答えは示すが、条件が「発行済み」を落としている（S02のMinor指摘）。
- S03 / 問題なし: 操作、判定条件、顧客への連絡前の確認の順で、読者の関心に沿う。
- S04 / 問題あり: 章の順序は妥当。第1章の書き出し「This」に指示対象がない（S04のMinor指摘）。
- S05 / 問題なし: 操作、分類規則、連絡前確認、次の行動で役割が分かれている。
- S06 / 問題なし: 判定条件と連絡前確認に十分な分量がある。記録訂正の不足はR10で扱う。
- S07 / 問題なし: 各章の構成は一様でない。
- S08 / 問題あり: 期限空欄の文の「merely because」が、別の条件ならOverdueに入るように読める（S08のMinor指摘）。
- S09 / 該当なし: 因果や相関を主張する記述がない。
- S10 / 問題なし: 導入は具体的な場面で始まり、一般論の水増しはない。
- S11 / 問題なし: Stripeとの区別は混同を防ぐ説明で、脱線ではない。
- S12 / 問題なし: 末尾は1件を担当者と照合する行動を示し、単なる要約ではない。
- C01 / 問題なし: 曖昧な量の表現の多用はない。
- C02 / 問題なし: 画面名、状態名、列名、期限当日の扱いが具体的。架空の数字はない。
- C03 / 問題なし: 記録上の超過と実際の未入金の区別、期限空欄の漏れなど実務上の示唆がある。
- C04 / 問題なし: 実装の分類規則を読み解いた分析がある。体験の創作はない。
- C05 / 問題なし: 製品固有の判定順と、閲覧権限による件数差という判断材料がある。
- C06 / 問題なし: 期限当日、入金日未入力の例が理解に役立つ。
- C07 / 該当なし: 実話として提示する事例がない。入金日未入力は条件付きの仮定として書かれている。
- C08 / 要確認: 権限やモバイルの制約は記載がある。一方、page.tsxの取得に件数指定がなく、行数上限で一覧が欠ける可能性がある。本番の設定は未確認（C08のMajor指摘）。
- C09 / 問題なし: 請求書を扱う担当者に適した深さ。
- C10 / 問題なし: 判定条件と、連絡前に照合する理由が説明されている。
- C11 / 問題なし: 絞り込み手順と超過の判断基準がある。訂正手段の不足はR10で扱う。
- R01 / 問題なし: 第2段落で3エディションの請求書利用チームと明示。プレビューの対象表示とも一致する。
- R02 / 問題なし: 期限超過の探し方に答えている。
- R03 / 問題なし: 冒頭2段落で課題と価値が伝わる。
- R04 / 問題なし: 短く、冗長な箇所は目立たない。
- R05 / 問題あり: 発行済み請求書の訂正の可否と、入金日の記録方法の説明がない（R10の指摘に対応）。
- R06 / 問題なし: 状態名は本文で条件が説明されている。company's time zoneも文脈で理解できる。
- R07 / 問題なし: 期限当日と空欄の対比が理解を助ける。
- R08 / 問題あり: 第2章の見出しが見出し単独では分かりにくい（R08のMinor指摘）。
- R09 / 問題あり: 詳細を開ける場所が先頭列のリンクだけであることが伝わらない（R09のMinor指摘）。
- R10 / 問題あり: 記録を直すという次の行動に手段と制約がない（R10のMajor指摘）。
- R11 / 問題なし: 末尾のデモ一覧への導線は自然。英語のエディション名はdemos-client.tsxの写しと一致する。

Claude明示判定: OK

## 校正・推敲

総合判定はOKです。校正・推敲の範囲で、Critical・Major・要確認はありません。Minorは8件です。

Minorを残しても公開を妨げないと判断した理由：
- いずれも言い回し、指示語、操作説明の細かな精度の問題です。
- フィルターの条件（期限当日、期限空欄、draft/void/paidの優先、会社のタイムゾーン）とUIのラベルは、添付の一次実装の原文と一致します。
- 読者が誤って督促する、入金記録を変えるといった危険は、本文の注意書きで抑えられています。

確認方法の区別：
- CRMのソースは、添付された原文の写し（commit 1f07223、2026-12-30取得と記録）で照合しました。非公開のGitHubから今回Webで再取得はしておらず、SHA256も再計算していません。
- 公開ページは今回Webで開きました。12/22の更新履歴、Stripeの既刊記事（送信だけでは記録が残らないという記述）、デモ一覧の3点です。
- デモ一覧は今回の取得では日本語で表示されました。英語のカード名「Software & web development」は、添付のdemos-client.tsxで確認しました。
- 本番反映の確認は公開後の別工程で、未実施です。認証済みの操作画面も確認していません。

Claude session: `0067a91c-1fb2-473c-8c28-e2b1672af960`

### copy-1: Minor / J14

> This changes the rows displayed. Selecting the filter does not send a reminder or mark anything paid.

理由: 章の冒頭のThisは見出しを指すだけで、本文に先行詞がありません。何が行を変えるのかが一瞬分かりにくくなります。

修正案: Selecting **Overdue** changes only which rows are displayed. It does not send a reminder or mark anything paid.

確認根拠: 原稿と実プレビュー（preview-b2b-en.jpg）の該当段落を確認。フィルターが表示行を絞るだけであることはinvoices-view.tsxの41行目と53〜57行目で確認。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J27

> The due date itself is still within the deadline

理由: due date自体が期限なので、「期限日は締め切り内」という重複した不自然な見出しになっています。

修正案: An invoice due today is not yet overdue

確認根拠: calc.tsの94行目（due_date < today の場合だけoverdue）。表現の指摘で、内容に誤りはありません。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J08

> Invoices with no due date will not appear as overdue merely because they have no payment date.

理由: merely becauseがあるため、別の理由があればOverdueに出るようにも読めます。実装では、期限が空欄の請求書は一切出ません。

修正案: Invoices with no due date never appear under **Overdue**, even if no payment date is recorded.

確認根拠: calc.tsの94行目（inv.due_date && inv.due_date < today）。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J13

> Otherwise, missing dates can stay outside the queue you are relying on.

理由: 確認対象から漏れるのは日付ではなく、期限が未入力の請求書です。主語がずれています。

修正案: Otherwise, invoices with missing due dates can stay outside the queue you are relying on.

確認根拠: 原稿の同じ段落の文脈と、calc.tsの94行目。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / P02

> Open the matching row to check its detail.

理由: 実装では、行全体ではなく先頭列（請求書番号、下書きは「(Draft)」）だけがリンクです。行の他の場所を押しても開きません。また、ここはdetailsが自然です。

修正案: Select the invoice number in the first column to open its details.（スマホの文の「open the row」も「open the invoice from its number」にそろえる）

確認根拠: 添付のpage-table.tsxの62〜78行目（j === 0の列だけをLinkで包み、TableRowにクリック処理がない）。実画面は未確認。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J23

> If a customer has paid but the payment date has not been entered on this invoice, the row may still be overdue.

理由: 詳細画面の項目名は「Paid on」、ボタンは「Mark as paid」です。本文のpayment dateがどの欄かを読者が対応づけにくくなります。

修正案: If a customer has paid but the payment date (**Paid on**) has not been entered on this invoice, the row may still be overdue.

確認根拠: invoice-detail.tsxの216行目と275〜279行目。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J08

> The list contains invoices retrieved within your viewing permissions.

理由: 「retrieved within your viewing permissions」は実装の言い方が残った硬い英語です。

修正案: The list shows only the invoices you have permission to view.

確認根拠: 304_invoices.sqlの212〜214行目（invoices_selectがhas_quote_scope('view')で絞る）。

対応状況: 未対応（原稿は変更していない）

### copy-8: Minor / J08

> Reload the page after payment records change, or when checking across a date change.

理由: 「checking across a date change」は英語として分かりにくい表現です。

修正案: Reload the page after payment records change, or if the date has changed since you opened it.

確認根拠: 原稿の表現上の指摘。invoices-view.tsxの37行目で今日の日付を画面側で求めていることを確認。

対応状況: 未対応（原稿は変更していない）

### copy-9: Minor / J15

> Decide whether the next action is to contact the customer or correct a record before taking that action.

理由: 「before taking that action」が後ろに付くため、どの行動の前かを読み直すことになります。

修正案: Before acting, decide whether the next step is to contact the customer or to correct a record.

確認根拠: 原稿の構文上の指摘。外部確認は不要です。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語の定型表現の項目で、英語記事には当てはまりません。英語の同種の曖昧な締めも本文にありません。
- J02 / 問題なし: 末尾は対象を1件選んで照合する行動とデモ案内で、定型の締めはありません。
- J03 / 問題なし: 冒頭は請求書一覧を開く具体的な場面から始まり、不要な時代背景の導入はありません。
- J04 / 問題なし: Also・Moreoverなどの追加接続語の連続はありません。
- J05 / 問題なし: importantやkeyの反復はありません。
- J06 / 問題なし: 過剰な丁寧表現や共感表現はありません。
- J07 / 問題なし: 誇張語はありません。makes it easierは、下書きを分けて表示するという理由を伴う控えめな表現です。
- J08 / 問題あり: 期限空欄の文、閲覧権限の文、日付をまたぐ場合の文に不自然さがあります（J08の3件、Minor）。
- J09 / 問題なし: checkとrecordは繰り返し出ますが、入金確認という主題上の用語で、文型の単調な反復ではありません。
- J10 / 該当なし: 日本語の語尾の連続を見る項目で、英語記事には当てはまりません。
- J11 / 問題なし: 各文は1〜2節程度で、長すぎる文はありません。
- J12 / 問題なし: 一文に複数の主張を詰め込んだ箇所はありません。
- J13 / 問題あり: 「missing dates can stay outside the queue」は、列の外に残る主体が請求書ではなく日付になっています（J13の指摘、Minor）。
- J14 / 問題あり: 第1章冒頭のThisに、本文中の先行詞がありません（J14の指摘、Minor）。
- J15 / 問題あり: 「Match one overdue invoice」の章の最後の指示が回りくどい構文です（J15の指摘、Minor）。
- J16 / 問題なし: 同じ意味の文の反復はありません。結びの1文は要約ですが短く、担当者を明確にするという点を足しています。
- J17 / 問題なし: 不自然な断片文や疑問文の多用はありません。
- J18 / 問題なし: 一文ごとの機械的な改行はありません。
- J19 / 問題なし: 操作、判定条件、確認、権限、再読込が段落ごとに分かれ、プレビューでも読みやすく表示されています。
- J20 / 問題なし: 箇条書きは使われておらず、本文の量では不足もありません。
- J21 / 問題なし: 誤字脱字はありません。「its detail」はdetailsが自然で、P02の指摘の修正案に含めました。
- J22 / 該当なし: 敬体・常体の統一は日本語の項目で、英語記事には当てはまりません。
- J23 / 問題あり: 本文の「payment date」と画面の「Paid on」の対応が示されていません（J23の指摘、Minor）。
- J24 / 問題なし: 数値表記はほぼなく、oneなどの綴りに不統一はありません。
- J25 / 問題なし: Revenue CRM、Stripe、Invoices、状態名、列名（Billed to、Subject、Total (tax incl.)、Due、Status）の表記はソースと一致します。
- J26 / 問題なし: time zone、void、queueなどは、請求を扱う実務の読者に通じる語です。
- J27 / 問題あり: 第2章の見出しで、due dateとdeadlineがほぼ同じ意味で重なっています（J27の指摘、Minor）。
- J28 / 問題なし: 列挙のカンマ（連続カンマなし）、太字によるUI名、アポストロフィの扱いは一貫しています。
- P01 / 問題なし: タイトル、見出し、本文、見出し画像の文言は、期限超過の請求書を下書きなどから分けて確認する主題で一致します。
- P02 / 問題あり: 状態の判定、件数、列、スマホで隠れる列は添付ソースと一致し、デモのURLと更新履歴は今回開きました。行を開く操作の説明だけ精度が不足しています（P02の指摘、Minor）。
- P03 / 問題なし: 仮置きの文章はありません。Stripeとは別の一覧だという記述は、page.tsxがinvoicesテーブルだけを読むことと、今回再取得した既刊記事の「送信だけでは記録が残らない」という記述で裏付けました。Stripeの送信APIの原文は添付されていません。
- P04 / 問題なし: 外部の文章の引用や転載はありません。写真は生成した業務イメージとの申告があり、製品画面や実在の顧客とは表示されていません。
- P05 / 問題なし: 自社製品の操作解説で、根拠の実装ファイルはfrontmatterのsourcesに記録されています。外部の統計や主張で出典を要するものはありません。
- P06 / 問題なし: 6枚の画像をReadで開きました。棚の封筒から1通を扱う構図は主題に合い、顔切れや文字崩れはありません。既刊との並びでも区別できます。見出し入り画像の切り抜きではオレンジの封筒が隠れますが、本文との矛盾はなく、改善は任意です。altが空であることはHTMLが提供されていないため直接は確認していません。
- P07 / 問題なし: 本人の見解を装う記述はありません。助言は実装上の挙動に基づく組織名義の編集内容です。
- P08 / 問題なし: 架空の事例、体験、数値、実績はありません。
- P09 / 問題なし: 導入、判定条件、確認手順、次の行動で役割が分かれており、実質的な重複はありません。
- P10 / 問題なし: 著者表示はRevenue CRM Customer Supportで、本人の執筆や監修は表示していません。本人確認済みとは扱いません。

