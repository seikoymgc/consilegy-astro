# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261217/src/content/crm-media/en/original-assignment-preparation-waits-unnoticed.md
原稿SHA256: `27834207143a163dce4f8aac61329b81c1c48b9de91642d3515673aaed10a367`
実行日時: 2026-12-28T07:05:11.491576+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証の判定はOKです。Critical・Majorはなく、Minorが4件あります。

**照合できた内容**
- 作成条件（文法を含む種別、Day 25〜28、オリジナル25〜30と以降の30件ごと、先頭の空でない3行、20日の重複抑止）。
- 画面の挙動（帯からタスク一覧への移動、担当別の表示、担当外の扱い、ダッシュボードの権限と見出し、「対応済みにする」の処理）。
- いずれも添付の一次実装原文（取得元URL・コミット・SHA・取得日時あり）と一致しました。

**確認手段の区別**
- 非公開GitHubは今回WebFetchで404でした。ソースは原文の写しでの照合であり、Webで再取得はしていません。
- 内部リンク2本とデモ入口ページは、今回Webで実際に開きました。
- デモのログイン後の画面は未確認です。記事は画面写真を載せず、操作の根拠は実装原文です。
- 提供画像5点はすべて開きました。
- 本番反映は公開後の別工程で、実施していません。

**Minorを残してもOKとする理由**
4件は表示言語の補足、役割名の具体化、言い回し、重複です。数値・条件・操作結果の誤りではありません。必要な日本語ラベルは本文に示されており、読者は該当の帯とタスクを見つけられます。そのため公開を妨げないと判断します。

本人（人間）の監修は受けていません。著者表示は組織名義です。

Claude session: `4ad50d5a-3c32-481a-a10d-3e55be19918c`

### facts-1: Minor / F09

> The Japanese label is **オリジナル課題の作成**, followed by the count.

理由: 英語表示でも帯は日本語のまま（件数も「件」）。本文はタスク題名については英語画面でも日本語と明記しているが、帯にはその説明がなく、日本語表示のときだけのラベルと読める。失敗時の表示（失敗／通信エラー）もクライアント側の日本語固定。

修正案: 英語のまま "The label stays in Japanese even with the display set to English: **オリジナル課題の作成**, followed by the count (for example, 2件)." とする。任意で、失敗の説明に (失敗 or 通信エラー) を添える。

確認根拠: 添付の翻訳実行記録で「オリジナル課題の作成 2件」が未変換。render.ts 283-285行、MockShell.tsx 1125-1137行、html-en.ts。取得元 https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/src/school-app/lib/render.ts （今回は写しで照合）

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / F09

> Open the task details before deciding what is complete.

理由: タスク一覧では詳細が題名の下に常に表示され、詳細を開く操作はない。読者が開くボタンを探す可能性がある。

修正案: "Read the task details before deciding what is complete." とする。

確認根拠: render.tsのtasks()（1011-1037行）は題名、詳細、ボタンを同じ行に直接描画し、行を開く処理がない（添付原文で照合）。

対応状況: 未対応（原稿は変更していない）

### facts-3: Minor / F03

> Work for a student with no teacher assigned may appear for school administrators.

理由: 担当なしの生徒のタスクがHomeに出るのはManagerとOperationsの役割。「school administrators」は画面の役割名ではなく、Office（管理部）の利用者が自分も含まれると誤解し得る。

修正案: "Work for a student with no teacher assigned appears for people in the Manager and Operations roles." とする。

確認根拠: authz.tsのADMIN=[owner, admin]、supabase.tsのtaskScopeWithUnassigned（添付原文）。役割名の対応は公開中の https://consilegy.com/en/crm/media/b2c/nobody-knows-who-checked-the-homework/ の原稿写しとも整合する。

対応状況: 未対応（原稿は変更していない）

### facts-4: Minor / P09

> The details include the submitted assignment number.

理由: 直前の手順2に「The details identify the student and submitted assignment number.」があり、同じ説明の繰り返し。

修正案: この一文を削除し、"In the details, the instruction **カウンセリングメモを元に30個** means …" と続ける。

確認根拠: 本文内の照合（手順2と直後の段落）。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: 本文第2節のDay 25–28、25–30、55–60、20日、30個、先頭3行を、homework.tsのreachedTopicsAlert、parseAssignmentNumber、raiseTopicsTaskの関数本体と照合し一致。統計や金額の主張はない。
- F02 / 問題なし: 根拠は製品の一次実装原文（render.ts、homework.ts、webhook、task/route.ts、authz.ts、supabase.ts、html-en.ts）で、取得元URL・コミット・SHA・取得日時がある。GitHubは今回WebFetchで404のため、写しでの照合。
- F03 / 問題あり: Manager、Operations、Office、Revenue CRM、LINEの表記は実装と一致する。ただし「school administrators」は画面の役割名ではなく、Officeと混同し得る（F03のMinor）。
- F04 / 問題なし: 公開日2026-12-28はプレビュー表示と一致。20日の重複抑止や30件周期の説明に時系列の矛盾はない。
- F05 / 問題なし: 12/28取得の記録で、CRM main a258e1c9と、引用ファイルがb89f0eeから差分なしであることが示されている。homework.tsとwebhookはa258e1c9の原文。料金や法制度の主張はない。Webでの再取得はしていない。
- F06 / 問題なし: 引用したUI文字列（オリジナル課題の作成、オリジナル課題を作る、追加のオリジナル課題を作る、カウンセリングメモを元に30個、ダッシュボードの列名と2つの見出し、Mark as done、Not assigned to me）はrender.ts、homework.ts、html-en.tsと一致。
- F07 / 問題なし: nobody-is-assigned-to-each-studentとnobody-knows-who-checked-the-homeworkの英語版を今回開き、題名と内容がリンク文に合うことを確認。デモURLも開け、メールアドレスで入る入口が表示された。ログイン後の画面は未確認だが、本文はその内容を断定していない。
- F08 / 該当なし: 順位、導入数、普及度などの主張が本文にない。
- F09 / 問題あり: 作成条件、担当別の表示範囲（scopeToMyTypesとfetchAll）、完了処理は正しい。英語表示でも帯が日本語のままである点の不記載と、「Open the task details」という画面にない操作を思わせる表現がある（いずれもF09のMinor）。
- F10 / 問題なし: 架空の事例、人物、調査、実績はない。Day 25やOriginal 25は入力書式の例で、実装の条件に基づく。
- F11 / 問題なし: 製品の挙動と運用上の助言（保存・受け渡し手順の確認、未完了なら閉じない）が文面上区別できる。本人の体験や見解としては書いていない。
- F12 / 問題なし: 出所のない情報の断定はない。不確実な箇所は「may」で限定し、担当外や担当なしの扱いは実装で裏付けられる。
- P01 / 問題なし: タイトル、4つの見出し、本文は、Homeから準備タスクを見つけて確認し完了するという内容で一貫する。
- P02 / 問題なし: 数値、日付、固有名詞、UI文字列、内部リンク2本とデモURLを確認した。確認手段の区別はsummaryに記載。
- P03 / 問題なし: 本文とプレビューに仮置き文や未記入はない。本文の機能主張は添付原文で照合できた。
- P04 / 問題なし: 第三者の文章の引用や転載はなく、引用は自社製品のUI文字列のみ。画像は資料上Recraftで生成した業務イメージで、実在の顧客や社員、製品画面として提示していない。
- P05 / 問題なし: 外部の統計や文献に依拠する主張がなく、製品挙動はfrontmatterのsourcesに実装ファイルが記録されている。関連手順は内部リンクで示している。
- P06 / 問題なし: 表紙、サムネイル、プレビュー、比較画像2点を開いた。紙を仕分ける女性の写真に目立つ不自然さはない。サムネイルの見出し「The next assignment is still waiting」は本文冒頭と合い、文字と顔の欠けもない。画像は装飾扱いで、操作の証拠にしていない。
- P07 / 問題なし: 本人の発言や意図として追加した主張はない。助言は組織名義の操作説明の範囲に収まる。
- P08 / 問題なし: 体験、実績、画面を実際に操作したという記述の創作はない。
- P09 / 問題あり: 詳細に課題番号が含まれることの説明が、手順2と直後の段落で重複している（P09のMinor）。
- P10 / 問題なし: 著者はRevenue CRM Customer Support（組織）で、資料の関与の説明と矛盾しない。本人監修や人間レビュー済みの表示はなく、本人確認済みとも扱わない。

Claude明示判定: OK

## 編集レビュー

総合判定はOKです。CriticalとMajorはなく、要確認の項目もありません。指摘はMinor 5件です（英語画面でも帯のラベルが日本語であることの明示、番号確認の重複文と「item」の使い分け、失敗表示、役割と種別の呼び方、20日間の重複抑止の範囲）。いずれも対象の帯、タスク、完了操作を取り違えさせるものではなく、必要な日本語文字列と条件の骨子は本文にあるため、公開を妨げないと判断しました。

確認範囲は次のとおりです。
- 実装の主張は、提出されたCRM一次原文の写し（main b89f0ee、a258e1c、取得日時とSHAの記録あり）と照合しました。非公開リポジトリは今回Webで再取得していません。
- 本文の内部リンク2件とデモ一覧ページは、今回実際に開きました。
- 表紙、サムネイル、実ビルドのプレビュー、比較画像2枚はReadで確認し、不自然な描写や本文との矛盾は見当たりませんでした。
- 認証後のデモ画面は未確認です。本文はデモに帯が必ず出るとは主張していません。
- 公開後の本番反映確認は別工程で、公開前の今回は実施していません。
- 本人監修や人間レビュー済みという表示はありません（署名は組織名義）。

Claude session: `d3163ff2-0508-4bf3-b776-86ca5257d5a7`

### editorial-1: Minor / R05

> On Home, choose the original-assignment preparation strip, labelled **オリジナル課題の作成** in Japanese.

理由: 「in Japanese」は、英語画面には別の英語ラベルがあるように読める。実際には、英語画面でもこの帯は件数の「件」を含めて日本語のまま表示される。タスク名については本文が明記しているが、帯にはその説明がない。

修正案: On Home, choose the original-assignment preparation strip. It is labelled **オリジナル課題の作成**, even in the current English interface. 導入の「The Japanese label is」も同じ趣旨にそろえる。

確認根拠: 資料の翻訳実行記録で「オリジナル課題の作成 2件」は入力と出力が同じ。render.ts 283-284行。提出された写しで照合し、今回Webでの再取得はしていない。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / S05

> The details include the submitted assignment number.

理由: 直前の手順2「The details identify the student and submitted assignment number.」と同じ内容の繰り返し。また、この段落の「30 items」（教材30個）と、最後の章の「one preparation item」（タスク1件）で、itemが別の意味になっている。

修正案: この1文を削る。最後の章は「Start with one preparation task」とし、「for one item」を「for one task」にする。

確認根拠: 本文の手順2、直後の段落、最後の章の比較。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / R05

> If the action reports a failure or connection error, reload and check whether the work is still listed rather than assuming it completed.

理由: 実装では、ボタンの文字が日本語の「失敗」「通信エラー」に置き換わる。英語画面の読者は、それが失敗の表示だと気づきにくい可能性がある。

修正案: If the button changes to **失敗** (failed) or **通信エラー** (connection error), reload and check … 。実画面で英語化されていないことを確認したうえで反映する。

確認根拠: MockShell.tsx 1125-1137行（提出された写し）。認証後の実画面は未確認。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R06

> If the writing lesson type has no teacher, review that student’s grammar teacher assignment on their profile.

理由: writing lesson typeとgrammarが同じものを指すことが明示されていない。前の段落のschool administratorsも、後で挙げるManager、Operations、Officeのどれを指すのか分かりにくい（担当のいない生徒の分がHomeに出るのはOfficeを含まない）。

修正案: 「the grammar (文法) lesson type used for writing」に呼び方をそろえる。「school administrators」は「people in the Manager or Operations role」にする。

確認根拠: authz.ts 132-134行、supabase.ts 386-388行、homework.ts 228行、関連記事nobody-is-assigned-to-each-student（今回取得）。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / C08

> The same preparation task for the same student is not created again within 20 days.

理由: 実装はタスク名（教科書系かオリジナル系か）で重複を判定し、番号は見ない。「same preparation task」だけでは、20日以内にOriginal 26を提出すると新しいタスクが出るのかどうかが読み取りにくい。

修正案: Within 20 days, the same student gets no second task in the same series (textbook or original), even if the number has changed.

確認根拠: homework.ts 261-287行（studentId、kind、titleで直近の作成日を照合）。提出された写しで確認。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: タイトルの「Homeから教材作成の仕事を見つける」は、導入、帯の説明、開き方の手順と一致する。
- S02 / 問題なし: 冒頭2段落で、確認済みと次の教材準備は別の仕事であること、Homeの帯から対象者を開くことを答えている。
- S03 / 問題なし: 件数の意味、開き方と対象の特定、完了操作の順で、実務で必要な情報が先に並ぶ。
- S04 / 問題なし: 件数の意味→帯を開く→準備してから完了→最初の1件、と順序がつながっている。
- S05 / 問題あり: 手順2と直後の段落で、詳細に提出番号が載るという同じ説明を繰り返している（S05の指摘参照）。章どうしの役割は分かれている。
- S06 / 問題なし: 発生条件、表示範囲、全校確認という要点に分量があり、最後の章は短い。長さは不自然に均等ではない。
- S07 / 問題なし: 説明段落、番号手順、注意段落、最初の一歩と、章の構造は同一ではない。
- S08 / 問題なし: 「Homeに帯がなくても全校で仕事がないとは言えない」は、render.tsとfetchAllの担当・種別による絞り込みで裏付けられる。ボタンは状態変更のみという点もtask/route.tsと一致する。
- S09 / 問題なし: 相関や因果の主張はない。2つの仕事をまとめると準備を見落としやすい、という記述は運用上の注意にとどまる。
- S10 / 問題なし: 一般論の前置きはなく、冒頭から対象の課題に入っている。
- S11 / 問題なし: 担当設定と提出確認は関連記事へのリンクに分け、本筋から脱線していない。
- S12 / 問題なし: 最後の章は、1件を確認して引き渡しまで開いたままにするという行動の提示で、本文の単純な繰り返しではない。
- C01 / 問題なし: 曖昧語の多用はない。数値条件はDay 25〜28、25〜30、55〜60、3行、20日と具体的で、homework.tsの関数本体と一致する。
- C02 / 問題なし: Day 25、Original 25、オリジナル25の例と、実際の画面文字列を示している。
- C03 / 問題なし: 状態の完了は教材の作成や配布の証拠にならないこと、担当不在で誰のHomeにも出ないことなど、実務上の示唆がある。
- C04 / 問題なし: 組織名義の実装分析として、提出確認と教材準備の区別を示している。体験や本人の見解の創作はない。
- C05 / 問題なし: 発生条件、表示範囲、Dashboardでの全校確認は、この製品固有の判断材料になる。
- C06 / 問題なし: 番号の2系統の例が発生条件の理解に役立つ。
- C07 / 問題なし: 架空の人物や事例を実話として紹介していない。番号例は条件の例示と分かる。
- C08 / 問題あり: 権限、担当条件、ボタンが生成や送信をしないことは示している。ただし20日間の重複抑止が番号単位か系統単位かが曖昧（C08の指摘参照）。
- C09 / 問題なし: すでにこのタスクが出ているスクールの担当者向けで、深さは適切。
- C10 / 問題なし: 2つの仕事を分ける理由、完了前に準備と引き渡しを確認する理由を説明している。
- C11 / 問題なし: 帯→Tasks→詳細→準備→Mark as doneの手順と、未完了なら開いたままにするという判断基準がある。
- R01 / 問題なし: 作文課題を使うスクール版の利用者で、準備タスクが出ている教室という対象が導入に明記されている。
- R02 / 問題なし: どこで見つけ、誰の分かを特定し、いつ完了にするかに答えている。
- R03 / 問題なし: 最初の段落で、確認済みでも次の教材が未準備になり得るという価値が伝わる。
- R04 / 問題なし: 離脱を招くほどの冗長さはない。重複1文はS05のMinorで扱う。
- R05 / 問題あり: 英語画面でも帯の表示と操作失敗時の表示が日本語になる点の説明が足りない（R05の指摘2件）。
- R06 / 問題あり: writing lesson typeとgrammar、school administratorsと役割名の呼び分けが分かりにくい（R06の指摘参照）。
- R07 / 問題なし: 提出確認の件数と準備の件数の対比、番号例が理解を助ける。
- R08 / 問題なし: 3つの主要見出しと最後の見出しで、件数の意味、開き方、完了の順序、最初の行動が分かる。
- R09 / 問題なし: 見出し、番号手順、太字の画面ラベルで探しやすい。実ビルドのプレビューでも確認した。
- R10 / 問題なし: 今日1件を確認し、作業と引き渡しが終わるまで開いておくと明示している。
- R11 / 問題なし: 担当設定と提出確認の関連記事2件とデモ一覧を今回開き、リンク文と内容の一致を確認した。デモは閲覧のみという注意もある。

Claude明示判定: OK

## 校正・推敲

総合判定はOKです。校正・推敲の範囲で未解決のCritical・Major、要確認はありません。残る指摘はすべてMinor（改善任意）で、誤操作や事実誤認には直結しないため公開を妨げないと判断しました。

確認できた範囲は次のとおりです。
- **仕様の照合**：作成条件（文法を含む種別、Day25〜28、オリジナル25〜30の周期、先頭3行、20日間の重複抑止）、表示範囲、完了操作、権限は、添付された一次実装の原文の写しと一致しました。非公開GitHubからの再取得はしていません。
- **リンク**：関連記事2本とデモ入口は、今回WebFetchで開けました。デモの認証後の画面は確認していません。
- **画像**：提出画像5点をReadで確認しました。表紙とサムネイルに不自然な描写や本文との矛盾は見当たりません。プレビューは原稿と合っています。
- **公開後の確認**：本番反映の確認は公開前にはできないため、別工程です。
- **監修表示**：本判定はAIレビューで、本人や人間の監修ではありません。

改善するなら、英語画面でも帯の表示が日本語のままであることの明記と、課題番号に関する反復の整理を優先してください。

Claude session: `201d8089-7e27-42e0-baff-73ed405e45e2`

### copy-1: Minor / P01

> On Home, choose the original-assignment preparation strip, labelled **オリジナル課題の作成** in Japanese.

理由: 「in Japanese」は、英語画面には別の英語ラベルがあるようにも読める。実際は英語表示でもこの帯は日本語のままで、記事はその点をタスクのタイトル接頭辞についてしか述べていない。日本語ラベル自体は示されているため、影響は限定的。

修正案: On Home, choose the original-assignment preparation strip. Its label, **オリジナル課題の作成**, remains in Japanese even in the current English interface.

確認根拠: 添付資料の「最新翻訳実装の実行記録」で、tr("オリジナル課題の作成 2件")の出力が日本語のまま。render.tsのtopicsBanner。実画面は認証できず未撮影で、写しのコードと実行記録による照合。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J16

> The details include the submitted assignment number.

理由: 手順2の「The details identify the student and submitted assignment number.」と手順3の直後に、同じ内容を繰り返している。帯が出ない条件も、第1節と末尾で重ねて述べている（P09）。

修正案: この一文を削除し、次の文を「In the details, the instruction **カウンセリングメモを元に30個** means …」で始める。

確認根拠: 本文「Open the strip and identify the student and task」の手順2・3と直後の段落。外部確認は不要。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J08

> Treating both jobs as one completion makes it easy to finish the review and miss the preparation.

理由: 「as one completion」は英語として不自然。また後段の「not a single question」は、本文に先行しないquestionを持ち出していて唐突。

修正案: Treating the two jobs as a single task makes it easy to finish the review and miss the preparation. 後段は「means to prepare 30 items using the counseling notes.」で終える。

確認根拠: 本文の文章表現の確認。30個という指示はhomework.tsのdetail文字列で照合済み。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J11

> Check the teacher table’s **オリジナル課題** column (original assignments), plus the sections **誰のホームにも出ていないもの** (work absent from everyone’s Home) and **担当の講師がいない生徒の分** (work for students without a teacher), when present.

理由: 日本語ラベル3つと訳語を一文に詰めていて長い。「when present」が列とセクションのどちらにかかるかも分かりにくい（J12も同じ箇所）。

修正案: Check the **オリジナル課題** (original assignments) column in the teacher table. Also check these sections if they appear: **誰のホームにも出ていないもの** (work absent from everyone’s Home) and **担当の講師がいない生徒の分** (work for students without a teacher).

確認根拠: render.tsのdashboard関数。列はusedCols、2つのセクションは該当がある場合だけ表示される。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / J14

> The strip also groups the count by assignment number.

理由: 節の最初の文なので、「also」が何に追加する情報なのかが分かりにくい。

修正案: Below the total, the strip groups the count by assignment number.

確認根拠: render.tsのtopicsBannerは、1行目に合計件数、2行目に番号別の内訳を表示する。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / J23

> using the counselling notes

理由: 製品の英語表示と関連記事は米式の「Counseling」を使っている。

修正案: using the counseling notes

確認根拠: 添付のhtml-en.tsの「カウンセリング」→「Counseling」。今回取得した https://consilegy.com/en/crm/media/b2c/nobody-is-assigned-to-each-student/ の役割名もCounseling。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / J26

> Work for a student with no teacher assigned may appear for school administrators.

理由: 次の段落ではManager・Operations・Officeという役割名を使うため、「school administrators」がどの役割を指すのか分かりにくい。

修正案: Work for a student with no teacher assigned may appear for people in the Manager or Operations role.

確認根拠: 添付のsupabase.tsのtaskScopeWithUnassignedと、authz.tsのADMIN（owner/admin）。今回取得した関連記事2本でも、担当のない生徒の分はManager（とOperations）に出ると説明している。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 「ではないでしょうか」等は日本語特有の項目。英語本文にも同種の曖昧な問いかけの締めは見当たらない。
- J02 / 問題なし: 末尾はデモへの案内と閲覧時の注意で、定型の締め文句はない。
- J03 / 問題なし: 冒頭は提出物の確認と次の教材作成の違いから始まり、時流を述べる前置きはない。
- J04 / 問題なし: Also/Moreover等の接続語の連続使用はない。
- J05 / 問題なし: important/key pointのような強調の反復はない。
- J06 / 問題なし: 過剰な丁寧表現や共感表現はない。
- J07 / 問題なし: 革新性や効果を誇張する語はない。
- J08 / 問題あり: 「as one completion」「not a single question」が英語として不自然。J08のfinding参照。
- J09 / 問題なし: preparationの反復は機能名と対象を示すためのもの。内容の反復はJ16で扱う。
- J10 / 該当なし: 日本語の語尾連続に関する項目で、英語記事には適用しない。
- J11 / 問題あり: Dashboardの確認対象を一文に詰めた箇所が長く、読みにくい。J11のfinding参照。
- J12 / 問題あり: 同じDashboardの文が、1列と2セクション、訳語、表示条件をまとめて述べている。J11のfinding参照。
- J13 / 問題なし: 全段落と手順で主語と動詞の対応に誤りはない。
- J14 / 問題あり: 第1見出し直下の「also」が何に追加する話か分からない。J14のfinding参照。
- J15 / 問題なし: 語句単位の目立つ冗長表現はない。文単位の反復はJ16で扱う。
- J16 / 問題あり: 詳細に提出番号が含まれる旨を近接して繰り返している。J16のfinding参照。
- J17 / 問題なし: 不自然な断片文や疑問文はない。
- J18 / 問題なし: 一文ごとの機械的な改行はなく、実ビルドのプレビューでも段落になっている。
- J19 / 問題なし: 作成条件、手順、表示範囲、完了操作で段落が分かれている。表示範囲の段落はやや長いが主題は一つ。
- J20 / 問題なし: 番号リストは3段階の操作手順だけに使っている。
- J21 / 問題なし: 英語の綴り誤りはない。引用された日本語ラベルは、添付のrender.tsとhomework.tsの文字列と一致した。
- J22 / 該当なし: 敬体・常体の区別は日本語特有の項目。英語の文体は解説調と命令形で一貫している。
- J23 / 問題あり: 「counselling」が製品の英語表示および関連記事の「Counseling」と異なる。J23のfinding参照。
- J24 / 問題なし: 25–28、25–30、55–60、30、20 daysの表記は一貫し、homework.tsの定数とも一致する。
- J25 / 問題なし: Revenue CRM、LINE、Home、Tasks、Dashboard、役割名の大文字表記は、html-en.tsの表示と整合する。
- J26 / 問題あり: 役割名の列挙と別に、定義のない「school administrators」を使っている。J26のfinding参照。
- J27 / 問題なし: 語句の二重表現はない。説明の重複はJ16とP09で扱う。
- J28 / 問題なし: 曲線の引用符とアポストロフィ、範囲のenダッシュ、UI名の太字が揃っている。
- P01 / 問題あり: タイトル・見出し・本文の主旨は一致する。ただし帯のラベルは英語画面でも日本語のままだが、その説明がタイトル接頭辞にしかない。P01のfinding参照。
- P02 / 問題なし: 数値と条件は添付の一次実装の写し（homework.ts、render.ts、authz.ts、task/route.ts、webhook）で照合した。関連記事2本とデモ入口は今回WebFetchで開けた。日付2026-12-28はプレビューと一致する。
- P03 / 問題なし: 仮置き文言や未完の記述はない。デモで帯が出ない場合があることは条件付きで書かれている。
- P04 / 問題なし: 引用は自社製品の短いUIラベルだけで、第三者の文章の転載はない。表紙は提出資料上、本記事用にAPI生成した写真。
- P05 / 問題なし: 製品の操作解説で外部の統計や引用はない。根拠ファイルはfrontmatterに記録され、プレビューの著者欄は画面と製品の動作に基づくと明記し、関連手順へのリンクもある。
- P06 / 問題なし: 表紙、サムネイル、プレビュー、比較画像2点をReadで確認した。人物が色紙を仕分ける業務イメージで、手や顔に目立つ破綻はなく、見出し文字の切れもない。見出し「The next assignment is still waiting」は本文と合う。写真は製品画面の証拠とはしていない。
- P07 / 問題なし: 操作解説の範囲で、個人の見解や方針として追加された主張はない。
- P08 / 問題なし: 架空の事例、体験、実績、人数は記載されていない。
- P09 / 問題あり: 帯が対象タスクのない場合に出ないこと、詳細に提出番号があること、担当種別の不在に関する説明が繰り返されている。J16のfinding参照。
- P10 / 問題なし: 著者はRevenue CRM Customer Supportの組織表示で、本人の執筆・体験・監修を称していない。本人確認済みとは扱わない。

