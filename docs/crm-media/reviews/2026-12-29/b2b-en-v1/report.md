# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261229/src/content/crm-media/en/retyping-quote-items-to-create-an-invoice.md
原稿SHA256: `3fef43ee82c8841dad6a9fd9fd79e9f4b37b0d45989252ccb55c5eb85a2ab65b`
実行日時: 2026-12-28T22:12:57.922756+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: 要確認

## 事実検証

製品仕様の記述は、添付された一次原文の写し（commit ac0701b、取得日時 2026-12-28T22:11Z、SHA256付き）と照合し、誤りは見つかりませんでした。GitHubは今回WebFetchで404のため再取得できず、写しでの照合にとどまります。請求書機能の公開は、公開更新履歴（2026-12-22付、B2B・受託開発・代理店）を今回取得して確認しました。

公開を止めているのは末尾のデモリンク1件です。`edition=demo-b2b` は、今回確認した公開済み英語記事の `edition=demo` と一致しません。この値でstandard版が選ばれるかを確認できなかったため、F07とP02を要確認とします。解消するには、公開記事と同じURLへ差し替えるか、プレビューか実ブラウザで現URLの選択結果と英語表示を確認した記録を付けて再提出してください。

F09のMinor（日本の発行元では取引日が発行に必須）は任意の改善で、単独では公開を妨げません。画像5点はReadで確認し、不自然な描写や本文との矛盾はありませんでした。公開URLは今回404で、公開前として想定どおりです。本番反映の確認は公開後の別工程です。本人監修・人間レビューは確認していません。

Claude session: `83e1cfea-24f5-4f94-b62f-e32370d05ebf`

### facts-1: Major / F07

> [Explore the Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-b2b&lang=en) to see the quote and invoice screens.

理由: 今回確認した公開済み英語記事は、標準版のデモに edition=demo を使っています。demo-b2b が有効な値だと示す資料はありません。WebFetchで得たのはJavaScript実行前とみられる日本語の一覧で、どの業態が選ばれるか、英語表示になるかを確認できません。値が無効なら、読者が意図した請求書画面のあるデモに着かない可能性があります。リンク切れは確認していません。

修正案: 公開記事と同じ形にする案です。「Choose **Startups & SMBs (standard)** in the [Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo&lang=en) to see the quote and invoice screens.」demo-b2b を残す場合は、実ブラウザでこのURLを開き、選ばれる業態と英語表示を確認して記録してください。あわせて、CTAの「Try the demo」の遷移先も同じ値か確認してください。

確認根拠: https://crm.consilegy.com/demos?edition=demo-b2b&lang=en （今回取得。日本語の一覧で、demo-b2bの記載や事前選択は確認できず） / https://crm.consilegy.com/demos?edition=demo&lang=en / https://consilegy.com/en/crm/media/b2b/quotes-get-retyped-just-to-make-a-pdf/ （今回取得。デモリンクは edition=demo&lang=en） / demos側のパラメータ処理の原文は添付されていません。

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / F09

> Fields such as **Due date**, **Service date (or start)**, **Service end date** and **PO number** start empty and need to be filled where relevant.

理由: 記述は正しいものの、発行元の会社の国が日本の場合、取引日は「該当すれば」ではなく発行に必須です。日本の利用者は Issue の段階でエラーになります。

修正案: 直後に次の一文を足す案です。「If your company is set to Japan, a service date is required before you can issue the invoice.」

確認根拠: supabase/migrations/305_invoice_intl_format.sql L65–69（invoice_no_service_date）と src/lib/invoices/calc.ts L120。添付の原文写し（commit ac0701b）で照合しました。https://github.com/seikoymgc/crm/blob/ac0701bcf638ffd470b70462ecfed02d067b67a1/supabase/migrations/305_invoice_intl_format.sql はWebでは今回再取得していません。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 該当なし: 本文に統計・割合・金額・件数の実数主張はありません。「how many line items」は画面表示の説明で、new-invoice-form L121で確認しました。CTAの「30-minute call」はテンプレート側の案内で、本文の数値主張ではありません。
- F02 / 問題なし: 操作・仕様の根拠は実装ファイルの原文写し（取得元URL、commit、SHA256、取得日時、方法の記録あり）です。GitHubは今回404で再取得していません。公開更新履歴 https://consilegy.com/en/crm/updates/ は今回取得しました。
- F03 / 問題なし: Revenue CRM、standard/contractor/reseller（editions/index.ts と更新履歴）を照合しました。画面ラベルの Create invoice、New invoice、Create draft、Due date、Service date (or start)、Service end date、PO number、Issue date、Invoice language、Issue は原文の写しと一致します。
- F04 / 問題なし: 公開予定日2026-12-29は、機能の更新履歴の日付2026-12-22や原典取得日時と矛盾しません。本文に年号・時系列の主張はありません。
- F05 / 問題なし: 仕様は前日取得のmain ac0701bの写しと一致し、機能の公開は今回取得した更新履歴で確認しました。法律・料金の断定はありません。認証後の実画面は未確認で、実装原文での照合です。
- F06 / 問題なし: 外部文献の引用はありません。画面文言「This quote already has invoices:」は new-invoice-form L126 と一致します。
- F07 / 要確認: 末尾のデモリンクはデモ一覧ページに到達しますが、edition=demo-b2b の解釈と lang=en の英語表示を確認できません。F07のfindingを参照してください。
- F08 / 該当なし: 市場順位、導入実績、効果の一般化にあたる主張はありません。
- F09 / 問題あり: 品目・税率・通貨の引継ぎ、空欄の初期値、発行日、言語、重複警告、採番、権限の説明は、page.tsx、new-invoice-form、invoice-fields、304/305のSQLと整合し、誤りはありません。任意の補足としてF09のMinor findingがあります。
- F10 / 問題なし: 冒頭の顧客と見積の場面は一般的な状況説明で、実在の事例・人物・調査・実績としては示していません。
- F11 / 問題なし: 製品の動作、利用者への助言（Check、Do not issue）、末尾の評価（The useful change is small）は文面上区別できます。
- F12 / 問題なし: 本文の仕様の断定は原文の写しに対応します。税務・会計への適合は「Creating a draft is not a check…」で保証していません。デモリンクの未確認はF07で扱います。
- P01 / 問題なし: タイトル、3つの作業見出し、結び、サムネイルの見出しは、見積品目を打ち直さずに下書きを作るという内容で一致します。プレビューでも確認しました。
- P02 / 要確認: 日付と固有名詞は確認しましたが、デモURLのパラメータの確認が完了していません。F07のfindingを参照してください。
- P03 / 問題なし: 本文とプレビューに仮置き文や未記入の箇所はありません。リンク先の挙動の未確認はF07・P02で扱います。
- P04 / 問題なし: 第三者の文章の転載はなく、引用は自社製品の画面文言だけです。写真は資料上Recraft APIでの生成と記録されています。生成記録や利用規約そのものは今回確認していません。
- P05 / 問題なし: 製品の操作ガイドで、外部の統計・文献に依拠していないため、本文に追加の参考資料は必須ではありません。内部の原典は sources 欄に記録されています。
- P06 / 問題なし: 表紙、サムネイル、プレビュー、比較画像2点をReadで確認しました。2人が青いフォルダーを受け渡す業務イメージで、手や顔に目立つ破綻はなく、文字切れもありません。製品画面の証拠としては使っておらず、本文に実画面があるとも述べていません。
- P07 / 問題なし: 著者は組織名義で、本人の見解・体験・監修を付け加える記述はありません。
- P08 / 問題なし: 事実・体験・実績の創作は見当たりません。
- P09 / 問題なし: 結びの章は確認と次の行動を短くまとめる役割で、公開を妨げる重複はありません。既刊の「見積をPDFにする」記事とは扱う操作が異なります。
- P10 / 問題なし: Revenue CRM Customer Support の組織表示はプレビューと一致し、本人執筆や人間監修を表示していません。本人による確認は未実施で、確認済みとは扱いません。

Claude明示判定: 要修正

## 編集レビュー

総合判定は「要修正」です。未解決のMajorが3件あり、デモ内の請求書画面の有無も要確認です。

**Major**
- 日本の発行元に必須の取引日と円換算レートの条件が抜けている（C08）。
- 発行後は編集できないことを説明していない（C10）。
- デモリンクの edition=demo-b2b が、公開ページで確認できる指定（demo）と違う（R11）。

**Minor**
通貨を変えたい場合の次の手、エディション名と「seat」の表現の3件です。

**本文と一次資料の照合**
引き継ぐ項目、空欄で始まる欄、通貨の固定、重複警告、番号の採番は、添付の原文の写し（commit ac0701b、取得記録 2026-12-28）と一致しました。GitHubは今回試したdemo.tsのURLが404で、原文をWebで再取得してはいません。見積から請求書を作る機能と品目・税率・通貨の引き継ぎは、公開の更新履歴ページ（2026-12-22の項）で今回確認しました。

**画像・プレビュー**
提出された5点をすべて開きました。表紙とサムネイルは主題と矛盾せず、目立つ描写の破綻もありません。直近の表紙と並べても同一構図の反復はありません。プレビューの見出し・本文・著者表示は原稿と一致し、本人監修の表示はありません。画像のalt・aria-hiddenとボタンの遷移先は、画像からは確認していません。

公開後の本番反映確認は別工程で、今回は実施していません。

Claude session: `91520e9b-8b2a-4508-96cd-ecabae92e045`

### editorial-1: Major / C08

> Fields such as **Due date**, **Service date (or start)**, **Service end date** and **PO number** start empty and need to be filled where relevant.

理由: 発行元の会社の国が日本の場合、取引日が空だと発行できません。本文の where relevant では任意項目に読めます。また、日本の登録番号を持つ発行元が外貨の請求書に消費税を載せる場合は、円換算レートがないと発行できません。本文は国際請求を扱うのに、この2条件がありません。英語読者にとって日本の実務との重要な接点です。

修正案: この段落か国際請求の段落に次の趣旨を追加する。
“If your company is set to Japan, you must enter **Service date (or start)** before you can issue the invoice. A Japanese issuer with a registration number that charges consumption tax in a foreign currency must also enter a yen exchange rate before issuing.”

確認根拠: 添付原文の supabase/migrations/305_invoice_intl_format.sql L65–69（invoice_no_service_date）とL108–112（invoice_no_fx_rate）、src/lib/invoices/calc.ts の該当エラー文。https://github.com/seikoymgc/crm/blob/ac0701bcf638ffd470b70462ecfed02d067b67a1/supabase/migrations/305_invoice_intl_format.sql （原文の写しで照合、取得記録 2026-12-28。今回Webでは再取得していない）

対応状況: 未対応（原稿は変更していない）

### editorial-2: Major / C10

> Do not issue an unchecked invoice just to obtain a number.

理由: 発行すると内容を編集できなくなります。直すには取り消して作り直す必要があり、番号は残ります。この理由が本文になく、読者は発行後でも直せると考えるおそれがあります。下書きで誤りを見つけた場合にどこで直すかも書かれていません。

修正案: 次の趣旨を追加する。
“While the invoice is a draft, you can correct its details with **Edit** and adjust the line items. Once you use **Issue**, it can no longer be edited; you would have to void it and create a new one, and the voided number is kept.”

確認根拠: 添付原文の invoice-detail.tsx L175（It gets a number and can no longer be edited）、L185–190（番号は残り元に戻せない）、L244–249とL320（下書きの編集）、304_invoices.sql L130–158、calc.ts の invoice_locked。https://github.com/seikoymgc/crm/blob/ac0701bcf638ffd470b70462ecfed02d067b67a1/src/app/(dashboard)/invoices/[id]/invoice-detail.tsx （原文の写しで照合。今回Webでは再取得していない）

対応状況: 未対応（原稿は変更していない）

### editorial-3: Major / R11

> [Explore the Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-b2b&lang=en) to see the quote and invoice screens.

理由: 公開中の標準版ページのデモリンクは edition=demo で、提供された既刊記事も同じです。demo-b2b という指定は、今回確認した公開ページにも提供資料にも見当たりません。意図した版が開かないおそれがあります。また、デモ内に請求書画面があることは確認できていません（要確認）。

修正案: URLを https://crm.consilegy.com/demos?edition=demo&lang=en に直す。デモ内の見積詳細と請求書画面を実際に確認できるまでは、後半を “to explore the quote screens” にするか、確認してから現在の文を残す。

確認根拠: 今回のWebFetchで https://consilegy.com/en/crm/startups/ のデモリンクが edition=demo&lang=en であることを確認。https://consilegy.com/en/crm/media/b2b/quotes-get-retyped-just-to-make-a-pdf/ も同じ。https://crm.consilegy.com/demos?lang=en は画像ファイル名が demo / demo-contractor / demo-reseller などで、demo-b2b は見当たらない。パラメータごとの実際の挙動と認証後の画面は未確認。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / C11

> Do not read the copied unit prices as amounts in a different currency just because the customer wants to be billed that way.

理由: 注意の言い回しが回りくどく、別通貨で請求する必要がある読者が次に何をすればよいか分かりません。

修正案: “If the customer needs to be billed in another currency, do not issue the copied draft as it stands. Agree the amounts in that currency first; a blank invoice, unlike one started from a quote, lets you choose the currency.”

確認根拠: 添付原文の new-invoice-form.tsx L45とL134–137（currency の select は disabled={!!source}）。原文の写しで照合。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R01

> This guide is for users of the standard, contractor and reseller editions who work with quotes.

理由: 同じページの対象表示は Startups and small businesses / Development and production / SaaS resellers です。contractor は社内の識別名に近く、自分が対象か分かりにくい読者がいます。

修正案: “This guide is for teams on the Startups & SMBs (standard), Development and production, and SaaS resellers editions who work with quotes.”

確認根拠: 提出プレビュー preview-b2b-en.jpg の対象表示と、添付の src/lib/editions/index.ts L111–133。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / R06

> You need a seat that permits writes and the appropriate access to the quote and invoice records.

理由: seat that permits writes は利用者に分かりにくい表現です。

修正案: “View-only seats cannot create invoices. You also need permission for the relevant quote and invoice records.”

確認根拠: 添付原文の 304_invoices.sql L250–265（閲覧のみの席は書き込めない）とL212–248（権限ポリシー）。原文の写しで照合。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名の「打ち直し」と、見積から請求書下書きを作る本文が一致する。
- S02 / 問題なし: 第2段落で「見積から下書きを始められる」と答え、残る作業も示している。
- S03 / 問題なし: 操作、補う項目、保存後の確認の順で、必要な情報が先に出る。欠落はC08・C10で扱う。
- S04 / 問題なし: 開始、入力、保存と確認、次の一歩の順で自然につながる。
- S05 / 問題なし: 4章の役割が分かれている。末尾章の繰り返しは短く、次の行動の提示になっている。
- S06 / 問題なし: 中心の入力章と確認章に分量がある。条件の欠落はC08で扱う。
- S07 / 問題なし: 各章の構造は一様ではない。
- S08 / 問題なし: 「複写作業が確認作業に移る」という主張は実装（品目の一括挿入）と整合し、時間削減の数値などは主張していない。理由の欠落はC10で扱う。
- S09 / 問題なし: 因果や相関の主張の混同はない。
- S10 / 問題なし: 導入は具体的な場面から始まり、水増しはない。
- S11 / 問題なし: 国際請求の注意も請求内容の確認に関係し、脱線はない。
- S12 / 問題なし: 末尾は冒頭の要点に触れるが、次の請求1件で試すという行動を加えている。
- C01 / 問題なし: where relevant や appropriate access はあるが、曖昧語の過用はない。
- C02 / 問題なし: ボタン名、項目名、警告文が添付原文のUI文字列と一致し、具体的である。数字の創作はない。
- C03 / 問題なし: 営業担当者が請求の宛先とは限らない、警告は重複防止ではない、という実務上の示唆がある。
- C04 / 問題なし: 実装を分析した注意点（通貨固定、警告の限界、備考は引き継がない）がある。体験の創作はなく、著者は組織名義。
- C05 / 問題なし: 引き継ぐ項目と引き継がない項目の切り分けは判断材料になる。提供された既刊本文と題名一覧に同じ主題はない。
- C06 / 問題なし: 宛先担当者と通貨の例が理解を助ける。
- C07 / 問題なし: 冒頭の場面は一般的な状況説明で、実在の顧客事例や実績とはしていない。
- C08 / 問題あり: 日本の発行元の取引日必須と、外貨で消費税を載せる場合の円換算レートが抜けている。C08の指摘を参照。
- C09 / 問題なし: 見積を扱う利用者向けとして深さは適切。
- C10 / 問題あり: 未確認のまま発行してはいけない理由（発行後は編集不可）が説明されていない。C10の指摘を参照。
- C11 / 問題あり: 別通貨で請求したい場合の次の行動がない。C11の指摘を参照。
- R01 / 問題あり: 対象は明示されているが、エディション名が画面表示の呼び方と違う。R01の指摘（Minor）を参照。
- R02 / 問題なし: 打ち直さずに請求書を作る方法に答えている。
- R03 / 問題なし: 冒頭2段落で価値が伝わる。
- R04 / 問題なし: 簡潔で、離脱を招く冗長さはない。
- R05 / 問題あり: 発行条件と発行後の制約の説明が不足している。対応する指摘はC08とC10。
- R06 / 問題あり: seat that permits writes の意味が分かりにくい。R06の指摘（Minor）を参照。
- R07 / 問題なし: 打ち直しと下書きの確認の対比が理解を助ける。
- R08 / 問題なし: 見出しだけで手順の流れが分かる。
- R09 / 問題なし: 見出しと太字のUI名で目的の情報を探せる。
- R10 / 問題あり: before moving beyond the draft だけでは、発行という後戻りできない判断点が伝わらない。対応する指摘はC10。
- R11 / 問題あり: デモリンクの edition 指定が公開ページの指定と違う。デモ内で請求書画面を見られるかは未確認。R11の指摘を参照。

Claude明示判定: 要修正

## 校正・推敲

総合判定は要修正です。未解決のMajorが3件あり、デモ導線には要確認も残ります。

【Major】
1. 「This quote already has invoices:」の警告は作成前の画面に出るのに、本文では下書き作成後の手順に置かれています。既存が下書きだけのように読める点も、二重請求につながります。
2. 日本の会社が発行する場合に取引日が必須であること（外貨で消費税がある場合は円換算レートも条件次第で必須）が抜けています。
3. CTAの edition=demo-b2b は、既刊で使っている edition=demo と異なります。有効なIDであることを確認できませんでした。

【Minor】通貨の一文の分かりにくさ、発行後は編集できないことの未記載、エディションの呼び方、同じ助言の繰り返しの4件です。

【照合の記録】
- 品目・紐付け・初期値・通貨固定・下書き・採番・権限の主張は、添付の原文の写しで照合しました（commit ac0701b、取得記録 2026-12-28T22:11Z）。
- 今回のGitHub再取得は404で、Webでの再確認はできていません。
- 画像5点はReadで確認しました。著者表示は組織名義で、本人監修の表示はありません。
- 公開後の本番反映確認は別工程で、未実施です。

Claude session: `a16945ab-b33c-40df-bf0c-dff5dc95c4be`

### copy-1: Major / J19

> If **This quote already has invoices:** appears, open the links shown there first. You may already have a draft in progress.

理由: この警告は New invoice 画面（「Create draft」を押す前）に表示される。本文は「Select **Create draft** to save…」の後に置いているため、順に読むと下書きを作ってから確認する手順になる。また対象は取消以外の全請求書で、発行済みも含まれる。「draft in progress」だけでは、すでに発行した請求への二重請求の危険が伝わらない。

修正案: この段落を「Start from the quote…」の章の New invoice の説明の直後（Create draft の前）へ移す。例: "Before you select **Create draft**, look for **This quote already has invoices:**. If it appears, open the links first: the quote may already have a draft or an issued invoice. The warning does not prevent you from creating another one, so it is a prompt to check, not duplicate protection."

確認根拠: 添付原文 new-invoice-form.tsx L119–129（警告は作成フォーム内で、saveLabel は Create draft）。invoices/new/page.tsx L24（.neq('status','void') のため下書きと発行済みの両方が対象）。commit ac0701b の写しで確認。今回のGitHub再取得は404。https://github.com/seikoymgc/crm/blob/ac0701bcf638ffd470b70462ecfed02d067b67a1/src/app/(dashboard)/invoices/new/new-invoice-form.tsx

対応状況: 未対応（原稿は変更していない）

### copy-2: Major / P01

> Fields such as **Due date**, **Service date (or start)**, **Service end date** and **PO number** start empty and need to be filled where relevant.

理由: 日本の会社が発行する場合、取引日（Service date）がないと Issue は失敗する。「where relevant」と他の任意項目に並べると、任意だと受け取られる。さらに日本の会社が外貨の請求書に消費税をのせ、登録番号がある場合は、円換算レートがないと発行できない。本文は国際請求と通貨を扱っているのに、この条件に触れていない。

修正案: この文の後に追記する。例: "If your company is set to Japan, you must enter the service date before you can issue the invoice. If such an invoice is in a foreign currency, includes consumption tax and carries your registration number, you also need the yen exchange rate before issuing." レートを入力する画面上の位置は添付資料にないため、確認してから書く。

確認根拠: 添付原文 305_invoice_intl_format.sql L65–69（invoice_no_service_date）、L108–112（invoice_no_fx_rate）。calc.ts L120–121 のエラー文。commit ac0701b の写しで確認。https://github.com/seikoymgc/crm/blob/ac0701bcf638ffd470b70462ecfed02d067b67a1/supabase/migrations/305_invoice_intl_format.sql

対応状況: 未対応（原稿は変更していない）

### copy-3: Major / P02

> [Explore the Revenue CRM demo](https://crm.consilegy.com/demos?edition=demo-b2b&lang=en) to see the quote and invoice screens.

理由: 公開中の既刊英語記事は、標準版の導線に edition=demo を使っている。demo-b2b が有効なIDだとする根拠は、添付資料にも取得結果にもない。無効なら、標準版が選ばれない可能性がある。デモ内で見積と請求書の画面を閲覧できることも未確認（審査資料では認証後の画面に入れていない）。

修正案: リンクを https://crm.consilegy.com/demos?edition=demo&lang=en に直すか、demo-b2b が有効であることをデモの実装で示す。デモの見積詳細と請求書画面に到達できることを確認する。確認できなければ「to see the quote and invoice screens」を、確認できた内容に合わせて直す。

確認根拠: 今回 https://crm.consilegy.com/demos?edition=demo-b2b&lang=en はページ本文を取得できたが、ID一覧や事前選択は読み取れず、demo-b2b の有効性は判定できなかった。公開記事 https://consilegy.com/en/crm/media/b2b/support-history-stays-in-a-separate-spreadsheet/ のリンクは edition=demo&lang=en。添付の既刊英語記事2本も同じ。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J08

> Do not read the copied unit prices as amounts in a different currency just because the customer wants to be billed that way.

理由: 英語として回りくどく、何をすればよいかが伝わりにくい。

修正案: "The copied unit prices stay in the quote's currency; they are not converted. If the customer needs to be billed in another currency, resolve that before creating the draft."

確認根拠: 添付原文 new-invoice-form.tsx L45、L134–137（見積から作る場合は通貨の選択が無効で、単価はそのまま写る）。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / P01

> Do not issue an unchecked invoice just to obtain a number.

理由: 避けるべき理由である「発行後は内容を編集できない」が書かれていない。画面の発行確認には表示されるが、本文でも示すと判断しやすい。

修正案: 直後に "Once issued, an invoice can no longer be edited; you would have to void it and create a new one." を追加する。

確認根拠: 添付原文 invoice-detail.tsx L175、calc.ts L124（invoice_locked）、304_invoices.sql L130–158。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J26

> This guide is for users of the standard, contractor and reseller editions who work with quotes.

理由: 「contractor edition」は英語読者には建設請負などと読める。同じページの対象表示（Startups and small businesses / Development and production / SaaS resellers）とも呼び方が違う。

修正案: "This guide is for teams on the Startups & SMBs (standard), Development and production, and SaaS resellers editions who work with quotes."

確認根拠: 提供プレビュー preview-b2b-en.jpg の「For:」表示。添付原文 editions/index.ts（contractor は受託開発・制作）。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / P09

> Check the copied lines and complete the billing details before moving beyond the draft.

理由: 同じ趣旨が第2段落と前の2章ですでに述べられており、結びが本文の繰り返しになっている。

修正案: 結びは対象を1件選ぶ行動に絞る。例: "For one upcoming invoice, start from its source quote with **Create invoice**, and stop at the draft until someone has checked it."

確認根拠: 本文の第2段落、「Complete the billing terms…」と「Create the draft…」の章との比較。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 「ではないでしょうか」等は日本語固有の表現。英文全体にも、相当する婉曲な問いかけの多用はない。
- J02 / 問題なし: 末尾は対象の見積を1件使う行動とデモ導線で、定型の締めはない。リンク自体の問題はP02で扱う。
- J03 / 問題なし: 冒頭は見積合意後の具体的な場面から始まり、時流を述べる前置きはない。
- J04 / 問題なし: Also や In addition にあたる接続語の連続はない。also は離れた箇所で使われている。
- J05 / 問題なし: important や key の反復はない。
- J06 / 問題なし: 過剰な共感や丁寧表現はない。
- J07 / 問題なし: 革新性などの誇張はない。「The useful change is small」と控えめに述べている。
- J08 / 問題あり: 通貨の段落の「Do not read the copied unit prices as…」が回りくどく不自然。J08のfinding参照。
- J09 / 問題なし: 命令文の Check が複数あるが手順記事として自然。内容の重複はP09で扱う。
- J10 / 該当なし: 日本語の語尾の連続を見る項目で、英文には適用しない。
- J11 / 問題なし: 各文は短中程度で、読解を妨げる長文はない。
- J12 / 問題なし: 重複警告の一文は so で二つの主張をつなぐが、関係は明確。
- J13 / 問題なし: 主語と動詞の一致や対応の誤りは見当たらない。
- J14 / 問題なし: That moves the work、those linked records、This action などの指示対象は文脈から特定できる。
- J15 / 問題なし: 目立つ冗長表現はない。
- J16 / 問題なし: 隣接する同義文の反復はない。章をまたぐ助言の反復はP09で扱う。
- J17 / 該当なし: 日本語の体言止め・疑問形の項目。英語本文に疑問文や断片文の多用はない。
- J18 / 問題なし: 原稿とプレビューのいずれも段落単位で、一文ごとの改行はない。
- J19 / 問題あり: 作成前の画面に出る重複警告の段落が、「Create draft」実行後の説明の中にある。J19のfinding参照。
- J20 / 問題なし: 本文に箇条書きはなく、現状の段落構成で読める。
- J21 / 問題なし: 綴りや誤字の問題は確認されない。
- J22 / 該当なし: 敬体・常体の区別は日本語固有。
- J23 / 問題なし: quote、invoice、draft、billed-to などの用語は一貫している。画面ラベルは添付の原文と一致する。
- J24 / 問題なし: 本文に統一を要する数値や単位はほぼない。
- J25 / 問題なし: Revenue CRM、PO、ID の大文字小文字は正しい。画面ラベルも実装の表記と一致する。
- J26 / 問題あり: 「standard, contractor and reseller editions」は内部区分に近く、サイト上の対象表示と一致しない。J26のfinding参照。
- J27 / 問題なし: 二重表現はない。
- J28 / 問題なし: シリアルコンマなしの列挙、引用符、アポストロフィは本文内で統一されている。
- P01 / 問題あり: タイトルと見出しは本文の主題と一致する。一方、発行に必要な条件の欠落（Major）と、発行後に編集できない点の未記載（Minor）がある。P01のfinding参照。
- P02 / 問題あり: CTAの edition=demo-b2b を有効なIDと確認できず、既刊の edition=demo とも異なる。画面ラベルと機能の記述は添付の原文で照合した。P02のfinding参照。
- P03 / 要確認: 仮置き文はない。ただし末尾の「デモで見積と請求書の画面が見られる」は今回確認できていない（P02のfinding）。
- P04 / 問題なし: 本文に他者の引用や転載はない。画像は審査資料によればRecraftでの生成で、実在の顧客や提出物を装う記述はない。生成記録そのものは今回照合していない。
- P05 / 問題なし: 本文は自社製品の操作説明で、外部の統計や制度の引用はない。根拠は実装の原文で、著者欄にも画面と製品挙動に基づくとある。
- P06 / 問題なし: 表紙、サムネイル、プレビュー、比較画像2点をReadで確認した。書類を受け渡して確認する場面は主題と合い、見出しの文字切れや顔の欠けはない。操作画面の実証写真としては使われていない。プレビューの本文と見出しは原稿と一致する。alt属性はスクリーンショットからは確認できない。
- P07 / 問題なし: 本人の見解や意図を装う追加はない。分析は組織名義の製品案内の範囲にある。
- P08 / 問題なし: 冒頭は一般的な業務場面の描写で、実績、体験、顧客事例の創作はない。
- P09 / 問題あり: 「写された明細を確認し請求情報を埋める」という趣旨が冒頭、各章、結びで繰り返される。P09のfinding参照（Minor）。
- P10 / 問題なし: 著者は Revenue CRM Customer Support という組織名義で、個人の執筆や監修の表示はない。本人確認済みとは扱っていない。

