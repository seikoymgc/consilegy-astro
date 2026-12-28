# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20261217/src/content/crm-media/en/original-assignment-preparation-waits-unnoticed.md
原稿SHA256: `c724f443a7a71222dbb8c1f43c51edc07f2055f4ffee8099ac99b6b524899238`
実行日時: 2026-12-28T06:55:00.327121+00:00

AI審査完了: False
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

障害: チェック項目の欠落・重複があります

Claude明示判定: OK

## 事実検証

総合判定はOKです。未解決のCritical・Majorと要確認はありません。

**照合結果**
- 帯の表示、作成条件（文法を含む種別、Day 25〜28、各30件中の25〜30、先頭の非空3行、20日の重複防止）、担当による表示範囲、担当外の行、Dashboardの未表示欄、「Mark as done」の動作と権限は、添付の一次実装原文と一致しました。
- 画像3点とプレビューは本文と一致し、比較画像2点にも問題は見当たりません。

**検証の範囲**
- 内部リンク2本とデモ一覧ページは、今回WebFetchで開けました。
- GitHubのhomework.tsはWebFetchで404でした（非公開リポジトリ）。コードは今回Webから再取得しておらず、添付の写し（取得元URL・コミット・日時・手段の記録あり）で照合しました。
- homework.tsとLINE webhookはa258e1c9の抜粋です。それ以外は12/16取得のb89f0eeの抜粋で、12/28時点で差分なしという取得記録に基づいています。
- 認証後の製品画面は見ていません。公開後の本番反映確認は別工程で、未実施です。

**残るMinor（3件）**
受け付けるラベル名の明記、失敗表示が日本語であることの補足、詳細欄の説明の重複です。いずれも事実の誤りや誤操作（未完了の課題を完了扱いにするなど）には直結しないため、公開を妨げないと判断しました。

Claude session: `3616a5a0-4ecf-4a9b-9a71-5567014ef00c`

### facts-1: Minor / F09

> The assignment label and number must be readable in the first three non-empty lines of the submitted text.

理由: どの「label」なら読み取られるかが書かれておらず、学校側が生徒の書き方を確認できない。

修正案: 後ろに次を追加する: "Recognised labels include Day for the book track, and Original or Topic (オリジナル / トピック) for original assignments, followed by the number."

確認根拠: homework.ts 215–225行のparseAssignmentNumberの正規表現（original|オリジナル|topic|トピック、day）。取得元 https://github.com/seikoymgc/crm/blob/b89f0ee4080ca6168c218cfa24d7e0eebed79d53/src/school-app/lib/homework.ts の写し（a258e1c9版と同じSHA256の記録）。

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / F09

> If the action reports a failure or connection error, reload and check whether the work is still listed rather than assuming it completed.

理由: 失敗時にボタンへ出る文字は、実装上は日本語の「失敗」「通信エラー」。英語画面の読者が見分けられない可能性がある。

修正案: "If the button changes to 失敗 (failed) or 通信エラー (connection error), reload and check whether the work is still listed rather than assuming it completed."

確認根拠: MockShell.tsx 1125–1137行がel.textContentに日本語文字列を直接設定している（添付の写し。英語の認証後画面は未閲覧）。

対応状況: 未対応（原稿は変更していない）

### facts-3: Minor / P09

> The details include the submitted assignment number.

理由: 直前の手順2の「The details identify the student and submitted assignment number.」と同じ内容の繰り返し。

修正案: この一文を削り、次の文を "In the details, the instruction **カウンセリングメモを元に30個** means …" とつなげる。

確認根拠: 原稿の「Open the strip and identify the student and task」節と、プレビュー画像preview-b2c-en-v2.jpgの同じ箇所。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: Day 25–28、25–30、55–60、30件単位、20日、非空3行はhomework.tsのreachedTopicsAlert・parseAssignmentNumber・raiseTopicsTaskと一致。30個はdetail文字列と一致。
- F02 / 問題なし: 製品仕様は一次実装（render.ts、homework.ts、supabase.ts、authz.ts、task/route.ts、webhook、html-en.ts）の写しで照合。取得元URL・コミット・日時・手段の記録あり。Webでの再取得はしていない（homework.tsのURLは404）。
- F03 / 問題なし: Revenue CRM、LINE、Home、Tasks、Mark as done、Not assigned to me、More、Dashboardの表記はrender.tsとhtml-en.tsの訳語に一致。人名の記載はない。
- F04 / 問題なし: 公開日2026-12-28は本日でプレビュー表示とも一致。本文内の時系列（提出、タスク作成、準備、完了）に矛盾はない。
- F05 / 問題なし: 12/28の取得記録でmain a258e1c9を確認し、homework.tsはb89f0eeと同じSHA256。他の根拠ファイルは差分なしの記録に基づく写しで照合。今回Webでは再取得していない。
- F06 / 問題なし: オリジナル課題の作成、オリジナル課題を作る、追加のオリジナル課題を作る、カウンセリングメモを元に30個、誰のホームにも出ていないもの、の引用は原文と一致。英語画面で日本語のまま残ることはtr()の実行記録とhtml-en.tsの規則で確認。
- F07 / 問題なし: 担当割り当て記事と課題確認記事は今回WebFetchで開け、リンク文の内容と一致。デモURLはデモ一覧ページが開き、オンラインスクールの項目がある。認証後の画面は未閲覧だが、本文は帯が出ない場合があると限定している。
- F08 / 該当なし: 順位、普及度、導入実績を示す表現が本文にない。
- F09 / 問題あり: 仕様説明に誤りはない。ただし受け付けるラベル名と失敗時の表示言語の補足が不足（F09のMinor 2件）。
- F10 / 問題なし: 架空の事例、人物、調査結果、実績はない。55–60は条件の説明例。写真はalt空・aria-hiddenのイメージで、実例として扱っていない。
- F11 / 問題なし: 仕様の記述と、学校の保存・引き渡し手順の確認などの助言が文面上区別できる。共有デモで操作しないという指示も助言として読める。
- F12 / 問題なし: 出典のない事実の断定はない。不確実な点は「may」や適用条件（タスクがすでに出ている学校）で限定している。
- P01 / 問題なし: タイトル、3つの見出し、本文は一致。サムネイルの見出しも本文の主題と合う。
- P02 / 問題なし: 数値、日付、固有名詞、内部リンク2本、デモURLを確認。実装は写しでの照合であることをF02・F05に記録。
- P03 / 問題なし: 本文とプレビューに仮置き文や未確定の表示はない。
- P04 / 問題なし: 引用は自社製品の画面ラベルと指示文のみで、第三者著作物の転載はない。写真はRecraftでAPI生成したものという制作記録がある。
- P05 / 問題なし: 外部の統計や文献に依拠する主張はなく、関連記事リンクがある。根拠ファイルはfrontmatterのsourcesに記録され、著者欄は画面と製品動作に基づく旨を示す。
- P06 / 問題なし: 表紙、サムネイル、実ビルドのプレビュー、比較画像2点をReadで確認。色紙とトレーを扱う人物で、手や顔に目立つ不自然さはなく、文字や顔の不適切な切れもない。製品画面とは称していない。alt空は装飾画像の扱いと一致。
- P07 / 問題なし: 本人の見解や意図を付け加える記述はなく、署名は組織名義のRevenue CRM Customer Support。
- P08 / 問題なし: 体験談や成果の主張はない。操作手順は実装に対応する。
- P09 / 問題あり: 詳細欄に提出番号があるという説明が近接して繰り返されている（P09のMinor）。
- P10 / 問題なし: 組織名義の製品ガイドとして一貫しており、本人監修や人間レビュー済みの表示はない。本人の確認は受けていない。

Claude明示判定: 要修正

## 編集レビュー

総合判定は「要修正」です。未解決のMajorが1件あります。課題作成タスクが作られるには提出文に番号の見出しが必要ですが、本文はどんな書き方なら認識されるかを示していません。「book track」の説明もありません。ほかにMinorが6件あり、いずれも単独では公開を妨げません。

照合結果は次のとおりです。
- Homeの帯、起票条件（文法・Day25〜28・オリジナル各30件中の25〜30・先頭3行・20日以内の重複抑止）を確認しました。
- 担当範囲、Dashboardの「誰のホームにも出ていないもの」、「Mark as done」の挙動、英語UIで日本語が残る見出しも確認しました。
- いずれも提出された一次実装の写し（取得元URL・コミット・SHA・取得日時の記録あり）との照合では、重大な事実誤認はありません。非公開GitHubは今回Webから再取得していません。

リンク確認では、内部リンク2本とデモ一覧ページを今回実際に開きました。デモの認証後の画面は見ていませんが、本文はその画面内容を断定していません。表紙、サムネイル、プレビュー、比較画像2点はすべて開いて確認し、本文との矛盾や不自然な描写はありません。公開後の本番反映確認は別工程で、未実施です。

Claude session: `3b979a44-c0c3-40bc-8af4-6f0f6f7430c7`

### editorial-1: Major / R05

> The assignment label and number must be readable in the first three non-empty lines of the submitted text.

理由: どの「label」なら認識されるかが書かれていないため、読者は条件を満たしているか判断できません。生徒に何と書かせるべきか、タスクが出ない提出がなぜ出るのかも分かりません。直前の「The book track triggers at Day 25–28.」の「book track」も未定義で、「Day」との関係が説明されていません。書き方が違うとタスクは作られず、この記事が防ごうとしている作成漏れにつながります。

修正案: 例: “One of the first three non-empty lines of the text must give the number in a recognised form: “Day 26” for textbook (book) assignments, or “Original 25” (オリジナル25 also works) for original assignments.” あわせて “The book track” を “Textbook assignments, numbered by Day,” に改める。必要なら “original assignments”（生徒向けに作る独自課題）の短い説明も添える。

確認根拠: homework.ts の parseAssignmentNumber（提出された写し、215–224行）。先頭3つの非空行から、original/オリジナル/topic/トピック＋番号、または day＋番号だけを認識します。book は本の課題を指します（275行のタスク名）。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / C08

> The same preparation task for the same student is not created again within 20 days.

理由: 「same preparation task」は「同じ番号のタスク」とも読めます。実装は生徒と系統（本かオリジナルか）ごとのタイトルで判定します。そのため後の番号の提出でも、前のタスクが完了済みでも、20日以内は作られません。

修正案: “For each student, at most one preparation task per track (textbook or original) is created within 20 days, even if a later number is submitted or the earlier task is already done.”

確認根拠: homework.ts の raiseTopicsTask（提出された写し、274–287行）。student_id、kind、title で直近の作成日時を調べ、status では絞っていません。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / S05

> The details include the submitted assignment number.

理由: 手順2の「The details identify the student and submitted assignment number.」と手順3の内容を、直後でもう一度述べています。

修正案: この一文を削り、段落を “The instruction **カウンセリングメモを元に30個** means …” から始める。手順3は手順2に統合してもよい。

確認根拠: 原稿の「Open the strip and identify the student and task」の章内の比較と、プレビュー画像で確認しました。

対応状況: 未対応（原稿は変更していない）

### editorial-4: Minor / R08

> ## The count represents preparation work, not unread submissions

理由: この章には「どの提出でタスクが作られるか」という重要な条件が含まれます。見出しからは分からず、帯が出ない理由を調べる読者が探しにくいです。

修正案: 起票条件の段落の前に小見出し “When a preparation task is created” を置く。

確認根拠: 原稿の見出し構成と、プレビュー画像で確認しました。

対応状況: 未対応（原稿は変更していない）

### editorial-5: Minor / R09

> On Home, choose the original-assignment preparation strip, labelled **オリジナル課題の作成** in Japanese.

理由: 「in Japanese」は、日本語表示のときのラベルで、英語表示では別の英語ラベルが出る、と読めます。実際は英語表示でも日本語のままです。手順2ではタイトルについてだけ、その旨を述べています。

修正案: “On Home, choose the original-assignment preparation strip. Its label, **オリジナル課題の作成**, stays in Japanese even in the English interface.”

確認根拠: review資料の最新tr関数の実行記録（「オリジナル課題の作成 2件」は変換されない）と、html-en.tsの写しで確認しました。

対応状況: 未対応（原稿は変更していない）

### editorial-6: Minor / R10

> If the strip appears today, check the student, assignment number and preparation details for one item.

理由: 本文は30 itemsを作るよう説明しています。そのため「one item」が、30個のうちの1個とも、タスク1件とも読めます。

修正案: “… check the student, assignment number and preparation details for one task.” とし、見出しも “Start with one preparation task” にする。

確認根拠: 原稿内の「prepare 30 items」との比較です。homework.ts 294行では、1タスクに30個の指示が入ります。

対応状況: 未対応（原稿は変更していない）

### editorial-7: Minor / R03

> pain: "Find original-assignment preparation work from the school Home screen"

理由: pain欄は記事のdescriptionと構造化データの説明に使われますが、タイトルと同文です。検索や共有の表示で、記事の価値が追加で伝わりません。

修正案: 本文にある内容だけで書き換える。例: “A submission may be reviewed while the next original assignment still needs preparing. Find that work on Home and close it only when it is done.”

確認根拠: 提出された共通記事実装の写し（description={a.data.pain}、JSON-LDのdescription）と原稿frontmatterで確認しました。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: タイトルは「HomeからCRMの課題作成作業を見つける」内容で、導入と手順の章が対応しています。プレビューのh1も一致し、サムネイルの「The next assignment is still waiting」は導入文と整合します。
- S02 / 問題なし: 冒頭2段落で、添削確認と次の課題作成が別の仕事であること、Homeの帯から探すことを示しています。適用条件（タスクが既に出ている学校）も明記されています。
- S03 / 問題なし: 帯の意味、開き方、完了操作の順で、読者が必要とする情報を優先しています。
- S04 / 問題なし: 件数の意味、特定、準備と完了、最初の一歩という順序で論理的につながっています。
- S05 / 問題あり: 手順2・3と直後の段落で、詳細に番号があるという説明が繰り返されています。S05のMinor指摘を参照。章ごとの役割は分かれています。
- S06 / 問題なし: 起票条件、担当範囲、完了操作に説明量があります。条件の記載不足はR05で扱います。
- S07 / 問題なし: 説明段落、番号付き手順、注意、締めと、章ごとに構成が異なります。
- S08 / 問題なし: 添削確認と作成が別件数であること、ボタンは状態を変えるだけであることは、render.ts、homework.ts、task/route.tsの写しで裏付けられ、飛躍はありません。
- S09 / 問題なし: 「一つの完了として扱うと作成を見落としやすい」は実務上の注意にとどまり、統計的な因果は主張していません。
- S10 / 問題なし: 定型の前置きや一般論による水増しはありません。
- S11 / 問題なし: 添削確認と担当割当は別記事へのリンクにとどめ、脱線していません。
- S12 / 問題なし: 最終章は1件から始める行動、別作業への導線、デモの注意で、本文の単純な要約ではありません。
- C01 / 問題なし: 曖昧な量の表現は過用されておらず、条件はDay25–28、25–30、20日などの実数で示されています。
- C02 / 問題なし: 日本語ラベル、タイトル接頭辞、30個の指示文、55–60の例があり、homework.tsとrender.tsの写しに一致します。提出文の書き方の具体例の欠落はR05で扱います。
- C03 / 問題なし: 担当種別が欠けると誰のHomeにも出ないこと、帯がないことは作業がないことの証明にならないという実務上の示唆があります。
- C04 / 問題なし: 添削確認と次の課題作成を分けて考える分析があります。組織名義で、本人の体験や監修は装っていません。
- C05 / 問題なし: 実装に基づく起票条件、重複抑止、表示漏れの確認方法は、一般論では得られない判断材料です。
- C06 / 問題なし: 55–60の例と30個の指示の読み解きは理解に役立ちます。
- C07 / 該当なし: 架空の事例や人物を使った記述がありません。
- C08 / 問題あり: ボタンが生成や送信をしないこと、権限、担当の制約は明記されています。ただし20日の重複抑止の単位が曖昧です。C08のMinor指摘を参照。
- C09 / 問題なし: スクール運営者と講師向けで、コードの内部名を出さず操作水準で説明しています。用語の不足はR05・R06で扱います。
- C10 / 問題なし: 起票の経路、件数が別である理由、完了ボタンを成果の証拠にできない理由が説明されています。
- C11 / 問題なし: 開く、特定する、作成と受け渡しを確認してから完了する、という手順と判断基準があります。
- R01 / 問題なし: 作文課題を扱うスクールで、このタスクが出ている学校という対象が明記されています。
- R02 / 問題なし: どこで見つけ、誰の何を作り、いつ閉じるかに答えています。
- R03 / 問題あり: 本文冒頭は価値が伝わります。ただし記事の説明文（pain欄。共通実装でmeta descriptionになる）がタイトルと同文です。R03のMinor指摘を参照。
- R04 / 問題なし: 全体は短く、離脱を招くほどの冗長さはありません。局所的な重複はS05で扱います。
- R05 / 問題あり: 認識される番号の書き方が示されていません。R05のMajor指摘を参照。
- R06 / 問題あり: 「book track」が未定義で、「Day」との関係が説明されていません。R05のMajor指摘でまとめて扱います。
- R07 / 問題なし: 添削確認待ちの件数との対比と、30個対1問の対比が理解を助けます。
- R08 / 問題あり: 起票条件が「件数の意味」の見出しの下にあり、見出しからは分かりません。R08のMinor指摘を参照。
- R09 / 問題あり: 帯の見出しが英語UIでも日本語のままであることが、手順1では分かりにくいです。R09のMinor指摘を参照。
- R10 / 問題あり: 次の行動は示されています。ただし「one item」が、30個のうちの1個とも読めます。R10のMinor指摘を参照。
- R11 / 問題なし: 担当割当と課題確認の内部リンクは今回開いて内容の一致を確認しました。デモ一覧にもオンラインスクール版があります。共有デモは閲覧のみとする注意もあります。

