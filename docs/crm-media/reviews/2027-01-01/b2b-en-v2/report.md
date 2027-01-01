# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20270101/src/content/crm-media/en/assigned-sales-tasks-have-not-been-accepted.md
原稿SHA256: `4d5fc0c7c130bc73a09868986ec46b67995f3ebac47d583dba82a3d757136c21`
実行日時: 2027-01-01T02:35:39.197546+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証（F・P項目）の判定はOKです。Critical・Major・要確認はなく、Minorが4件あります。

**照合できたこと**
- パネルの位置と表示文言、3件表示と「Show N more」、本人だけが押せるAccept、関連レコードへのリンク、端末ローカル時刻を確認しました。
- 引受が完了扱いにならないこと、競合時の再読み込みエラー、営業ワークフロー系タスクだけが対象であることも一致します。
- 最大200件の取得後に本人分へ絞ること、期限超過の付け替えが既定でOFFであることも一致します。
- 照合元は、2027-01-01に取得されたcrm main 1f07223の原文の写しです。GitHubは非公開のため、今回Webでは再取得していません。

**今回Webで開いたもの**
本文の2つのリンク（商談記録ガイドとデモ一覧）は、開いて内容が合うことを確認しました。提供画像7点はすべてReadで確認しました。

**Minorを残してもOKとする理由**
4件は、checkの多義性、主語と述語の不自然さ、末尾の重複、内部のsources欄の漏れです。いずれも製品仕様を誤って述べたものではありません。checkを「チェックを入れる」と読んだ場合も、設定名そのものが動作を説明しているため、公開を妨げないと判断しました。直すのは任意ですが、1件目の修正を勧めます。

**範囲外**
本番反映の確認は公開後の別工程で、未実施です。本人監修・人間レビューは確認していません。本文にも、受けたとする表示はありません。

Claude session: `11589ef7-4d76-45dd-9187-d9122d2a9b85`

### facts-1: Minor / F09

> An owner or admin can check **Settings → Sales playbooks → Reassign sales tasks to an admin when not accepted in time**.

理由: 対象がチェックボックスなので、checkは「状態を確認する」とも「チェックを入れる」とも読めます。後者で読むと、組織の付け替え方針を変える操作の案内に見えます。

修正案: An owner or admin can confirm whether **Reassign sales tasks to an admin when not accepted in time** is turned on under **Settings → Sales playbooks**.

確認根拠: 原文の写し: sales-playbooks-view.tsx 74行（checkbox、settings.handoff_enabled）、259_sales_handoff_opt_in.sql 4行（default false）。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/supabase/migrations/259_sales_handoff_opt_in.sql （非公開のためWeb再取得なし）

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / F09

> but overdue acceptance is reassigned this way only when your organization has turned the setting on.

理由: 付け替えられるのは「acceptance（引受）」ではなく、期限までに引き受けられなかったタスクです。主語と述語が対応していません。条件の内容自体は正しいです。

修正案: but a task that misses its acceptance deadline is reassigned this way only when your organization has turned the setting on.

確認根拠: 原文の写し: 257_sales_followup_coordination.sql 336〜350行（期限超過の未引受タスクの担当者を更新）、259_sales_handoff_opt_in.sql 6〜22行（handoff_enabledの組織のみ実行）。非公開のためWeb再取得なし。

対応状況: 未対応（原稿は変更していない）

### facts-3: Minor / P09

> Owners and admins can see which fetched items are still awaiting acceptance in this panel.

理由: 最初の章の「Owners and admins can also see other members' pending items from the fetched set」とほぼ同じ内容です。まとめの段落で新しい判断材料になっていません。

修正案: この一文を削除し、段落を「If the person who handed it over needs to know, tell them.」で終える。

確認根拠: 本文の「Check the acceptance panel above the task list」の第1段落との照合。仕様はsales-assignments.tsx 46行と一致（原文の写し）。

対応状況: 未対応（原稿は変更していない）

### facts-4: Minor / P05

> src/lib/sales-playbook-errors.ts / supabase/migrations/256_deal_sales_workflows.sql / src/app/(dashboard)/settings/settings-index.tsx

理由: 本文が引用する付け替え設定のチェックボックス名の根拠は sales-playbooks-view.tsx ですが、frontmatterのsources欄にありません。本文の正誤には影響しません。

修正案: sourcesに src/app/(dashboard)/settings/sales-playbooks/sales-playbooks-view.tsx を追加する。

確認根拠: 提出された根拠資料の sales-playbooks-view.tsx 74行にチェックボックス名があることを確認（原文の写し。非公開のためWeb再取得なし）。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: 数値は「three items」と「up to 200」です。sales-assignments.tsxのmobileLimit=3と、sales-assignments.tsの.limit(200)で原文の写しにより確認しました。統計や金額はありません。
- F02 / 問題なし: 製品仕様の根拠は実装とマイグレーションの原文の写し（commit 1f07223、取得日時の記録あり）で、一次情報です。非公開GitHubは今回Webで再取得していません。
- F03 / 問題なし: Revenue CRM、Tasks、Accept sales tasks、Accept by、Settings、Sales playbooks、チェックボックス名が原文のUI文字列と一致します。人名・役職名の固有記載はありません。
- F04 / 問題なし: 公開日2027-01-01と原文の取得日は矛盾しません。本文に年号や時系列の記述はありません。既定OFFは後発の259が257を上書きする順序と整合します。
- F05 / 問題なし: 当日取得のmainの原文で、パネル、引受RPC、200件上限、handoff_enabled default falseを照合しました。本番画面の動作確認は公開後などの別工程で、今回は未実施です。
- F06 / 問題なし: Accept sales tasks、Accept by、Show N more、Accept、Saved.、No tasks awaiting acceptance.、付け替え設定名が原文と一致します。acceptのRPCは戻り値がvoidのため、表示はSaved.になります。パネル注記は引用符なしの要約として正確です。
- F07 / 問題なし: /en/crm/media/b2b/meeting-promises-nobody-tracks/ を公開URL基準で開き、次のアクションと商談後の記録の解説であることを確認しました。https://crm.consilegy.com/demos?edition=demo&lang=en も開き、エディション一覧であることを確認しました。新記事の正規URLが公開前に404なのは想定内です。
- F08 / 該当なし: 業界No.1や導入社数などの優位性・普及の主張は本文にありません。
- F09 / 問題あり: 仕様の解釈はSQLとTSXに一致します。表現上のMinorが2件あります（findingsのF09：checkの多義性、overdue acceptanceの主述）。
- F10 / 問題なし: 冒頭の状況は一般的な場面の提示で、実在の事例・人物・調査・実績を装っていません。
- F11 / 問題なし: 冒頭はmay notで推測を示し、パネル注記の内容（The panel's note says）と実際の適用条件を分けて書いています。助言は命令文で、仕様の記述と区別できます。
- F12 / 問題なし: 出典不明の断定は見当たりません。「An owner or admin can check」は、settings-index.tsxのSales playbooks項目にadminOnly指定がないことから、閲覧確認の意味では裏付けられます。編集権限の定義（canEdit）は抜粋にありませんが、本文は編集権限を断定していません。
- P01 / 問題なし: H1、見出し4つ、本文はいずれも「担当はあるが未引受」「引受は完了ではない」「空表示は全体の完了ではない」で一貫します。サムネイルの短縮見出しも同じ内容です。
- P02 / 問題なし: 数値、日付、固有名詞、本文の2リンクを照合しました。製品事実は原文の写しでの照合、リンクは今回のWeb取得での確認です。
- P03 / 問題なし: 仮置き文や未確認の注記は、本文とプレビューにありません。「Show N more」のNは件数の変数表記です。
- P04 / 問題なし: 外部著作物の引用・転載はなく、引用は自社UIの文字列だけです。画像は審査資料上Recraft APIで生成した装飾用で、実在の社員や顧客、操作画面とは表示していません。
- P05 / 問題あり: 本文は自社製品の操作説明で、末尾の著者欄に画面と製品動作に基づく旨があります。内部のsources欄に漏れがあります（findingsのP05、Minor）。
- P06 / 問題なし: カバー原画、サムネイル、800×420の切り抜き、全ページプレビューを確認しました。書類を棚で扱う人物で、目立つ不自然な描写や、顔・文字の欠けはありません。比較画像でも他の写真との重複は見られません。装飾用で本文の操作を示すものではなく、空altは妥当です。demo-auth-state.jpgは未入力のデモ入口で、認証後の画面の証拠ではありません。
- P07 / 問題なし: 方針変更や自動引き継ぎの保証などの追加主張はなく、著者は組織名義です。本人監修済みとは表示していません。
- P08 / 問題なし: 体験談、顧客の成果、実績の創作はありません。
- P09 / 問題あり: 末尾と前半に同じ説明の繰り返しがあります（findingsのP09、Minor）。
- P10 / 問題なし: 著者表示はRevenue CRM Customer Supportで、組織の操作ガイドとしての文体です。本人確認・人間レビュー済みとは扱いません（未実施）。

Claude明示判定: 要修正

## 編集レビュー

編集レビューの総合判定は「要修正」です。未解決のMajorが2件あります。
(1) 「An owner or admin can check …」は、チェックボックスを「オンにする」とも読めます。
(2) 期限超過時の付け替えと締めの行動が「空のパネル」の見出しの下にあり、見出しから探せません。
ほかはMinorで、公開を妨げるのは上の2件です。

確認の範囲は次のとおりです。
- 製品仕様: 添付された一次原文の写し（commit 1f07223、取得日時・SHA256の記載あり）と照合しました。非公開リポジトリのWeb再取得はしていません。SHA256の再計算もしていません。主要な仕様記述と原文に矛盾は見つかりませんでした。
- リンク: 内部リンク先とデモ一覧は今回Webで開き、説明に合うことを確認しました。
- 画像: 提供された7枚をすべて開きました。カバーに目立つ不自然な描写や文字切れはありません。
- 未実施: デモにログインしての画面確認と、公開後の本番反映確認はしていません。後者は別工程です。本人の監修を示す表示はありません。

Claude session: `024ea4ce-e2f4-436a-a351-511362bba480`

### editorial-1: Major / R10

> An owner or admin can check **Settings → Sales playbooks → Reassign sales tasks to an admin when not accepted in time**.

理由: 対象はチェックボックスなので、「can check」は「チェックを入れられる（有効にできる）」と読める。直前が「It is off by default.」のため、なおさら有効化の案内に見える。読者が意図せず自動付け替えをオンにすると、タスクの担当者が移る可能性がある。

修正案: 確認だけであることが分かる文にする。例: "To see whether it is on, an owner or admin can open **Settings → Sales playbooks** and look at the **Reassign sales tasks to an admin when not accepted in time** checkbox."

確認根拠: 添付原文の写し: sales-playbooks-view.tsx 74行（チェックボックスと同ラベル）、259_sales_handoff_opt_in.sql 4行（既定false）。review-contextも読み取り確認の意図としている。Web再取得はしていない。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Major / R08

> ## An empty panel is not a company-wide all-clear

理由: この見出しの下に、空表示の注意、期限超過時の付け替え、事前の連絡先の合意、記事全体の締め、デモ導線がまとめて入っている。見出しだけでは期限を過ぎた場合の扱いが分からず、引受の判断に重要な情報が埋もれる。

修正案: 「Do not assume a missed acceptance deadline…」の段落の前に "## If you cannot accept in time" などの見出しを加える。締めの段落とデモ導線は、空表示の節と区別できる位置や小見出しにする。本文の主張は変えない。

確認根拠: 提出原稿の見出し構成と、preview-b2b-en-v2.jpg（第4見出しの下に全内容が続く）。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / S12

> If the person who handed it over needs to know, tell them. Owners and admins can see which fetched items are still awaiting acceptance in this panel.

理由: 1文目は「知る必要があれば知らせる」という循環した指示で、判断の助けにならない。2文目は第1節の権限説明の繰り返し。

修正案: 2文目を削除する。1文目は、本文の内容の範囲で "The person who assigned it may not see this panel, so tell them directly if they are waiting to hear." などにする。

確認根拠: コンポーネント46行の写し（一般メンバーには自分の分だけが表示される）と、本文第1節。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R06

> Owners and admins can also see other members' pending items from the fetched set, with their names and deadlines.

理由: 「the fetched set」は実装側の語で、200件の説明が出る第4節より前では意味が分からない。

修正案: "Owners and admins can also see other members' pending items, with their names and deadlines (subject to the 200-record limit described below)." とする。末尾の「fetched items」も平易にする。

確認根拠: sales-assignments.ts 7行の写し（limit(200)）。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R07

> It is not a second list of every task, including every manually created one.

理由: 「including」以下の掛かり方が分かりにくい。直前の例のdeal's next actionも手で入力するため、手入力のタスクはすべて対象外なのかと迷う。

修正案: "It does not list every task. For example, an ordinary task you add from the box on the Tasks page does not appear here." とする。

確認根拠: 257_sales_followup_coordination.sql 308〜309行の写し（主アクション、sales_event、followup、進行中のrunに当たるタスクだけを追跡する）。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / C11

> Continue the actual work through the regular task list or related deal.

理由: 商談の主アクションは、商談ページで次のアクションを設定して完了する。この一文と「Different kinds of work have different completion steps.」だけでは、どちらで完了させるか判断できない。リンクはあるので改善任意。

修正案: "A deal's next action is completed on the deal page, where you also set the next one." を加える。

確認根拠: 添付原文の写し: sales-playbook-errors.ts 23行（next_action_required）、deal-next-action.tsx 63行。内部リンク先は今回WebFetchで開き、現在のnext actionが完了して置き換わる説明を確認した。

対応状況: 未対応（原稿は変更していない）

### editorial-7: Minor / R05

> The Accept by time is shown in your device's local format and time zone

理由: 期限がどう決まるかと、過ぎた後も引き受けられるかが分からない。期限を見た読者が持ちやすい疑問である。

修正案: "The acceptance window is 24 hours by default, and an owner or admin can set it differently." を加える。期限後の引受に触れる場合は、自分に割り当てられたままで未完了なら可能、と条件を付ける。

確認根拠: 添付原文の写し: 257の33行（既定24、1〜168）、379〜387行（引受処理に期限の判定がない）。

対応状況: 未対応（原稿は変更していない）

### editorial-8: Minor / R11

> Choose your edition from the [Revenue CRM demo list](https://crm.consilegy.com/demos?edition=demo&lang=en).

理由: デモで何を確かめるかがなく、唐突な締めになっている。本文はAcceptの操作を案内しているが、共有デモで押してよいかの注意がない。既存の関連記事には「見るだけにする」旨の注意がある。

修正案: "In the demo, you can look for the panel on Tasks. The demo is shared, so don't accept other people's sample work." の趣旨を添える。デモにパネルの項目があるかは未確認なので、表示されると断定しない。

確認根拠: https://crm.consilegy.com/demos?edition=demo&lang=en を今回開いて確認（メール入力と版の選択画面）。ログイン後の画面は未確認。添付の関連記事の共有デモの注意書き。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名「担当はいるが未引受」に対し、本文は引受パネル、引受操作、完了との違い、期限を扱っている。サムネイルの文言も同趣旨。
- S02 / 問題なし: 第2段落で、Tasks上部のAccept sales tasksで引き受けること、引受は完了ではないことを答えている。
- S03 / 問題なし: パネルの場所、引受操作、完了との違い、空表示の注意の順で、読者に必要な情報を優先している。
- S04 / 問題あり: 第4節に期限超過の付け替えと締めの行動が混ざり、見出しの流れから外れる。R08の指摘を参照。
- S05 / 問題あり: 第4節が複数の役割を持ち、末文は第1節の権限説明の繰り返し。R08とS12の指摘を参照。
- S06 / 問題なし: 確認、引受、限界の各節に必要な分量があり、不自然に均等化していない。期限時間の補足はR05のMinor。
- S07 / 問題なし: 節ごとに段落構成が異なり、型の反復はない。
- S08 / 問題なし: 200件上限から「空でも残りがないとは限らない」とする推論は、sales-assignments.ts 6〜7行とコンポーネント46行の写しで支えられる。付け替えが既定オフである点も259の写しと一致する。
- S09 / 問題なし: 相関を因果とする記述はない。引受と完了も区別している。
- S10 / 問題なし: 冒頭は2文の状況設定だけで、一般論による水増しはない。
- S11 / 問題なし: 時刻表示や再読み込みエラーの説明は、引受の判断に関係する。
- S12 / 問題あり: 最終段落が権限説明を繰り返し、行動の指示も曖昧。S12の指摘を参照。
- C01 / 問題なし: 三件、200件、既定オフと具体的に書いており、曖昧語の過用はない。
- C02 / 問題なし: 画面上の固有ラベルと、next actionや商談記録の宿題という例がある。創作した数値はない。
- C03 / 問題なし: 「引受は完了ではない」「空表示は全社の完了を意味しない」という実務上の示唆がある。
- C04 / 問題なし: 画面の注記と組織設定の既定値の差や、取得上限の影響を読み解く分析がある。体験の創作はない。
- C05 / 問題なし: 既存の資料DL記事ではAcceptに一言触れる程度で、本稿には固有の判断材料がある。
- C06 / 問題なし: next actionと商談記録の宿題の例が、対象となるタスクの理解を助ける。migration 255・256の写しと整合する。
- C07 / 問題なし: 冒頭の状況は一般的な場面で、実話や顧客事例として示していない。
- C08 / 問題なし: 自分の分しか引き受けられないこと、表示上限、対象タスクの範囲、付け替えの条件を示している。
- C09 / 問題あり: fetched setなど実装側の語が利用者向けの本文に出る。R06の指摘を参照。
- C10 / 問題なし: 空表示が当てにならない理由（200件取得後の絞り込み）と、付け替えを前提にできない理由（既定オフ）を説明している。
- C11 / 問題あり: 引受後の完了手順が曖昧。C11の指摘を参照。引受手順自体はコンポーネント54〜57行の写しと一致する。
- R01 / 問題なし: 営業タスクを割り当てられた人と、管理者が対象と分かる。日本市場固有の接点は薄いが、海外の同僚とのタイムゾーン確認に触れており、主題の理解に支障はない。
- R02 / 問題なし: どこで引き受けるか、何が起きるか、空表示や期限超過をどう扱うかに答えている。
- R03 / 問題なし: 冒頭2段落で、課題と解決の場所が伝わる。
- R04 / 問題なし: 短い記事で、離脱を招く長さはない。末尾の小さな反復はS12で扱う。
- R05 / 問題あり: 引受期限の既定値と、期限後も引き受けられるかの説明がない。R05の指摘（Minor）を参照。
- R06 / 問題あり: 「fetched set」は200件の説明より前に出て、意味が分からない。R06の指摘を参照。
- R07 / 問題あり: 「manually created one」という対比例は、手入力するnext actionと混同しうる。R07の指摘を参照。
- R08 / 問題あり: 期限超過と付け替えの内容が見出しに現れない。R08の指摘を参照。
- R09 / 問題あり: 期限に間に合わない人が該当箇所を見つけにくい。R08の指摘を参照。
- R10 / 問題あり: 「can check」が設定の確認か有効化か分からない。R10の指摘を参照。
- R11 / 問題あり: デモへの導線が唐突で、共有デモでの注意がない。R11の指摘（Minor）を参照。デモ一覧は今回開いて確認した。

Claude明示判定: OK

## 校正・推敲

校正・推敲工程の総合判定は OK です。Critical と Major はなく、未確認で残る項目もありません。指摘は Minor 6件で、いずれも事実誤認や操作を大きく誤らせるものではないため、公開を妨げないと判断しました。最も優先して直したいのは J14 の「before accepting it」です。引き受けられない場合でも後で Accept するように読める余地があります。ただし節の見出しが「引き受けられると確認してから Accept する」と示しているため、Minor にとどめました。

確認の範囲は次のとおりです。
- 製品仕様は、添付された非公開リポジトリの原文の写し（commit 1f07223、2027-01-01取得の記録あり）と照合しました。今回 Web での再取得はしておらず、SHA256の再計算もしていません。
- 本文の関連記事リンクとデモ一覧リンクは、今回実際に開いて確認しました。
- 提出画像7点はすべて開いて確認しました。
- 認証後の操作画面は未提供で、実機での操作は確認していません。本文は操作画面の画像を掲載していません。
- 公開URLの本番反映と、画像の alt 属性などの HTML 実装は、この工程の外で公開前後の検証として扱ってください。

Claude session: `76463477-2aa4-444e-959d-3a0c89ed8881`

### copy-1: Minor / J14

> If you cannot take the work on, discuss the handoff with the person responsible before accepting it.

理由: 引き受けられない場合の指示なのに「before accepting it」とあるため、相談した後は引き受ける、という流れにも読めます。Accept すると項目は引受待ちから消えるので、引き受けない間は押さないと明示するほうが安全です。節の見出しで趣旨は補われるため Minor としました。

修正案: If you cannot take the work on, do not select Accept. Discuss the handoff with the person responsible.

確認根拠: 提供原文の sales-assignments.ts は accepted_at が null のものだけを取得し、migration 257 の sales_accept_assignment は accepted_at を記録します。review-context-v2.md には、日本語版は引き受けられない場合に押さないと明示した、との記載があります（日本語版の原稿は今回の提出物になく、未照合）。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J08

> An owner or admin can check **Settings → Sales playbooks → Reassign sales tasks to an admin when not accepted in time**.

理由: チェックボックス名に対する「can check」は、「状態を確認する」と「チェックを入れる」の両方に読めます。後者に取ると、設定を有効にする案内になります。

修正案: An owner or admin can see whether this is turned on under **Settings → Sales playbooks**, in the **Reassign sales tasks to an admin when not accepted in time** checkbox.

確認根拠: 提供原文の sales-playbooks-view.tsx 74行は handoff_enabled のチェックボックスです。migration 259 は既定値を false にしています。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J16

> Acceptance records that you received the work. It does not complete the task or contact the customer.

理由: 冒頭の「Acceptance records receipt of the assignment; it does not complete the task.」とほぼ同じ内容で、直上の見出しも同じことを述べています。

修正案: 第3節の冒頭は新しい情報に絞ります。例：「Accepting also does not contact the customer.」として、続く作業の段落につなげます。

確認根拠: 原稿の冒頭第2段落と第3節の見出し・第1段落を比較しました。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J23

> The Accept by time is shown in your device's local format and time zone

理由: 同じ節の前段では「**Accept by**」と太字のUIラベルですが、ここは地の文で、一瞬読みにくくなります。

修正案: The **Accept by** time is shown in your device's local format and time zone

確認根拠: 原稿の第1節と、提供原文の sales-assignments.tsx 55行（ラベル「Accept by」と toLocaleString()）を確認しました。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J28

> **No tasks awaiting acceptance.** concerns this panel, not all unfinished work.

理由: UI文言の末尾のピリオドの直後に小文字の動詞が続き、太字を読み飛ばすと文が途中で切れたように見えます。

修正案: The message **No tasks awaiting acceptance** refers only to this panel, not to all unfinished work.

確認根拠: 提供原文の sales-assignments.tsx 59行の表示文言と、preview-b2b-en-v2.jpg の表示を確認しました。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / P09

> Owners and admins can see which fetched items are still awaiting acceptance in this panel.

理由: 第1節の「Owners and admins can also see other members' pending items from the fetched set」の繰り返しです。末尾の行動案内の流れも弱めています。

修正案: この一文を削除し、「If the person who handed it over needs to know, tell them.」で段落を終えます。

確認根拠: 原稿の第1節第1段落と最終の行動段落を比較しました。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / P05

> supabase/migrations/256_deal_sales_workflows.sql / src/app/(dashboard)/settings/settings-index.tsx

理由: 本文が引用する設定チェックボックスの名称の根拠は sales-playbooks-view.tsx ですが、sources の一覧にありません。後の再検証で根拠を追いにくくなります。本文の事実には影響しません。

修正案: sources に src/app/(dashboard)/settings/sales-playbooks/sales-playbooks-view.tsx を追加します。

確認根拠: b2b-evidence-v2.md にある sales-playbooks-view.tsx の74行と、原稿の front matter を照合しました。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 「ではないでしょうか」「と言えるでしょう」は日本語特有の項目で、本記事は英語です。英語本文にも、これに当たる曖昧な問いかけの多用は見当たりません。
- J02 / 問題なし: 末尾は「Start with one pending item」とデモ一覧への案内で、定型の締め（Hope this helps 等）はありません。
- J03 / 問題なし: 冒頭は担当者名があるのに読まれていない場面から始まり、「In today's world」型の前置きはありません。
- J04 / 問題なし: Also / Furthermore / In addition の連続使用はありません。
- J05 / 問題なし: important / key point などの反復はありません。
- J06 / 問題なし: 全節とも簡潔な指示文と説明文で、過剰な丁寧さや共感表現はありません。
- J07 / 問題なし: 誇張語はありません。「does not prove」「Do not assume」など、断定を控える書き方です。
- J08 / 問題あり: 全体は自然な英語ですが、設定の節の「can check」が「確認する」と「チェックを入れる」の両方に読めます。J08のfindingを参照。
- J09 / 問題なし: 「does not ...」型は複数回ありますが、受領と完了、パネルと全タスクを区別する役割があります。同一内容の反復はJ16で扱います。
- J10 / 該当なし: 同じ語尾の3回連続は日本語特有の項目で、英語記事には適用しません。英語の文型反復はJ09で確認しました。
- J11 / 問題なし: 最長は「The panel's note says ... turned the setting on.」の文ですが、条件が順に並び、読み取れます。
- J12 / 問題なし: 各文の主張はおおむね1つです。デッドライン超過の長文も、パネルの注記と実際の条件の対比という一つの主張です。
- J13 / 問題なし: 主語と動詞の一致、時制を全段落で確認し、文法上の不一致はありません。UI文言を主語にした文の体裁はJ28で扱います。
- J14 / 問題あり: 「before accepting it」により、引き受けられない仕事を後で引き受けるように読める余地があります。J14のfindingを参照。
- J15 / 問題なし: 目立つ冗長表現はなく、操作手順は短文で書かれています。
- J16 / 問題あり: 受領は完了ではないという同じ内容が、冒頭と第3節の先頭でほぼ同じ文になっています。J16のfindingを参照。
- J17 / 問題なし: 疑問形や断片文の多用はありません。見出しも内容を示す形です。
- J18 / 問題なし: 原稿とプレビューで、段落は2〜4文程度の意味のまとまりです。1文ごとの機械的な改行はありません。
- J19 / 問題なし: 表示の確認、引受操作、完了との区別、空パネルと期限の順に段落が分かれています。
- J20 / 問題なし: 箇条書きは使っておらず、本文の分量と手順の短さに合っています。
- J21 / 問題なし: タイトル、見出し、本文に綴りの誤りはありません。
- J22 / 該当なし: 敬体・常体の統一は日本語特有の項目です。英語の語調は二人称の指示文と説明文で一貫しています。
- J23 / 問題あり: UIラベル「Accept by」が第1節の1段落目では太字、3段落目では地の文です。J23のfindingを参照。
- J24 / 問題なし: 個数の「three」と上限値の「200」は英語の一般的な書き分けです。「Settings → Sales playbooks」の矢印表記も統一されています。
- J25 / 問題なし: Revenue CRM、Tasks、Accept sales tasks、Show N more、Saved.、Sales playbooks、設定ラベルを、提供原文の sales-assignments.tsx、sales-playbooks-view.tsx、settings-index.tsx と照合し、一致しました。
- J26 / 問題なし: 「daily batch」はパネルの注記の語で、文脈から意味が分かります。その他の用語もCRM利用者の水準に合っています。
- J27 / 問題なし: 一語句内の二重表現はありません。文単位の重複はJ16とP09で扱います。
- J28 / 問題あり: 「**No tasks awaiting acceptance.** concerns ...」は、ピリオドの後に小文字が続き、文が壊れて見えます。J28のfindingを参照。
- P01 / 問題なし: タイトル、4見出し、本文は、担当の割当と引受の区別で一貫しています。サムネイルの短縮見出しも趣旨は同じです。
- P02 / 問題なし: 初期表示3件、取得上限200件、自分の分だけのボタン、再読込エラー、期限超過の付け替えが既定オフであること（migration 259）を、提供原文の写しで照合しました。非公開のためWebでの再取得はしていません。関連記事URLとデモ一覧URLは今回開き、内容を確認しました。
- P03 / 問題なし: 仮置き文言はありません。「Show N more」のNは件数を示すUIラベルの表記です。本文の事実主張に未確認のものは残っていません。
- P04 / 問題なし: 第三者の文章の引用や転載はなく、引いているのは自社UIの文言です。写真はRecraft APIで生成した説明用イメージと記録されており、実在のスタッフや顧客とは表示していません。
- P05 / 問題あり: 本文の根拠は自社実装で足りていますが、front matterの sources に設定ラベルの根拠ファイルがありません。P05のfindingを参照。
- P06 / 問題なし: カバー原画、EN見出し画像、本文プレビュー、800×420の切り抜き、デモ画面、比較画像2点を開いて確認しました。棚の書類を扱う人物に目立つ不自然さはなく、顔と文字の欠けもありません。操作画面と偽る表示もありません。altは共通部品で空にすると資料に記載がありますが、HTMLは未確認で、実装確認は別工程です。
- P07 / 問題なし: 本人の体験や見解として追加された主張はありません。運用上の助言は製品仕様に基づく組織の説明の範囲です。
- P08 / 問題なし: 架空の顧客、成果、統計、体験談はありません。冒頭は一般的な状況の提示で、実話とは称していません。
- P09 / 問題あり: 末尾の owners and admins の一文が第1節の説明の繰り返しです。P09のfindingを参照。
- P10 / 問題なし: 著者は「Revenue CRM Customer Support」の組織名義で、プレビューの表示も一致します。本人監修や人間レビュー済みの表示はありません。本人による確認はしていないため、本人確認済みとは扱いません。

