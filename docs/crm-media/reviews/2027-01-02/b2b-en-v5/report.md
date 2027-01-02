# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/Documents/Codex/2026-11-08/new-chat/work/consilegy-astro-daily-20270102/src/content/crm-media/en/company-addresses-get-retyped-from-paper.md
原稿SHA256: `3a5b0878fbf78f8dc4d1e593cb4c30f1e8d314b5af61e8f301a9d1b9bbb5a461`
実行日時: 2027-01-02T02:37:01.672707+00:00

AI審査完了: True
AI審査上の未解決事項なし: True

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

Claude明示判定: OK

## 事実検証

事実検証の判定はOKです。未解決のCritical、Major、要確認はありません。

**確認したこと**
- 操作手順、画面の文言、音声入力の対象欄、追記の動き、保存、AI Fuelの消費を、添付された実装原文の写し（CRM commit 1f07223、取得日時 2027-01-02T02:25Z、URLとSHA256の記録あり）と照合し、矛盾はありませんでした。
- 記事内の唯一のリンク（デモ一覧）は今回Webで開けました。
- 公開の更新履歴で、2026-12-16の音声入力追加も今回確認しました。

**範囲の限定**
- GitHubの非公開原文はWebで再取得していません。原文の写しでの照合です。SHA256の再計算もしていません。
- 実際の録音と保存は行っていません。
- プレビュー画像ではalt属性を確認できません。
- 本番反映の確認は公開後の別工程です。

**Minorを残してOKとする理由**
指摘は2件です。末尾段落の確認指示の重複（P09）と、サムネイルでスマホと紙片が切れる点（P06）です。どちらも事実の誤りや誤操作につながらず、公開を妨げません。

Claude session: `950f7321-44a9-404e-9558-efcb2e2d97ae`

### facts-1: Minor / P09

> Before selecting Save, make sure the selected field is complete and every field under Location matches your source. Do not save an incomplete address just because the first short section was transcribed.

理由: Location全欄を元資料と照合してから保存する指示は、『Review the text, then save the company form』の冒頭で説明済みです。末尾でほぼ同じ内容を繰り返しています。

修正案: 任意の修正です。末尾2文を『Do not select Save until the whole address for that field has been entered, not just the first short section.』の1文にまとめると、重複が減り、途中保存への注意も残ります。

確認根拠: 原稿内の『Check every field under **Location** against your source.』との比較。プレビュー preview-v5-b2b-en.jpg でも同じ構成を確認しました。

対応状況: 未対応（原稿は変更していない）

### facts-2: Minor / P06

> Updating a company address on a phone from a printed notice means looking back and forth between the paper and the screen

理由: 本文は紙とスマホを見比べる場面です。原画には両方が写っていますが、公開表示に使うサムネイルではスマホが見えず、紙片もほぼ切れて、場面との対応が弱くなっています。

修正案: 任意の修正です。サムネイル内の写真の切り抜き位置や縮尺を調整し、手元の紙片とスマホが見えるようにします。文字と顔が切れないことを再確認してください。

確認根拠: covers/company-addresses-get-retyped-from-paper.webp と thumb/en/company-addresses-get-retyped-from-paper-2026a.webp、preview-v5-b2b-en-cover.jpg をReadで比較しました。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- F01 / 問題なし: 数値は『each request uses one unit』のみです。ai-fuel.tsのvoice_transcribe=FUEL_LIGHT=1、ai-quota.tsのspendFuelと一致します（原文の写しで照合）。統計・割合・金額はありません。
- F02 / 問題なし: 根拠は製品の実装原文で、一次情報です。company-form-fields、voice-button、voice-field、transcribe/route、編集画面の各ファイルを写しで照合しました。非公開GitHubはWebで再取得していません。
- F03 / 問題なし: Revenue CRM、Street / building、Location、City、State / prefecture、Postal code、Country、Edit、Save、AI Fuelの表記は、実装原文とtranslations.tsの表記に一致します。人名・役職名はありません。
- F04 / 問題なし: 公開日2027-01-02はプレビュー表示と一致します。本文に年号や時系列の主張はありません。更新履歴の音声入力追加（2026-12-16、今回Webで確認）とも矛盾しません。
- F05 / 問題なし: 仕様とFuel消費は、2026年1月ではなく本日2027-01-02に取得された最新mainの原文の写しと一致します。料金額の主張はありません。
- F06 / 該当なし: 人や文献の引用文はありません。画面の文言（Voice input、Stop recording、Transcribing…）はvoice-button.tsxの英語文字列と一致し、F03・F09で確認しました。
- F07 / 問題なし: https://crm.consilegy.com/demos?edition=demo&lang=en を今回開き、業態を選べるデモ一覧であることを確認しました。添付のdemo-auth-state.jpgとも一致します。
- F08 / 該当なし: 業界順位や導入実績などの主張はありません。
- F09 / 問題なし: 次の点が原文と一致します。マイクは欄の右、録音中は赤く点滅し、処理中はスピナーが出ます。plainモードでは整形しません。認識言語は画面の言語に合わせます（route.tsの言語対応とコメント。reqLang本体は未添付）。空欄には直接入り、既存の文の後には空白を挟んで追記します。Postal codeにはマイクがありません。録音停止では保存されません。Fuelは音声の長さ判定より前に消費されます。編集には権限が必要です。
- F10 / 問題なし: 架空の人物・事例・調査・実績はありません。冒頭の紙の通知からの転記は一般的な場面の説明で、実話とはしていません。
- F11 / 問題なし: 製品の動作の記述と、利用者への推奨（Choose、Start by、avoid）は命令形などで区別できます。筆者の体験として述べた箇所はありません。
- F12 / 問題なし: Fuelの記述はFuelで数える組織に条件を限り、許可判定を通過した後と明記しています。出典のない断定は見つかりませんでした。
- P01 / 問題なし: タイトル、4つの見出し、本文、サムネイルの文言『Read the address, enter it by voice』に矛盾はありません。住所の自動調査・分割をしない点も一貫しています。
- P02 / 問題なし: 数値、日付、固有名詞をF01・F03・F04で、URLをF07で確認しました。実装は写しでの照合です。
- P03 / 問題なし: 仮置きの文章や未確認の情報はありません。プレビューv5の本文も原稿と対応しています。実際の録音を行ったという記述はありません。
- P04 / 問題なし: 本文に引用や転載はありません。画像は提出記録上Recraft V4.1の生成イラストで、目視では第三者の文字やロゴはありません（Revenue CRMの自社表示のみ）。生成サービスの契約内容そのものは審査していません。
- P05 / 問題なし: 自社製品の操作説明で、外部の統計や文献に依拠した主張はありません。著者欄の後に、画面と製品の動作に基づくと表示されています。
- P06 / 問題あり: カバー原画、サムネイル、プレビュー全体、表示の切り抜き、比較シートを開いて確認しました。顔と文字の切れや、目立つ不自然さはありません。ただしサムネイルではスマホと紙片がほぼ切れています（Minor、findingのP06）。alt属性はプレビュー画像では見えません。
- P07 / 問題なし: 著者は組織名義です。本人の意見や意図として追加された主張はありません。
- P08 / 問題なし: 体験、顧客事例、実績の創作はありません。画像を実際の操作や顧客の証拠として扱っていません。
- P09 / 問題あり: 末尾段落の保存前確認が、直前の章のLocation全欄の照合とほぼ重なります（Minor、findingのP09）。
- P10 / 問題なし: 著者表示『Revenue CRM Customer Support』は組織名義です。本人監修や人間レビュー済みとは表示していません。文体は実用的な製品ガイドとして一貫しています。

Claude明示判定: OK

## 編集レビュー

編集レビューの判定はOKです。Critical・Majorはなく、要確認の項目もありません。Minorが3件（AI利用枠の段落の見出し配置、短く区切る助言の理由と燃料消費、日本語の住所を読み上げる場合の言語設定）あります。いずれも、誤操作や誤った保存を招く内容ではありません。言語設定の原則と1回1ユニットの消費は本文に書かれているため、公開を妨げないと判断しました。

【確認方法】
- 製品仕様は、添付された一次資料の原文の写し（CRM main 1f072235、2027-01-02取得と記録）で照合しました。非公開のGitHubは今回Webで再取得していません。
- 照合した点は、Edit権限、Location内の項目と各欄のマイク有無、末尾への追記、録音停止では保存されないこと、保存後に会社詳細へ戻ること、画面の言語に合わせた認識、音声1回で1 Fuel、音声長の検査より前に消費されることです。本文と一致しました。
- デモ一覧のリンクは今回WebFetchで開け、5エディションの一覧であることを確認しました（取得結果の文言は日本語。英語表示は添付画像で確認）。
- 提供画像7点はすべてReadで開きました。

【範囲外の所見】
- カバー写真に不自然な描写は見当たりません。サムネイルではスマートフォンが切れ、紙も手元にほぼ隠れています。見出しとは矛盾せず、公開を妨げる点とはしていません。altは提出物で確認できないため、校正・公開前確認の工程で扱ってください。
- 添付の既存英語記事 sales-calls-logged-only-after-getting-back-to-the-office には「Transcription is fixed to Japanese」とあります。現行の route.ts（画面の言語に追従）と食い違うため、別途の見直しを勧めます。本稿の欠陥ではありません。
- 本番反映の確認と実機での録音は未実施です。公開後の検証などの別工程で扱います。本人監修や人間レビュー済みとは扱いません。

Claude session: `ae2dde0a-4e46-41d9-8d4e-d35c5e43c299`

### editorial-1: Minor / S05

> Transcription uses the organization's AI allowance. If your organization’s AI allowance is counted in AI Fuel, each request uses one unit.

理由: 利用枠と失敗時の対応が「Review the text, then save the company form」の章に入っている。費用や失敗時の対処を探す読者が、見出しから見つけにくい（R09にも関係）。

修正案: この段落の前に「AI allowance and failed recordings」などの小見出しを置く。続く「Start by dictating…」の段落は、別の小見出し（例: Before you try it）の下に分ける。主張は変えない。

確認根拠: 提出原稿の第4章と、preview-v5-b2b-en.jpg の見出し構成を確認した。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / C08

> Start by dictating in short sections in an empty Street / building field.

理由: 短く区切る理由が書かれていない。区切るたびに1リクエストになり、AI Fuelで数える組織では回数分のユニットを消費するが、この助言と結び付いていない。

修正案: 例: "Start by dictating in short sections in an empty Street / building field, so each part is easy to check. Each section is a separate request, so where AI Fuel applies, each one uses a unit."

確認根拠: 添付原文の写し: route.ts 15〜18行（1リクエストごとに枠を消費）、ai-fuel.ts の voice_transcribe = 1、voice-field.tsx 22〜28行（結果は末尾に追記）。

対応状況: 未対応（原稿は変更していない）

### editorial-3: Minor / C09

> Recognition follows the interface language, so use an English interface when speaking English.

理由: 日本市場では、英語画面の利用者が日本語の通知にある住所を日本語で読み上げる場面がありうる。原則は書かれているが、その場合の対応が例として示されていない。

修正案: 直後に "If you read a Japanese address aloud in Japanese, switch the interface to Japanese first." を足す。

確認根拠: 添付原文の写し: route.ts 37〜40行（認識言語は Cookie または Accept-Language による画面の言語に合わせる）。実際の録音による認識精度は未実施で、精度についての主張は追加しない。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題なし: 題名の「紙からの住所の打ち直し」に対し、本文はStreet / building欄への音声入力、確認、保存を説明している。自動分割や住所調査ではないことも冒頭で限定している。
- S02 / 問題なし: 冒頭2段落で、紙と画面を往復する状況、直接口述できること、照合してSaveする必要を示している。
- S03 / 問題なし: 開き方、録音操作、追記の挙動、保存の順で、操作に必要な情報を先に出している。
- S04 / 問題なし: 4つの見出しは Location を開く → 録音 → 追記結果の扱い → 確認と保存 の作業順になっている。
- S05 / 問題あり: 「Review the text, then save」の章に、AI利用枠・失敗時の対応・開始の助言が混在し、章の役割がずれる。findingのS05（Minor）を参照。冒頭と第2章の「住所調査はしない」の重なりは、第2章で情報が増えるため許容した。
- S06 / 問題なし: 誤りやすい追記の挙動と未保存の注意に独立した説明があり、分量を不自然に揃えていない。
- S07 / 問題なし: 各章は操作、挙動、確認と内容に応じた構成で、型の反復はない。
- S08 / 問題なし: 重複のおそれは追記仕様から、保存が必要なことは録音停止とフォーム送信が別であることから導ける。voice-field.tsxとcompany-edit-form.tsxの写しで確認した。
- S09 / 問題なし: 相関を因果とする主張や、効果を数値でうたう主張はない。
- S10 / 問題なし: 一般論の前置きはなく、具体的な作業場面から始まる。
- S11 / 問題なし: 権限、録音環境、利用枠はいずれも、この欄を使う判断に関係する。
- S12 / 問題なし: 独立したまとめの繰り返しはなく、末尾は最初の使い方と保存前の判断を示している。
- C01 / 問題なし: 「さまざま」「多くの」に当たる曖昧な量の表現はない。supported company fieldsはStreet / buildingという例で具体化している。
- C02 / 問題なし: 欄名、ボタン名、建物名・番号・階の照合対象が具体的で、数字の創作はない。
- C03 / 問題なし: 追記で重複しうること、停止しても未保存であること、失敗でも燃料を消費すること、Postal codeは手入力であることなど、実務上の示唆がある。
- C04 / 問題なし: 実装の挙動を整理した組織名義の分析として独自性がある。個人の体験は装っていない。
- C05 / 問題なし: 末尾への追記、住所が自動分割されないこと、許可確認後の失敗でも消費されることは、製品固有の判断材料である。
- C06 / 問題なし: 印刷された通知から長い建物名を更新する例と、同じ住所を2回口述する例が理解を助ける。
- C07 / 問題なし: 冒頭の場面は一般的な状況説明で、実在の顧客事例や実話としては示していない。
- C08 / 問題あり: 制約と適用条件はおおむね示されているが、短く区切る助言に伴う燃料消費の増加が結び付けられていない。findingのC08（Minor）を参照。
- C09 / 問題あり: 業務利用者向けの深さは適切だが、日本の住所を日本語で読み上げる場合の設定が明示されていない。findingのC09（Minor）を参照。
- C10 / 問題なし: 分割されない、重複する、停止だけでは保存されない、という注意はそれぞれ挙動で理由が分かる。短い区切りの理由の弱さはfindingのC08で扱う。
- C11 / 問題なし: Edit → Location → マイク → 停止 → 照合 → Save の手順と、不完全な住所は保存しないという判断基準がある。
- R01 / 問題なし: 紙の通知を見ながら会社住所を更新する担当者が対象と読み取れる。プレビューにも対象の事業区分が表示されている。
- R02 / 問題なし: 紙からの打ち直しに対する代替手段と、その限界に答えている。
- R03 / 問題なし: 第2段落で、直接口述できることと照合・保存の必要が分かる。
- R04 / 問題なし: 短い段落で構成され、離脱を招くほどの冗長さはない。
- R05 / 問題なし: 権限、マイク許可、言語、追記、保存、手入力の代替がそろっている。日本語読み上げ時の補足は任意改善としてfindingのC09に記載した。
- R06 / 問題なし: tooltip labelの意味と、AI Fuelが利用枠の数え方であることは本文の文脈で分かる。
- R07 / 問題なし: 別のメモアプリとの比較と、空欄と既存値ありの場合の比較が理解を助ける。
- R08 / 問題なし: 見出しだけで、開く場所、録音の終え方、末尾への追記、保存が必要なことが分かる。
- R09 / 問題あり: 利用枠と失敗時の情報が保存の見出しの下にあり、見出しから探しにくい。findingのS05（Minor）で対応する。
- R10 / 問題なし: 空欄で試し、Location全体を照合してからSaveする、という行動が明確である。
- R11 / 問題なし: 末尾のデモ一覧への導線は目的に合う。今回の取得で一覧ページが開けることを確認し、添付画像でメール入力が必要なことを確認した。

Claude明示判定: OK

## 校正・推敲

総合判定はOKです。Critical・Majorはなく、残る指摘はすべて改善任意のMinorです。操作手順、画面ラベル、追記の挙動、保存の要否、郵便番号欄にマイクがないこと、AI Fuelが1消費で短い録音や失敗でも戻らないことは、誤解や誤操作を招く記述がありません。

Minorを残しても公開を妨げないと判断した理由は次のとおりです。いずれも語の統一、段落の置き場所、確認の指示の重複、画像の切り抜きにとどまり、事実や操作結果は変わりません。「短く区切る」と燃料消費の関係も、直前の段落の「1リクエストで1単位」から読み取れます。

確認方法の区別は次のとおりです。
- 製品挙動は、添付の原文の写し（取得日時2027-01-02T02:25:44Z、commit 1f07223、取得元URLとSHA256の記載あり）で照合しました。GitHubからのWeb再取得はしていません。SHA256の再計算もしていません。
- デモ一覧のリンクは今回開いて到達を確認しました。取得結果は日本語表示でした。英語表示は添付スクリーンショットで確認しています。
- 公開中の英語版更新履歴は今回取得し、2026年12月16日の音声入力の項目を確認しました。
- 録音や保存の実機操作はしていません。
- 公開後の本番反映確認は別工程で、未実施です。
- 著者は組織名義です。本人監修や人間レビュー済みとは扱っていません。

Claude session: `8cfd5964-e103-4517-824c-6768bacc6c11`

### copy-1: Minor / J23

> a recording that is too short or a transcription failure still consumes fuel.

理由: 直前では固有の単位名を「AI Fuel」と書いているが、ここは小文字の「fuel」で表記がそろっていない。

修正案: 「still consumes AI Fuel」にする。

確認根拠: 原稿の同段落にある「counted in AI Fuel」と、添付の ai-quota.ts のエラー文「Not enough AI Fuel」。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / J26

> Once the allowance check has passed, a recording that is too short or a transcription failure still consumes fuel.

理由: 「allowance check」は内部処理の言い方で、利用者は画面上で通過を認識できない。直前の「each request」も、録音1回を指すことが少し分かりにくい。内容自体は実装と一致する。

修正案: 直前の文を「each recording you send uses one unit」にする。この文は「Once a recording is accepted against your allowance, the unit is used even if the recording is too short or transcription fails.」にする。

確認根拠: 添付の transcribe/route.ts 17–18行（枠の消費）と30行（短い音声の判定）。原文の写しで照合し、Webでの再取得はしていない。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J08

> ask an admin to check the allowance and organization AI setting.

理由: 「organization AI setting」は冠詞と所有格がなく、名詞の連なりがやや不自然。

修正案: 「ask an admin to check the allowance and the organization’s AI setting.」にする。

確認根拠: 原稿の英文に基づく校正判断。設定の存在は添付の ai-quota.ts 53行と114–115行（ai_enabled）。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J19

> Transcription uses the organization's AI allowance.

理由: 利用枠と失敗時の対応をまとめた段落が「Review the text, then save the company form」の下にある。見出しから内容を探せず、保存の手順の流れも途切れる。

修正案: 文面はそのままで、録音操作の節の末尾へ移す。移さない場合は、短い小見出し（例: AI allowance and failed recordings）を付ける。

確認根拠: 原稿の見出し構成と添付プレビュー preview-v5-b2b-en.jpg。

対応状況: 未対応（原稿は変更していない）

### copy-5: Minor / P09

> Before selecting Save, make sure the selected field is complete and every field under Location matches your source.

理由: 保存の節の「Check every field under Location against your source.」とほぼ同じ指示が、末尾で繰り返される。

修正案: 末尾は新しい内容に絞る。例: 「Do not save an incomplete address just because the first short section was transcribed.」だけを残し、照合の指示は保存の節に任せる。

確認根拠: 原稿の「Review the text, then save the company form」の第1段落と、末尾の段落の比較。

対応状況: 未対応（原稿は変更していない）

### copy-6: Minor / P01

> Start by dictating in short sections in an empty Street / building field.

理由: 区切って録音すると回数分の利用枠を使うが、この助言の場所ではその兼ね合いが示されていない。区切りごとに空白を挟んで追記される点も、ここでは触れていない。どちらも前の段落に書かれているため、公開は妨げない。

修正案: 文の後に「Each section is a separate request and is added after a space.」を補う。

確認根拠: 添付の voice-field.tsx 23–28行（空白を挟んだ追記）、ai-fuel.ts 33行（voice_transcribeは1）。原文の写しで照合した。

対応状況: 未対応（原稿は変更していない）

### copy-7: Minor / P06

> from a printed notice

理由: 英語サムネイルは切り抜きでスマートフォンと紙片がほぼ隠れ、手元を見る人物だけに見える。本文の「紙を見ながらスマートフォンで更新する」場面が伝わりにくい。本文との矛盾はない。

修正案: 写真の位置か切り抜き幅を調整し、紙片とスマートフォンが入るようにする。画像内の見出しは変えない。

確認根拠: 元写真 covers/company-addresses-get-retyped-from-paper.webp と、サムネイル thumb/en/…-2026a.webp、preview-v5-b2b-en-cover.jpg の目視比較。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 「ではないでしょうか」等は日本語特有の項目。英語本文全体にも、これに当たる曖昧な婉曲表現の多用はない。
- J02 / 問題なし: 末尾は操作上の注意とデモ一覧への案内で、定型の締めはない。
- J03 / 問題なし: 冒頭は紙の通知から住所を更新する具体的な場面で始まり、時代背景などの前置きはない。
- J04 / 問題なし: Also、Moreover 等の添加の接続語を連続させた箇所はない。
- J05 / 問題なし: important、key などの強調語の反復はない。
- J06 / 問題なし: 過剰な共感や丁寧表現はない。
- J07 / 問題なし: 根拠のない誇張はなく、住所調査や自動分割ではないと限定している。
- J08 / 問題あり: 英語はおおむね自然。「organization AI setting」だけがやや不自然（J08のMinor）。
- J09 / 問題なし: select の反復はUI手順の用語統一として自然。文型の単調な反復はない。
- J10 / 該当なし: 同じ語尾の連続は日本語特有の項目で、英語本文には当てはまらない。
- J11 / 問題なし: 長めの文（冒頭文、停止後の処理の文）もセミコロンや読点で区切られ、読解を妨げない。
- J12 / 問題なし: 手順、制約、注意はおおむね1文1事項で書かれている。
- J13 / 問題なし: 全段落で主語と動詞の対応に誤りはない。
- J14 / 問題なし: 「That sends the audio」は直前の停止操作、「It does not replace」は追記される結果を受け、文脈から特定できる。
- J15 / 問題なし: 語句レベルの目立つ冗長表現はない。内容の重複はP09で扱う。
- J16 / 問題あり: 保存前の照合を求める同趣旨の文が、Reviewの節と末尾で重なる。P09のfindingに対応。
- J17 / 該当なし: 体言止めは日本語特有の項目。英語本文に不自然な断片文や疑問形の多用はない。
- J18 / 問題なし: 機械的な一文改行はなく、意味のまとまりで段落が作られている。
- J19 / 問題あり: AI利用枠の段落が、保存操作の見出しの下にある（J19のMinor）。
- J20 / 問題なし: 本文に箇条書きはなく、短い手順は段落で追える。
- J21 / 問題なし: 原稿とプレビューに誤字脱字は見当たらない。
- J22 / 該当なし: 敬体・常体は日本語特有の項目。英語は二人称と命令形でそろっている。
- J23 / 問題あり: 「AI Fuel」と小文字の「fuel」が混在する（J23のMinor）。画面ラベルは company-form-fields.tsx と voice-button.tsx の表記に一致する。
- J24 / 問題なし: 数量は「one unit」のみ。区切りの「/」「→」に本文内の不統一はない。
- J25 / 問題なし: Revenue CRM、AI Fuel、各欄ラベルの大文字・小文字は原文の写しと一致する。小文字の fuel はJ23で扱う。
- J26 / 問題あり: 「allowance check」「request」が内部処理寄りの言い方（J26のMinor）。日本市場との接点は State / prefecture の欄名と、認識言語が画面の言語に従う点で示されている。日本語の住所を読み上げる場合も、この記述から画面言語との対応が分かる。
- J27 / 問題なし: 二重表現はない。
- J28 / 問題なし: 原稿には直線と曲線のアポストロフィが混在するが、プレビューでは曲線にそろって表示される。太字や句読点の使い方も一貫している。
- P01 / 問題あり: 題名・見出し・本文に事実の矛盾はない。末尾の「短く区切る」助言は、1回ごとの消費との兼ね合いが示されていない（P01のMinor）。
- P02 / 問題なし: 消費量1（ai-fuel.ts）、枠を先に引く順序（ai-quota.ts、transcribe/route.ts）、追記（voice-field.tsx）、欄ラベルと郵便番号のマイクなし（company-form-fields.tsx）、Save（translations.ts）を原文の写しで照合した。デモURLは今回開いて到達を確認し、英語版更新履歴の音声入力の記載も取得して一致した。
- P03 / 問題なし: 仮置き文や未確認の断定はない。利用枠は「AI Fuelで数える場合」と条件を付けている。
- P04 / 問題なし: 本文に外部の引用・転載はない。画像は資料上Recraft V4.1で作成した挿絵で、実在の社員、顧客、操作の証拠とはしていない。
- P05 / 問題なし: 自社製品の操作説明で、外部の統計や制度の主張はない。根拠の実装ファイルは frontmatter の sources に記録されている。
- P06 / 問題あり: 提供画像7点をすべてReadで確認した。不自然な描写、文字切れ、顔の欠けはない。サムネイルでは元写真のスマートフォンと紙片が見えない（P06のMinor）。alt文字列は提出資料に含まれないため、照合の対象にしていない。
- P07 / 問題なし: 機能の範囲は実装とレビュー資料に沿う。代表個人の見解や意図を足した箇所はない。
- P08 / 問題なし: 顧客事例、体験談、実績、統計の創作はない。冒頭は一般的な作業場面の説明である。
- P09 / 問題あり: 保存前の照合の指示が複数回繰り返される（P09のMinor）。
- P10 / 問題なし: 著者表示は Revenue CRM Customer Support の組織名義で、本人監修や本人の体験を称していない。本人確認済みとは扱わない。文体は関連する既存の英語記事の操作説明と整合する。

