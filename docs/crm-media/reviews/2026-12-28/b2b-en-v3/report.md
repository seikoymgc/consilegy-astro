# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261217/src/content/crm-media/en/records-disappear-when-the-view-is-narrowed.md
原稿SHA256: `e7de427dd66417049bebbca4ebf7d8184cd34c147015630e99e17bac3201cf60`
実行日時: 2026-12-28T06:57:14.445000+00:00

AI審査完了: True
AI審査上の未解決事項なし: True

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証工程の判定はOKです。未解決のCritical・Majorはありません。

- **実装との照合**: バナー文言、「Show all」の動作、エラー文、上部の選択欄と見出し、切り替え権限、所有者（未設定なら作成者）のチームで絞る仕組みは、添付の一次実装原文（CRM b89f0ee、2026-12-28に差分なしと記録）と一致しました。
- **確認方法の区別**: 非公開GitHubは、今回 environments.ts のURLを開いて404でした。コードはWebで再取得しておらず、添付された原文の写しで照合しています。引用ファイルより後のマイグレーションによる上書きの有無は、提出範囲では独自に確かめていません。
- **Web確認**: デモリンクは今回開けました。共有デモであることは、公開済みの自社記事の記述で確認しました。デモ一覧ページ自体にはその記載がありません。
- **画像**: 表紙、サムネイル、実ビルドのプレビュー、比較画像2点を開いて確認しました。
- **残るMinor 1件**: 冒頭の「access to all records」は、実装上の条件（商談の閲覧範囲）より広い言い方です。本文の後半で正確な条件を示しており、読者の操作を誤らせないため、公開を妨げないと判断しました。
- **対象外**: 公開後の本番反映確認は別工程で、未実施です。本人の監修も受けていません。表示は組織名義です。

Claude session: `81caebe3-8bdc-4e5c-8045-3e3a94919c6b`

### facts-1: Minor / F09

> In Revenue CRM, people with access to all records can narrow their view to one environment within the workspace.

理由: 実装で切り替えできるのは、オーナー・管理者と、商談の閲覧が許可され閲覧範囲が全件のロールです。コンタクトや会社の閲覧範囲は判定に使われません。「all records」は、すべての記録種別への権限が条件のように読めます。本文後半では正確な条件を示しているため、改善任意です。

修正案: In Revenue CRM, owners, administrators and roles that can view all deals can narrow their view to one environment within the workspace.

確認根拠: src/lib/environments.ts の31〜35行 canSwitchEnvironment と、67〜78行（object_type='deal' のみ参照）。添付の原文の写し（CRM b89f0ee、2026-12-28に差分なしと記録）で照合しました。今回のGitHub URL（a258e1c9）は404です。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 該当なし: 本文に統計・割合・金額・件数の主張はありません。番号付き手順と「one environment」「one record」は操作上の表現です。
- F02 / 問題なし: 製品仕様は一次実装の原文で照合しました（banner、switcher、environments.ts、API route、284/260のSQL、layout、topbar）。取得元URL・コミット・SHA・取得日時の記録があります。今回のWeb再取得ではなく写しでの照合です（GitHubは404）。
- F03 / 問題なし: Revenue CRM、Show all、All、Show records from (only affects your view)、Could not switch. Please try again は、コード内の英語文字列と一致します。
- F04 / 問題なし: 公開日2026-12-28はプレビューの「Published December 28, 2026」と一致します。本文に時系列の矛盾はありません。
- F05 / 問題なし: 根拠資料では、2026-12-28に最新main a258e1c9へ更新し、引用ファイルがb89f0eeから差分なしと記録されています。Webでの再取得はしていません。後続の別ファイルによる上書きは、提出範囲外で独自に確認していません。
- F06 / 問題なし: 「Showing only "[environment name]" records」はバナー英文の第1文と一致し、環境名は角括弧で可変と分かります。続く文は省略されていますが意味は変わりません。エラー文とメニュー見出しも一致します。
- F07 / 問題なし: 記事内の唯一のリンク https://crm.consilegy.com/demos?edition=demo&lang=en を今回開き、デモ一覧（メール入力で開始、5業種）を確認しました。「overall screens in the demo」の説明に合っています。
- F08 / 該当なし: 業界順位や導入実績の主張はありません。
- F09 / 問題あり: 対応するfindingはF09（Minor）です。冒頭の切り替え条件の言い方が実装より広めです。所有者・作成者のチームによる絞り込み、バナー表示条件、権限、選択の保存（organization_members.environment_id）は実装と一致します。
- F10 / 問題なし: 架空の事例・人物・調査・実績はありません。第3段落の「You might review…」は仮定の場面と分かる書き方です。
- F11 / 問題なし: 仕様の記述と、「might」「may」で示した推測や可能性（他の検索条件、重複の恐れ）が区別されています。
- F12 / 問題なし: 他の原因の可能性は「may」で留保されています。「shared demo」は公開済みの自社記事（今回取得）で確認しました。環境なしのデモでバナーが出ないことは、コードの条件と一致します。
- P01 / 問題なし: タイトル、見出し、本文はいずれも「削除と判断する前に表示範囲を確認する」で一貫しています。サムネイルの「Other records seem to be missing」とも矛盾しません。
- P02 / 問題なし: 日付、固有名詞、UI文字列、デモURLを照合しました。本文に数値の主張はありません。公開後の本番確認は別工程です。
- P03 / 問題なし: 仮置きの文章はありません。[environment name]は可変の環境名を示す意図的な表記です。
- P04 / 問題なし: 引用は自社製品のUI文言のみです。写真は資料上、自社でAPI生成したRecraft画像で、外部からの転載は確認されません。
- P05 / 問題なし: 製品の操作解説で、外部の統計や文献は引用していません。根拠ファイルはfrontmatterのsourcesに記録され、プレビューの著者欄には画面と製品動作に基づく旨があります。
- P06 / 問題なし: 表紙（ガラス間仕切り越しの2人）、サムネイル、実ビルドのプレビュー、比較画像2点をReadで確認しました。目立つ不自然な描写や文字・顔の欠けはありません。写真は業務イメージで、製品画面や実顧客とは示していません。alt空は装飾画像として整合します。操作画面の画像はなく、操作は実装原文で照合しました。
- P07 / 問題なし: 本人の見解として提示する一人称の主張はありません。助言は組織名義の操作案内です。
- P08 / 問題なし: 事実・体験・実績の創作は見当たりません。デモの画面を撮影したという主張もありません。
- P09 / 問題なし: 末尾の節は手順を短くまとめ、「名称と種類を管理者に伝える」という次の行動を加えています。「レコードは移動・再割当されない」の反復は、切り替え手段ごとの補足で、支障はありません。既刊索引に環境範囲を扱う記事はありません。
- P10 / 問題なし: 著者は「Revenue CRM Customer Support」の組織名義で、山口氏の執筆・体験や本人監修済みとは表示していません。本人の確認は未実施であり、確認済みとは扱いません。

Claude明示判定: OK

## 編集レビュー

総合判定はOKです。CriticalとMajorはなく、Minorが6件あります。

**照合できたこと**
- 次の内容は、添付の一次実装原文（CRM b89f0ee、取得2026-12-16）と一致しました。
  - バナーと選択欄の文言、表示条件
  - Show allの動作とエラー文
  - 切り替えの権限
  - 所有者（未設定なら作成者）のチームで絞り込む仕組み
  - 選択がサインインをまたいで保存されること
- 原文の出所・取得手段・日時は記録されています。ただし非公開リポジトリのため、Webで再取得はしていません。12/28時点のmain（a258e1c）で差分がないことは、提出資料の記録に依拠しています。
- デモのリンクは今回実際に開き、メールアドレスで入る一覧ページであることを確認しました。認証後の画面と、デモに環境が設定されているかは確認していません。本文は条件付きの書き方なので、この点を断定していません。
- 画像5点を開いて確認しました。表紙、サムネイル、プレビューは今回の版のタイトル・日付・署名と合っています。
- 公開後の本番反映確認は別工程で、今回は実施していません。

**Minorを残しても公開を妨げないと判断した理由**
- 中心となる操作（バナーを確認し、Allに戻し、一覧を見直す）は実装どおりです。
- 誤解しやすい「バナーがない」場合は、直後の段落で選択欄を確認するよう補っています。
- 6件はいずれも配置、重複、補足の改善です。誤った操作やデータの損失を直接招く記述ではありません。
- 作り直す前の確認としては、他の原因がありうることと、管理者へ相談することが本文にあります。

Claude session: `fa06931e-24c2-448f-8345-0a4e368dc226`

### editorial-1: Minor / S04

> Returning to All also does not prove that every record must appear.

理由: Allに戻せた人向けの切り分けが、「If All is unavailable」の見出しの下にある。Allに戻しても見つからない読者が探しにくい。

修正案: この段落を最終章の「If it is still missing」の前後へ移す。または独立した小見出し（例: If the record is still missing under All）を付ける。

確認根拠: 本文の見出し構成と、preview-b2b-en-v3.jpgで確認。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / S05

> The banner does not appear in a workspace without environments, or for a person who cannot switch to All.

理由: 後の「it is also hidden from people who cannot switch scopes」とほぼ同じ説明の繰り返しになっている。

修正案: 後段は「A missing banner alone does not prove that the scope is cleared (see above).」のように短くし、選択欄の確認と管理者への依頼は残す。

確認根拠: 本文内の比較。表示条件は environment-scope-banner.tsx 20行と一致。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / R05

> If the banner or selector is unavailable, tell an administrator which record you need and what your screen currently shows, rather than borrowing another person’s account.

理由: 切り替え権限がある人がAllを表示している場合も、バナーは出ない。この一文だけを読むと、正常な状態で管理者に連絡すると受け取れる。直後の段落で補われるため、Minorとした。

修正案: 「If you cannot switch to All, tell an administrator which record you need and what your screen currently shows, rather than borrowing another person’s account.」とする。

確認根拠: environment-scope-banner.tsx 20行（currentIdがなければ非表示）。添付の原文の写しで確認。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / S08

> people with access to all records can narrow their view to one environment within the workspace

理由: 実装上の切り替え条件は、オーナー、管理者、または商談の閲覧が許可され閲覧範囲が全件のロール。コンタクトや会社を含むすべての記録への権限で判定してはいない。後の章には正しい条件がある。

修正案: 「owners, administrators and roles that can view all deals can narrow their view to one environment within the workspace」とする。

確認根拠: src/lib/environments.ts 31〜35行、67〜78行。添付の原文の写しで確認。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / C08

> For contacts, companies and deals, the filter uses the team of the record’s owner, or its creator when no owner is set.

理由: 活動とタスクの閲覧にも同じ環境の絞り込みがかかる。3種類だけの説明では、活動やタスクが見つからない読者が、表示範囲を原因の候補から外すおそれがある。

修正案: この文の後に「Activities and tasks are filtered too: activities by their creator, tasks by their assignee or, if none, their creator.」を加える。

確認根拠: supabase/migrations/260_rls_view_fast_path.sql 84〜100行と、284_org_environments.sql 123〜144行、191行。添付の原文の写しで確認。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / R10

> If it is still missing, give an administrator the record’s name and type.

理由: 主題は削除との切り分けで、本文もゴミ箱の状態が影響しうると述べている。しかし、作り直す前の行動にゴミ箱の確認がない。

修正案: コンタクト・会社・商談については、管理者へ伝える前か、伝える際にゴミ箱も確認するよう一文を加える。画面の場所や操作は、実装を確認した範囲だけを書く。

確認根拠: 提出資料の既刊索引 afraid-to-delete-so-nobody-cleans-the-list（削除はゴミ箱への移動で、「復元」で戻せる）。当該記事の本文と実装は今回確認していない。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名「削除と見なす前に表示範囲を確認」と、冒頭・手順・結びが一致している。サムネイルの「Other records seem to be missing」とも矛盾しない。
- S02 / 問題なし: 第1段落で答え（先に表示範囲を確認する）と、状況（他の人の記録が消えたように見える）を示している。
- S03 / 問題なし: 定義、バナーの見分け方、戻し方、権限がない場合の順で、必要な情報を先に出している。
- S04 / 問題あり: Allに戻しても見つからない場合の段落が、「Allが使えない場合」の見出しの下にある。Minorの指摘（S04）を参照。
- S05 / 問題あり: バナーが出ない条件の説明が2つの章で重複している。Minorの指摘（S05）を参照。
- S06 / 問題なし: 手順と権限の章に必要な情報量があり、章の長さは内容に応じて違う。
- S07 / 問題なし: 説明、番号付き手順、権限と例外、行動のまとめで、章の構造は同一ではない。
- S08 / 問題あり: 冒頭の「access to all records」は、実装上の条件（商談の閲覧範囲で判定）より広い表現。Minorの指摘（S08）を参照。他の主張は原文と照合して一致した。
- S09 / 問題なし: 記録が見えない原因を表示範囲に限定していない。検索、他のフィルタ、ゴミ箱、権限もありうると明記している。
- S10 / 問題なし: 一般論の前置きはなく、冒頭から状況と対処に入っている。
- S11 / 問題なし: デモの注意を含め、すべて表示範囲の確認に関係している。
- S12 / 問題なし: 結びは手順の要約に加えて、管理者へ記録名と種類を伝えること、作り直す前に切り分けることを示している。
- C01 / 問題なし: 数量の曖昧語の多用はない。「may」は、条件によって変わる挙動に限って使われている。
- C02 / 問題なし: 自チームの作業後に他部署の商談を探す例と、実際の画面の文言がある。数字の創作はない。
- C03 / 問題なし: 所有者と作成者による判定、権限との違い、再入力による重複のリスクという実務上の示唆がある。
- C04 / 問題なし: 実装の分析に基づき、バナーがないことは範囲解除の証拠にならない、という判断を示している。体験の創作はない。
- C05 / 問題なし: 絞り込みの基準、バナーと切り替えの権限条件は、製品固有の判断材料になる。
- C06 / 問題なし: 第3段落の例は「You might」と仮定で示され、主張の理解に役立つ。
- C07 / 問題なし: 例を実話として紹介していない。
- C08 / 問題あり: 権限、他のフィルタ、デモの制約は示されている。一方、活動とタスクも絞り込まれる点がない。Minorの指摘（C08）を参照。
- C09 / 問題なし: CRMの日常利用者に合う深さで、DBの用語は出していない。日本市場固有の説明が必要な主題ではなく、英語版UIの文言と一致している。
- C10 / 問題なし: 記録が存在しても表示外になる理由を、環境と所有者のチームの関係で説明している（284の in_current_environment、has_object_scope）。
- C11 / 問題なし: 番号付き手順、失敗時の対応、権限がない場合の依頼先がある。
- R01 / 問題なし: 他の人の記録が見つからないCRM利用者が対象と分かる。プレビューには4つのB2Bカテゴリが表示されている。
- R02 / 問題なし: 消えたのか、見えていないだけかという疑問に、確認方法を示して答えている。
- R03 / 問題なし: 最初の一文で、削除と思う前に確認すべきことが伝わる。
- R04 / 問題なし: 全体は短い。バナー条件の重複はS05で扱い、離脱を招くほどではない。
- R05 / 問題あり: 「バナーまたは選択欄がない場合は管理者へ」が、All表示中の正常な状態にも当てはまって読める。Minorの指摘（R05）を参照。
- R06 / 問題なし: environmentは第2段落で定義され、view scopeも文脈から分かる。
- R07 / 問題なし: 他部署の商談の例と、ワークスペースの移動や担当変更との対比が理解を助ける。
- R08 / 問題なし: 見出しを追うと、バナーで判別、Show allで確認、使えなければ管理者、再入力前に確認、という要点が分かる。
- R09 / 問題なし: 見出しと番号付き手順、太字のUI文言で主要な情報を探せる。段落の配置の改善はS04に記載。
- R10 / 問題あり: 次の行動は明確だが、作り直す前のゴミ箱確認が行動手順に入っていない。Minorの指摘（R10）を参照。
- R11 / 問題なし: デモへのリンクは今回開けた。共有デモでは閲覧のみという注意と、環境がなければバナーが出ないという条件が添えられている。

Claude明示判定: OK

## 校正・推敲

総合判定はOKです。Critical・Majorと要確認はなく、指摘はMinorのみです。

**照合した内容**
- バナーとボタンの文言、切替の条件、選択の保持、担当者（未設定なら作成者）のチームによる絞り込みは、提出されたCRMの一次原文の写しと一致しました。写しはコミットb89f0ee、取得は2026-12-16で、a258e1c9まで差分なしとの記録があり、2026-12-28付です。
- 非公開GitHubは今回Webで再取得していません。上記は原文の写しでの照合です。
- デモのリンクは今回開き、メールアドレスを入れて入る入口ページであることを確認しました。取得できた本文は日本語で、lang=enの英語表示とデモ内の画面は確認していません。記事はどちらも断定していません。
- 画像5点を開いて確認しました。
- 公開後の本番反映確認は別工程で、今回は実施していません。

**Minorを残しても公開を妨げないと判断した理由**
冒頭の「全記録へのアクセス権」という簡略化は、後の節で正確な条件が示されています。タスク・活動に触れていない点や管理者への依頼の曖昧さは、誤削除や権限外の操作にはつながりません。残りは重複、言い回し、サムネイルの見出しの改善です。

Claude session: `38afd668-53ed-4948-a44c-52a40c75ca33`

### copy-1: Minor / P01

> In Revenue CRM, people with access to all records can narrow their view to one environment within the workspace.

理由: 実装の切替条件は、オーナー、管理者、または商談の閲覧が許可され閲覧範囲が全件のロール。コンタクトや会社の権限は判定に使わないため、「all records へのアクセス権がある人」は正確ではない。正確な条件は後の節にある。

修正案: 「In Revenue CRM, people who can switch views can narrow them to one environment within the workspace.」とし、条件は後の節に任せる。

確認根拠: src/lib/environments.ts 31〜35行の原文の写し（https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/src/lib/environments.ts）。今回Webでの再取得はしていない。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / P01

> For contacts, companies and deals, the filter uses the team of the record’s owner, or its creator when no owner is set.

理由: 環境の絞り込みは活動とタスクにも効く（活動は作成者、タスクは担当者、なければ作成者を基準）。本文は3種類だけを挙げるため、タスクや活動は影響を受けないと読まれる可能性がある。

修正案: 直後に「Activities and tasks are filtered too: activities by their creator, and tasks by their assignee, or creator if unassigned.」を加える。

確認根拠: 260_rls_view_fast_path.sql 84〜100行のポリシーと、284_org_environments.sql 123〜192行の原文の写し（https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/supabase/migrations/284_org_environments.sql）。今回Webでの再取得はしていない。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J14

> If you cannot, ask an administrator to check.

理由: 何を確認してもらうのかが分からない。直前の文からは、管理者が読者の画面の選択状態を確認できるようにも読める。提出原文にある環境の書き込み経路は本人分だけで、他人の選択状態を管理者が確認する画面は示されていない。

修正案: 「If you cannot, ask an administrator to look for the record from their own All view and to check your access.」のように、管理者が行える確認を明記する。

確認根拠: 284_org_environments.sql 93〜117行のset_my_environmentは、auth.uid()本人の行だけを更新する（原文の写し）。管理者向けの確認画面の有無は、提出資料では未確認。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J16

> Other causes may remain even with All selected.

理由: 同じ段落の冒頭「Returning to All also does not prove that every record must appear.」と同じ趣旨の繰り返し。

修正案: この文を削除する。

確認根拠: 原稿の「If All is unavailable, ask an administrator about access」節の第3段落を照合。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J08

> Returning to All also does not prove that every record must appear. A search, another filter, trash state or viewing permissions may still affect what you find.

理由: 「prove … must appear」と「trash state」は、英語としてやや硬く不自然。

修正案: 「Returning to All does not guarantee that every record will appear. A search, another filter, your viewing permissions, or the record being in the trash may still affect what you find.」

確認根拠: 原稿本文と、プレビュー画像preview-b2b-en-v3.jpgの該当段落を確認。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J23

> For other roles, switching is available when deal viewing is allowed and its view scope is all records.

理由: 記事の大部分では「view scope」を画面で選ぶ環境の範囲の意味で使うが、ここでは権限設定の閲覧範囲を指す。読者が、画面をAllにすれば条件を満たすと混同する可能性がある。

修正案: 「…when the role can view deals and its permission setting for deals covers all records.」のように、権限の設定であることを明示する。

確認根拠: src/lib/environments.ts 31〜35行の原文の写し。提出された関連既刊原文でも、権限側の項目はSettings > Permissionsのview scopeとされている。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / P06

> When another person’s records seem to have disappeared

理由: 本文は「他の人の記録」が見えない場面だが、サムネイル（記事冒頭とOGにも使用）の見出しは「Other records seem to be missing」。何に対する「Other」かが単独では分からず、日本語版の「他の人の記録」ともずれる。

修正案: 英語サムネイルの見出しを「A colleague’s records seem to be missing」などにする。2行に収まることは再生成して確認する。

確認根拠: thumb/en/records-disappear-when-the-view-is-narrowed-2026a.webpとthumb-comparison.jpgをReadで確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 英語記事のため、「ではないでしょうか」等の日本語固有の表現は対象外。
- J02 / 問題なし: 末尾はデモ案内と閲覧のみの注意で、定型の締め文句はない。
- J03 / 問題なし: 冒頭は記録が消えたように見える状況と対処から始まり、時代背景の前置きはない。
- J04 / 問題なし: Also等の接続語の連続使用はない。
- J05 / 問題なし: important等の強調の反復はない。
- J06 / 問題なし: 過剰な丁寧さや共感表現はない。
- J07 / 問題なし: 根拠のない誇張表現はない。
- J08 / 問題あり: 権限の節の「does not prove that every record must appear」と「trash state」がやや不自然。J08のMinor指摘を参照。
- J09 / 問題なし: 手順は命令形、説明は平叙文で、目立つ型の反復はない。重複はJ16で扱う。
- J10 / 該当なし: 日本語の語尾の連続に関する項目で、英語記事は対象外。
- J11 / 問題なし: 各文は英語として読める長さ。
- J12 / 問題なし: 一文に過度な主張を詰め込んだ箇所はない。
- J13 / 問題なし: 主語と動詞の対応に文法上の誤りはない。
- J14 / 問題あり: 「ask an administrator to check」の確認対象が不明確。J14のMinor指摘を参照。
- J15 / 問題なし: 目立つ冗長表現はない。内容の重複はJ16で扱う。
- J16 / 問題あり: 権限の節の最初と最後の文が同じ趣旨。J16のMinor指摘を参照。
- J17 / 該当なし: 日本語の体言止め・疑問形の項目。英語本文に不自然な断片文や疑問文の多用もない。
- J18 / 問題なし: 原稿とプレビューで、一文ごとの機械的な改行はない。
- J19 / 問題なし: 定義、バナー、手順、権限、次の行動で段落と見出しが分かれている。
- J20 / 問題なし: 箇条書きは3段階の操作手順だけ。
- J21 / 問題なし: 綴りの誤りや誤字は見当たらない。
- J22 / 該当なし: 敬体・常体の統一は日本語固有の項目。
- J23 / 問題あり: 「view scope」が画面の絞り込みと権限設定の両方に使われている。J23のMinor指摘を参照。
- J24 / 問題なし: 本文の数値は手順番号だけで、単位・記号の不統一はない。
- J25 / 問題なし: Revenue CRM、All、Show allの表記は、実装原文のUI文言と一致する。
- J26 / 問題なし: environmentとworkspaceは本文第2段落で説明されている。
- J27 / 問題なし: 語句レベルの二重表現はない。文の意味の重複はJ16に記録した。
- J28 / 問題なし: プレビューで引用符とアポストロフィは一貫して表示され、句読点の不統一はない。
- P01 / 問題あり: タイトルと本文の主旨は一致する。冒頭の対象者の条件と、対象となる記録の範囲にMinorが2件ある（P01の指摘）。
- P02 / 問題なし: 公開日2026-12-28はプレビューと一致する。UI文言と切替条件は原文の写しで照合した。本文の唯一のリンクは今回開き、デモ入口であることを確認した。英語表示の描画は未検証だが、本文はそれを主張していない。
- P03 / 問題なし: 仮置き文はない。[environment name]は環境名が入る位置を示す意図的な表記。
- P04 / 問題なし: 第三者の文章の引用・転載はなく、引用は自社製品のUI文言。表紙は提出資料上、Recraftで生成した業務イメージ。
- P05 / 問題なし: 自社製品の操作説明で、外部の統計や制度の主張はない。根拠の実装ファイルはfrontmatterのsourcesに記録されている。
- P06 / 問題あり: 表紙、サムネイル、プレビュー、比較画像を開いた。人物と背景に公開を妨げる破綻はなく、製品画面や実在の社員と称していない。サムネイルの見出し「Other records」は本文の趣旨とずれる（P06のMinor指摘）。
- P07 / 問題なし: 本人の意見や方針として示した主張はなく、説明は実装原文の範囲に沿う。
- P08 / 問題なし: 「You might review…」は仮定の例と分かる書き方で、体験や実績の創作はない。
- P09 / 問題あり: 権限の節内の重複はJ16の指摘を参照。末尾の節は連絡手順を加えており、全体の重複は軽微。
- P10 / 問題なし: 著者表示は組織名義のRevenue CRM Customer Supportで、個人の執筆や監修、体験とは表示していない。本人の確認済みとは扱わない。

