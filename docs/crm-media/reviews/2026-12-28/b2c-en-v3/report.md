# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261217/src/content/crm-media/en/original-assignment-preparation-waits-unnoticed.md
原稿SHA256: `0c63440ede7f6a9c17168386774ebeaab4e35fb96f0b83f73f1248f4db31652b`
実行日時: 2026-12-28T06:57:14.445098+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

総合判定はOKです。未解決のCritical・Majorはなく、要確認の項目もありません。

主な記述は、提出された一次実装原文の写しと一致しました。対象は、作成待ち帯の表示、タスクが作られる条件（文法を含む種別、Day25〜28、オリジナル25〜30と以後の周期、先頭3行、20日間の重複防止）、担当による表示範囲、ダッシュボード、「対応済みにする」の動作と権限です。

確認の範囲は次のとおりです。
- CRMソースは非公開のため、今回Webから取り直していません。取得コミット、SHA、日時、12/28の差分なし記録が付いた写しで照合しました。
- 記事内の3リンクは今回開きました。デモは入口ページの確認のみで、認証後の画面は見ていません。
- 表紙、サムネイル、プレビュー、比較画像の5点はReadで確認しました。
- 公開後の本番反映確認は、別工程として未実施です。

指摘はMinor 4件です（帯ラベルが英語画面でも日本語のままである点の明示、ダッシュボード列の表示条件、見出しの「unread」、説明の重複）。本文の別の箇所や日本語ラベルの併記で読者は対象を特定でき、誤った完了操作にもつながらないため、公開を妨げないと判断しました。

Claude session: `43e6fb6a-e31e-4fd0-9513-a6bc807107c5`

### facts-1: Minor / F09

> The Japanese label is **オリジナル課題の作成**, followed by the count.

理由: 最新のtr関数では、英語画面でもこの帯は日本語のまま表示される。「The Japanese label」や手順1の「in Japanese」だと、英語画面には英語ラベルがあると読める可能性がある。タスク名には日本語のままとの注記があるのに、帯にはない。

修正案: "The strip is labelled **オリジナル課題の作成**, followed by the count; it currently appears in Japanese even in the English interface." とし、手順1の "in Japanese" も同じ趣旨にそろえる。

確認根拠: 資料「最新翻訳実装の実行記録」：tr("オリジナル課題の作成 2件")の出力は入力と同じ。render.ts 284行。写しでの照合で、実画面は未閲覧。

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / F05

> Check the teacher table’s **オリジナル課題** column (original assignments), plus the sections **誰のホームにも出ていないもの**

理由: 講師別表の列は、いずれかの講師に該当する件数があるときだけ表示される。文末の "when present" は節だけにかかるようにも読めるため、担当不在で列がない場合に読者が迷う可能性がある。

修正案: "The teacher table shows an **オリジナル課題** column only when at least one teacher has such work. Also check the sections … when they appear." のように、列の表示条件を明記する。

確認根拠: render.ts 1595行（usedColsは件数のある列だけ）と1614行。コミットb89f0eeの写しで、a258e1cとの差分なしの記録あり。

対応状況: 未対応（原稿は変更していない）

### facts-3: Minor / P01

> The count represents preparation work, not unread submissions

理由: 本文と製品が区別しているのは「確認待ち（awaiting review / unreviewed）」であり、未読ではない。既読と確認済みは別の扱いなので、「unread」は用語がずれる。

修正案: "The count represents preparation work, not submissions awaiting review"

確認根拠: 本文の "submitted homework awaiting review"、render.ts 250行のreviewed_at判定、公開中の https://consilegy.com/en/crm/media/b2c/nobody-knows-who-checked-the-homework/ 。

対応状況: 未対応（原稿は変更していない）

### facts-4: Minor / P09

> The details include the submitted assignment number.

理由: 直前の手順2の "The details identify the student and submitted assignment number" と同じ内容で、手順3とも重なる。

修正案: この一文を削除し、"The instruction **カウンセリングメモを元に30個** in the details means …" と続ける。

確認根拠: 原稿「Open the strip and identify the student and task」の手順2、手順3、直後の段落。プレビュー画像でも確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: 本文の数値（Day 25–28、25–30、55–60、30個1組、先頭3行、20日）はhomework.tsのreachedTopicsAlert、parseAssignmentNumber、TOPICS_DEDUPE_DAYS、detail文字列と一致。12/28の写し（a258e1c、SHAは旧抜粋と同一）で照合した。統計・金額の主張はない。
- F02 / 問題なし: 根拠は製品の実装原文（render.ts、homework.ts、webhook、task route、authz、html-en）という一次資料で、取得元URL、コミット、SHA、日時、手段の記録がある。非公開リポジトリのため今回のWeb再取得はしておらず、写しでの照合である。
- F03 / 問題なし: Revenue CRM、LINE、ボタン名Mark as done / Not assigned to me、役割名Manager / Operations / Officeは、html-enの辞書と既刊記事の表記に一致。人名はない。
- F04 / 問題なし: 公開日2026-12-28は原稿とプレビューで一致。20日の重複防止など時間に関する記述もコードと矛盾しない。
- F05 / 問題あり: 仕様は12/28時点の最新mainと差分なしの記録がある写しに一致。ただしダッシュボードの列が条件付き表示である点が読み取りにくい（F05のMinor指摘）。料金・法律の記述はない。
- F06 / 該当なし: 外部文献の引用文はない。画面ラベルと指示文「カウンセリングメモを元に30個」は実装の文字列と一致する。
- F07 / 問題なし: /en/crm/media/b2c/の担当割り当て記事と提出確認記事を今回WebFetchで開き、リンク文と内容の一致を確認。デモURLも開き、オンラインスクールの入口があることを確認（認証後の画面は未閲覧で、本文はその内容を断定していない）。本記事の公開URLは公開前のためプレビューで確認した。
- F08 / 該当なし: 業界順位、導入社数などの宣伝的主張はない。
- F09 / 問題あり: 条件、表示範囲、完了操作の説明はコードと整合する。ただし帯のラベルが英語画面でも日本語表示であることが明示されていない（F09のMinor指摘）。
- F10 / 問題なし: 架空の生徒、事例、調査、実績はない。Day 25、Original 25は番号の書式例として示されている。
- F11 / 問題なし: 仕様の説明と運用上の助言（合意した保管・受け渡し手順の確認、未完了を閉じない）が区別できる。閉じ忘れのリスクは推奨の理由として述べられ、統計的事実を装っていない。
- F12 / 問題なし: 不確かな点はmayで限定されている。Completed tasksの非表示も「this list」に範囲を限定しており、taskRowsのstatus=openと一致する。
- P01 / 問題あり: タイトル、見出し、本文の趣旨は一致。見出しの「unread submissions」が本文の「awaiting review」と用語上ずれる（P01のMinor指摘）。
- P02 / 問題なし: 数値、日付、固有名詞をソースの写しとプレビューで照合し、本文の3リンクは今回開いた。公開後の本番確認は別工程。
- P03 / 問題なし: 本文とプレビューに仮置き文や未確定の表記はない。
- P04 / 問題なし: 第三者の文章の引用・転載はない。写真は生成画像という提出記録があり、実在の顧客や社員、製品画面として表示していない。
- P05 / 問題なし: 製品の操作解説で外部の統計や文献に依拠していない。関連する手順は内部リンクで示し、frontmatterにsourcesを記録している。
- P06 / 問題なし: 表紙（木のトレイで色紙を仕分ける女性）とサムネイルをReadで確認。手や顔に目立つ不自然さはなく、見出し文字や顔の欠けもない。比較画像の明るい基調にも合う。プレビューのタイトル、日付、署名、画像、本文は原稿と一致。altは空で装飾扱い（テンプレートはaria-hidden）。
- P07 / 問題なし: 本人の見解や体験として述べる箇所はない。署名は組織名義のRevenue CRM Customer Supportで、本人監修の表示はない。
- P08 / 問題なし: 体験談や実績の記述はなく、画面を実際に操作したという主張もない。
- P09 / 問題あり: 生徒名と提出番号が詳細に含まれる説明が3か所で重なる（P09のMinor指摘）。章全体の重複はない。
- P10 / 問題なし: 組織サポートの解説文体で一貫し、著者表示は実際の関与と一致する。本人確認済みという表示はない（本人の確認は行われていない）。

Claude明示判定: 要確認

## 編集レビュー

判定は要確認で、現状では公開OKにできません。未解決は1件です（R09、Major）。英語画面のDashboardで、講師別表の列が本文どおり「オリジナル課題」と表示されるかを確認できません。添付の翻訳辞書EXTRAにこの語はありませんが、参照先のi18n-data.tsは未添付で、tr()の実行記録も別の3文字列だけです。この1語を同じ方法でtr()に通し、結果に合わせて本文を確定してください。

それ以外に、Criticalや誤りと判断した事実記述はありません。作成条件（文法を含む種別、Day25〜28、Original 25〜30と以後の30ごと、先頭3行、20日以内は再作成しない）、担当範囲、Mark as doneの挙動は、添付の一次実装の写しと一致しました。残るMinor 7件は改善任意で、単独では公開を妨げません。

確認の範囲:
- 内部リンク2本は、今回Webで開いて内容を確認しました。
- デモ一覧ページは開きましたが、認証後の画面は未確認です。
- 非公開のCRMソースは今回Webで再取得していません。取得元URL・コミット・SHA・日時が付いた原文の写しで照合しました。
- 表紙、サムネイル、実ビルドのプレビュー、比較画像2枚はReadで確認し、本文・日付・署名との不一致や目立つ不自然な描写はありませんでした。
- 公開後の本番反映確認は別工程で、未実施です。

Claude session: `7d91516e-51f4-45e3-a4f6-0bf869ab55c5`

### editorial-1: Major / R09

> Check the teacher table’s **オリジナル課題** column (original assignments)

理由: 未確認の表示です。英語画面はtranslateHtmlEnで表の見出しも翻訳します。他の列名の多くはEXTRAに英訳がありますが、「オリジナル課題」はEXTRAに無く、次に参照するdict（i18n-data.ts）は添付されていません。dictに英訳があると、読者は本文の日本語の列名を見つけられません。

修正案: 最新のi18n-data.tsを使い、ほかの3文字列と同じ方法でtr("オリジナル課題")を実行して記録してください。日本語のままなら本文は変えません。英訳が返る場合は、その英語の列名を本文に示してください。

確認根拠: 添付のrender.ts 1559・1614行、html-en.ts 12–183行と276–293行。実行記録は別の3文字列のみ。取得元は https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/src/school-app/lib/html-en.ts（今回Webでは再取得していません）。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / C11

> On Home, choose the original-assignment preparation strip, labelled **オリジナル課題の作成** in Japanese.

理由: 「in Japanese」だと、英語画面では英語ラベルが出るように読めます。実行記録では帯のラベルは英語画面でも日本語のままです。本文がこの点を明記しているのは、タスク名についてだけです。

修正案: On Home, choose the strip labelled **オリジナル課題の作成** (original-assignment preparation). This label currently stays in Japanese in the English interface.

確認根拠: 添付の翻訳実行記録で、「オリジナル課題の作成 2件」の出力は入力と同じ。render.ts 284行。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / R10

> Work for a student with no teacher assigned may appear for school administrators. Ask the school’s operations staff to check the student, lesson type and teacher assignment.

理由: 担当のいない生徒の分が出るのは、実装上owner/admin（ManagerとOperations）の画面です。「school administrators」では、Officeを含むのか分かりません。また、この行を見るOperations担当者に「operations staffに頼む」と案内することになります。

修正案: Work for a student with no teacher assigned appears for the Manager and Operations roles. If you see it, check the student and lesson type, and assign a teacher for that lesson type (or ask whoever handles assignments at your school).

確認根拠: 添付のsupabase.ts 386–499行、authz.ts 132行、render.ts 109–110行・2213–2219行。役割名は https://consilegy.com/en/crm/media/b2c/nobody-knows-who-checked-the-homework/ を今回確認。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / S05

> The details include the submitted assignment number.

理由: 手順2の「The details identify the student and submitted assignment number.」と同じ内容で、手順3とも重なります。

修正案: この一文を削除し、「The instruction **カウンセリングメモを元に30個** …」から段落を始めてください。

確認根拠: 原稿の手順2・3と直後の段落。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / C02

> means to prepare 30 items using the counselling notes, not a single question.

理由: 「30 items」では作る対象が分かりにくく、「not a single question」も唐突です。実装の英語タイトルはtopicsと呼んでいます。

修正案: means to prepare 30 original topics based on the counselling notes.

確認根拠: 添付のhomework.ts 293–294行（title_enは「Create original topics」、detailは「30個」）。title_enは画面に表示される文言ではありません。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / R05

> If the action reports a failure or connection error, reload and check whether the work is still listed rather than assuming it completed.

理由: 失敗時、ボタンの文字は「失敗」または「通信エラー」に変わります。これはブラウザ側で設定する文字列なので、英語画面でも日本語で出ると読み取れます。英語の読者は失敗と気づけない可能性があります。

修正案: If the button changes to **失敗** (failed) or **通信エラー** (connection error), reload and check whether the work is still listed.

確認根拠: 添付のMockShell.tsx 1125–1137行と、サーバー側でHTMLを翻訳するpage.tsx 85–86行。実画面では未確認。

対応状況: 未対応（原稿は変更していない）

### editorial-7: Minor / C08

> Do not close an unfinished item merely to acknowledge that you saw it.

理由: 誤って閉じると、同じ生徒の同じ種類の準備タスクは、直前の作成から20日以内は作り直されません。本文は20日の条件を別の章で述べるだけで、この影響に結び付けていません。

修正案: 直後に次の一文を加えてください。Closing it early does not bring it back: the same preparation task is not created again within 20 days of the last one.

確認根拠: 添付のhomework.ts 277–287行（statusを問わず直近のcreated_atで判定）。

対応状況: 未対応（原稿は変更していない）

### editorial-8: Minor / R08

> This guide applies to schools where these preparation tasks are already appearing.

理由: 直後の章ではタスクの作成条件を詳しく説明し、後ろの章では帯が出ない場合も扱うため、この限定は読者を戸惑わせます。また、見出しだけでは作成条件がどこにあるか分かりません。

修正案: この一文を削除するか、対象を示す表現に改めてください。作成条件の段落には「When a preparation task is created」などの小見出しを付けると探しやすくなります。

確認根拠: 原稿の導入と第1章。プレビュー画像でも見出し構成を確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名の「Homeから準備作業を見つける」は、導入と手順（帯→Tasks）の内容と一致する。render.tsのtopicsBannerとも整合する。
- S02 / 問題なし: 冒頭2段落で、確認と作成が別の仕事であること、Home上部の帯を開けばよいことを示している。
- S03 / 問題なし: 帯の意味、開き方、担当範囲、完了操作の順で、必要な情報を優先している。
- S04 / 問題なし: 見出しは、件数の意味→特定→完了→最初の一歩の順でつながる。
- S05 / 問題あり: 詳細に番号と生徒名があるという説明が、手順2・手順3・直後の段落で重複する（S05の指摘）。
- S06 / 問題なし: 作成条件と担当範囲に十分な分量があり、最後の章は短い。不自然な均等化はない。
- S07 / 問題なし: 説明段落、番号付き手順、注意事項と、章ごとに構成が異なる。
- S08 / 問題なし: 確認と作成を分ける主張は、別の件数と別のタスクという実装（render.ts、homework.ts）に支えられている。
- S09 / 問題なし: 因果や相関の主張はない。完了操作が成果物の完成を示さないことも区別している。
- S10 / 問題なし: 導入は短く、一般論による水増しはない。局所的な重複はS05で扱う。
- S11 / 問題なし: 担当割り当てと課題確認は関連記事へのリンクに留め、脱線していない。
- S12 / 問題なし: 最後の章は「1件を確かめる」という次の行動を示し、単純な要約ではない。
- C01 / 問題なし: 件数や条件は25–28、25–30、20日、3行と具体的で、曖昧語の過用はない。
- C02 / 問題あり: 「30 items」が何を30個作るのか分かりにくい（C02の指摘）。
- C03 / 問題なし: 自分のHomeに帯が無くても学校全体に作業が無いとは限らないなど、実務上の示唆がある。
- C04 / 問題なし: 実装の分析に基づき、確認完了と教材準備を分ける視点がある。体験の創作はない。著者表示は組織名義。
- C05 / 問題なし: 作成条件、番号の2系統、担当不在時の見え方という固有の判断材料がある。
- C06 / 問題なし: Day 25、Original 25、55–60の例が条件の理解に役立つ。homework.tsの関数本体と一致する。
- C07 / 問題なし: 架空の事例を実話として扱う箇所はない。
- C08 / 問題あり: ボタンが生成や送信をしないことは明記されている。誤って完了した場合の影響が結び付けられていない（C08の指摘）。
- C09 / 問題なし: スクール職員向けの深さで、日本語ラベルに英語の説明が添えられている。LINEを使う日本の学校という文脈にも合う。
- C10 / 問題なし: なぜ別の仕事か、なぜ帯が出ないことがあるかを説明しており、scopeToMyTypesとcanCloseTaskの挙動と一致する。
- C11 / 問題あり: 手順と判断基準はある。帯のラベルが英語画面でも日本語のままであることが手順1では分からない（C11の指摘）。
- R01 / 問題なし: 文章課題を使うスクール版の利用校が対象と分かる。
- R02 / 問題なし: 準備待ちがどこにあり、誰の分で、どう閉じるかに答えている。
- R03 / 問題なし: 冒頭で見落としの問題と帯の存在が伝わる。
- R04 / 問題なし: 全体は短く、離脱を招くほどの冗長さはない。
- R05 / 問題あり: 失敗や通信エラーが画面にどう表示されるかの説明がない（R05の指摘）。
- R06 / 問題なし: 文法、各日本語ラベル、30個の指示に英語の説明がある。LINEは日本の学校向けの文脈で読める。
- R07 / 問題なし: 番号の具体例と、確認待ち件数との比較が理解を助ける。
- R08 / 問題あり: 作成条件が見出しから分からず、対象を限定する一文とも噛み合いにくい（R08の指摘）。
- R09 / 要確認: 英語画面でDashboardの列名が日本語の「オリジナル課題」のまま表示されるかが未確認（R09の指摘）。i18n-data.tsの辞書が未添付で、認証画面にも入れていない。
- R10 / 問題あり: 準備と引き渡しの後に閉じるという行動は明確。担当外の行を見た人が誰に頼み何をするかは曖昧（R10の指摘）。
- R11 / 問題なし: 関連記事2本は今回開いて内容の一致を確認した。デモ一覧ページにスクール版があることも確認し、閲覧のみという注意もある。認証後の画面は未確認。

Claude明示判定: OK

## 校正・推敲

総合判定はOKです。未解決のCritical・Majorはなく、要確認の項目もありません。指摘はすべてMinor（指示語、重複、用語の揺れ、画面表現の補足）です。どれも対象タスクの特定や完了操作を誤らせるものではないため、公開を妨げないと判断しました。直すなら、「This opens…」「It is separate…」の指示語と、課題番号説明の重複を先に対応するとよいでしょう。

照合した内容：
- 課題番号の条件（Day 25〜28、25〜30と55〜60）、先頭3行、20日の重複抑止
- 表示と担当の範囲、Dashboardの区分、完了ボタンの挙動、権限
- 英語画面で日本語のまま残るタイトル

照合方法の区別：CRMの根拠は、提出された一次原文の写し（取得元URL・コミット・日時・SHA付き）で確認しました。非公開GitHubは今回Webで再取得していません。render.tsなどは12/16取得分で、12/28記録の「差分なし」に依拠しています。関連記事2本とデモ入口は、今回WebFetchで開いて確認しました。

画像とプレビュー：提出画像5点を開いて確認しました。デモの認証後画面は見ていませんが、本文はその画面を確認したとは述べていません。公開後の本番反映確認は別工程で、未実施です。

Claude session: `ad6da8a2-60f7-4cab-8ae3-b8346b15f09b`

### copy-1: Minor / J14

> This opens the task list, not a list filtered to preparation work, so distinguish it from the other entries.

理由: 手順2の末尾にあるため、This が直前の「詳細」の文を指すように読めます。実際に指すのは、手順1で帯を選ぶ操作です。

修正案: 手順1の末尾へ移し、「The strip opens the full task list, not a list filtered to preparation work.」とする。手順2には「Distinguish preparation tasks from the other entries by their titles.」を残す。

確認根拠: render.ts 284行の帯は go('tasks') で、タスク画面は1012〜1024行で全件を表示する。提出された原文写しで確認。https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/src/school-app/lib/render.ts（Web再取得はしていない）

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J14

> It is separate from the count of submitted homework awaiting review.

理由: 直前の段落は20日間の重複抑止で終わっています。段落冒頭の It が何を指すのか、すぐには分かりません。

修正案: 「The preparation count is separate from the count of submitted homework awaiting review.」

確認根拠: 本文の文脈による判断。render.ts では topicsTasks の件数（263〜284行）と unreviewed の件数（250行、304行）が別に計算されている。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J16

> The details include the submitted assignment number.

理由: 手順2の「The details identify the student and submitted assignment number.」と同じ内容の繰り返しです。

修正案: この文を削除し、段落を「The instruction カウンセリングメモを元に30個 …」から始める。

確認根拠: 本文内の比較。詳細欄の構成は homework.ts 294行。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J08

> means to prepare 30 items using the counselling notes, not a single question.

理由: not a single question は「質問が一つもない」という慣用の読みもできます。question という語も、ここまで出てきていません。

修正案: 「means to prepare a set of 30 items, rather than just one, using the counselling notes.」

確認根拠: homework.ts 294行の「カウンセリングメモを元に30個」。原文写しで確認。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J23

> The count represents preparation work, not unread submissions

理由: 本文で対比しているのは「未確認（awaiting review）」の提出です。unread（未読）はLINEの既読と混同しやすく、本文の用語とも揃いません。

修正案: 「The count represents preparation work, not submissions awaiting review」

確認根拠: render.ts 250行は reviewed_at の無い提出を数えている。関連記事も既読と確認済みを区別している。https://consilegy.com/en/crm/media/b2c/nobody-knows-who-checked-the-homework/

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J23

> Work for a student with no teacher assigned may appear for school administrators.

理由: school administrators、operations staff、Manager, Operations or Office と呼び方が混在し、誰の画面に出るのかが少し分かりにくいです。

修正案: 「may appear for people in the Manager and Operations roles.」

確認根拠: authz.ts 132行の ADMIN は owner と admin。supabase.ts 386〜389行。関連記事も Manager と Operations と表記している。https://consilegy.com/en/crm/media/b2c/nobody-knows-who-checked-the-homework/

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J23

> using the counselling notes

理由: 英語UIと同じメディアの既刊は、米国式の Counseling を使っています。

修正案: 「counseling notes」

確認根拠: html-en.ts の「カウンセリング」は "Counseling"。https://consilegy.com/en/crm/media/b2c/nobody-is-assigned-to-each-student/

対応状況: 未対応（原稿は変更していない）

### copy-8: Minor / P01

> On Home, choose the original-assignment preparation strip, labelled **オリジナル課題の作成** in Japanese.

理由: この帯は英語表示でも日本語のままです。in Japanese だけだと、英語表示には英語ラベルがあるように読めます。タスクのタイトルには「英語画面でも日本語」と書いてあり、説明が揃っていません。

修正案: 「labelled **オリジナル課題の作成** (this label also stays in Japanese in the current English interface).」冒頭の「The Japanese label is」も合わせて調整する。

確認根拠: 提供された翻訳実装の実行記録で、「オリジナル課題の作成 2件」は出力が変わらない。html-en.ts の tr 関数の原文写しとも整合する。

対応状況: 未対応（原稿は変更していない）

### copy-9: Minor / P01

> Open the task details before deciding what is complete.

理由: タスク画面では詳細が行に直接表示され、開く操作はありません。読者が詳細を開くボタンを探すおそれがあります。

修正案: 「Read the task details before deciding what is complete.」

確認根拠: render.ts 1022行は title と detail を同じカード内に表示する。原文写しで確認。https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/src/school-app/lib/render.ts（Web再取得はしていない）

対応状況: 未対応（原稿は変更していない）

### copy-10: Minor / P01

> Check the teacher table’s **オリジナル課題** column (original assignments)

理由: この列は、いずれかの講師に該当タスクがある場合だけ表示されます。本文の when present は後の2区分にかかるように読めるため、列が無いと読者が迷う可能性があります。

修正案: 「Check the teacher table’s **オリジナル課題** column (original assignments), if it is shown, plus …」

確認根拠: render.ts 1595行の usedCols は、件数のある列だけを残す。原文写しで確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 日本語の文末表現の項目。本文は英語で、英語でも過度なぼかし表現の反復はない。
- J02 / 問題なし: 末尾の「Start with one preparation item」は具体的な行動とデモの注意で締めており、定型の締めはない。
- J03 / 問題なし: 冒頭は確認と準備が別作業であるという課題から始まり、時代背景などの前置きはない。
- J04 / 問題なし: Also、Furthermore などの接続語の連続はない。
- J05 / 問題なし: important などの強調語の反復はない。
- J06 / 問題なし: 過剰な共感や丁寧表現はない。
- J07 / 問題なし: 誇張表現はない。
- J08 / 問題あり: 「30 items…, not a single question」が不自然。J08の指摘を参照。
- J09 / 問題なし: separate がやや重なるが、確認作業と準備作業を区別する文脈で使われ、理解を妨げない。
- J10 / 該当なし: 日本語の語尾連続の項目。本文は英語。
- J11 / 問題なし: 最も長い段落内の文も一読で追える長さ。
- J12 / 問題なし: 各文の主張は概ね一つで、条件は文を分けて書かれている。
- J13 / 問題なし: 全段落で主語と動詞の対応を確認した。
- J14 / 問題あり: 手順2の This と、第1章の It の指示先が離れている。J14の指摘2件を参照。
- J15 / 問題なし: 目立つ冗長な言い回しはない。内容の繰り返しはJ16で扱う。
- J16 / 問題あり: 詳細に提出番号が含まれることを2回述べている。J16の指摘を参照。
- J17 / 問題なし: 不自然な断片文や疑問形の多用はない。
- J18 / 問題なし: 原稿とプレビューで、一文ごとの機械的な改行がないことを確認した。
- J19 / 問題なし: 作成条件、確認との違い、担当範囲、完了操作が段落ごとにまとまっている。
- J20 / 問題なし: 箇条書きは3段階の操作手順だけ。
- J21 / 問題なし: 本文とプレビューに誤字脱字は見当たらない。日本語のUI文字列は render.ts と homework.ts の原文と一致する。
- J22 / 該当なし: 敬体・常体は日本語の項目。本文は英語。
- J23 / 問題あり: unread と review、管理者の呼び方、counselling の綴りに揺れがある。J23の指摘を参照。
- J24 / 問題なし: Day 25–28、25–30、55–60、30 items、20 days の表記は一貫している。
- J25 / 問題なし: Revenue CRM、LINE、Home、Tasks、Dashboard、Mark as done の大文字・小文字は適切。
- J26 / 問題なし: 読者は利用中のスクール担当者。文法などの日本語ラベルには英訳が添えられている。
- J27 / 問題なし: 語句レベルの二重表現はない。説明の重複はJ16とP09で扱う。
- J28 / 問題なし: 引用符とアポストロフィは曲線形で統一され、ダッシュと括弧の使い方も揃っている。
- P01 / 問題あり: タイトル、見出し、本文の主旨は一致している。画面表現の補足としてP01の指摘（Minor）3件がある。
- P02 / 問題なし: 数値条件は homework.ts の関数本体と一致し、呼び出し元は webhook の原文で確認した。関連記事2本とデモ入口は今回開けた。日付は2026-12-28でプレビューと一致。CRM原文は写しでの照合で、Web再取得ではない。
- P03 / 問題なし: 仮置き文はない。認証後のデモ画面を確認したという記述もなく、操作の説明は実装原文で裏付けられる。
- P04 / 問題なし: 外部からの引用・転載はない。表紙は提供記録上、APIで生成した業務イメージ写真で、実在の顧客や社員として扱っていない。
- P05 / 問題なし: 自社製品の操作説明で、外部統計はない。実装の出典は front matter の sources に記録され、関連操作への内部リンクがある。
- P06 / 問題なし: 表紙、サムネイル、プレビュー、比較画像2点を確認した。紙を仕分ける人物は準備作業のイメージと合い、手や顔に破綻はない。サムネイルの文字と顔は切れていない。共通実装は alt 空と aria-hidden で装飾扱い。
- P07 / 問題なし: 本人の意見や方針を追加していない。署名は組織名義の Revenue CRM Customer Support。
- P08 / 問題なし: 架空の事例、体験、実績はない。
- P09 / 問題あり: タスク詳細の内容が手順2、手順3、直後の段落で重なる。J16の指摘を参照（Minor）。
- P10 / 問題なし: 本人監修や人間レビュー済みとは表示していない。組織名義の実務ガイドとして文体は一貫している。本人確認済みという意味の判定ではない。

