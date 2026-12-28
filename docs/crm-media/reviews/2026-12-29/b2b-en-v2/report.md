# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261229/src/content/crm-media/en/retyping-quote-items-to-create-an-invoice.md
原稿SHA256: `426e62f2e8ef057c5b937bc409e0a13122dbdfa2aba7e06e366458e9de6b6528`
実行日時: 2026-12-28T22:19:34.999125+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証工程の判定はOKです。未解決のCritical・Majorと要確認はありません。Minorは1件（F03：開発系エディションの呼称ゆれ）です。指している業態は文脈と語から推測でき、操作手順や適用条件は誤らせないため、公開を妨げないと判断しました。

確認の区分は次のとおりです。
- **実装の照合:** 添付の一次原典の写し（commit ac0701b、2026-12-28取得記録、SHA・行番号付き）と照合しました。GitHubの非公開URLは今回のWebFetchで404となり、Webでの再取得はしていません。
- **今回Webで確認:** [デモ一覧](https://crm.consilegy.com/demos?edition=demo&lang=en)、[更新履歴](https://consilegy.com/en/crm/updates/)（2026-12-22の請求書機能）、[製品ページ](https://consilegy.com/en/crm/)、画像の権利に関する[Recraft Developer Terms](https://www.recraft.ai/legal/developer-terms)を開きました。
- **画像:** 提供された5点をすべてReadで開きました。
- **未実施:** 公開後の本番反映確認は別工程で、今回は行っていません。

参考として2点あります（今回の判定には含めません）。
- 校正工程向け：「**This quote already has invoices:**.」は画面上で「:.」と記号が続きます。
- 画像：Recraftの規約§6.4は、付与された来歴メタデータがある場合、除去しないことを求めています。元画像に付与があるか、加工後に保持されているかは、今回の手段では調べていません。

Claude session: `0e303b8b-f807-414a-99ac-0ba42cf92f77`

### facts-1: Minor / F03

> This guide is for teams on the Startups & SMBs (standard), Development and production, and SaaS resellers editions who work with quotes.

理由: 「Development and production」は媒体側の区分表示とは一致しますが、製品ページでは「Development & web production」、デモ一覧の英語カード名（原典）では「Software & web development」です。末尾でデモ一覧から自分のエディションを選ぶよう案内しているため、開発系の読者が名称の対応に迷う可能性があります。

修正案: デモ一覧のカード名にそろえ、「This guide is for teams on the Startups & SMBs (standard), Software & web development, and SaaS resellers editions who work with quotes.」とする。媒体の区分名を残す場合は「(listed as Software & web development in the demo list)」を開発系の名称の直後に添える。

確認根拠: https://consilegy.com/en/crm/ （今回取得：Development & web production）。添付原典 src/app/demos/demos-client.tsx の CARD_TITLE（'Software & web development'）。https://crm.consilegy.com/demos?edition=demo&lang=en の今回の取得は日本語表示で、英語カード名は画面では確認していません。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 該当なし: 本文に出典を要する統計・割合・金額・件数はありません。品目件数の表示は画面の動作の説明で、new-invoice-form.tsx L121と一致します。
- F02 / 問題なし: 仕様の根拠は製品の実装原文（添付の写し、commit・SHA・行番号付き）です。GitHub URLは今回404で、Webでは再取得していません。機能の公開は公開更新履歴の2026-12-22の項を今回開いて確認しました。
- F03 / 問題あり: UIラベル（Create invoice、New invoice、Create draft、各入力欄、Issue、Edit）は原文と一致します。ただし開発系エディションの呼称が、製品ページやデモ一覧の表記と異なります（findingのF03、Minor）。
- F04 / 問題なし: 公開日2026-12-29は、機能の掲載日2026-12-22および原典取得日より後で、矛盾はありません。プレビューの表示日も一致します。
- F05 / 問題なし: 前日取得のmain原文と照合しました。発行条件は304を上書きする305（取引日は会社の国で判定、請求先名の必須、登録番号あり・消費税あり・外貨の場合の円換算レート）と一致します。機能は公開更新履歴にも掲載されています。料金の記述はありません。
- F06 / 問題なし: 外部からの引用はありません。画面文言「This quote already has invoices:」などは、new-invoice-form.tsx L126ほかの原文と一致します。
- F07 / 問題なし: 本文のリンクはデモ一覧の1件だけで、今回開いて業態カードのある一覧であることを確認しました。取得結果は日本語表示でした。添付原典のコメントでは?lang=はproxy.tsがcookieにして扱うため、英語表示への切り替えは今回の取得では確認していません。遷移先のページは説明どおりです。
- F08 / 該当なし: 業界順位、導入数、普及度などの主張はありません。
- F09 / 問題なし: 品目・数量・単価・行税率の引き継ぎ（L91-92）、件名と紐付け（削除済みは除外、page.tsx L28・L34-37）、空欄の初期値（L38-42）を照合しました。言語の初期値（address.ts L35-40）、通貨の固定（L135）、番号の付与と発行後ロック、取消番号の保持、閲覧専用席の作成不可（304のRLS）も本文と一致します。権限は請求書専用ではなく見積の範囲設定（has_quote_scope）に従いますが、本文の説明と矛盾しません。
- F10 / 問題なし: 冒頭は一般的な業務場面の提示で、実在の顧客事例、人物、調査結果、実績としては書かれていません。
- F11 / 問題なし: 仕様の説明と、助言（請求の指示と照合する、未確認のまま発行しないなど）や末尾の見解は、文面から区別できます。下書き作成が税務・会計要件の確認にはならないという限定も明記されています。
- F12 / 問題なし: 製品の挙動の断定は原典で裏付けられます。言語の初期値は「can depend on」、担当者の適否は「not necessarily」と、条件に応じた書き方です。
- P01 / 問題なし: タイトル、4つの見出し、本文はいずれも「見積から請求書下書きを作り、確認する」内容で一致します。表紙内の見出しは語順が違うだけで同じ意味です。
- P02 / 問題なし: 日付、固有名詞、UIラベル、本文内URLの照合を終えました。呼称の差はF03（Minor）として記録しています。
- P03 / 問題なし: 本文とプレビューに仮置き文章や未確認を示す記述はありません。確認できていない画面内操作を「見られる」と約束する文もありません。
- P04 / 問題なし: 本文に引用や転載はありません。画像は提供情報によればRecraft APIで生成したもので、今回開いたDeveloper Terms（発効2026-10-20）§6.2は、APIで作成した生成物の所有と商用利用を認めています。§6.4の来歴メタデータの保持は、元画像への付与の有無を調べていないため、summaryに参考として記録しました。
- P05 / 問題なし: 自社製品の操作説明で、外部の統計、法令条文、第三者の見解を引いていないため、追加の参考文献は必須ではありません。内部の原典はfrontmatterのsourcesに記録されています。
- P06 / 問題なし: 表紙、サムネイル、プレビュー、2つの比較画像をReadで確認しました。2人が青いファイルを受け渡す業務イメージで、目立つ不自然な描写や文字切れはなく、製品画面の証拠としても使われていません。サムネイルは右の1人に切り抜かれていますが、主題と矛盾しません。プレビューの本文と見出しは原稿と一致します。altが空であることは提供説明によるもので、描画HTMLでは確認していません。
- P07 / 問題なし: 特定の本人の意図や体験として示した主張はありません。内容は原典で確認できる仕様と、組織名義の実務上の助言の範囲です。
- P08 / 問題なし: 導入実績、削減時間、利用者の声、筆者の体験などの記述はありません。
- P09 / 問題なし: 末尾の章は次の行動を短くまとめたもので、過度な重複はありません。既刊の見積PDF化や入金連携の記事とは、扱う操作が異なります。
- P10 / 問題なし: 著者表示は組織名義のRevenue CRM Customer Supportです。本人の執筆、体験、監修を示す記述はありません。本人確認済みとは扱いません。

Claude明示判定: 要修正

## 編集レビュー

総合判定は要修正です。未解決のMajorが1件あります（C11）。見積と別の通貨で請求する読者に「この下書きを発行せず、金額を合意する」とだけ伝えていて、この経路の下書きでは通貨を変えられないことと、次の操作が書かれていません。通貨が元のまま単価だけ直して発行する恐れがあります。Minorは5件で、単独では公開を妨げません。

ほかの中心的な操作説明は、添付のCRM原文（commit ac0701b、取得日時の記録あり）の写しと照合し、矛盾は見つかりませんでした。非公開リポジトリは今回Webで再取得していません。デモ一覧のURLは今回WebFetchで開け、5枚のカードを確認しました。取得結果は日本語表示だったため、英語のカード名は添付のdemos-client.tsxの写しで確認しています。

提出画像5点はすべて開きました。表紙、サムネイル、実ビルドのプレビューは主題と矛盾せず、プレビュー本文は原稿と一致しています。テンプレート側のCTAボタンの遷移先は画像からは確認していません。本番反映の確認は公開後の別工程です。本人監修を受けたとの表示はありません。

Claude session: `628a0def-237a-4d9d-8efb-1bcb169327c4`

### editorial-1: Major / C11

> The quote's currency is carried over and cannot be changed on this creation screen. The copied prices are not converted. If the customer needs another billing currency, do not issue this draft as it stands; agree the amounts in that currency first.

理由: 「cannot be changed on this creation screen」と「as it stands」からは、下書きにすれば通貨を直せるように読める。実際には、下書きの編集で保存する項目に通貨がない。読者が合意した別通貨の金額に単価だけを直して発行すると、元の通貨のまま誤った請求書になる。合意の後にどの操作をするかも書かれていない。また、この段落の時点では下書きはまだ作られていない。

修正案: 例: "The quote's currency is carried over, and you cannot change it here or by editing the draft. The copied prices are not converted. If the customer needs another billing currency, do not just edit the unit prices. Agree the amounts, then create the invoice with New invoice without starting from this quote, where you can select Currency. If you have already created a draft in the old currency, delete it." 白紙から作った請求書は見積に紐づかず、重複の警告に出ないことも、必要なら一言添える。

確認根拠: 添付原文の写し（commit ac0701b、今回のWeb再取得はなし）: new-invoice-form.tsx L135は disabled={!!source} で、見積なしなら通貨を選べる。invoice-fields.tsx L27-43のinvoiceColumnsに通貨がない。invoice-detail.tsx L123-129の下書き保存はinvoiceColumnsだけを更新する。同L199-204に下書き削除がある。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / S05

> The warning does not prevent another one from being created. The subject and links to the company, contact and deal are also carried across, except for deleted linked records.

理由: 重複請求の警告を説明する段落の末尾に、引き継ぎ項目の話が入っている。「also」が何に対する追加なのか分かりにくく、次の段落の「those linked records」との流れも途切れて見える。直前の「**This quote already has invoices:**.」はコロンとピリオドが連続している。

修正案: 2文目（The subject and links …）を次の請求先の段落の冒頭へ移し、"The subject and the links to the company, contact and deal are carried across too, except for deleted records." とする。警告文言は "look for the message beginning **This quote already has invoices**." のようにコロンを外す。

確認根拠: 本文の第1章第3・第4段落と、preview-b2b-en.jpgの表示。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / R05

> In the draft detail, check **Exchange rate** near the totals.

理由: 直前の文は発行にレートが必要だと述べている。レート欄は利用者が入力するもので、「check」では自動で入った値を確かめるように読める。

修正案: "In the draft detail, enter the rate in **Exchange rate** near the totals." とする。

確認根拠: 添付原文の写し: invoice-detail.tsx L136-140とL376-380は入力欄。305_invoice_intl_format.sql L108-111は、未入力なら発行を拒否する。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / C10

> Choose **Invoice language** deliberately: its initial value can depend on the billing country, rather than simply matching your interface language.

理由: この設定が何に反映されるのかが書かれておらず、意識して選ぶ理由が伝わりにくい。詳細画面には日本語PDFと英語PDFのボタンが別にあるため、読者が両者の関係を迷う可能性がある。印刷ページの原文は添付されていないので、反映先はこの審査では特定していない。

修正案: 印刷ページの実装で反映先を確認し、確認できた内容だけを1文で足す。確認しない場合は現状の文のままでもよい。

確認根拠: 添付原文の写し: invoice-detail.tsx L239-242は ?lang=ja / en を指定するPDFボタン。calc.ts L107-111の言語は ja / en / zh-TW。印刷ページの原文は未提供。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R10

> This action does not issue or send the invoice.

理由: 発行と送付が別の操作だと示しているが、発行した請求書を顧客に渡す方法の手がかりがない。記事の主題は下書き作成なので、公開を妨げるほどではない。

修正案: 発行の段落の後に "The invoice detail also has **Japanese PDF** and **English PDF** buttons for preparing the document you share." のような1文を足す。

確認根拠: 添付原文の写し: invoice-detail.tsx L239-242のPDFボタン（英語表示は Japanese PDF / English PDF）。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / R11

> Choose your edition in the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo&lang=en).

理由: 次の請求対象の見積で試すよう勧めた直後に、目的の説明なくデモ一覧へ案内している。また本文の「Development and production」は、英語のデモカードでは「Software & web development」なので、該当するカードを迷う可能性がある。

修正案: 例: "To look around with sample data first, open the Revenue CRM demo list; the development edition appears there as **Software & web development**." デモ内の請求画面が見られるとは約束しない。

確認根拠: WebFetchでリンク先を開き、5枚のカードを確認（取得結果は日本語表示）。英語のカード名は添付のdemos-client.tsx L96-105の写しで確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名（見積明細の打ち直し）と、本文全体（見積から下書きを作り、確認する）が一致している。サムネイルの見出しは語順が違うが同じ趣旨。
- S02 / 問題なし: 第2段落で「見積から下書きを始められる」と答え、第1段落で状況と照合の論点を示している。
- S03 / 問題なし: 引き継ぐ内容、重複請求の警告、足りない項目、作成後の確認の順で、実務上必要な情報を優先している。
- S04 / 問題なし: 見出しは「見積から開始」「不足項目の入力」「下書き作成と確認」「次の一歩」で、操作順に沿う。
- S05 / 問題あり: 第1章の第3段落で、重複警告の話に引き継ぎ項目の説明が混ざっている（S05のfinding、Minor）。章ごとの役割自体は分かれている。
- S06 / 問題あり: 別通貨で請求する場合の説明が、次の操作まで届いていない（C11のfinding、Major）。他の章の情報量は足りている。
- S07 / 問題なし: 各章の段落数と構成は内容に応じて異なり、型の反復はない。
- S08 / 問題なし: 打ち直しが確認へ移るという主張は、new-invoice-form.tsxの品目コピー処理（L89-98）が裏づける。時間短縮の数値などは主張していない。
- S09 / 該当なし: 因果効果や相関を述べる統計的な主張がない。
- S10 / 問題なし: 導入2段落は状況、答え、対象読者を示すもので、一般論の水増しはない。
- S11 / 問題なし: 通貨、円換算、税番号、権限の説明は、いずれも請求書の作成と発行の条件に直結する。
- S12 / 問題なし: 末尾の章は次の1件で試す行動と、空いた時間を請求内容の確認に使うという整理を示し、単なる再掲ではない。
- C01 / 問題なし: 曖昧語の多用はない。「Fields such as」の後には具体的な欄名が並ぶ。
- C02 / 問題なし: ボタン名、欄名、警告文言が具体的で、原文の英語ラベルと一致する。数字の創作はない。
- C03 / 問題なし: 営業担当と請求書の受取人が違う可能性、無確認の発行を避けることなど、実務上の示唆がある。
- C04 / 問題なし: 実装を読み、引き継ぐ項目と引き継がない項目を分けて整理した分析がある。実体験や本人の見解は装っていない。
- C05 / 問題なし: 警告は作成を止めない、備考は引き継がない、通貨は換算しない、などの判断材料がある。提供された既刊（PDF化、Stripe請求）とは操作が異なる。
- C06 / 問題なし: 冒頭の場面と、請求先の確認の例が主張の理解を助ける。
- C07 / 問題なし: 冒頭の場面は一般的な状況説明で、実在の顧客の事例や実績としては示していない。
- C08 / 問題なし: 通貨の固定、円換算の条件、発行後の編集不可、閲覧専用席、税務要件を保証しないことを示している。別通貨時の次の手順の不足はC11で扱う。
- C09 / 問題なし: 見積機能を使う担当者に向けた深さで、内部実装の説明に寄りすぎていない。
- C10 / 問題あり: Invoice languageを意識して選ぶ理由のうち、何に反映されるかが書かれていない（C10のfinding、Minor）。
- C11 / 問題あり: 別通貨で請求する場合の次の操作がなく、誤操作の恐れがある（C11のfinding、Major）。
- R01 / 問題なし: 第2段落で、対象の3エディションと見積を扱うチームを明示している。
- R02 / 問題なし: 打ち直しを避ける方法と、作成後に確認すべき点に答えている。別通貨という派生条件の不足はC11で扱う。
- R03 / 問題なし: 冒頭2段落で、打ち直しから確認へ仕事が移るという価値が伝わる。
- R04 / 問題なし: 離脱につながるほどの冗長さはない。プレビューでも短い段落で区切られている。
- R05 / 問題あり: 別通貨時の手順が欠けている（C11のfinding、Major）。円換算レートを入力することも明示されていない（R05のfinding、Minor）。
- R06 / 問題なし: draft、PO number、tax IDなどは対象読者に通じる語で、番号が付く時点や下書きの扱いは本文で説明している。
- R07 / 問題なし: 白紙の請求書と見積から始める場合の対比、下書きと発行済みの違いが理解を助ける。
- R08 / 問題なし: 3つの操作見出しと末尾の見出しで流れがつかめる。
- R09 / 問題なし: 操作名が太字で、見出しが操作順に並び、探しやすい。
- R10 / 問題あり: 別通貨の場合の行動が定まらない（C11のfinding、Major）。発行後に顧客へ渡す方法にも触れていない（R10のfinding、Minor）。
- R11 / 問題あり: デモ一覧へのリンクは開けるが、行く目的の説明がなく、エディション名もカード名と一致しない（R11のfinding、Minor）。

Claude明示判定: OK

## 校正・推敲

私の総合判定はOKです。Critical・Majorと要確認はありません。Minorは5件（J08・J14・J19・J23・J28）で、いずれも誤発行や事実の誤解に直結しないため、公開を妨げないと判断しました。通貨の次の手順（J14）も、本文が「この下書きのまま発行しない」と止めているため改善任意です。

照合の区別は次のとおりです。
- **製品の挙動:** 添付されたCRM原文の写し（commit ac0701b、2026-12-28T22:11Z取得、ファイル読取）と照合しました。非公開GitHubは今回Webで再取得していません。発行条件は304を置き換えた305を基準にしました。
- **CTAのリンク:** 今回WebFetchで開き、デモ一覧が表示されることを確認しました。
- **画像:** 表紙、サムネイル、プレビュー、比較2枚をReadで確認しました。
- **未確認の範囲:** 認証後の製品画面は見ていません。alt属性などのHTMLは画像からは確認できず、提出資料の説明のみです。

公開後の本番200、タイトル、画像、配信の確認は別工程で、未実施です。組織名義の記事で、本人の監修や人間のレビュー済みという扱いではありません。

Claude session: `b3c147b4-cac1-4212-af27-4a3b908f4a19`

### copy-1: Minor / J28

> look for **This quote already has invoices:**.

理由: 画面文言末尾のコロンにピリオドが続き、プレビューでも「invoices:.」と表示される。

修正案: 「look for the message beginning **This quote already has invoices**.」のように、コロンを外して文言の冒頭を示す。

確認根拠: preview-b2b-en.jpg。画面文言は添付原文 new-invoice-form.tsx L126（https://github.com/seikoymgc/crm/blob/ac0701bcf638ffd470b70462ecfed02d067b67a1/src/app/(dashboard)/invoices/new/new-invoice-form.tsx 、今回Web再取得なし）。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J19

> The warning does not prevent another one from being created. The subject and links to the company, contact and deal are also carried across, except for deleted linked records.

理由: 重複請求の警告の段落に、引き継ぎ項目の説明が続く。also が何に対する追加か分かりにくい。

修正案: 「The subject and links ...」の文を、本章の第1段落か、次の請求先の段落の冒頭へ移す。

確認根拠: 本文の構成。引き継ぎの事実は添付原文 new/page.tsx L26–39 と一致。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J14

> If the customer needs another billing currency, do not issue this draft as it stands; agree the amounts in that currency first.

理由: 「as it stands」は下書きを直せば使えるようにも読めるが、掲載された下書き編集欄に通貨はない。金額を合意した後にどこで請求書を作るかも示されていない。誤発行は止めているため改善任意。

修正案: 「do not issue this draft. Agree the amounts in that currency, then create a separate invoice from the blank New invoice screen, where you can select the currency.」のように次の手順を示す。

確認根拠: 添付原文 new-invoice-form.tsx L134–137（見積元がない場合のみ通貨を選べる）、invoice-fields.tsx L46–119（編集欄に通貨なし）。今回Web再取得なし。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J23

> This guide is for teams on the Startups & SMBs (standard), Development and production, and SaaS resellers editions who work with quotes.

理由: 末尾でデモ一覧からエディションを選ぶよう促すが、一覧の受託向けカード名は「Development and production」と一致せず、読者が迷う可能性がある。

修正案: サイトのエディション名を保ち、末尾に「Development and production appears as Software & web development in the demo list」と補う。公開中の表示名は事前に確認する。

確認根拠: 添付原文 demos-client.tsx の CARD_TITLE は 'Software & web development'。https://crm.consilegy.com/demos?edition=demo&lang=en を今回WebFetchで開いた結果（要約出力）でも「System development & web production」系の名称だった。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J08

> Check the copied lines and complete the billing details before moving beyond the draft.

理由: 「moving beyond the draft」はやや不自然で、どの操作の前かが直接伝わらない。

修正案: 「Check the copied lines and complete the billing details before you issue it.」

確認根拠: 英語表現の判断。操作名は本文の Issue と添付原文 invoice-detail.tsx L247。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語固有の文末表現の項目。英語本文で同種の推量表現の多用もない。
- J02 / 問題なし: 末尾は次の請求で試す行動とデモ一覧への導線で、定型の締めではない。
- J03 / 問題なし: 冒頭は見積合意後の具体的な場面から始まり、時代背景の前置きがない。
- J04 / 問題なし: Also / Furthermore などの連続使用はない。also は散発的。
- J05 / 問題なし: important などの反復はない。
- J06 / 問題なし: 過剰な丁寧さや共感表現はない。
- J07 / 問題なし: 誇張はなく、結びも「The useful change is small」と控えめ。
- J08 / 問題あり: Minorのfinding J08（before moving beyond the draft）。他の文は自然。
- J09 / 問題なし: 操作説明の命令形は自然な範囲で、目立つ反復はない。
- J10 / 該当なし: 日本語の語尾の項目。
- J11 / 問題なし: 長い文は対象エディションの列挙などに限られ、読解に支障がない。
- J12 / 問題なし: 各文の主張は追える。段落内の話題の混在はJ19で扱う。
- J13 / 問題なし: 主語と動詞の対応、数の一致に誤りはない。
- J14 / 問題あり: Minorのfinding J14（as it stands の後に何を直す・作るのかが不明）。
- J15 / 問題なし: 目立つ冗長表現はない。
- J16 / 問題なし: 冒頭と結びで転記削減に触れるが、結びは行動の提示であり反復の範囲内。
- J17 / 問題なし: 疑問形や断片文の多用はない。体言止めは日本語固有。
- J18 / 問題なし: 一文ごとの改行はない。
- J19 / 問題あり: Minorのfinding J19（重複警告の段落に引き継ぎ項目の文が混在）。
- J20 / 問題なし: 箇条書きは使わず、手順は段落で追える。
- J21 / 問題なし: 綴りの誤りは見当たらない。句読点はJ28で扱う。
- J22 / 該当なし: 敬体・常体の項目で英語には適用しない。
- J23 / 問題あり: Minorのfinding J23（本文のエディション名とデモ一覧のカード名の差）。画面ラベルは原典と一致。
- J24 / 問題なし: 数値や単位の表記の混在はない。
- J25 / 問題なし: Revenue CRM、SaaS、PO、SMBs などの大文字小文字は適切。
- J26 / 問題なし: PO number や tax ID は法人の請求担当者に通じる水準。
- J27 / 問題なし: 二重表現はない。
- J28 / 問題あり: Minorのfinding J28（コロンの直後にピリオド）。
- P01 / 問題なし: 題名、見出し、本文は見積から請求書下書きを作る主題で一致。サムネイルの見出しは語順が違うが同義。
- P02 / 問題なし: ボタン名、警告文、引き継ぎ項目、空欄項目、通貨の固定、発行条件（日本の取引日、宛名、円換算レート）、番号付与、発行後ロック、閲覧席の制限を原文の写し（quote-detail、new/page、new-invoice-form、invoice-fields、invoice-detail、305、304）と照合した。日付2026-12-29はプレビューと一致。CTAのURLは今回開いて確認した。
- P03 / 問題なし: 仮置き文はない。本文の製品挙動は原文の写しで裏付けられる。
- P04 / 問題なし: 外部著作物の引用や転載はなく、引用は自社画面の文言のみ。写真は資料上Recraftでの生成物。
- P05 / 問題なし: 自社製品の操作案内で、外部統計や制度の引用がない。著者欄に画面と製品挙動に基づく旨の表示がある。実装原典はfrontmatterと内部資料に記録されている。
- P06 / 問題なし: 表紙は二人が青い書類ばさみを受け渡す場面で、目立つ破綻はない。サムネイルは切り抜きと見出しが読め、プレビューの本文、著者、CTAは原稿と一致。比較画像でも構図の反復はない。製品の画面証拠としては使っていない。altとaria-hiddenは画像では確認できず、資料の説明による。
- P07 / 問題なし: 組織名義の製品案内で、個人の意図や見解を付け足した記述はない。
- P08 / 問題なし: 顧客事例、体験談、実績数値はない。冒頭の場面は一般的な状況説明で、実在の事例とはしていない。
- P09 / 問題なし: 章ごとに開始、請求条件の補完、下書きの確認、次の行動と役割が分かれる。既刊の見積PDF記事やStripe請求記事とは操作が異なる。
- P10 / 問題なし: 著者はRevenue CRM Customer Supportで、本人の執筆や監修は表示していない。本人確認済みとは扱わない。

