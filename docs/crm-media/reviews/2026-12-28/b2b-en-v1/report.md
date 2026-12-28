# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261217/src/content/crm-media/en/records-disappear-when-the-view-is-narrowed.md
原稿SHA256: `7445dbfbf51a079f939e5ae80b6f1b45b557e10b10e9f0a365b84d6f4d3ec960`
実行日時: 2026-12-28T06:52:27.798810+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証の結果はOKです。未解決のCritical・Majorはなく、指摘はMinor 1件（F09）だけです。

**照合方法の区別**
- CRMの仕様と画面文言は、提出された一次実装原文の写しで照合しました。写しには取得元URL、2026-12-16の取得記録とSHA256があり、2026-12-28に最新main a258e1c9で対象ファイルに差分がないことを確認した記録があります。
- 今回GitHubをWebFetchで開くと404で、Webからの再取得はできていません。取得し直したのはバナーの1ファイルのURLだけで、他のファイルは試していません。
- 記事中の唯一のリンク（デモ）は今回実際に開き、メールアドレスで入るデモ入口ページであることを確認しました。デモ内の認証後の画面は確認していません。

**Minorを残してもOKとする理由**
該当の一文は「Show all」で「All」に戻した直後の文脈で読まれるため、通常の操作では誤りになりません。例外は権限変更などの稀な場合です。その場合も、バナーや選択欄がないときは管理者に相談するという本文の案内で対応できます。

公開後の本番反映確認は別工程で、今回は実施していません。

Claude session: `f52aefcd-67b6-4e27-8ebb-9c00a1d7c721`

### facts-1: Minor / F09

> A disappearing banner establishes that this particular scope selection was cleared, not that every possible cause has been resolved.

理由: バナーは選択の解除以外でも表示されない。banner.tsxは !context.canSwitch でも非表示になり、environments.tsは読み込みエラー時に空の状態を返す。一方、DBのcurrent_environment_id()は権限に関係なく、保存されたenvironment_idで絞り込む。そのため、絞り込み中に権限が変わった場合などは、バナーが消えても絞り込みが残りうる。「Show all」を押して再読み込みした直後という文脈では問題ないが、一般論として読むと言い過ぎになる。

修正案: 対象を「Show all」操作後に限定する。例："If the banner disappears after you choose Show all and the page reloads, that scope selection has been cleared. It does not mean every other possible cause has been resolved."

確認根拠: 提出原文の写し（main b89f0ee、2026-12-28にa258e1c9との差分なしと記録）：src/components/environment-scope-banner.tsx 20行、src/lib/environments.ts 55・65・97–98行、supabase/migrations/284_org_environments.sql 44–59行・93–117行。https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/src/components/environment-scope-banner.tsx （非公開のためWebでの再取得はしていない）

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 該当なし: 本文に統計・割合・金額・件数の主張はない。手順番号とCTAの「30-minute」は、検証が必要な統計や料金ではない。
- F02 / 問題なし: 仕様の主張は、banner、switcher、environments.ts、API route、migration 284/260、layout、topbarの一次実装原文（写し）で照合した。WebFetchでのGitHub再取得は404で、実施できていない。
- F03 / 問題なし: Revenue CRM、Owners/administrators、著者のRevenue CRM Customer Supportは、実装のrole判定と提出資料の表記に一致する。人名はない。
- F04 / 問題なし: 公開日2026-12-28はプレビューの表示と一致する。本文に年号や時系列の主張はない。
- F05 / 問題なし: 2026-12-28の記録で、最新main a258e1c9と根拠ファイルの差分が空と確認されている。取得原文の写しで照合した。今回Webから再取得した確認ではない。
- F06 / 問題なし: 「Showing only "…" records」（バナー文の第1文）、「Show all」「Could not switch. Please try again」「All」「Show records from (only affects your view)」は、banner.tsxとswitcher.tsxの英語文字列に一致する。
- F07 / 問題なし: 末尾のデモリンク（crm.consilegy.com/demos?edition=demo&lang=en）を今回WebFetchで開き、デモ入口ページであることを確認した。説明文の「demo」に合う。
- F08 / 該当なし: 業界順位、導入数などの主張はない。
- F09 / 問題あり: 次の点は原文と一致した。所有者（未設定なら作成者）のチームによる絞り込み、選択の保持、切り替え権限（owner/admin、または商談の閲覧が可で範囲がall）、バナーの表示条件、再読み込み、エラー表示。冒頭の「access to all records」は後段で条件が正確に示されている。ただし、バナーが消えれば選択が解除されたとする一文は一般化しすぎで、F09のMinor findingに記載した。
- F10 / 問題なし: 「You might review…」は仮定の例として書かれている。架空の顧客、人物、調査、実績はない。
- F11 / 問題なし: 製品の挙動は断定で、可能性は「might」「may」「can」で区別されている。重複リスクや行動の勧めは助言として読める。
- F12 / 問題なし: 製品仕様の断定は実装原文で裏付けられる。他の原因（検索、フィルター、ゴミ箱、権限）は「may」で限定されている。バナー文の一般化はF09で扱う。
- P01 / 問題なし: タイトル、4つの見出し、本文は「削除と判断する前に表示範囲を確認する」で一貫している。サムネイルの「Other records seem to be missing」とも矛盾しない。
- P02 / 問題なし: 固有名詞とUI文言は一次原文の写しで照合し、本文のURLは今回開いて確認した。日付はプレビューと一致する。公開後の本番確認は別工程で未実施。
- P03 / 問題なし: 原稿とプレビューに仮置きや未記入はない。「[environment name]」は可変名を示す意図的な表記。
- P04 / 問題なし: 引用は自社製品のUI文言だけで、外部著作物の転載はない。表紙はRecraftで生成した業務イメージと提出資料に記録されている。
- P05 / 問題なし: 自社製品の挙動を説明する記事で、外部の統計や引用はない。根拠ファイルはfrontmatterのsourcesに記録されている。
- P06 / 問題なし: 提供画像5点をReadで開いた。表紙はガラス仕切り越しの女性2人の業務イメージで、目立つ破綻はない。サムネイルは文字と顔が切れていない。プレビューのタイトル、日付、署名、本文、画像は今回の版と一致する。画面の証拠写真としては使われていない。altが空でaria-hiddenであることは実装抜粋で確認した。
- P07 / 問題なし: 本人の見解や意図として提示した主張はない。組織名義の実務説明にとどまる。本人監修を受けた旨の表示もない。
- P08 / 問題なし: 体験談や実績の記述はない。認証後の画面を撮影、確認したという主張もない。
- P09 / 問題なし: 末尾の節は冒頭の繰り返しではなく、1件で確認して管理者に伝えるという行動手順になっている。権限の説明の重複も目立たない。
- P10 / 問題なし: 著者はOrganizationのRevenue CRM Customer Supportで、プレビューの表示と一致する。本人の執筆や体験として扱っておらず、本人確認済みとも表示していない。

Claude明示判定: OK

## 編集レビュー

編集レビューの総合判定はOKです。Critical/Major・要確認はなく、Minorが5件あります。

**公開を妨げないと判断した理由**
- 冒頭で答えを示し、手順、権限の条件、「Allに戻しても解決とは限らない」という限界まで一貫しています。
- どのMinorも、本文どおりに操作して誤操作や記録の消失につながるものではありません。見つからない場合は管理者に渡す安全な経路があります。
- 改善するなら、Trashの確認場所の追記（R10）と、「view scope」の2つの意味の区別（R06）を優先してください。

**確認の範囲**
- **実装との照合:** 提出された一次原文の写し（CRM b89f0ee、2026-12-16取得）で行いました。取得元・SHA・日時の記録があり、12/28のa258e1c9で該当ファイルに差分なしとの記録も付いています。非公開リポジトリのため、私はWebで再取得していません。
- **今回Webで開いたもの:** 本文のデモリンク（メールと業種の選択で入れるという説明を確認）と、提案に使う既刊のTrash記事です。デモの認証後の画面は見ていません。
- **画像:** 提供された5点をすべて開きました。表紙とサムネイルに不自然な描写はなく、プレビューのタイトル・日付・署名・本文は原稿と一致しています。
- **対象外:** 公開後の本番反映確認は別工程です。人間による監修は確認していません。著者表示は組織名義のままです。

Claude session: `c8b5ab5f-5026-4997-9da8-202f945c6be7`

### editorial-1: Minor / R10

> Separate a visibility problem from a missing record before creating a replacement.

理由: 読者の関心は「削除されたのか」だが、切り分け方がない。前章の「trash state」も、どこで確かめるかを書いていない。管理者へ渡す経路があるため、公開は妨げない。

修正案: この文の前に次を追加: "For a contact, company or deal, you can also check Settings → Operations → Trash, which has a separate tab for each." 既刊のTrash記事（/en/crm/media/b2b/afraid-to-delete-so-nobody-cleans-the-list/）へのリンクも検討する。追記する場合は、閲覧できる役割の条件を実装で確認する。

確認根拠: 2026-12-28にWebFetchで https://consilegy.com/en/crm/media/b2b/afraid-to-delete-so-nobody-cleans-the-list/ を開き、Settings → Operations → Trashと3つのタブ、Restoreの記載を確認。これは既刊記事の記述で、今回は実装原文との照合をしていない。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / R06

> For other roles, switching is available when deal viewing is allowed and its view scope is all records.

理由: タイトルと冒頭の「view scope」は上部バーの表示切り替えを指すが、ここでは権限設定の閲覧範囲を指す。権限画面を見に行くべきだと読める可能性がある。

修正案: "For other roles, switching is available when the role can view deals and its deal permission (set under Permissions) covers all records."

確認根拠: environments.tsのcanSwitchEnvironment（31-35行）はrole_permissionsのdealのview_scopeを判定。画面側の見出しはenvironment-switcher.tsx 79行の「Show records from」（いずれも提出原文）。権限画面の名称は提出された既刊英語記事の「view scope under Permissions」で確認。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / C08

> For contacts, companies and deals, the filter uses the team of the record’s owner, or its creator when no owner is set.

理由: 環境の絞り込みは活動とタスクにもかかるが、本文からは3種類だけと読める可能性がある。冒頭の「people with access to all records」も、実装の条件（オーナー・管理者、または商談の閲覧範囲が全件）より簡略。後の章に正しい条件があるため、誤操作にはつながりにくい。

修正案: 直後に "Activities and tasks are narrowed too." を追加する。冒頭は "people with sufficient viewing access can narrow their view…" とし、詳しい条件は権限の章に任せる。

確認根拠: 提出原文のmigration 260（84-100行）でactivities_selectとtasks_selectもhas_object_scopeを使い、migration 284（191行）がviewに環境条件を課す。environments.ts 31-35行。公開Webでの再取得はしていない。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / S12

> Start with one record you cannot find. Note the environment named in the banner, return to All, then check the relevant list again.

理由: 番号付き手順とほぼ同じ内容の繰り返し。管理者へ伝える内容も、前章の「tell an administrator which record you need and what your screen currently shows」と重なる。

修正案: 最終章は未解決時の引き継ぎに絞る。例: "If the record is still missing after you return to All, give an administrator its name and type, plus the environment the banner named before you switched. Do this before creating a replacement."

確認根拠: 本文の「Choose Show all, then check the relevant list」と「If All is unavailable…」の章との対照。外部確認は不要。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R04

> Do not assume the scope changed after an error; check the result of the next attempt.

理由: 「check the result of the next attempt」では、何を見れば成功と分かるかが伝わらない。同じ趣旨で、後の「does not prove that every record must appear」もやや不自然な英語。

修正案: "After an error, the scope has not necessarily changed. Try again and confirm that the banner is gone." 後者は "Returning to All also does not guarantee that every record will appear."

確認根拠: environment-scope-banner.tsx 20行と33-37行（提出原文）。成功時は再読み込みされ、currentIdがなくなればバナーは出ない。失敗時はエラー文が表示される。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: タイトル「削除扱いの前に表示範囲を確認」と、導入・手順・権限・再入力前の確認が一致。サムネイルの見出しとも矛盾しない（preview-b2b-en.jpgで確認）。
- S02 / 問題なし: 第1段落で、削除と決める前に表示範囲を確認するという答えと、範囲を絞れる条件を示している。
- S03 / 問題なし: バナーの見分け方、戻し方、戻せない場合の順で、必要な情報が先に来る。
- S04 / 問題なし: 見出しは識別→操作→権限がない場合→再入力前の確認の順で、つながりがある。
- S05 / 問題あり: 最終章の手順が操作の章や権限の章と重なる。S12のfindingで対応。
- S06 / 問題なし: 操作と権限の章に十分な分量があり、バナーの章は短く、長さを均等にしていない。
- S07 / 問題なし: 番号付き手順は操作の章だけで、章の構造は画一的でない。
- S08 / 問題なし: 範囲外の記録が存在しうること、バナーが消えても全原因の解決ではないことは、migration 284のRLS関数とバナーの表示条件から導ける。冒頭の権限表現の簡略化はC08で扱う。
- S09 / 問題なし: 「A disappearing banner establishes…」の段落で、範囲の解除と原因の解決を区別している。
- S10 / 問題なし: 一般論の前置きはなく、冒頭から本題に入る。
- S11 / 問題なし: デモの注意書きを含め、脱線はない。
- S12 / 問題あり: 「Check the scope before entering the record again」の前半が手順の繰り返し。findingあり（Minor）。
- C01 / 問題なし: 曖昧語の過用はない。「may still affect」は具体的な要因を列挙したうえでの留保。
- C02 / 問題なし: 画面の文言、ボタン名、役割名、他部署の商談という例がある。文言はenvironment-scope-banner.tsxとenvironment-switcher.tsxの原文と一致。
- C03 / 問題なし: 重複登録のリスク、他人のアカウントを借りない、再作成前の切り分けという実務上の示唆がある。
- C04 / 問題なし: 実装に基づく分析（バナー消失が意味する範囲、Allは権限を増やさない）がある。体験の創作はない。
- C05 / 問題なし: 担当者（いなければ作成者）のチームで絞ること、バナーが出る条件、設定がサインインをまたいで残ることは、製品固有の判断材料になる。
- C06 / 問題なし: 他部署の商談を探す例が、記録はあるのに見えない状況の理解に役立つ。
- C07 / 問題なし: 例は「You might…」の仮定形で、実話として書いていない。
- C08 / 問題あり: 主な制約は示されているが、活動・タスクも絞られる点と、冒頭の権限条件の簡略化が残る。findingあり（Minor）。
- C09 / 問題なし: 日常利用者向けで、内部実装に踏み込みすぎず、必要な操作は省いていない。
- C10 / 問題なし: 消えたように見える理由（環境の選択が保存され、担当者のチームで絞られる）を説明している。
- C11 / 問題なし: バナーの環境名を控える→Allに戻す→一覧を確認→管理者に名前と種類を伝える、という手順がある。
- R01 / 問題なし: 対象はCRMの日常利用者で、本文と4カテゴリの表示（プレビュー）から分かる。特定の国を前提にしない英語記事として成立し、翻訳由来の日本固有の前提もない。
- R02 / 問題なし: 記録が見えないときに削除と決める前の確認方法に答えている。
- R03 / 問題なし: 冒頭2文で価値が伝わる。
- R04 / 問題あり: 全体は簡潔だが、エラー後の指示と「does not prove that every record must appear」の英語が分かりにくい。findingあり（Minor）。
- R05 / 問題なし: 環境の定義、表示条件、操作、失敗時の表示、権限がない場合を説明している。Trashの場所はR10で扱う。
- R06 / 問題あり: environmentは説明されているが、「view scope」が表示の切り替えと権限設定の両方を指す。findingあり（Minor）。
- R07 / 問題なし: 他部署の商談の例と、「表示を変えるだけで担当は変わらない」という対比が理解を助ける。
- R08 / 問題なし: 4つの見出しだけで、識別・操作・権限・再入力前の確認が分かる。
- R09 / 問題なし: 状況別の見出し、番号付き手順、太字の画面文言で探しやすい（プレビューで確認）。
- R10 / 問題あり: 次の行動（管理者へ連絡）は明確だが、削除の有無を自分で確かめる場所が示されていない。findingあり（Minor）。
- R11 / 問題なし: 末尾のデモ導線は、閲覧のみにすることと、バナーが出ない場合があることを明記している。デモページは2026-12-28にWebFetchで開き、メールと業種の選択で入れることを確認。認証後の画面は未閲覧だが、本文は表示を約束していない。

Claude明示判定: 要修正

## 校正・推敲

総合判定は要修正です。未解決のMajorが1件あります。「A disappearing banner establishes that this particular scope selection was cleared」は実装と合いません。バナーは切替権限がない場合にも非表示になり、本文の第2節とも矛盾します。Minorは3件（冒頭の利用条件の不正確さ、不自然な英語、手順と説明の重複）で、単独では公開を妨げません。

確認の範囲:
- 製品挙動は、提出されたCRM一次原文の写し（commit b89f0ee、2026-12-16取得）と照合しました。12/28時点で差分なしという記録はありますが、最新mainは私自身では再取得していません。
- デモのURLは今回WebFetchで開き、メールアドレスだけで入れる案内を確認しました。デモ内の画面は操作していません。
- 表紙、サムネイル、プレビュー、比較画像の5点はReadで確認しました。
- 本番反映の確認は公開後の別工程で、未実施です。
- 日本市場向けの固有の主張はなく、製品操作の解説として支障はありません。

任意の補足: 環境の絞り込みは、活動（作成者基準）とタスク（担当者基準）にも適用されます（migration 260・284）。本文はコンタクト・会社・商談だけを挙げているため、一文加えると読者の切り分けに役立ちます。

Claude session: `0074dbce-17cb-4094-bf8b-48e7153bfe31`

### copy-1: Major / P01

> A disappearing banner establishes that this particular scope selection was cleared, not that every possible cause has been resolved.

理由: バナーが消えても、範囲の選択が解除されたとは限りません。environment-scope-banner.tsx は canSwitch が false の場合にも null を返します。一方、絞り込み側の current_environment_id() は organization_members.environment_id を直接読み、切替権限を見ません。そのため、環境を選んだ後に商談の閲覧範囲が絞られた人は、バナーがないまま絞り込みが残り得ます（提出された原文に自動解除の処理はありません）。環境情報の読み込みに失敗した場合もバナーは出ません。本文の「The banner does not appear ... for a person who cannot switch to All」とも整合しません。読者が原因から表示範囲を誤って除外し、記録を再入力する恐れがあります。

修正案: 該当文を次のように置き換える案です。「A missing banner alone does not prove that the scope is cleared: the banner is also hidden from people who cannot switch scopes. If you can switch, confirm that the top-bar selector shows All. If you cannot, ask an administrator to check. Even with All selected, other causes may remain.」

確認根拠: 提出原文の写し: src/components/environment-scope-banner.tsx 20行 `if (!context.canSwitch || !context.currentId) return null`、supabase/migrations/284_org_environments.sql 44-59行・141-143行・191-193行、src/lib/environments.ts 55・97-98行。取得元 https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/src/components/environment-scope-banner.tsx （非公開のためWebでは再取得していない）

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / P01

> In Revenue CRM, people with access to all records can narrow their view to one environment within the workspace.

理由: 実装上の切替条件は、オーナー・管理者であるか、「商談」の閲覧が許可され範囲が全件であることです。「all records へのアクセス」は全オブジェクトの権限が必要に読め、第4節の条件とも少しずれます。

修正案: 「In Revenue CRM, owners, administrators and people who can view all deals can narrow their view to one environment within the workspace.」

確認根拠: 提出原文の写し: src/lib/environments.ts 31-35行 canSwitchEnvironment。https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/src/lib/environments.ts （Web再取得なし）

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J08

> A search, another filter, trash state or viewing permissions may still affect what you find.

理由: 「trash state」は英語として不自然で、ゴミ箱に入っている状態という意味が伝わりにくいです。関連して、「check the result of the next attempt」は何を確認するのかが曖昧で、「overall Revenue CRM screens」もやや硬い表現です。

修正案: 「A search, another filter, a record having been moved to the trash, or your viewing permissions may still affect what you find.」とする。あわせて「try again and confirm that the page reloads and the banner is gone」「Explore Revenue CRM in the demo」への言い換えを検討してください。

確認根拠: 本文の第3節・第4節・末尾の英語表現の校閲。言語上の指摘のため外部URLによる確認は不要。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / P09

> Note the environment named in the banner, return to All, then check the relevant list again.

理由: 第3節の番号付き手順1〜3とほぼ同じ内容の繰り返しです。表示だけが変わるという説明も、第1節と第3節で重なります。

修正案: 最終節は「If the record is still missing after the steps above, give an administrator the record’s name and type, and the environment that was named in the banner.」のように、次の行動に絞る案です。

確認根拠: 本文内の比較（第3節の番号付き手順と最終節）。外部確認は不要。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語固有の文末表現の項目で、本文は英語です。
- J02 / 問題なし: 末尾はデモの案内と注意書きで、定型の締め句はありません。
- J03 / 問題なし: 冒頭は読者の状況と答えから始まり、時代背景などの前置きはありません。
- J04 / 問題なし: also は第3節と第4節で使われていますが、接続語の連続はありません。
- J05 / 問題なし: important などの強調語の反復はありません。
- J06 / 問題なし: 過剰な丁寧さや共感表現はありません。
- J07 / 問題なし: 誇張表現はありません。
- J08 / 問題あり: 「trash state」などに不自然さがあります。J08のMinor findingを参照してください。
- J09 / 問題なし: check で始まる指示はありますが、手順記事として支障のある文型反復ではありません。内容の重複はP09で指摘しています。
- J10 / 該当なし: 日本語の語尾連続の項目で、本文は英語です。
- J11 / 問題なし: 各文は追える長さです。第4節の権限条件の文も読み取れます。
- J12 / 問題なし: 1文に過度な主張を詰め込んだ箇所はありません。
- J13 / 問題なし: 全節で主語と動詞は対応しています。
- J14 / 問題なし: that view、this particular scope などの指示対象は文脈で分かります。「next attempt」の曖昧さはJ08のfindingで扱っています。
- J15 / 問題なし: 目立つ冗長表現はありません。
- J16 / 問題なし: 同じ文の反復はありません。節をまたぐ手順の重複はP09のfindingで扱っています。
- J17 / 問題なし: 不自然な断片文や疑問文の多用はありません。
- J18 / 問題なし: プレビューで、一文ごとの機械的な改行がないことを確認しました。
- J19 / 問題なし: 段落は話題ごとにまとまっています。
- J20 / 問題なし: 箇条書きは第3節の操作手順3項目だけです。
- J21 / 問題なし: 本文、見出し、サムネイルに誤字脱字は見つかりません。
- J22 / 該当なし: 敬体・常体の区別は日本語固有の項目です。本文の英語の語調は一貫しています。
- J23 / 問題なし: Show all、All、environment、view scope の使い分けは一貫し、UI原文とも一致します。
- J24 / 問題なし: 数値と単位はほぼなく、手順の番号に不統一はありません。
- J25 / 問題なし: Revenue CRM と Revenue CRM Customer Support の表記は正しいです。
- J26 / 問題なし: environment と workspace の関係は第2段落で説明されています。
- J27 / 問題なし: 二重表現は見つかりません。
- J28 / 問題なし: UI名は太字で統一され、引用符はプレビューで一貫した表示です。
- P01 / 問題あり: 第4節のバナー消失の説明が実装と第2節に合いません（P01 Major）。冒頭の利用条件にもずれがあります（P01 Minor）。タイトルと見出しは本文の主旨と一致します。
- P02 / 問題なし: 日付2026-12-28はプレビューと一致し、デモURLはWebFetchで確認しました。バナー文言、Show all、エラー文、メニュー見出しは原文の写しと一致します。挙動の説明の誤りはP01で扱っています。
- P03 / 問題なし: 仮置き文はありません。[environment name]は可変の名称を示す意図的な表記です。製品挙動は原文の写しで照合でき、誤りはP01に記録しています。
- P04 / 問題なし: 外部の文章の引用や転載はなく、UI文言は自社製品のものです。写真は提出資料ではRecraft生成の業務イメージとされ、実在の顧客や画面とは表示していません。
- P05 / 問題なし: 本文は自社製品の挙動の説明で、外部の統計や制度の主張はありません。根拠ファイルはfrontmatterのsourcesに記載されています。
- P06 / 問題なし: 表紙（仕切りガラス越しの2人）、サムネイル、プレビュー、比較画像を確認しました。目立つ不自然な描写はなく、見出し「Other records seem to be missing」は本文と合います。画像はaria-hiddenの装飾扱いで、製品画面とは偽っていません。
- P07 / 問題なし: 著者はOrganization名義で、本人の意図や見解として示した主張はありません。
- P08 / 問題なし: 「You might review...」は仮定の例として書かれ、実績や体験の創作はありません。
- P09 / 問題あり: 最終節が第3節の手順を繰り返しています（P09 Minor）。公開を妨げる程度ではありません。
- P10 / 問題なし: Customer Support名義の操作解説として文体と専門性は整合し、本人監修済みとの表示はありません。本人確認は未実施で、確認済みとは扱いません。

