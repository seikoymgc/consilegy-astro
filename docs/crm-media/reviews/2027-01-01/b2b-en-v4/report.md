# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20270101/src/content/crm-media/en/assigned-sales-tasks-have-not-been-accepted.md
原稿SHA256: `2012309e0dfc718df0674882cb8afd3d1ec232bf5822a3b52dc695d395b4f7b0`
実行日時: 2027-01-01T02:45:09.762151+00:00

AI審査完了: True
AI審査上の未解決事項なし: True

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証（チェックリスト1・6）の総合判定は OK。Critical・Major・Minor の指摘はなく、対象22項目に要確認は残していない。

確認の範囲は次のとおり。
- **製品仕様**：添付されたCRMソースの原文の写し（commit 1f07223、SHA256と行番号つき、2027-01-01取得）と照合した。非公開リポジトリのため、私はWebで再取得していない。本番環境の実画面や実操作も確認していない。
- **リンク**：本文の2本（商談後の記録の記事、デモ一覧）は今回WebFetchで開いて確認した。
- **画像**：提供された7点をすべてReadで開いた。

公開前のため、この記事のcanonical URLと本番反映は確認していない。公開後検証として別に記録する必要がある。本人監修・人間レビュー済みという判定ではない。

Claude session: `61a1ab65-4077-4e3a-811b-06fb0c7013f7`

### 全項目の判定

- F01 / 問題なし: 数値と既定値は原文の写しで一致した。初期表示3件はsales-assignments.tsx 48・54・58行、最大200件は取得側sales-assignments.ts 7行のlimit(200)と画面側46行の絞り込み順、付け替えの既定オフは259の4行。統計・金額の主張はない。
- F02 / 問題なし: 根拠は実装の原文（画面、API、SQL 255/256/257/259、エラー文言）という一次情報の写し。取得元URL、commit、ハッシュ、取得日時がある。今回私がWebで再取得したものではない。
- F03 / 問題なし: Revenue CRM、Tasks、Accept sales tasks、Accept by、Accept、Saved.、No tasks awaiting acceptance、Settings → Sales playbooks、チェックボックス名、Next action & due date、Complete & set nextは、原文のUI文字列と一致する。
- F04 / 問題なし: frontmatterの日付2027-01-01はプレビューの表示と一致する。257の後に259で付け替えがオプトインになった順序も、本文の『off by default』と整合する。
- F05 / 問題なし: 2027-01-01に取得した最新mainの原文と一致する。パネルの汎用注記『日次処理で回す』と259の条件（handoff_enabledがオンのときだけ）の差も本文が正しく説明している。本番デプロイ状態の実機確認はしていない。
- F06 / 該当なし: 外部の人物や文献からの引用文はない。画面文言の一致はF03とF09で確認した。
- F07 / 問題なし: /en/crm/media/b2b/meeting-promises-nobody-tracks/ を公開URL基準で開き、After-meeting recordとRecord & schedule nextの説明があることを確認した。crm.consilegy.com/demos?edition=demo&lang=en も開け、デモ一覧が出る。取得結果の本文は日本語表示だったが、提供画像demo-auth-state.jpgでは英語表示の一覧を確認できる。
- F08 / 該当なし: 『業界No.1』『多くの企業が導入』などの優位性や普及の主張はない。
- F09 / 問題なし: 原文と照合して一致した。役割別の表示（46行）、本人だけのAcceptボタン（56行）、関連レコードへのリンクと端末ローカル時刻（55行）、担当変更や完了時の再読み込みエラー（257の384-387行、errors 13行）、引受はaccepted_atの記録のみ（386行）、対象は営業手順に紐づくタスクのみ（257の308-309行）、商談後の記録が次のアクションを完了して置き換える（256の123行、255の389-391行）、期限超過の付け替えは設定オン時のみ（259）。
- F10 / 問題なし: 冒頭の場面は一般的な状況説明で、実在の顧客事例、人物、実績、調査結果としては提示していない。
- F11 / 問題なし: 製品の挙動の説明と、『Do not select Accept』『Agree in advance』などの運用上の助言は、文面上区別できる。パネル注記は『The panel's note says』と出所を示したうえで条件を補っている。
- F12 / 問題なし: 出典のない事実の断定は見当たらない。空のパネルや期限超過の付け替えについては、限定を付けて書いている。
- P01 / 問題なし: タイトル、H2の5見出し、本文は矛盾しない。カバー画像の見出し『Assigned a sales task, but not accepted』も同じ主題を示す。
- P02 / 問題なし: 数値、日付、固有名詞、本文の2リンクを確認した。公開前のcanonical URLの404は想定内で、本番確認は公開後の別工程。
- P03 / 問題なし: 仮置きや未記入の文章はない。『Show N more』のNは件数を表す表記で、コード58行の挙動に対応する。プレビューにも仮置きは見えない。
- P04 / 問題なし: 本文に引用や転載はない。写真はRecraft APIによる説明用の生成画像と資料に記録されている（生成ログ自体は私は確認していない）。実在の社員、顧客、製品画面とは表示していない。
- P05 / 問題なし: 自社製品の操作記事で、frontmatterのsourcesに根拠ファイルを記録し、関連操作は内部リンクを示している。外部の統計や文献に依拠する箇所はない。
- P06 / 問題なし: 元写真、サムネイル、800×420の切り抜き、全体プレビュー、デモ画面、カバー比較、サムネイル比較を開いた。棚に書類を扱う人物で、顔や手に目立つ破綻はなく、見出し文字の欠けもない。右端で青いファイルが一部切れるが、主題には影響しない。操作画面の証拠としては使っていない。プレビュー本文は原稿と対応する。装飾画像の空altは資料の説明によるもので、DOMでは確認していない（本文と矛盾しうるalt文言は原稿にない）。
- P07 / 問題なし: 製品挙動は原文の範囲内。本人の意見や方針として新しい主張を付け加えた箇所はない。
- P08 / 問題なし: 一人称の体験、導入実績、顧客の声はない。demo-auth-state.jpgは未ログインの一覧画面で、本文は操作確認済みとは主張していない。
- P09 / 問題なし: 『引受は完了ではない』は冒頭の要約と該当章で繰り返すが、後者は次の作業手順につなぐ役割があり、過度な重複ではない。
- P10 / 問題なし: 著者表示は組織名義のRevenue CRM Customer Supportで、本人監修や本人の体験とは表示していない。個人の見解の確認はしていない。

Claude明示判定: OK

## 編集レビュー

編集レビュー（S・C・R）の総合判定はOKです。Critical・Major・要確認はなく、Minorが5件あります。

Minorはいずれも語句の分かりやすさと補足の改善です。誤操作や事実の誤解に直結しないため、公開を妨げないと判断しました。

確認方法は次のとおりです。
- **製品仕様:** 添付の一次資料の原文の写し（commit 1f07223、取得日時・行番号あり）と照合しました。非公開リポジトリのため、今回Webでの再取得はしていません。
- **リンク:** 商談後の記録の記事とデモ一覧は、今回WebFetchで開いて内容を確認しました。
- **画像:** 提出された7点をReadで確認しました。写真に不自然な描写や文字の欠けは見当たりません。
- **対象外:** デモのログイン後の画面と本番反映は確認していません。記事はデモ内の画面について主張していません。本番反映は公開後の別工程です。altが空であることは資料の説明に基づき、HTMLでは確認していません。

Claude session: `7efd4b4c-2042-49f0-add0-4517823fa02c`

### editorial-1: Minor / R06

> Owners and admins can also see other members' pending items from the fetched set, with their names and deadlines.

理由: 「the fetched set」は実装寄りの表現です。200件上限の説明は後の章にあるため、この時点では読者に何の集合か分かりません。

修正案: Owners and admins can also see other members' pending items, with their names and deadlines, within the fetch limit described below.

確認根拠: 添付原文の写し sales-assignments.ts 6〜7行目（limit(200)）、sales-assignments.tsx 46行目。非公開リポジトリのためWebでの再取得はしていません。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / R08

> Leaving this panel does not mean the work is done

理由: 「Leaving this panel」は、利用者がパネルの画面を離れることとも読めます。意図は、引受後に項目がパネルから消えることです。

修正案: Disappearing from this panel does not mean the work is done

確認根拠: 本文の「check that the item leaves the pending-acceptance panel」と、添付原文の写し sales-assignments.ts 7行目（accepted_atがnullの項目だけを取得）。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / C11

> After you have actually carried out a deal's next action, choose one completion route:

理由: パネルの対象には商談後の記録の宿題も含まれると後で述べていますが、宿題の閉じ方は示していません。通常のタスク一覧や商談へ進む案内はあるため、改善任意です。

修正案: After the two routes, add: "Commitments from a meeting record are listed under Open commitments on the deal; close yours with Done and the customer's with Received, once the work is actually done or received."

確認根拠: 添付の既存記事 en/meeting-promises-nobody-tracks（Open commitments、Done、Received）。同記事の公開ページは今回WebFetchで確認しました: https://consilegy.com/en/crm/media/b2b/meeting-promises-nobody-tracks/

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R05

> It is not a second list of every task, including every manually created one.

理由: 「including every manually created one」の掛かり方があいまいです。手動タスクもすべて含むのか、含まないのかを一読で判別しにくい文です。

修正案: It is not a second list of all your tasks, so a task you created by hand may not appear there.

確認根拠: 添付原文の写し migration 257の308〜309行目（主アクション、営業イベント、追客などに紐づくタスクだけを追跡）。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / C01

> If the person who handed it over needs to know, tell them.

理由: 「needs to know」かどうかの判断材料がなく、行動の指示として弱い文です。

修正案: If the person who handed it over is waiting for confirmation, tell them directly.

確認根拠: 本文内の論理による指摘です。本文の「check with the recipient when you want to confirm work you assigned」と、添付原文の写し sales-assignments.tsx 46行目（一般メンバーには自分の分だけを表示）を参照しました。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: タイトル「has an owner, but nobody has accepted it」に対し、本文は引受パネルの確認、引受操作、完了との違い、期限超過を扱う。画像内の見出し「Assigned a sales task, but not accepted」も同じ趣旨。
- S02 / 問題なし: 冒頭で状況（担当名はあるが本人が読んでいない）を示し、第2段落でAccept sales tasksとAcceptを使うこと、完了ではないことを答えている。
- S03 / 問題なし: パネルの場所と見方、引受操作を先に置き、例外（空表示・期限超過）を後に置いている。
- S04 / 問題なし: 確認、引受、引受後の作業、空表示の解釈、間に合わない場合、最初の一歩の順でつながる。
- S05 / 問題なし: 各章の役割は分かれている。「受領は完了ではない」の再掲は、作業の進め方への橋渡しになっている。
- S06 / 問題なし: 誤操作の恐れがある完了経路の二択と、引受操作の章に相応の分量がある。期限超過の章も条件と確認場所を示している。
- S07 / 問題なし: 段落中心の章と箇条書きの二択があり、一律の型ではない。
- S08 / 問題なし: 200件上限、自分の分だけの表示、付け替えがOFF既定という主張は、sales-assignments.ts 7行目、sales-assignments.tsx 46行目、migration 259の原文の写しと一致する。
- S09 / 問題なし: 受領、完了、顧客連絡を区別し、期限超過が必ず付け替えになるとも述べていない。相関と因果の混同はない。
- S10 / 問題なし: 冒頭は2文の状況提示で本題に入る。一般論による水増しはない。
- S11 / 問題なし: 完了経路の説明は、引受後の次の行動として結論に関係する。脱線はない。
- S12 / 問題なし: 「Start with one checked assignment」は本文の要約ではなく、最初の行動を示している。
- C01 / 問題あり: 曖昧語の過用はない。末尾の条件文だけが、誰にいつ伝えるかの判断を曖昧にしている（C01のfinding、Minor）。
- C02 / 問題なし: 画面名・ボタン名・表示文言、3件、200件などの具体値があり、原文の写しと一致する。創作した数字はない。
- C03 / 問題なし: 空表示を全社の完了と読まないこと、二重完了を避けること、付け替え設定の確認など、実務上の示唆がある。
- C04 / 問題なし: パネル注記と組織設定の違い、200件取得後の絞り込みなど、実装を突き合わせた分析がある。体験の創作はない。
- C05 / 問題なし: 資料DL記事の引受ボタンへの短い言及と違い、受領の意味、表示範囲、上限、再読み込みエラーまで扱う専用ガイドになっている。
- C06 / 問題なし: 冒頭の場面と、deal's next action・meeting recordの例が理解に役立つ。
- C07 / 問題なし: 冒頭は一般化した状況で、実在の顧客の話や実績としては示していない。
- C08 / 問題なし: 自分の分しか引き受けられないこと、対象タスクの限定、200件上限、付け替えが既定でOFFであることを示している。
- C09 / 問題なし: CRMを日常的に使う営業担当と管理者に合う深さで、内部のコード名は出していない。
- C10 / 問題なし: 空表示が安心材料にならない理由や、両方の経路を実行しない理由（現在の行動を完了して次を設定する）が説明されている。
- C11 / 問題あり: 引受の可否と完了経路の判断基準はある。ただし宿題の閉じ方が示されていない（C11のfinding、Minor）。
- R01 / 問題なし: 営業タスクを引き受ける担当者と、割り当てたマネージャーが対象だと本文から分かる。プレビューにも対象業態が表示されている。
- R02 / 問題なし: 受け取られたかの確認方法、引受操作、引き受けられない場合の対応に答えている。
- R03 / 問題なし: 最初の2段落で課題と解決手段が分かる。
- R04 / 問題なし: 段落は短く、離脱を招く重複はない。プレビューでも読み通せる分量。
- R05 / 問題あり: 必要な操作説明はある。パネルの対象外を述べる1文が二重の意味に読める（R05のfinding、Minor）。
- R06 / 問題あり: 「fetched set」が、200件上限の説明より前に説明なしで出る（R06のfinding、Minor）。
- R07 / 問題なし: 受領と完了の対比、2つの完了経路の比較が理解を助ける。
- R08 / 問題あり: 他の見出しは要点が分かる。「Leaving this panel」は利用者が画面を離れる意味にも読める（R08のfinding、Minor）。
- R09 / 問題なし: 目的別の見出しと太字のボタン名で、情報を探しやすい。プレビューで確認した。
- R10 / 問題なし: 1件を選んで顧客・作業・期限を確認してから引き受ける、という行動が示されている。
- R11 / 問題なし: 商談後の記録の記事とデモ一覧へのリンクは、今回開いて内容が説明に合うことを確認した。末尾の導線は自然。

Claude明示判定: OK

## 校正・推敲

総合判定はOKです（校正・推敲工程）。Critical・Majorはなく、要確認の項目もありません。Minorは5件で、指示語、見出しの曖昧さ、サムネイル見出しの読み方、冗長な一文、受領と完了の説明の重複です。いずれも操作や事実の誤解に直結せず、本文の他の箇所で意味が補えるため、公開を妨げないと判断しました。

確認の範囲は次のとおりです。
- 製品の挙動：添付されたCRMソースの原文の写し（commit 1f07223、取得日時2027-01-01T02:28:42以降、行番号付き）で照合しました。GitHubは非公開のため、今回Webでは再取得していません。
- 本文中のリンク2件：今回WebFetchで開き、内容を確認しました。
- 画像7点：すべてReadで開いて確認しました。
- 公開後の本番反映：未実施で、別工程です。
- 本人監修・人間レビュー：確認しておらず、記事にもそうした表示はありません。

Claude session: `57c8bd92-50a6-4d74-9ff1-c3aec74d5a54`

### copy-1: Minor / J14

> Owners and admins can also see other members' pending items from the fetched set, with their names and deadlines.

理由: 「the fetched set」は、この時点で何を指すか示されていない。200件の上限は2つ後の章で初めて説明される。

修正案: 「Owners and admins can also see other members' pending items, with their names and deadlines (up to the fetch limit described below).」とする。

確認根拠: 原稿の第1章と「An empty panel…」の章。添付原文の写し src/lib/sales-assignments.ts 6〜7行（accept_by順、limit(200)）。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J08

> ## Leaving this panel does not mean the work is done

理由: 「Leaving this panel」は、利用者がパネルから移動することとも読める。意図は、項目がパネルから消えること。

修正案: 「An item leaving this panel is not finished work」とする。

確認根拠: 原稿の第2章末の「check that the item leaves the pending-acceptance panel」と、第3章の内容。プレビュー preview-b2b-en-v4.jpg。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J13

> The sales task has an owner, but nobody has accepted it

理由: 本文の題名は明確だが、対応するサムネイル見出し「Assigned a sales task, but not accepted」には主語がない。人が受け入れられなかった、とも読める余地がある。

修正案: サムネイル見出しを「A sales task is assigned, but not accepted」とする。差し替える場合は、一覧・ヒーロー・OGの画像をそろえる。

確認根拠: 画像 assigned-sales-tasks-have-not-been-accepted-2026b.webp と preview-b2b-en-cover-v4.jpg をReadで確認した。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J15

> It is not a second list of every task, including every manually created one.

理由: 「not … every task, including every …」の否定の範囲が分かりにくい。手作業で作ったタスクが一切出ないのか、全部は出ないのかを読み直すことになる。

修正案: 「It is not a second list of all your tasks; a task you create manually may not appear here.」とする。

確認根拠: 添付原文の写し supabase/migrations/257_sales_followup_coordination.sql 308〜309行（営業手順に紐づくタスクだけを追跡する）。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J16

> Acceptance records that you received the work. It does not complete the task or contact the customer.

理由: 冒頭の「Acceptance records receipt of the assignment; it does not complete the task.」とほぼ同じ内容で、第3章の見出しも同じことを述べている。

修正案: 第3章の書き出しは、冒頭にない情報を中心に「Accepting does not contact the customer either.」と短くする。

確認根拠: 原稿の冒頭第2段落と第3章第1段落。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 「ではないでしょうか」などは日本語固有の表現。英語本文に推量を重ねる言い回しの多用もない。
- J02 / 問題なし: 末尾は「Start with one checked assignment」とデモ一覧への案内で、定型の締めはない。
- J03 / 問題なし: 冒頭は担当名があるのに読まれていない場面から始まり、時代背景の前置きはない。
- J04 / 問題なし: Also、Moreover などの追加の接続語は連続していない。
- J05 / 問題なし: important や the key is などの強調の反復はない。
- J06 / 問題なし: 過剰な丁寧さや共感表現はない。
- J07 / 問題なし: 誇張語はない。空のパネルや自動付け替えについては限定を付けている。
- J08 / 問題あり: 見出し「Leaving this panel…」は主語が曖昧。J08のMinor指摘を参照。他の本文は自然な英語。
- J09 / 問題なし: 「does not …」の否定文は複数あるが、それぞれ別の制約を述べており、過度な反復ではない。内容の重複はJ16で扱う。
- J10 / 該当なし: 日本語の語尾の連続は、英語記事には適用できない。
- J11 / 問題なし: 最長は付け替え条件の文だが、逆接1つの構造で読める。
- J12 / 問題なし: 各文の主張は1つ、または対になる2つに収まっている。完了の2経路は箇条書きに分けている。
- J13 / 問題あり: 本文の主述は対応している。サムネイル見出しは主語がなく読み違える余地がある。J13のMinor指摘を参照。
- J14 / 問題あり: 「the fetched set」の指す内容が、後の章まで分からない。J14のMinor指摘を参照。
- J15 / 問題あり: 「It is not a second list of every task, including…」が回りくどい。J15のMinor指摘を参照。
- J16 / 問題あり: 受領は完了ではないという説明が、冒頭と第3章でほぼ同じ文になっている。J16のMinor指摘を参照。
- J17 / 問題なし: 疑問形や断片文の多用はない。
- J18 / 問題なし: 原稿とプレビューのどちらも、意味のまとまりで段落になっている。一文ごとの改行はない。
- J19 / 問題なし: 確認、受領、完了、空表示、期限、最初の一歩で段落と章が分かれている。
- J20 / 問題なし: 箇条書きは二者択一の完了経路2件だけで、必要な使い方。
- J21 / 問題なし: 本文とプレビューに誤字脱字は見当たらない。
- J22 / 該当なし: 敬体・常体の区別は日本語固有。英語は二人称の平叙と指示で一貫している。
- J23 / 問題なし: Accept、Accept by、next action、meeting record、owners and admins の表記は一貫し、UIラベルは原文の写し（sales-assignments.tsx）と一致する。
- J24 / 問題なし: 叙述の数は three、UIの「N」と上限の 200 は数字で、英語の慣行に合う。
- J25 / 問題なし: Revenue CRM、Tasks、Settings → Sales playbooks などの大文字表記は、原文のUIと一致する。
- J26 / 問題なし: handoff、daily batch、sales workflows はCRM利用者に通じ、workflows には直後に例がある。fetched set の指示関係はJ14で扱う。
- J27 / 問題なし: 二重表現はない。章をまたぐ内容の重複はJ16で扱う。
- J28 / 問題なし: UIラベルは太字で統一されている。「Saved.」の句点はUI文言の一部。矢印と引用符にも混在はない。
- P01 / 問題なし: 題名、5つの本文見出しと締めの章、本文の間に矛盾はない。サムネイルの短縮見出しも同じ主題。
- P02 / 問題なし: 3件表示、上限200件、既定オフ、各UIラベルは、添付原文の写し（sales-assignments.tsx、sales-assignments.ts、257、259、playbooks view）と一致する。内部リンクとデモURLは今回WebFetchで開いた。公開URLの公開前404は想定内。
- P03 / 問題なし: 仮置きの文章はなく、主要な挙動は原文の写しで照合できた。付け替えは「only when」という必要条件として書かれ、実行の保証はしていない。
- P04 / 問題なし: 外部からの引用や転載はなく、UI文言の参照だけ。画像は資料上Recraft APIで生成したイラスト写真で、実在の顧客や画面写真とは称していない。
- P05 / 問題なし: 自社製品の操作解説で、外部の統計や調査は使っていない。根拠ファイルはfrontmatterに記録され、関連する操作は記事内リンクで示している。
- P06 / 問題なし: カバー、サムネイル、800×420の切り抜き、全ページプレビューを確認した。棚のファイルを扱う人物で、顔や手に目立つ破綻はなく、見出し文字も切れていない。比較画像上、直近14点と構図は重複しない。altは資料上、装飾扱いの空altで、HTML属性そのものは今回見ていない。
- P07 / 問題なし: 記述は実装の挙動と一般的な運用上の助言の範囲で、本人の見解として示した主張はない。
- P08 / 問題なし: 冒頭は一般的な場面の描写で、架空の顧客、体験、実績、統計はない。
- P09 / 問題あり: 冒頭と第3章で受領と完了の説明が重なる。J16のMinor指摘で対応する。
- P10 / 問題なし: 著者表示は組織名義のRevenue CRM Customer Supportで、本人監修や人間レビュー済みとは表示していない。本人の確認は取っていない。

