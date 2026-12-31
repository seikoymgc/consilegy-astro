# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261231/src/content/crm-media/en/bank-details-retyped-on-every-invoice.md
原稿SHA256: `971f2c4ec32cf5a3d3a26c9bfceca2ca80dd8297e11edb9573249b7bb59406ba`
実行日時: 2026-12-31T01:49:50.846651+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: 要修正

## 事実検証

総合判定は「要修正」です。未解決のMajorが1件（F09）、Minorが1件（P05）あります。要確認の項目はありません。

**Major（F09）**
「空欄ならもう一方の言語の値を使う」という説明は、発行元名の日本語欄には当てはまりません。日本語欄が空の場合、英語欄の値ではなく組織名が印字されます。住所と振込先の説明は実装と一致します。

**照合の範囲**
- 製品仕様は、添付されたCRM原文の写しで照合しました（commit 1f07223、2026-12-31T01:48Z取得、git経由、ファイルごとのSHA256記録あり）。非公開リポジトリのため、Webでの再取得はしておらず、SHA256の再計算もしていません。
- 記事中の唯一のリンク（デモ一覧）は今回WebFetchで開けました。
- 画像は提供された7点をすべてReadで開きました。alt属性の文字列は提出資料にないため照合していません。
- 公開後の本番反映確認は別工程で、今回は未実施です。

Claude session: `38fd8d5a-359a-4aea-8e0b-94a8ecd08328`

### facts-1: Major / F09

> The print page uses the other language's value when the selected language's field is empty.

理由: 住所と振込先には当てはまりますが、発行元名の日本語欄には当てはまりません。日本語の発行元名が空だと、英語欄に値があっても組織名が使われます（下書き表示でも発行時の写しでも同じです）。英語欄が空の場合は、日本語欄の値を使い、それも空なら組織名になります。このままでは、日本語欄を空にすれば英語名が出ると読者が誤解し、意図しない組織名が請求書に載るおそれがあります。

修正案: For the address and bank details, the print page uses the other language's value when the selected language's field is empty. The issuer name works slightly differently: an empty Japanese name falls back to your organization's name, not the English entry, while an empty English name uses the Japanese name, or the organization's name if both are empty.

確認根拠: 添付の原文写し（commit 1f07223）で確認。print/page.tsx 33〜35行: name = s?.issuer_name_ja || org?.name、name_en = s?.issuer_name_en || name。migration 305 の87〜88行: name_ja = coalesce(issuer_name_ja, o.name)。invoice-print-view.tsx 69〜72行: own() による言語間フォールバック。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/app/(print)/invoices/[id]/print/page.tsx （非公開のためWeb再取得はしていません）

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / P05

> sources: "src/app/(dashboard)/invoices/settings/page.tsx / src/app/(dashboard)/invoices/settings/invoice-settings-form.tsx / src/app/(print)/invoices/[id]/print/page.tsx / src/app/(print)/invoices/[id]/print/invoice-print-view.tsx / supabase/migrations/305_invoice_intl_format.sql"

理由: 本文の『(Draft)を選んで詳細を開く』とJapanese PDF・English PDFのボタンは、ここに挙げていないファイルが根拠です。後で再検証するときに根拠をたどりにくくなります。

修正案: sourcesに src/app/(dashboard)/invoices/invoices-view.tsx、src/app/(dashboard)/invoices/[id]/invoice-detail.tsx、src/components/page-table.tsx、supabase/migrations/304_invoices.sql を追加する。

確認根拠: 添付の原文写しで確認。invoices-view.tsx 59〜69行、page-table.tsx 75〜78行、invoice-detail.tsx 239〜243行、304_invoices.sql 200〜208行と250〜267行（権限）。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 該当なし: 本文に統計・割合・金額・件数の主張はありません。日付はF04で確認しました。
- F02 / 問題なし: 製品の挙動は一次情報である実装の原文写し（settings/page.tsx、invoice-settings-form.tsx、print/page.tsx、invoice-print-view.tsx、invoice-detail.tsx、invoices-view.tsx、page-table.tsx、migration 304・305）と照合しました。Webでの再取得ではなく写しでの照合です。
- F03 / 問題なし: Invoices、Issuer & bank details、Issuer name、Issuer address、Bank details、Contact (email, phone)、Save、Saved、(Draft)、Japanese PDF、English PDF、Issue、Tax registration number、Open settingsは原文の英語ラベルと一致します。エディション名はプレビュー上の媒体表記と一致します。
- F04 / 問題なし: 公開日2026-12-31はfrontmatterとプレビューで一致します。更新履歴の請求書機能（2026-12-22）との時系列にも矛盾はありません。
- F05 / 問題なし: 権限（owner/adminのみ）、閲覧席の書き込み制限、下書きは現行設定で表示、発行時に発行元を写すことは、2026-12-31取得の最新mainの原文写しと一致します。法律・料金の主張はありません。印字の言語フォールバックの不正確さはF09で扱います。
- F06 / 該当なし: 本文に原典からの引用文はありません。UIラベルの一致はF03で確認しました。
- F07 / 問題なし: https://crm.consilegy.com/demos?edition=demo&lang=en は今回WebFetchで開け、デモのエディション一覧であることを確認しました。取得結果は日本語表示でしたが、言語はcookieで切り替える実装のためとみられます。提供画像demo-auth-state.jpgでは英語表示を確認できます。本文に相対リンクはありません。
- F08 / 該当なし: 業界順位や導入実績の主張はありません。
- F09 / 問題あり: 『An empty English field does not trigger translation』の章にある言語フォールバックの一般化が、日本語の発行元名欄では実装と異なります。findingsのF09を参照してください。他の挙動説明は原文写しと一致します。
- F10 / 問題なし: 架空の事例・人物・調査・実績は本文にありません。表紙は作業場面のイラストで、本文で実在の顧客として扱っていません。
- F11 / 問題なし: 『Start by comparing…』『Make the destination of the payment part of the pre-issue check』は推奨の形で書かれ、製品仕様の記述と区別できます。
- F12 / 問題なし: 出典不明の外部情報を断定した箇所はありません。仕様の断定は実装の原文と照合しました。誤りのある1点はF09で扱います。
- P01 / 問題なし: タイトル、見出し、本文は、共有設定、空欄時の扱い、下書き確認、発行済みは不変という流れで矛盾しません。サムネイルの短縮見出し『Bank details copied into every invoice』も同じ趣旨です。
- P02 / 問題なし: 日付、固有名詞、UIラベル、唯一のURLを今回照合しました。仕様の誤り1件はF09に記録しました。
- P03 / 問題なし: 仮置き文や未記入欄はありません。入力欄の例示（placeholder）は、本文で保存済みの値ではないと説明されています。
- P04 / 問題なし: 本文に引用・転載はありません。表紙はRecraft APIでの生成と記録されています。今回開いたRecraft Developer Terms（https://www.recraft.ai/legal/developer-terms）6.2の取得結果では、生成物の権利は利用者にあり、商用利用も認められています。生成日時と生成手段は提出資料の記録に基づきます。
- P05 / 問題あり: frontmatterのsourcesに、下書きを開く手順とPDFボタンの根拠ファイルがありません。findingsのP05（Minor）を参照してください。
- P06 / 問題なし: 7画像をすべてReadで開きました。表紙は女性が印章と封筒を持つ構図で、請求書の事務という主題と矛盾せず、目立つ不自然さはありません。実画面や実在の顧客とは表示していません。本文プレビューと800x420表示で見出しと顔の欠けはなく、封筒の右端が一部切れる程度です。比較画像では直近の表紙と構図の重複は目立ちません。alt文字列は未提供のため照合対象外です。
- P07 / 問題なし: 組織名義の操作案内で、本人の意図や見解として追加された主張はありません。review-contextに示された狙い（共有の二言語設定、下書き確認、遡及しない）とも一致します。
- P08 / 問題なし: 体験談や実績の記述はありません。実画面で操作したとも書いていません。
- P09 / 問題なし: 『発行済みは変わらない』『通知や銀行口座の変更はしない』はそれぞれの章で一度ずつ説明されています。末尾は確認行動の提示で、単純な繰り返しではありません。
- P10 / 問題なし: 著者はRevenue CRM Customer Supportの組織名義で、review-contextの帰属と一致します。本人の監修済みや人間レビュー済みという表示は、本文とプレビューにありません。本人の確認を受けたものとは扱いません。

Claude明示判定: 要修正

## 編集レビュー

編集レビューの総合判定は「要修正」です。未解決の指摘はMajorが1件（C11）、Minorが4件（S11・C08・R05・R11）と、文の読みにくさに関するMinor 1件（R10）です。

**Major（C11）**: 保存に失敗した場合の案内が実務で使えません。Saveボタンはowner/adminにしか表示されないのに「ask the admin」と案内しています。また、記事内で銀行口座を指してきた "account" が、ここでは別の意味で使われています。修正後に再審査が必要です。

**照合できた内容**: 次の点は、添付された原文ソース抜粋（CRM commit 1f07223、取得日時2026-12-31T01:48Z、ファイルごとのSHA256付き）と一致しました。非公開リポジトリのため、Webでの再取得はしていません。
- 画面の導線と項目名
- 編集権限
- 言語欄の代替表示
- 発行時の発行元情報の写し

英語版印刷の本体（InvoiceIntl）は抜粋に含まれないため、payment等が引き渡されていることまでの確認です。

**今回Webで確認したもの**: デモ一覧のリンクは実際に開けることを確認しました。

**画像**: 提供された7点をReadで確認しました。
- 顔と見出しの欠けはなく、手や小物に目立つ不自然さもありません。
- サムネイルでは封筒の右端が少し切れていますが、公開を妨げません。
- 直近の写真やサムネイルと構図は重複していません。
- alt属性は提供資料では確認できないため、確認済みとは扱いません（画像・altは公開前確認の工程で扱ってください）。

本番反映の確認は公開後の別工程で、未実施です。原稿は変更していません。

Claude session: `f66c55d9-1c0f-4d86-9ca7-4944846e5f93`

### editorial-1: Major / C11

> If saving fails, do not assume the change took effect; ask the admin to check whether the account is in a state that permits writes.

理由: Saveボタンはowner/adminにだけ表示されるため、保存に失敗するのは基本的に管理権限を持つ本人です。その人に「ask the admin」と案内するのは不整合です。また、この記事の account は銀行口座を指して使われているので、銀行口座の状態を確認する話と読めます。"a state that permits writes" も、何を確認すればよいか分かりません。

修正案: "If saving fails, do not assume the change took effect. Ask your workspace owner to check whether your CRM seat allows editing; a view-only seat cannot save these settings."

確認根拠: 添付原文（commit 1f07223）：invoice-settings-form.tsx 78–83行（canEditの場合のみSaveを表示）、page.tsx 22行（owner/admin）、304_invoices.sql 250–267行（閲覧のみの席はinvoice_settingsへ書けない）。seat_allows_write関数の定義は抜粋にないため、閲覧のみ以外の失敗条件は断定しないこと。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / S11

> The settings page also shows a **Tax registration number**, with **Open settings** leading to a separate settings screen. It is not an editable field on this page.

理由: 見出しは下書きをPDFで確認する章ですが、この段落は設定画面の項目の説明で、手順の流れが途切れます。

修正案: この段落（後続の一文を含む）を、第1章「Set the issuer once, separately from the customer」の保存手順の後へ移す。文言は変えなくてよい。

確認根拠: 本文の章構成。内容自体はinvoice-settings-form.tsx 74–77行と一致。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / C08

> The print page uses the other language's value when the selected language's field is empty.

理由: 請求書は中国語でも出力できます。中国語の紙面では英語欄が優先され、空なら日本語欄が使われます。記事は日英だけを説明しているため、中国語で請求するチームは、英語欄の古い口座が中国語版にも出ることに気づけません。

修正案: 段落の末尾に "Chinese invoices also use the English fields first and fall back to Japanese, so check the Chinese view too if you use it." を追加する。

確認根拠: 添付原文：invoice-print-view.tsx 68–72行と87–88行（言語切替）、print/page.tsx 8行。公開更新履歴の2026-12-22「日本語・英語・中国語」。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R05

> Use an unissued draft to inspect the result first.

理由: 初期設定の段階では下書きが1件もない読者がいます。以降の手順は既存の(Draft)を選ぶ前提なので、その場合の進め方が分かりません。

修正案: 直後に "If you do not have one, select **New invoice** on the Invoices list and save it as a draft without issuing it." を追加する。

確認根拠: 添付原文：invoices-view.tsx 46–47行（New invoice）。公開関連記事 en/retyping-quote-items-to-create-an-invoice（Create draftは発行しない）。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R10

> Make the destination of the payment part of the pre-issue check, alongside the amount.

理由: "the payment part of" がひとまとまりに読め、一読で意味を取り違えやすい文です。

修正案: "Before issuing an invoice, check where the payment will go as well as the amount."

確認根拠: 本文末尾の英文の構造。事実の追加はない。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / R11

> Choose your edition from the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo&lang=en).

理由: 本文の "development and production" は、デモ一覧では "Software & web development" と表示されるため、該当カードを迷う可能性があります。同じシリーズの公開済み英語記事には、この対応の注記があります。

修正案: 直後に "The development edition appears there as **Software & web development**." を追加する。

確認根拠: 今回 https://crm.consilegy.com/demos?edition=demo&lang=en をWebFetchで開いて確認。提供画像demo-auth-state.jpgと、demos-client.tsx 99行も同じ表記。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名「Bank details get copied into every invoice」は冒頭の課題と一致し、本文は共有設定で発行元と振込先を一元化する方法を扱っている。
- S02 / 問題なし: 第1段落で課題と旧口座が残る危険を示し、第2段落でIssuer & bank detailsという解決策と権限を示している。
- S03 / 問題なし: 設定、英語欄の扱い、下書き確認、発行済みへの影響の順で、読者に必要な情報が先に出る。
- S04 / 問題なし: 見出しは設定、言語欄、下書き確認、発行済みの順で作業の流れに沿う。段落配置の問題はS11で指摘する。
- S05 / 問題なし: 4章の役割は分かれており、実質的な重複はない。税番号の段落の配置はS11の指摘を参照。
- S06 / 問題なし: 操作と落とし穴の章に十分な分量があり、長さも内容に応じている。不足点はC11・R05で指摘する。
- S07 / 問題なし: 各章は手順、挙動の説明、確認手順、注意点と異なる構成になっている。
- S08 / 問題なし: 英語欄の旧口座が残る説明は印刷処理の69行目、発行済みが変わらない説明は発行時の写しと更新ガードで裏付けられる。保存失敗時の案内の不整合はC11で扱う。
- S09 / 問題なし: 因果の説明は製品の挙動に基づく。相関と因果の混同はない。
- S10 / 問題なし: 冒頭から具体的な課題に入り、一般論の前置きはない。
- S11 / 問題あり: 下書き確認の章に、税登録番号の設定画面の説明が挿入されている。findingのS11を参照。
- S12 / 問題なし: 末尾は最初に行う行動と発行前確認の観点を示しており、単純な繰り返しではない。
- C01 / 問題なし: 「さまざま」「多くの」に当たる曖昧語の多用はない。
- C02 / 問題なし: 画面名・項目名・ボタン名が具体的で、旧英語口座が残る例もある。数字の創作はない。
- C03 / 問題なし: 自動翻訳されないこと、他言語欄の代替表示、受取担当との確認など実務上の示唆がある。
- C04 / 問題なし: 言語欄の代替表示と発行時の写しを組み合わせた分析があり、実体験は装っていない。
- C05 / 問題なし: 公開済みの見積から請求書を作る記事は設定に短く触れるだけで、本記事には二言語欄と下書き確認の固有の情報がある。
- C06 / 問題なし: 古い英語口座が残る例と、空欄で日本語の振込先が出る例は、仕様の理解に役立つ。
- C07 / 問題なし: 架空の事例を実話として紹介していない。
- C08 / 問題あり: 中国語の請求書にも英語欄が優先して使われる条件が抜けている。findingのC08を参照。
- C09 / 問題なし: 請求業務の担当者向けの水準で、過度な技術説明はない。
- C10 / 問題なし: 下書きで確認する理由や、両言語を見直す理由が挙動に基づいて説明されている。
- C11 / 問題あり: 保存失敗時の対処が、権限の実装と整合せず実行しにくい。findingのC11（Major）を参照。
- R01 / 問題なし: 第2段落で、standard、development and production、resellerの各エディションで請求書を使うチームと明示している。
- R02 / 問題なし: 振込先を毎回コピーする課題に、共有設定と確認方法で答えている。
- R03 / 問題なし: 冒頭2段落で課題と記事の価値が伝わる。
- R04 / 問題なし: 短く、離脱を招く冗長さはない。
- R05 / 問題あり: 確認に使う下書きが無い場合の作り方がない。findingのR05を参照。
- R06 / 問題なし: routing instructionsやTax registration numberは対象読者に通じる。writesの分かりにくさはC11で扱う。
- R07 / 問題なし: 日英の欄と旧口座の例が理解を助けている。
- R08 / 問題なし: 4つの見出しで、一度の設定、翻訳されないこと、下書き確認、発行済みは不変という要点が分かる。
- R09 / 問題なし: 見出しと太字の画面名で、目的の情報を探せる。
- R10 / 問題あり: 次の行動は示されているが、最後の一文が構文上読みにくい。findingのR10を参照。
- R11 / 問題あり: デモ一覧のリンクは開けるが、本文のエディション名とカード名が対応しない。findingのR11を参照。

Claude明示判定: OK

## 校正・推敲

校正・推敲の総合判定はOKです。未解決のCritical・Majorはなく、要確認の項目もありません。指摘はすべてMinor（改善任意）で、英語の言い回し、指示語、段落配置、表記の対応、内部の出典一覧に関するものです。操作の誤りや事実の誤りにはつながらないため、公開を妨げないと判断しました。

【事実照合】設定項目とボタン名、owner/adminの権限、空欄時の他言語への代替、下書きは現行設定で表示されること、発行時の写しが保持されることを、添付の一次ソース原文と照合しました。原文は2026-12-31取得、commit 1f07223、ファイルごとのSHA256付きです。これは写しでの確認で、非公開リポジトリをWebで再取得したものではありません。

【URL】本文の唯一のリンクは今回実際に開きました。取得できたのは日本語表示の5カードの一覧です。英語表示は提供スクリーンショットで確認しました。

【未実施】公開後の本番反映確認は別工程です。画像のalt属性、サイト共通テンプレートのボタンや関連記事のリンク先は今回確認していません。これらはビルド・表示確認の範囲です。本人監修や人間レビュー済みとは扱っていません。

【参考（任意・本工程の指摘には含めない）】(1) 下書きが一件もない読者向けに、「New invoice」で下書きを作れる旨を一文足すと親切です。(2) 印刷ページには繁体字中国語もあり、ソース上は英語欄を優先して使います。中国語の請求書を出すチームには補足が役立ちます。

Claude session: `5237b739-0d20-4951-8b4b-8045697658db`

### copy-1: Minor / J08

> Check a draft through Japanese PDF and English PDF

理由: 「check ... through」は翻訳調で、ボタン名を冠詞なしで並べた見出しもぎこちなく読めます。

修正案: Check a draft in the Japanese and English PDF views

確認根拠: 英語表現の確認。ボタン名はinvoice-detail.tsx 239–241行（添付原文）の「Japanese PDF」「English PDF」。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J08

> Make the destination of the payment part of the pre-issue check, alongside the amount.

理由: 「the destination of the payment part of the pre-issue check」と一続きに読めて、文の区切りを一度読み違えやすい構造です。

修正案: In your pre-issue check, confirm where the payment will go as well as the amount.

確認根拠: 本文の英語表現の確認。外部の根拠は不要です。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J14

> These are your company's details, not the billing address for one customer.

理由: 章の最初の文の「These」が何を指すか、本文内に先行する語がありません。見出しの「issuer」から推測する必要があります。

修正案: The issuer settings hold your company's details, not the billing address for one customer.

確認根拠: 本文の第1章冒頭。項目はinvoice-settings-form.tsx 39–43行（添付原文）。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J19

> The settings page also shows a **Tax registration number**, with **Open settings** leading to a separate settings screen.

理由: 設定画面の説明が「下書きを確認する」章の末尾にあり、読者は下書き画面から設定画面へ話が戻ったように読みます。

修正案: この段落を文言のまま、第1章の末尾（保存と権限の説明の後）へ移す。

確認根拠: invoice-settings-form.tsx 74–77行（添付原文）で、登録番号は設定画面の表示項目です。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J23

> This guide covers teams using invoices in the standard, development and production, or reseller editions.

理由: 末尾で版を選ぶよう案内していますが、デモ一覧の英語カード名は「Software & web development」などで、「development and production」と一致しません。公開済みの関連英語記事は、この対応を注記しています。

修正案: 末尾のデモ案内の後に「The development edition appears there as **Software & web development**.」を足す。

確認根拠: https://crm.consilegy.com/demos?edition=demo&lang=en（今回の取得は日本語表示の5カード）。英語カード名は提供画像demo-auth-state.jpgとdemos-client.tsx 96–105行で確認。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J26

> ask the admin to check whether the account is in a state that permits writes.

理由: 「a state that permits writes」は内部的な言い方で、何を確認すればよいか伝わりにくい表現です。

修正案: ask the admin to check whether your seat allows editing or is view-only.

確認根拠: 304_invoices.sql 250–266行（添付原文）で、閲覧のみの席は書き込めない制限があります。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/supabase/migrations/304_invoices.sql （非公開のため今回のWeb再取得はしていません）。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J27

> Existing issued invoices retain their original details

理由: 発行済みの請求書はすでに存在するものなので、「Existing issued」は修飾が重なっています。

修正案: Issued invoices keep their original details

確認根拠: 305_invoice_intl_format.sql 86–123行（添付原文）で、発行時に発行元の写しを保存します。

対応状況: 未対応（原稿は変更していない）

### copy-8: Minor / P05

> sources: "src/app/(dashboard)/invoices/settings/page.tsx / src/app/(dashboard)/invoices/settings/invoice-settings-form.tsx / src/app/(print)/invoices/[id]/print/page.tsx / src/app/(print)/invoices/[id]/print/invoice-print-view.tsx / supabase/migrations/305_invoice_intl_format.sql"

理由: 本文の「(Draft)」からの遷移、PDFボタン、権限と書き込み制限の根拠となるファイルが一覧にありません。後で再検証するときに追いにくくなります。

修正案: sourcesに invoices-view.tsx、[id]/invoice-detail.tsx、src/components/page-table.tsx、supabase/migrations/304_invoices.sql を追加する。

確認根拠: 添付のb2b-evidence.mdにある各ファイルの原文（commit 1f07223、2026-12-31取得）。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 「ではないでしょうか」等は日本語特有の項目で、本稿は英語です。英語の過剰なぼかし表現も全段落で見当たりません。
- J02 / 問題なし: 末尾は確認手順とデモ一覧への案内で、定型の締めはありません。
- J03 / 問題なし: 冒頭は請求書の転記という具体的な場面から始まり、時流を述べる前置きはありません。
- J04 / 問題なし: Also、Additionally、Furthermoreなどの連続使用はありません。
- J05 / 問題なし: importantやkeyの反復はありません。
- J06 / 問題なし: 過剰な丁寧表現や共感表現はありません。
- J07 / 問題なし: 革新性や効果を誇張する形容はありません。
- J08 / 問題あり: 第3章の見出しの「through」と、本文末尾の「destination of the payment part of ...」が不自然です（J08のfinding 2件）。
- J09 / 問題なし: 「does not ...」型の文は複数ありますが、それぞれ別の制約を示しており、読解を妨げる反復ではありません。
- J10 / 該当なし: 日本語の語尾の連続に関する項目で、英語原稿には適用しません。
- J11 / 問題なし: 全段落を確認し、過度に長い文はありません。
- J12 / 問題なし: 各文の主張は、ほぼ一つの操作か制約に絞られています。
- J13 / 問題なし: 英語の主語と動詞の対応に誤りはありません。
- J14 / 問題あり: 第1章冒頭の「These」は、本文内に直前の指示対象がありません（J14のfinding）。
- J15 / 問題なし: 削らないと意味が取りにくくなる冗長表現はありません。
- J16 / 問題なし: 末尾の照合手順は第2章の確認事項を受けていますが、最初の行動を示す役割があり、単純な反復ではありません。
- J17 / 該当なし: 体言止めは日本語特有の項目です。英語本文に疑問文の多用もありません。
- J18 / 問題なし: 原稿とプレビューで、一文ごとの機械的な改行はありません。
- J19 / 問題あり: 登録番号の段落が「下書きの確認」の章に置かれ、まとまりがやや崩れています（J19のfinding）。
- J20 / 問題なし: 本文に箇条書きはなく、手順は短い段落で追えます。
- J21 / 問題なし: 本文、見出し、プレビューに綴り誤りや誤字はありません。
- J22 / 該当なし: 敬体・常体は日本語特有の項目です。英語の文体は一貫しています。
- J23 / 問題あり: 本文の版の呼び方が、案内先デモ一覧のカード名と対応しません（J23のfinding）。
- J24 / 問題なし: 本文に数値や単位の主張はありません。日付はfrontmatterとプレビュー表示（December 31, 2026）が一致します。
- J25 / 問題なし: Revenue CRM、Japanese、English、PDF、UIラベル（Issuer & bank details、Save、Saved、(Draft)、Issue、Open settings等）はソースと一致します。
- J26 / 問題あり: 「a state that permits writes」は読者に伝わりにくい内部的な表現です（J26のfinding）。
- J27 / 問題あり: 最終章の見出し「Existing issued」がやや重複しています（J27のfinding）。
- J28 / 問題なし: アポストロフィ、ハイフン、括弧、太字の使い方は一貫しています。
- P01 / 問題なし: 題名の転記の問題に、共有設定・言語欄・下書き確認・発行済みの扱いの各章が対応し、矛盾はありません。画像内の題は「get」を省いた見出し形で、意味は同じです。
- P02 / 問題なし: 固有名詞とUIラベルは添付ソース原文と照合しました。数値の主張はありません。本文のリンク https://crm.consilegy.com/demos?edition=demo&lang=en は今回開け、デモ一覧であることを確認しました。取得結果は日本語表示で、英語表示は提供画像による確認です。
- P03 / 問題なし: 仮置き文はありません。主な主張はsettings form、print/page.tsx、invoice-print-view.tsx、304と305のmigrationの原文で裏づけられます。日本語ビューの描画行は抜粋外ですが、ソースのコメント「日本語が空なら英語を出す」と設定画面の「請求書に載ります」で照合しました。
- P04 / 問題なし: 外部著作物の引用や転載はありません。画像はRecraftで生成した作業場面と記録されており、実在顧客やスクリーンショットとしては提示されていません。
- P05 / 問題あり: 自社製品の操作説明で、外部統計などの引用は不要です。ただし内部のsources欄に、本文の根拠となる一部ファイルがありません（P05のfinding）。
- P06 / 問題なし: 原画像、サムネイル、記事プレビュー、800x420表示、比較画像2点をReadで確認しました。印章と封筒を持つ人物は請求書業務の場面として本文と矛盾せず、手や顔に目立つ不自然さはありません。サムネイルでは封筒の右端が切れますが、判別できます。日英サムネイルの題も本文に対応します。alt属性は提供資料にないため未確認で、ビルド確認の範囲です。
- P07 / 問題なし: 本人の体験や見解を足した記述はありません。末尾の確認の勧めは、製品挙動に基づく組織名義の編集上の助言です。
- P08 / 問題なし: 架空の事例、顧客、実績、調査結果はありません。冒頭は一般的な課題場面で、実話として示していません。
- P09 / 問題なし: 保存と発行の別、言語欄の代替、発行済みの保持、顧客への通知なしは、各章で役割が分かれています。
- P10 / 問題なし: 著者表示はRevenue CRM Customer Supportの組織名義で、制作の記録と整合します。本人監修や人間レビュー済みの表示はありません。本人確認は行われておらず、確認済みとは扱いません。

