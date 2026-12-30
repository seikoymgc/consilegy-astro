# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261230/src/content/crm-media/en/overdue-invoices-get-buried-among-drafts.md
原稿SHA256: `7ecc3611aa3c6eb64338ccb2101e5fe6c1d795af2a20d41275fcaa0234cb00f4`
実行日時: 2026-12-30T05:09:04.247822+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証工程の判定はOKです。未解決のCritical・Majorと要確認はなく、Minorが3件あります。

**照合できた内容**
- 次の記述は、添付された一次実装の原文と一致しました。絞り込みの判定（期限当日は期限内、期限が空欄なら対象外、draft・void・paidを先に判定）、状態名と列名、請求書番号がリンクになること、スマホ表示、発行後のロック、閲覧・編集権限と閲覧のみ席の制限、ページ送りがないこと。
- 原文はcommit 1f07223のもので、取得日時は2026-12-30T04:56Z、取得手段はgit fetchと記録されています。非公開リポジトリのため、私はWebで再取得しておらず、SHA256も再計算していません。原文の写しでの照合です。

**リンクと画像**
- デモ一覧のURLは今回実際に開き、5件のカードがあることを確認しました。
- 私の取得では日本語表示になりました。英語名「Software & web development」は、提出された英語画面の画像と、demos-client.tsxの原文で確認しました。
- 画像7点はすべて開いて確認しました。

**Minorを残してOKとする理由**
- 3件は、入金日欄の操作の言い方、0件のときの画面文言の補足、内部の出典欄の記載漏れです。
- いずれも事実の誤りではありません。読者が誤って顧客へ連絡したり、記録を壊したりする内容でもないため、公開は妨げません。

本番反映の確認は公開後の別工程で、未実施です。認証後の操作画面は、今回誰も実機で確認していません。本人の監修も受けていません。

Claude session: `b7c7c401-ef0b-4836-a43b-23b46f3a2abc`

### facts-1: Minor / F09

> Once a payment has been confirmed, check **Paid on** in the detail and select **Mark as paid** to save the payment record.

理由: Paid onは日付の入力欄で、値がないとMark as paidは押せません。「check」だけでは、実際の入金日を入力または確認する操作だと伝わりにくいです。欄の初期値は添付原文の範囲にないため、空欄か自動入力かは断定しません。

修正案: Once a payment has been confirmed, make sure **Paid on** in the detail shows the date the money was received (enter it if needed), then select **Mark as paid** to save the payment record.

確認根拠: invoice-detail.tsx 275〜279行（type="date"の入力欄と、disabled={busy || !paidOn}のボタン）。添付原文の写しで確認し、Webでの再取得はしていません。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/app/(dashboard)/invoices/[id]/invoice-detail.tsx

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / F09

> Zero displayed rows is not proof that no overdue invoices exist.

理由: 絞り込み結果が0件のとき、表には「No invoices yet」と表示されます。請求書があってもこの文言が出るため、読者がデータの消失や未登録と誤解するおそれがあります。記事の注意自体は正しく、これは補足の提案です。

修正案: 直後に次の一文を足します。If a filter matches nothing, the table currently reads **No invoices yet**; select **All** to see the other loaded invoices.

確認根拠: invoices-view.tsx 48〜49行（emptyTextと、絞り込み後のshownを渡す処理）と、page-table.tsx 86〜91行（rows.length === 0でemptyTextを表示）。添付原文の写しで確認し、実機では未確認です。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/components/page-table.tsx

対応状況: 未対応（原稿は変更していない）

### facts-3: Minor / P05

> sources: "src/app/(dashboard)/invoices/page.tsx / src/app/(dashboard)/invoices/invoices-view.tsx / src/lib/invoices/calc.ts / src/lib/region/context.tsx / src/lib/i18n/format-date.ts / supabase/migrations/304_invoices.sql"

理由: 本文のPaid onとMark as paidの操作はinvoice-detail.tsxに、番号リンクとスマホ表示はpage-table.tsxに依拠していますが、出典欄にありません。後で仕様変更を追うときに漏れる可能性があります。

修正案: sourcesに src/app/(dashboard)/invoices/[id]/invoice-detail.tsx と src/components/page-table.tsx を追加します。

確認根拠: 添付のb2b-evidence-v2.mdにある両ファイルの原文と、本文の該当記述を照合しました。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: 本文に統計・割合・金額はありません。件数の記述（状態横の数は読み込んだ一覧内の該当件数）は、invoices-view.tsxのrows.filter(...).lengthと一致し、全社の監査値ではないと限定されています。
- F02 / 問題なし: 製品の仕様は一次実装の原文（page.tsx、invoices-view.tsx、calc.ts、page-table.tsx、invoice-detail.tsx、304_invoices.sql）の写しで照合しました。取得元URL、commit、日時、手段の記録があります。非公開のため、今回Webでの再取得はしていません。
- F03 / 問題なし: Revenue CRM、Invoices、Draft、Awaiting payment、Overdue、Paid、Void、Billed to、Total (tax incl.)、Due、Status、Paid on、Mark as paidは原文のラベルと一致します。デモのカード名Software & web developmentは、CARD_TITLEと英語画面の画像で確認しました。
- F04 / 問題なし: 公開日2026-12-30は本日と一致します。更新履歴の請求書機能（2026-12-22）とも矛盾しません。期限の判定はdue_date < todayで、本文の説明どおりです。
- F05 / 問題なし: 法律や料金の記述はありません。サービス仕様は本日取得された最新mainの原文の写しと一致します。本番の行数上限は未取得ですが、本文は上限の数を断定していません。
- F06 / 該当なし: 他者の発言や文献の引用文はありません。太字の語は画面ラベルで、F03で照合しました。
- F07 / 問題なし: 本文のリンクは https://crm.consilegy.com/demos?edition=demo&lang=en の1件です。WebFetchで開き、デモ一覧であることを確認しました。取得結果は日本語表示でしたが、コードのコメントではlangはproxy.tsがcookieに変換します。英語表示は提出画像で確認しました。
- F08 / 該当なし: 業界順位や導入実績などの主張はありません。
- F09 / 問題あり: 判定条件、権限、発行後のロック、スマホ表示に事実誤認はありません。ただしPaid onの操作の言い方と、0件時の画面文言の説明不足をMinorとして指摘します（findingsのF09の2件）。公開は妨げません。
- F10 / 問題なし: 架空の事例、人物、調査結果、実績はありません。
- F11 / 問題なし: 仕様の説明と、「Use it to choose what to investigate first」「The point is…」のような編集上の助言は区別して読めます。銀行の実際の入金と、CRMの入金記録も分けて説明しています。
- F12 / 問題なし: 「This screen does not page through every invoice」は、page.tsxに範囲指定や反復がなく、PageTableにページ送りがないことで裏付けられます。本番の上限値は断定していません。
- P01 / 問題なし: タイトル、3つの見出し、本文は、期限超過を下書きや入金済みから分けて確認するという主題で一致します。「The due date itself is still within the deadline」もコードの判定と一致します。
- P02 / 問題なし: 日付、固有名詞、画面ラベルは原文の写しと照合し、URLは今回開きました。英語のカード名は提出画像とコード原文での確認です。公開後の本番URLの確認は別工程です。
- P03 / 問題なし: 本文とプレビューに仮置きの文や未確認の断定はありません。本番の行数上限のような未知の値は本文に書かれていません。
- P04 / 問題なし: 他者の文章や図の転載はありません。写真は提出記録上、本日Recraft APIで生成した業務イメージで、製品の操作証拠や実在の顧客とは表示していません。
- P05 / 問題あり: 自社製品の操作解説で、外部出典が必要な主張はありません。ただし内部のsources欄に、本文が依拠するinvoice-detail.tsxとpage-table.tsxがありません（findingsのP05、Minor）。公開は妨げません。
- P06 / 問題なし: 元写真、見出し入りthumb、記事全体と冒頭のプレビュー、比較画像2点を開きました。封筒の棚から1通を確認する女性で、主題と合います。手や顔に目立つ破綻はありません。thumbでは色違いの封筒が切れますが、顔と棚は残り、本文との矛盾はありません。タイトルの文字切れもありません。altは空の装飾扱いと記録されています。
- P07 / 問題なし: 著者表示は組織のCustomer Supportで、個人の見解、体験、監修は主張していません。
- P08 / 問題なし: 事実、体験、実績の創作はありません。冒頭の場面は読者の状況の描写で、実話や実績としては提示していません。
- P09 / 問題なし: 入金担当との照合は本文の章と末尾の行動で触れていますが、末尾は1件を選んで次の対応を決める手順で、単純な繰り返しではありません。
- P10 / 問題なし: 組織名義の実務解説として既刊の文体と整合し、著者表示は実際の関与と矛盾しません。本人確認や監修は受けていないため、確認済みとはしていません。

Claude明示判定: OK

## 編集レビュー

編集レビューの総合判定はOKです。CriticalとMajorはなく、要確認の項目もありません。指摘はMinorのみです。

**Minorを残して公開可とする理由**
- 冒頭の定義は下書き・取消の除外を省いていますが、次の章で明記されています。絞り込みは画面が自動で行うため、誤操作にはつながりません。
- 一覧の取得範囲の説明は表現が硬いものの、「0件は期限超過がない証拠ではない」という安全側の結論と、管理者に確認するという行動は読み取れます。
- ほかは見出し・指示語・段落構成と、操作説明の補足です。

**確認できたこと**
- 操作と仕様の主張は、添付の一次実装原文（commit 1f07223、取得日時とSHA256の記録あり）と照合しました。非公開リポジトリは今回Webで再取得していません。
- デモ一覧は今回WebFetchで開けました。取得結果のカード名は日本語表示でした。英語名「Software & web development」は、添付の画面画像と実装原文で確認しています。
- 提供画像7点はすべて開きました。表紙の手元と人物に目立つ破綻はなく、主題とも矛盾しません。プレビューの見出しと本文は原稿と対応しています。

**画像についての任意の所見**
- サムネイルでは、写真の焦点である橙色の封筒と手元の一部が切れています。
- 新規の2枚は「右側の人物が左の壁面に手を伸ばす」構図が似ています。
- どちらも公開は妨げません。

認証後の操作画面は未撮影で、本文もそれを示したとは述べていません。本番反映の確認は公開後の別工程です。本人監修や人間レビュー済みとは扱っていません。

Claude session: `aaa757cc-1aca-4437-b199-926246a81260`

### editorial-1: Minor / S02

> **Overdue** narrows the **Invoices** list to invoices whose recorded due date has passed and whose payment date has not been recorded.

理由: この定義だけを読むと、期限を過ぎた下書きや取消も含まれるように読めます。下書きを分けることが記事の主題なので、冒頭で「発行済み」と限定すると正確です。次章で補足されているためMinorです。

修正案: **Overdue** narrows the **Invoices** list to issued, non-void invoices whose recorded due date has passed and whose payment date has not been recorded.

確認根拠: 添付原文のsrc/lib/invoices/calc.ts 90–95行。draftとvoidを先に分類している。非公開のためWebでの再取得はしていない。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / R08

> ## The due date itself is still within the deadline

理由: due dateとdeadlineがほぼ同義で、同語反復のように読めます。見出しだけでは要点が伝わりにくいです。

修正案: ## An invoice due today is not overdue yet

確認根拠: 添付原文のsrc/lib/invoices/calc.ts 89行と94行（due_date < today）。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / R05

> This changes the rows displayed. Selecting the filter does not send a reminder or mark anything paid.

理由: 章の最初の「This」が指す対象が本文内になく、見出しに依存しています。

修正案: The filter only changes which rows are displayed. Selecting it does not send a reminder or mark anything paid.

確認根拠: 本文の当該章冒頭。動作は添付原文のinvoices-view.tsx 41行と55行で確認。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R06

> This screen does not page through every invoice. For a full check that includes older invoices, ask an administrator to verify the retrieved range against the underlying records.

理由: 「page through」「retrieved range」「underlying records」は利用者には分かりにくい表現です。古い請求書が一覧に出ない可能性があることを、平易に伝えられます。上限の件数は本番で未確認なので足さないでください。

修正案: The list has no next page and may not include every invoice, particularly older ones. If you need to check them all, ask an administrator to compare the list with your complete invoice records.

確認根拠: 添付原文のinvoices/page.tsx 6–9行（作成日の降順で取得し、範囲の反復がない）とpage-table.tsx（ページ送りUIがない）。本番の取得上限は資料上未取得。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R05

> Once a payment has been confirmed, check **Paid on** in the detail and select **Mark as paid** to save the payment record.

理由: Paid onは日付の入力欄で、日付がないとボタンを押せません。「check」では、何を入れるのかが伝わりにくいです。

修正案: Once a payment has been confirmed, set **Paid on** in the detail to the date the payment was received, then select **Mark as paid**.

確認根拠: 添付原文のinvoice-detail.tsx 276–279行（type="date"の入力欄と、disabled={busy || !paidOn}）。欄の初期値は抜粋になく未確認だが、提案はどちらの場合でも成り立つ。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / R04

> If a customer has paid but the payment date has not been entered on this invoice, the row may still be overdue.

理由: この段落は、入金の照合、金額や期限の訂正、入金の記録、権限の4つを続けて述べています。「連絡前の確認」という見出しの下で、記録の手順が埋もれます。

修正案: 内容は変えず、「If the amount or due date seems wrong」の前と「Once a payment has been confirmed」の前で段落を分けてください。

確認根拠: 本文第3章と添付のプレビュー画像preview-b2b-en-v2.jpg。

対応状況: 未対応（原稿は変更していない）

### editorial-7: Minor / R10

> After checking **Overdue**, also look at **Awaiting payment** for blank due dates.

理由: 期限が空欄の行を見つけた後に何をするかがありません。画面では空欄が「-」で表示されます。スマホではDue列が隠れるため、詳細を開く必要があります。

修正案: After checking **Overdue**, also look at **Awaiting payment** for invoices whose **Due** shows a dash (on a phone, open each invoice to check). Confirm the agreed payment terms with the invoice owner.

確認根拠: 添付原文のinvoices-view.tsx 38行（空の日付は'-'）と78行（hideOnMobile）、304_invoices.sqlのguard_issued_invoice（発行後の期限は変更不可）。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名の「下書きに埋もれる期限超過」に対し、冒頭と第1章がOverdueでの絞り込みを説明している。invoices-view.tsxのFILTERSと一致する。
- S02 / 問題あり: 冒頭2段落目で答えは早く示されるが、定義が下書き・取消の除外を省いている（S02のfinding、Minor）。
- S03 / 問題なし: 絞り込み方法、判定条件、連絡前の確認の順で、読者の関心が高い情報を先に置いている。
- S04 / 問題なし: 操作、判定条件、確認、次の一歩という見出し順に論理的なつながりがある。
- S05 / 問題なし: 各章の役割は分かれている。末章は1件を照合する行動に絞っており、第3章の焼き直しではない。
- S06 / 問題なし: 注意点の多い確認の章が長く、次の一歩は短い。分量の配分は内容に見合う。
- S07 / 問題なし: 章ごとに構成が異なり、型の反復はない。
- S08 / 問題なし: 「絞り込みは未着金の証明ではない」「0件は不在の証明ではない」と根拠の範囲を限定している。invoiceStateとpage.tsxの取得内容に沿う。
- S09 / 問題なし: paid_onが未記録であることと実際の未入金を区別している。因果や相関の主張はない。
- S10 / 問題なし: 冒頭の状況描写は2文で、すぐ答えに入る。水増しの一般論はない。
- S11 / 問題なし: Stripeの別操作は対象外と1文で区切るだけで、脱線していない。
- S12 / 問題なし: 末章は「1件を選び、入金担当と照合して次の行動を決める」という具体的な一歩で、単なる要約ではない。
- C01 / 問題なし: 「多くの」「一定の効果」などの曖昧語の多用はない。
- C02 / 問題なし: 画面名、状態名、列名、ボタン名と、期限当日・期限空欄の境界例があり、数字の創作はない。
- C03 / 問題なし: 期限空欄の見落とし、入金記録の遅れ、権限による件数差という実務上の示唆がある。
- C04 / 問題なし: 実装の判定条件から、確認待ちの列から漏れる場合を分析している。体験の創作はなく、著者は組織名義。
- C05 / 問題なし: 当日は期限内、期限空欄は対象外、件数は読み込み分のみ、という製品固有の判断材料がある。
- C06 / 問題なし: 当日期限、入金済みだが未記録の行、という例が判定の理解に役立つ。
- C07 / 問題なし: 冒頭は二人称の状況設定で、実話や顧客事例として示していない。
- C08 / 問題なし: 対象エディション、権限、書き込み可能な席、取得範囲、発行後のロックという制約を示している。
- C09 / 問題なし: 請求書を扱う実務者向けの深さで、内部の実装名は本文に出していない。硬い表現はR06で扱う。
- C10 / 問題なし: 各注意の理由を述べている。例えば行が残る理由は入金日が未入力であること。guard_issued_invoiceによるロックの記述も原文と一致する。
- C11 / 問題なし: 絞り込み、詳細の確認、入金担当との照合、記録の更新という判断基準と手順がある。補足案はR05とR10に記載。
- R01 / 問題なし: 冒頭2段落目末尾で、standard、development and production、resellerの請求書利用チームと明示している。
- R02 / 問題なし: どの請求書を先に調べるか、という疑問に答えている。
- R03 / 問題なし: 冒頭2段落で、課題と、Overdueで対象を絞れることが伝わる。
- R04 / 問題あり: 第3章3段落目に照合、訂正、入金記録、権限が詰まっている（R04のfinding、Minor）。
- R05 / 問題あり: 入金日欄の操作（R05のfinding）と、第1章冒頭の指示語（R05のfinding）に改善余地がある。いずれもMinor。
- R06 / 問題あり: 取得範囲の説明が開発者寄りの言い回しになっている（R06のfinding、Minor）。
- R07 / 問題なし: デスクトップとスマホの表示比較、期限当日と過去日の比較が理解を助ける。
- R08 / 問題あり: 第2章の見出しが単独では分かりにくい（R08のfinding、Minor）。
- R09 / 問題なし: 操作、判定条件、確認、次の一歩の見出しとボタン名の太字で情報を探せる。段落の密度はR04で扱う。
- R10 / 問題あり: 次の一歩は明確だが、期限空欄の行を見つけた後の行動が示されていない（R10のfinding、Minor）。
- R11 / 問題なし: 末尾のデモ一覧への導線は目的に合う。今回URLを開け、開発版のカード名は添付の英語画面と実装原文に一致する。

Claude明示判定: 要修正

## 校正・推敲

総合判定は「要修正」です。Criticalはありませんが、未解決のMajorが1件あります。支払記録の手順が「a payment」としか書かれておらず、一部入金でも「Mark as paid」を押すと読めます。一覧の状態は入金日の有無だけで決まるため、残額がある請求書もOverdueから外れます。ほかは表現と画像トリミングのMinorです。

【確認できたこと】
- 絞り込みの条件、期限当日の扱い、状態の優先順、スマホでの列の非表示、リンクになる列、発行済み請求書のロック、閲覧・編集の権限は、添付の一次実装の原文と一致しました。原文は取得元URL、commit、SHA256、取得日時2026-12-30T04:56Zの記録付きです。これは写しでの照合で、非公開のGitHubをWebで再取得してはいません。
- デモ一覧のURLは今回WebFetchで開けました。取得結果は日本語表示だったため、英語のカード名「Software & web development」は、提供されたブラウザ画像とdemos-client.tsxの原文で確認しました。
- 提供画像7点はすべてReadで確認しました。
- 認証後の操作画面は未見です。本文はその画面を見たとは述べていません。
- 公開後の本番反映確認は別工程で、今回は実施していません。

Claude session: `784951d9-4f76-47a8-8c83-fb2562604530`

### copy-1: Major / J14

> Once a payment has been confirmed, check **Paid on** in the detail and select **Mark as paid** to save the payment record.

理由: 「a payment」には一部入金や差額のある入金も含まれる。「Mark as paid」が保存するのは入金日だけで、入金日があれば請求書はPaidになる。一部入金で押すと、残額があってもOverdueから外れ、確認対象を失う。直前の「amount or due date seems wrong」は請求書の誤りを扱う文で、入金額の不足は扱っていない。

修正案: 段落を分け、次のようにする。「Once you have confirmed that the invoice has been paid in full, enter the payment date in **Paid on** and select **Mark as paid**. This records a date, not an amount: do not use it for a partial payment, or the invoice will leave **Overdue**.」

確認根拠: 添付原文 src/lib/invoices/calc.ts 90〜94行（paid_onがあれば'paid'）、invoice-detail.tsx 279行（updateInvoice({ paid_on: paidOn })のみ）。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/lib/invoices/calc.ts （非公開のためWeb再取得はせず、写しで照合）

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J08

> ## The due date itself is still within the deadline

理由: due date がそのまま deadline なので、「期限日は期限内」の直訳のように読める。見出しだけでは要点がつかみにくい。

修正案: 「## An invoice due today is not yet overdue」にする。

確認根拠: 英語表現の確認。判定内容は添付原文 calc.ts 89〜94行と一致する。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J08

> check **Paid on** in the detail

理由: Paid on は入金日を入れる入力欄で、check では入力するのか確かめるのかが分からない。欄の初期値は提出原文の抜粋では確認できない。

修正案: 「enter or confirm the actual payment date in **Paid on**」にする。Majorの修正案を採れば、併せて解消する。

確認根拠: 添付原文 invoice-detail.tsx 276〜279行（type="date"の入力欄。未入力ならボタンは無効）。初期値を定める行は未提供。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J14

> so do not proceed on your own

理由: proceed が取消、再作成、顧客への連絡のどれを指すのか曖昧。

修正案: 「so agree on the correction with the invoice owner before voiding anything」にする。

確認根拠: 本文の文脈による判断。取消と再作成の制約は添付原文 304_invoices.sql 133〜158行で確認した。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J14

> This changes the rows displayed.

理由: 節の最初の文の This は、見出しの操作を指していて、本文内に先行詞がない。

修正案: 「Selecting **Overdue** only changes which rows are displayed. It does not send a reminder or mark anything paid.」にする。

確認根拠: 本文と実ビルドのプレビュー（preview-b2b-en-v2.jpg）で確認。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J15

> Invoices with no due date will not appear as overdue merely because they have no payment date.

理由: 「merely because」のせいで、別の理由があれば期限超過になるようにも読める。実際には、期限が空欄の請求書は期限超過にならない。

修正案: 「Invoices with no due date never appear as overdue, even when no payment date is recorded.」にする。

確認根拠: 添付原文 calc.ts 94行（inv.due_date && ... が偽なら'unpaid'）。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J26

> This screen does not page through every invoice.

理由: 「page through」と、続く文の「underlying records」は利用者に伝わりにくい。古い請求書が行にも件数にも含まれない可能性がある、という要点が一読で分からない。後続の文で注意自体は伝わるため、Minorとする。

修正案: 「This screen has no next-page control and may not load every invoice, so older ones can be missing from both the rows and the counts.」にする。本番の上限件数は足さない。

確認根拠: 添付原文 invoices/page.tsx 6〜9行、page-table.tsx（ページ送りのUIなし）。本番の取得上限は未取得。

対応状況: 未対応（原稿は変更していない）

### copy-8: Minor / P01

> **Overdue** narrows the **Invoices** list to invoices whose recorded due date has passed and whose payment date has not been recorded.

理由: この定義だけでは、期限を過ぎた下書きや取消も含まれるように読める。後の節で除外を説明しているためMinorとする。

修正案: 「to issued, non-void invoices whose recorded due date has passed and whose payment date has not been recorded」にする。

確認根拠: 添付原文 calc.ts 91〜94行、304_invoices.sql 53行（statusはdraft・issued・void）。

対応状況: 未対応（原稿は変更していない）

### copy-9: Minor / P06

> Overdue invoices get buried among drafts

理由: 元の写真では色違いの封筒1通を抜き出す動作が主題を表している。見出し入りサムネイルではその封筒が斜めの区切りの外に切れ、何を探しているのかが伝わりにくい。本文との矛盾はない。

修正案: 可能なら写真の表示位置を調整し、色違いの封筒と手元が見えるようにする。

確認根拠: covers/overdue-invoices-get-buried-among-drafts.webp と thumb/en/overdue-invoices-get-buried-among-drafts-2026a.webp をReadで比較した。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 「ではないでしょうか」「と言えるでしょう」は日本語固有の項目で、本文は英語。英語でも過剰なぼかし表現の反復はない。
- J02 / 問題なし: 末尾は確認作業の要点とデモ一覧への案内で、定型の締めはない。
- J03 / 問題なし: 冒頭は請求書一覧を開く場面から始まり、時流を述べる不要な導入はない。
- J04 / 問題なし: Also、Moreover、In addition などの接続語の連続はない。
- J05 / 問題なし: important などの強調の定型句の反復はない。
- J06 / 問題なし: 過剰な共感や丁寧表現はない。
- J07 / 問題なし: 根拠のない誇張表現はない。
- J08 / 問題あり: 第2見出しが直訳調で不自然。「check Paid on」も操作の指示として曖昧。該当するJ08のfinding 2件（Minor）。
- J09 / 問題なし: check の使用は多いが、各文の役割が異なり、公開を妨げる単調な反復ではない。
- J10 / 該当なし: 日本語の語尾の連続を見る項目で、本文は英語。
- J11 / 問題なし: 各文は読める長さで、過度な従属節の連なりはない。
- J12 / 問題なし: 訂正方法を述べる文はセミコロンで区切られているが、同じ話題の範囲に収まる。
- J13 / 問題なし: 本文全体で主語と動詞の対応に誤りはない。
- J14 / 問題あり: 「a payment」が全額か一部か不明（Major）。「proceed」と節の冒頭の「This」の指す対象も曖昧（Minor）。J14のfinding 3件。
- J15 / 問題あり: 期限空欄の説明の「merely because」が不要で、別の理由なら期限超過になるようにも読める。J15のfinding（Minor）。
- J16 / 問題なし: 末尾の確認手順は本文の入金照合を受けた行動提示で、不要な同文反復ではない。
- J17 / 問題なし: 不自然な断片文や疑問文の多用はない。体言止め固有の観点は英語のため対象外。
- J18 / 問題なし: 一文ごとの機械的な改行はない。
- J19 / 問題なし: 節と段落は意味のまとまりで区切られている。第3節の2段落目は長めで、J14の修正案で分割を併せて提案した。
- J20 / 問題なし: 箇条書きは使われておらず、その必要もない分量。
- J21 / 問題なし: 本文と実ビルドのプレビューに誤字脱字は見当たらない。
- J22 / 該当なし: 敬体・常体は日本語固有の項目。英語の文体は平叙と命令で一貫している。
- J23 / 問題なし: 画面ラベルは原文のUI表記と一致する。版名の「development and production」とデモでの「Software & web development」の違いは、本文末尾で説明されている。
- J24 / 問題なし: 本文に単位や金額の数値はなく、「one」などの数の書き方に不統一はない。
- J25 / 問題なし: Revenue CRM、Stripe、各UIラベルの大文字・小文字は、添付の実装原文と一致する。
- J26 / 問題あり: 「page through」「underlying records」は利用者には分かりにくい。J26のfinding（Minor）。
- J27 / 問題なし: 二重表現は見当たらない。
- J28 / 問題なし: 句読点と強調表記は一貫し、プレビュー上のアポストロフィ表示も揃っている。
- P01 / 問題あり: タイトル・見出し・本文に重大な矛盾はない。ただし冒頭の絞り込みの定義が下書きと取消の除外を欠く。P01のfinding（Minor）。
- P02 / 問題なし: 状態名、列名、期限の判定、権限、ロックは添付の実装原文（commit 1f07223、SHA256付き）で照合した。デモURLは今回開けた。版名は画像と原文で確認した。本番の取得件数の上限は未取得だが、本文は数値を断定していない。
- P03 / 問題なし: 仮置き文はない。未取得の本番設定を断定する記述もない。
- P04 / 問題なし: 本文に引用や転載はない。写真は提出資料上、当日生成した業務イメージで、製品画面や実在の顧客としては表示されていない。
- P05 / 問題なし: 自社製品の操作説明で、frontmatterに根拠の実装ファイルが記録されている。外部の統計や主張はない。
- P06 / 問題あり: 写真と見出し入り画像は主題と矛盾せず、人物や手に目立つ破綻はない。実プレビューの表示と、既刊との構図比較も確認した。ただしサムネイルでは主題を示す色違いの封筒が隠れる。P06のfinding（Minor）。altの空指定は提出資料の記載で、画像からは確認できない。
- P07 / 問題なし: 本人の意見としての主張はなく、組織名義の操作案内の範囲に収まる。
- P08 / 問題なし: 架空の事例、実績、体験談はない。冒頭の場面は一般的な状況の提示で、実話とはしていない。
- P09 / 問題なし: 入金担当との照合は第3節と末尾に出るが、末尾は次の一歩の提示で役割が異なる。
- P10 / 問題なし: 著者表示はRevenue CRM Customer Supportの組織名義で、本人監修や人間レビュー済みの表示はない。

