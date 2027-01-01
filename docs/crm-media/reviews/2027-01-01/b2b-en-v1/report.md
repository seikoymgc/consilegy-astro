# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20270101/src/content/crm-media/en/assigned-sales-tasks-have-not-been-accepted.md
原稿SHA256: `933c8602685d56c403816af9a2baf8bc184e45e98d2a05e8f150ff852cafa927`
実行日時: 2027-01-01T02:30:06.463698+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証（チェックリスト1・6）の総合判定はOKです。Critical・Major・要確認はありません。Minorは2件です。

**照合した内容**
- 画面表示名、最初の3件表示、関連する案件・コンタクトへのリンク、本人だけが押せる承認ボタンは、添付原文の記述と一致しました。
- 競合時の再読み込みエラー、営業の流れに紐づくタスクだけが対象になること、取得上限200件、自動付け替えが初期OFFであることも一致しました。

**確認方法の区別**
- 製品仕様は、添付された原文の写し（commit 1f07223、2027-01-01取得）で照合しました。非公開のGitHubは、今回Webで再取得していません。
- 本文内の内部リンク先とデモ一覧は、今回実際に開いて確認しました。
- 提供画像7点はすべてReadで開いて確認しました。
- 認証後のデモ画面は未確認で、画面挙動の根拠はソースコードです。公開後の本番反映確認は別工程です。

**Minorを残しても公開を妨げないと判断した理由**
- 1件は「Acceptance times」という語の曖昧さです。直前の段落で「Accept by」を示しているため、操作を誤る恐れは小さいです。
- もう1件は、画面内の無条件な付け替え説明との食い違いを補う提案です。本文の説明は正しく、「期限超過で必ず移ると考えない」という注意もすでに書かれています。

Claude session: `0c12516a-5a54-4360-b6a7-44acc7e3cd5a`

### facts-1: Minor / F09

> Acceptance times are displayed using your device's settings, so check the time-zone context when discussing a deadline with a colleague abroad.

理由: パネルに表示される日時は受諾期限（accept_by）だけで、受諾した時刻は表示されない。「Acceptance times」は受諾した時刻とも読める。

修正案: "Accept by times are displayed using your device's settings, so check the time zone when discussing a deadline with a colleague abroad."

確認根拠: 添付原文 src/components/sales-assignments.tsx 55行：new Date(a.accept_by).toLocaleString() のみを表示し、accepted_atは表示しない。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/components/sales-assignments.tsx （非公開のため写しで照合）

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / F09

> Automatic reassignment for overdue acceptance is off by default; it depends on an administrator's setting and a daily process.

理由: 本文はmigration 259と一致して正しい。一方、同じパネルには「Unaccepted work is reassigned by the daily batch.」と無条件の説明が出るため、読者がどちらが正しいか迷う可能性がある。

修正案: この文の後に次の1文を足す："The note inside the panel mentions the daily batch, but overdue work is not reassigned this way unless that setting is on."

確認根拠: 添付原文 sales-assignments.tsx 53行（画面の説明文）と supabase/migrations/259_sales_handoff_opt_in.sql 4行・10行・19-21行（handoff_enabled default false、有効な組織のみ実行）。非公開のため写しで照合。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: 数値は「最初の3件」（sales-assignments.tsx 48行 mobileLimit=3）と「最大200件」（sales-assignments.ts 7行 limit(200)）で、添付原文と一致する。統計・割合・金額の主張はない。
- F02 / 問題なし: 製品仕様の一次情報であるコンポーネント、API、migration 257・259の原文（取得元URL、commit、取得日時、行番号つき）で照合した。非公開リポジトリのWeb再取得はしていない。
- F03 / 問題なし: Revenue CRM、Tasks、Accept sales tasks、Accept、Accept by、著者名Revenue CRM Customer Supportの表記は、原文・プレビューと一致する。人名・役職名の主張はない。
- F04 / 問題なし: 公開日2027-01-01はプレビュー表示と一致し、根拠の取得日時とも矛盾しない。本文に年号や時系列の主張はない。migration 259が257の自動付け替えをopt-inに変えた順序も反映されている。
- F05 / 問題なし: 2027-01-01取得の最新mainの写しで、257の受諾RPCと259のhandoff_enabled default falseを照合した。料金・法律の主張はない。本番画面での動作は今回確認しておらず、公開後検証は別工程。
- F06 / 問題なし: 画面文言「Accept sales tasks」「Accept by」「Show N more」「Accept」「Saved.」「No tasks awaiting acceptance.」は、tsx 41・50・55・56・58・59行と一致する（Nは件数の置き換え）。外部の引用文はない。
- F07 / 問題なし: /en/crm/media/b2b/meeting-promises-nobody-tracks/ は今回開き、商談後の記録と次の行動を説明するページと確認した。https://crm.consilegy.com/demos?edition=demo&lang=en はデモ一覧と確認した。本稿のcanonicalは公開前なので対象外。
- F08 / 該当なし: 「業界No.1」「多くの企業が導入」などの優位性や普及の主張は本文にない。
- F09 / 問題あり: 主要な仕様説明に誤りはない。Minorの精度・補足の指摘が2件ある（F09のfinding 2件：「Acceptance times」の曖昧さ、画面内説明との食い違いの補足）。
- F10 / 問題なし: 冒頭の担当者とマネージャーの場面は一般的な状況説明で、実在の事例・人物・実績としては示していない。調査結果の記述はない。
- F11 / 問題なし: 仕様の説明と、「Agree on whom to contact」「Start with one pending item」などの助言は、文の形で区別できる。不確実な点は「may」「can」「do not necessarily」で表現している。
- F12 / 問題なし: 断定している仕様は添付原文で追える。日次処理はtsx 53行の画面文言、200件の後に本人分へ絞る順序はlib 7行とtsx 46行が根拠。
- P01 / 問題なし: タイトル、4つの見出し、本文は「受諾は受領の記録で完了ではない」という内容で一貫している。サムネイルの「Assigned a sales task, but not accepted」も整合する。
- P02 / 問題なし: 数値（3、200）、日付、固有名詞を原文とプレビューで照合し、本文の2つのURLは今回開いて確認した。
- P03 / 問題なし: 仮置き文言はなく、プレビューにも残っていない。「Show N more」のNは件数を示す表記で、仮置きではない。
- P04 / 問題なし: 外部の引用・転載はなく、画面文言の参照だけである。写真は制作記録上Recraft生成の挿絵で、目視では第三者のロゴや著作物は見当たらない。生成の事実は記録に基づくもので、独立には検証していない。
- P05 / 問題なし: 自社製品の操作解説で、外部の統計や主張に依拠していない。関連ガイドとデモ一覧へのリンクがあり、追加の出典表示が必要な箇所はない。
- P06 / 問題なし: カバー原画、サムネイル、800×420の切り抜き、全体プレビュー、比較画像2点、デモ認証画面を開いた。女性が棚で青いファイルを扱う挿絵で、顔・手に目立つ不自然さはなく、見出し文字の欠けもない。操作画面の証拠としては扱っていない。
- P07 / 問題なし: 著者は組織名義で、本人監修や人間レビュー済みの表示はない。本人の見解を付け加えた記述もない。
- P08 / 問題なし: 体験談、顧客事例、成果の記述はない。
- P09 / 問題なし: 「受諾は完了ではない」は冒頭の要約と第3章で繰り返すが、第3章は顧客への連絡をしないこと、続きの作業場所、対象範囲を加えており、要約と詳説の関係にある。
- P10 / 問題なし: 組織名義のサポート解説として、仕様の制約を含む実務的な内容になっている。本人の確認は受けておらず、本人確認済みとはしない（記事もそう表示していない）。

Claude明示判定: 要修正

## 編集レビュー

編集レビューの判定は「要修正」です。未解決のMajorが1件あります（C08）。パネルには「引き受けられていない作業は日次処理で付け替える」という固定文が、設定に関係なく表示されます。記事は自動付け替えが初期OFFだと書いていますが、この画面表示との食い違いに触れていません。読者が画面を信じて放置するおそれがあります。ほかはMinorで、単独では公開を妨げません。

照合した範囲では、3件表示と「Show N more」、自分の分だけに出るAccept、200件の上限、端末設定での時刻表示、再読み込みエラー、対象タスクの限定、付け替えの初期OFFは、原文と矛盾しませんでした。

確認方法の区別は次のとおりです。
- 製品仕様：添付のソース原文の写し（commit 1f07223、2027-01-01取得）で照合しました。非公開GitHubは今回Webで再取得していません。
- 内部リンクとデモ一覧：今回WebFetchで開いて確認しました。
- 画像：提出された7点をReadで確認しました。
- 公開後の本番反映：別工程で、今回は未実施です。

Claude session: `27b34ec0-82af-4273-8377-0f8d72979890`

### editorial-1: Major / C08

> Do not assume a missed acceptance deadline will always transfer the work. Automatic reassignment for overdue acceptance is off by default; it depends on an administrator's setting and a daily process.

理由: 記事が案内するパネルには「Unaccepted work is reassigned by the daily batch.」という説明文が、設定に関係なく常に表示されます。実際の付け替えは、組織がオンにした場合だけ動きます。記事はこの画面表示に触れていないため、読者はどちらが正しいか判断できません。画面を信じると、引き受けない作業が自動で移ると考えて放置するおそれがあります。

修正案: 該当段落に次の趣旨の一文を足す："The panel's own note says unaccepted work is reassigned by the daily batch, but for overdue acceptance this happens only if your organization has turned the setting on (it is off by default). Ask an owner or admin if you are not sure." 製品側の固定文の見直しは記事とは別件で、この工程では変更しない。

確認根拠: 添付原文の写し（commit 1f07223）：src/components/sales-assignments.tsx 53行（条件なしで表示）、supabase/migrations/259_sales_handoff_opt_in.sql 4行と10行（handoff_enabledは既定false、無効なら0を返す）。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/components/sales-assignments.tsx （非公開のため今回Webでは再取得せず、写しで照合）

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / C11

> If another owner has taken over or the task has been completed, saving can return a reload error. Refresh and check the current owner and state instead of assuming acceptance succeeded.

理由: 競合（409）ではパネルが自動で再読み込みされます。担当変更や完了の場合、その項目は一般メンバーのパネルから消えます。直前の段落は項目が消えることを成功の確認にしているため、混同する余地があります。パネル上では現在の担当や状態も確認できません。

修正案: "If you see an error, the item may still disappear from the panel. That does not mean you accepted it; check the current owner and state in the task list or the related deal."

確認根拠: 添付原文の写し：sales-assignments.tsx 40行（409でload()）と46行（絞り込み）、257_sales_followup_coordination.sql 304〜306行と384〜385行。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / C02

> The panel tracks acceptance for tasks connected to sales workflows.

理由: 「sales workflows」が何かを示していないため、自分が待っているタスクがパネルに出る種類か判断できません。

修正案: 原文で対象と確認できる例を添える。例："such as a deal's next action or an active download follow-up"。確認できる範囲を超える列挙はしない。

確認根拠: 添付原文の写し：257_sales_followup_coordination.sql 308〜309行（is_primary_action、sales_event_id、sales_followup_id、進行中のsales_playbook_runs）。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R06

> Even if your role lets you see someone else's pending items, the button is available only for your own assignments.

理由: どの役割が他人の引受待ちを見られるかが書かれていません。冒頭のマネージャーの場面に対して、自分が確認できる立場かを判断できません。

修正案: "Owners and admins can also see other members' pending items, but the Accept button appears only on your own assignments."

確認根拠: 添付原文の写し：src/app/api/sales-assignments/route.ts 9行（canManageはownerとadmin）、sales-assignments.tsx 46行と56行。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R10

> Agree on whom to contact as soon as you know you cannot take responsibility in time.

理由: 「相談先を取り決める」ことと「無理だと分かったらすぐ連絡する」ことが一文に混ざり、取り決めが問題発生後でよいように読めます。前の章の「the person responsible」も誰か特定できません。

修正案: "Agree in advance whom to contact, and tell them as soon as you know you cannot take the work on in time." 前章は "the person who assigned it or your manager" のように具体化する。新しい社内ルールや期限は足さない。

確認根拠: 提出原稿の第2章第2段落と最終章の論理を照合した。外部の事実確認は不要。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / S05

> Acceptance records that you received the work. It does not complete the task or contact the customer.

理由: 受領と完了の違いは第2段落でほぼ同じ文で述べています。また、この章の第3段落はパネルの対象範囲の説明で、見出し「Leaving this panel does not mean the work is done」の役割から外れています。

修正案: 章の冒頭は次の行動（通常のタスク一覧や商談で進める）から始める。対象範囲の段落は、空表示を扱う最終章へ移す。

確認根拠: 提出原稿の第2段落と第3章の比較。

対応状況: 未対応（原稿は変更していない）

### editorial-7: Minor / R08

> An empty panel is not a company-wide all-clear

理由: 章の内容は、一般メンバーには自分の担当分も漏れ得ることと、対象外の未完了業務があることです。「company-wide」では全社の状況の話に見え、自分には関係ないと読まれます。

修正案: "An empty panel does not mean you have nothing left to do"

確認根拠: 提出原稿の最終章と、sales-assignments.ts 6〜7行（期限順に200件を取得してから絞り込む）の写し。

対応状況: 未対応（原稿は変更していない）

### editorial-8: Minor / C01

> Acceptance times are displayed using your device's settings, so check the time-zone context when discussing a deadline with a colleague abroad.

理由: 「Acceptance times」は引き受けた時刻とも読めます。「time-zone context」は何を確認するのかが不明確です。

修正案: "The Accept by time is shown in your device's local format and time zone, so say which time zone you mean when discussing it with a colleague abroad."

確認根拠: 添付原文の写し：sales-assignments.tsx 55行（new Date(a.accept_by).toLocaleString()）。

対応状況: 未対応（原稿は変更していない）

### editorial-9: Minor / S01

> The sales task has an owner, but nobody has accepted it

理由: サムネイルの見出し「Assigned a sales task, but not accepted」は主語が省略され、担当者自身が受け入れられなかったようにも読めます。本文タイトルの意味と少しずれます。

修正案: サムネイル側を "Sales task assigned, but not accepted" にする。本文タイトルは変えなくてよい。

確認根拠: 提供画像 assigned-sales-tasks-have-not-been-accepted-2026b.webp と preview-b2b-en.jpg をReadで確認した。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題あり: タイトルと本文（引受確認の手順と限界）は一致する。サムネイル見出しの省略形は意味が取りにくい（S01のfinding、Minor）。
- S02 / 問題なし: 第2段落で、Tasks上部のAccept sales tasksから引き受けることと、受領は完了ではないことを先に答えている。
- S03 / 問題なし: パネルの場所と確認項目、引受操作、完了との違い、限界の順で、担当者が必要とする情報が先にある。
- S04 / 問題なし: 確認、引受、その後、空表示の順につながる。範囲説明の段落の置き場所はS05で指摘した。
- S05 / 問題あり: 受領と完了の違いが繰り返され、第3章にパネルの対象範囲の話が混ざる（S05のfinding、Minor）。
- S06 / 問題なし: 操作と制約の章に必要な分量があり、長さを無理にそろえていない。付け替えの説明不足はC08で扱う。
- S07 / 問題なし: 章ごとに手順、条件、注意と構成が異なり、同じ型の反復はない。
- S08 / 問題なし: 3件表示や200件上限から導く注意は、sales-assignments.tsx 46〜58行とsales-assignments.ts 6〜7行の原文で裏付けられ、飛躍はない。
- S09 / 問題なし: 受領、完了、顧客への連絡を区別しており、因果や相関を混同した主張はない。
- S10 / 問題なし: 冒頭は担当者未認識の場面を短く示すだけで、一般論の水増しはない。
- S11 / 問題なし: 端末時刻、リンク先、商談記録ガイドはいずれも引受の判断に関係する。
- S12 / 問題なし: 末尾は章の要約の反復ではなく、最初の行動を示している。
- C01 / 問題あり: 「check the time-zone context」と「Acceptance times」は、何を指し何を確認するのかが曖昧（C01のfinding、Minor）。
- C02 / 問題あり: 「tasks connected to sales workflows」に具体例がなく、対象を判別しにくい（C02のfinding、Minor）。
- C03 / 問題なし: 受領と完了の分離、200件取得後の絞り込み、付け替えの初期OFFなど、実務上の示唆がある。
- C04 / 問題なし: 実装原文の分析に基づき、空表示が未完了なしを意味しないという観点を示している。体験の創作はない。
- C05 / 問題なし: 同じ媒体のdocument-downloads記事ではAcceptボタンに一文触れるだけで、本稿は表示件数や取得上限などの判断材料を加えている。
- C06 / 問題なし: 担当名はあるが本人が未読という場面と、3件表示の注意は理解の助けになる。
- C07 / 該当なし: 冒頭は一般的な場面の記述で、実話、顧客事例、成果として提示していない。
- C08 / 問題あり: 付け替えの初期OFFは書いているが、パネルに常時出る逆の趣旨の説明文に触れていない（C08のfinding、Major）。
- C09 / 問題なし: CRMを日常的に使う担当者に合う深さで、内部実装の用語は持ち込んでいない。
- C10 / 問題なし: 3件表示、受領の意味、空表示の限界について理由を述べている。
- C11 / 問題あり: 操作手順はある。ただし引受に失敗した場合も項目がパネルから消え得る点の説明がない（C11のfinding、Minor）。
- R01 / 問題なし: 担当を割り当てられたB2Bの営業担当が対象で、プレビューに対象エディションも表示される。役割の説明不足はR06で扱う。
- R02 / 問題なし: どこで引き受けるか、受領で何が起きるか、引き受けられないときは相談することに答えている。
- R03 / 問題なし: 冒頭2段落で課題、場所、操作、注意が伝わる。
- R04 / 問題なし: 本文は短く、プレビュー上も離脱を招く冗長さはない。軽い反復はS05で扱う。
- R05 / 問題あり: 画面の固定文と自動付け替え設定の関係が説明されていない。C08のfinding（Major）に対応する。
- R06 / 問題あり: 他人の分が見える役割を示していない（R06のfinding、Minor）。「sales workflows」の説明不足はC02のfindingで扱う。
- R07 / 問題なし: 受領と完了の対比、3件表示と総件数の違いが理解を助ける。
- R08 / 問題あり: 最後の見出しが章の要点とずれている（R08のfinding、Minor）。
- R09 / 問題なし: 4つの見出しと太字の画面ラベルで探しやすい。プレビューでも確認した。
- R10 / 問題あり: 引き受けられない場合の相談先と、取り決める時期があいまい（R10のfinding、Minor）。
- R11 / 問題なし: 商談記録ガイドへの内部リンクは今回開いて内容の一致を確認した。デモ一覧も開き、B2Bの各エディションが並ぶことを確認した。

Claude明示判定: 要修正

## 校正・推敲

総合判定は要修正です。未解決のMajorが3件あります。
(1) 引受パネルには「未承諾の仕事は日次処理で再割当される」という趣旨の文言が常に出ます。本文の「自動再割当は初期OFF」と食い違いますが、本文はこの文言に触れていません。
(2) 「both sides know」は、承諾が依頼者に伝わるという裏付けがありません。
(3) 「compare the task list with the person」は英文として意味が崩れています。
Minorは反復、指示語、不自然な言い回し、対象タスクの説明不足です。

確認できた範囲
- 製品仕様：添付されたソース原文の写し（CRM commit 1f072235、取得日時2027-01-01T02:28:42Z、ファイルSHA256と行番号付き）と照合しました。非公開GitHubは今回Webで再取得しておらず、ハッシュも再計算していません。3件、200件、Saved.、本人のみAccept、409の再読込、handoff初期OFFは原文と整合します。
- リンク：本文の関連記事とデモ一覧は今回WebFetchで開けました。
- 画像：提供の7点をReadで確認しました。
- 公開後確認：canonical URLと本番反映は公開前のため対象外で、別工程です。

本人や人間による監修は確認していません。

Claude session: `b2fd5da9-f1e9-4bd1-a2e0-3c8c9fd3cb75`

### copy-1: Major / P01

> Do not assume a missed acceptance deadline will always transfer the work. Automatic reassignment for overdue acceptance is off by default; it depends on an administrator's setting and a daily process.

理由: 記述自体はmigration 259と整合する。しかし読者が開くパネルには、設定にかかわらず「Unaccepted work is reassigned by the daily batch.」と表示される。本文がこの文言に触れないため、読者は画面を信じて連絡せず待つ恐れがある。

修正案: この段落に次の趣旨を加える：「The note inside the panel says unaccepted work is reassigned by the daily batch. For overdue acceptance, this happens only if your organization has turned the setting on; it is off by default.」

確認根拠: 添付原文の写し：src/components/sales-assignments.tsx 53行（常時表示の文言）、supabase/migrations/259_sales_handoff_opt_in.sql 4行・10行・20行。https://github.com/seikoymgc/crm/blob/1f0722356e4459bea4d6d32f70c5129e26df68e4/src/components/sales-assignments.tsx （非公開のため今回Web再取得はしていない）

対応状況: 未対応（原稿は変更していない）

### copy-2: Major / P08

> Check the customer, work and deadline before accepting it, so both sides know who is expected to act next.

理由: 承諾処理はaccepted_atを記録するだけで、添付原文に依頼者への通知はない。他人の保留項目を見られるのはowner/adminに限られる。依頼者にも伝わったと読者が考え、冒頭の引き継ぎの行き違いが残る恐れがある。本文は依頼側の確認方法も述べていない。

修正案: 例：「Check the customer, work and deadline before accepting it. If the person who handed it over needs to know, tell them. Owners and admins can see in this panel which fetched items are still awaiting acceptance.」

確認根拠: 添付原文の写し：src/components/sales-assignments.tsx 46行・56行、257_sales_followup_coordination.sql 379–388行、src/app/api/sales-assignments/route.ts 9行。通知の不在は添付範囲での確認。

対応状況: 未対応（原稿は変更していない）

### copy-3: Major / J13

> If expected work is missing, compare the task list with the person who assigned it.

理由: 文面上は「タスク一覧を担当を割り当てた人と比較する」となり、意味が成り立たない。見当たらない仕事をどう確認するかという重要な指示が崩れている。

修正案: 「If expected work is missing, check the regular task list and confirm with the person who assigned it.」

確認根拠: 原稿「An empty panel is not a company-wide all-clear」節とpreview-b2b-en.jpgで確認した英文法上の指摘。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J16

> Acceptance records that you received the work. It does not complete the task or contact the customer.

理由: 導入の「Acceptance records receipt of the assignment; it does not complete the task.」とほぼ同じ文。

修正案: 第3節の冒頭は、新しい情報を中心に「Accepting does not contact the customer either.」と短くする。

確認根拠: 原稿の導入第2段落と第3節の照合。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J14

> This does not let you choose a different owner.

理由: 「This」が直前の確認操作を指すのか、Acceptボタンを指すのか曖昧。同じ段落の「the person responsible」も、誰を指すか分からない。

修正案: 「Accept does not let you choose a different owner.」とし、「the person responsible」は「the person who handed it to you or your manager」とする。

確認根拠: 原稿第2節。添付原文の写し：sales-assignments.tsx 56行（操作はacceptのみ）。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J08

> Acceptance times are displayed using your device's settings, so check the time-zone context when discussing a deadline with a colleague abroad.

理由: 「Acceptance times」は承諾した時刻とも読める。「check the time-zone context」も不自然。

修正案: 「Accept by times follow your device's settings, so say which time zone you mean when discussing a deadline with a colleague abroad.」

確認根拠: 添付原文の写し：sales-assignments.tsx 55行（new Date(a.accept_by).toLocaleString()）。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J08

> With a large queue, an empty personal panel does not establish that every pending assignment to you was fetched.

理由: 空のパネルについて「すべて取得されたとは示さない」とする言い方は回りくどく、要点が伝わりにくい。

修正案: 「With a large queue, an empty personal panel does not prove that nothing is waiting for you.」

確認根拠: 添付原文の写し：src/lib/sales-assignments.ts 7行（limit 200）、sales-assignments.tsx 46行。

対応状況: 未対応（原稿は変更していない）

### copy-8: Minor / J08

> It is not a second list of every task, including every manually created one.

理由: 「including」以下の係り方が分かりにくく、手動タスクが含まれるのか一読で判断できない。

修正案: 「It does not list every task, and many manually created tasks will not appear here.」の「many」は根拠がないため使わず、「It does not list every task; a task you created manually may not appear here.」とする。

確認根拠: 添付原文の写し：257_sales_followup_coordination.sql 308–309行（対象タスクの条件）。

対応状況: 未対応（原稿は変更していない）

### copy-9: Minor / J26

> The panel tracks acceptance for tasks connected to sales workflows.

理由: 「sales workflows」の範囲が示されず、読者は自分の仕事がパネルに出る種類か判断しにくい。

修正案: 例を添える：「…connected to sales workflows, such as a deal's next action or a download follow-up.」

確認根拠: 添付原文の写し：257_sales_followup_coordination.sql 308–309行（is_primary_action、sales_event_id、sales_followup_id、進行中のplaybook run）。既存記事en/document-downloads-nobody-callsの資料では、追客タスクにAcceptがあると説明している。

対応状況: 未対応（原稿は変更していない）

### copy-10: Minor / J12

> Agree on whom to contact as soon as you know you cannot take responsibility in time.

理由: 「引き受けられないと分かった時点で連絡先を取り決める」と読め、事前の取り決めと発生時の連絡が混ざっている。

修正案: 「Agree in advance on whom to contact, and tell them as soon as you know you cannot take the work on in time.」

確認根拠: 原稿の最終節の文構造に基づく指摘。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 「ではないでしょうか」等は日本語固有の表現で、英語記事には当てはまらない。全段落に同種の婉曲な問いかけもない。
- J02 / 問題なし: 末尾は具体的な行動（Start with one pending item）とデモ一覧への導線で、定型の締めはない。
- J03 / 問題なし: 冒頭は担当者名があるのに読まれていない場面から始まり、時流を述べる前置きはない。
- J04 / 問題なし: Also、Moreover等の接続語の連続はない。
- J05 / 問題なし: important、key等の強調語の反復はない。
- J06 / 問題なし: 全段落が平明な指示と説明で、過剰な丁寧さや共感はない。
- J07 / 問題なし: 革新的・画期的に当たる誇張表現はない。
- J08 / 問題あり: J08のfinding 3件（時刻の文、200件の文、手動タスクの文）に不自然な英語がある。
- J09 / 問題なし: checkが手順の中で繰り返されるが、操作確認の指示として自然で、理解を妨げない。
- J10 / 該当なし: 同じ語尾の連続は日本語固有の項目。英語の文型反復はJ09で確認した。
- J11 / 問題なし: 各文は短〜中程度で、追いにくい長文はない。
- J12 / 問題あり: J12のfinding。「Agree on whom to contact as soon as…」で事前の取り決めと発生時の連絡が混ざっている。
- J13 / 問題あり: J13のfinding。「compare the task list with the person」は比較の対象が成り立たない。
- J14 / 問題あり: J14のfinding。「This」と「the person responsible」の指す対象が曖昧。
- J15 / 問題なし: 重複する文はJ16で扱う。それ以外に目立つ冗長表現はない。
- J16 / 問題あり: J16のfinding。導入と第3節で、受領であって完了ではないという説明がほぼ同文で繰り返される。
- J17 / 該当なし: 体言止めは日本語固有の項目。英語本文にも修辞疑問や断片文の多用はない。
- J18 / 問題なし: 原稿とプレビューで一文ごとの機械的な改行はない。
- J19 / 問題なし: 段落はパネル確認、承諾、完了との違い、空表示と期限の単位で分かれている。
- J20 / 問題なし: 箇条書きは使われておらず、短い手順は地の文で読める。
- J21 / 問題なし: 原稿とプレビュー全文に綴り誤りは見当たらない。
- J22 / 該当なし: 敬体・常体の区別は日本語固有。英語は二人称の指示文で一貫している。
- J23 / 問題なし: acceptance、owner、panel、UIラベルの表記は一貫している。
- J24 / 問題なし: 文章中の少数はthree、大きい数は200で、英語の慣用に沿う。
- J25 / 問題なし: Revenue CRM、Tasks、Accept sales tasks等の大文字小文字は、添付ソースのUI文言と一致する。
- J26 / 問題あり: J26のfinding。「tasks connected to sales workflows」は何が対象か読者に分からない。
- J27 / 問題なし: 語句の二重表現はない。文の重複はJ16で扱う。
- J28 / 問題なし: UIラベルの太字、アポストロフィ、句読点は統一されている。Saved.とNo tasks awaiting acceptance.の句点はUI文言どおり。
- P01 / 問題あり: タイトル・見出し・本文同士は整合する。ただし、本文が案内するパネル上の説明文と自動再割当の記述が食い違い、説明がない（P01のfinding）。画像の見出しはH1の短縮形で趣旨は同じ。
- P02 / 問題なし: 3件（component 48行）、200件（sales-assignments.ts 7行）、日付を原稿・原文の写しで照合した。関連記事とデモ一覧は今回開けた。製品ソースはWeb再取得ではなく写しでの確認。
- P03 / 問題なし: 仮置き文はない。「Show N more」のNはUIの件数表示を指す表記。
- P04 / 問題なし: 引用はUIラベルのみで、第三者の著作物の転載は本文にない。カバー写真は審査資料上Recraft APIの生成画像とされる（生成記録そのものは未提示で、本文の事実には影響しない）。
- P05 / 問題なし: 自社製品の操作説明で、外部の統計や引用はない。根拠ソースはfront matterのsourcesに記録され、関連ガイドへのリンクもある。
- P06 / 問題なし: カバー、サムネイル、800x420の切り抜き、全ページプレビュー、比較2点をReadで確認した。棚の書類を扱う人物の装飾写真で、顔・手・見出しに欠けや不自然さはない。右端のフォルダは一部切れるが支障はない。製品画面とは表示されていない。比較画像では直近の写真と重複していない。
- P07 / 問題なし: 個人の見解や代表の主張を加えた箇所はない。著者は組織名義（Customer Support）で、本人監修の表示はない。
- P08 / 問題あり: 架空の実話や実績はない。ただし末尾の「both sides know」は製品上の裏付けがない効果の記述（P08のfinding）。
- P09 / 問題あり: 受領と完了の区別が重複している。対応するfindingはJ16。
- P10 / 問題なし: 組織のサポート記事として一貫した文体で、著者表示と内容が合う。本人確認済みとはしていない（本人・人間の確認は未実施）。

