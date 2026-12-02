# Claude記事品質レビュー

対象: /Users/seikoyamaguchi/.codex/worktrees/all-published-review-20261130/media/src/content/notes-en/rehearsal-tests-people-not-data.md
原稿SHA256: `a4f1940fd3a792e83c9dc66a5a63ca527cb1942f0bb9deb228816620bb5dfcfc`
実行日時: 2026-12-01T01:11:54.032908+00:00

AI審査完了: True
AI審査上の未解決事項なし: False

人の独立レビュー・本人の最終OK・画像と表示の確認を代替しない。公開許可ではない。

## 事実検証

事実検証工程（F01〜F12、P01〜P10）の結果、原稿本文に事実面のCritical・Majorの指摘はありません。

【照合した内容】
- Microsoft Learn「Types of tests」（2026-07-15更新）と照合しました。次の4点の記述は原典と合っています。
  - functional、process、end-to-end、UATを区別していること
  - UATは業務ユーザーが専用の統合テスト環境で行うこと
  - process testingにrole-based securityが必要とされていること
  - mock cutoverは本番環境で行い、接続・アクセス・統合を確認するもので、常に計画するよう推奨されていること
- Microsoft Learn「go-live checklist」（2026-07-15更新）と照合しました。次の2点は原典と合っています。
  - UATでは移行データを使い、正しいセキュリティロールを割り当て（全員にSystem Admin権限を与えない）、本番に近い環境で行うこと
  - CutoverとSystem integration testingが別のセクションになっていること
- canonリンク https://consilegy.com/en/services/crm-revops-implementation/ が実在し、CRM導入サービスのページであることを確認しました。
- 記事に数値・統計・直接引用・最上級表現はありません。冒頭の例は「hypothetical」「editorial analysis, not a reported customer case」と明記されています。

【公開前に残る確認事項】
1. 公開URLは現在も旧版です（タイトル「Why Japan CRM go-lives need a rehearsal, not just a test」、更新日2026-10-17、東京の3人の事例、1週間前の例、HubSpotの記述が残っています）。デプロイ後に、公開ページが今回の原稿と一致するか再確認が必要です。
2. 既存の画像・図表は提供されていないため、本文との整合を確認できていません（P06）。
3. 主張・文体に対する筆者または代表の最終承認と、独立した人のレビューは完了していません（P07・P10）。
4. スラッグ「rehearsal-tests-people-not-data」は、本文が否定している二分法（rehearsalとtestの対立）を示唆します。ただし、既存の流入リンクを守るためにスラッグを維持する判断は資料に記録されているため、指摘にはしていません。

Claude session: `8b5efa02-166e-42ff-9b74-72ab07f57390`

### 全項目の判定

- F01 / 該当なし: 本文・description・principleに数値・統計・割合・金額・件数がない。旧版の「one week」などの数値表現も削除済み。
- F02 / 問題なし: Microsoftの話はMicrosoft Learnの公式ガイダンス2ページに直接リンクしており、今回両方を開いて該当箇所を確認した（testing-strategy-test-types、prepare-go-live-checklist）。それ以外の内容は編集上の分析として書かれている。
- F03 / 問題なし: 「Microsoft」「Dynamics 365」の表記は公式ページと一致する。「user acceptance testing」「mock cutover」「go-live checklist」もMicrosoft Learnでの呼び方どおり。人名・役職名は出てこない。
- F04 / 問題なし: publishedAt 2026-09-27は公開中の旧版の公開日（Sep 27, 2026）と一致する。updatedAt 2026-12-01は今回の改訂日（本日）と一致する。本文に時系列の矛盾はない。
- F05 / 問題なし: 法律・料金は扱っていない。参照しているMicrosoftガイダンスは2ページとも updated_at 2026-07-15 で、今回読んだ最新版の内容と本文の記述（UATの条件、mock cutover、checklistの区分）は一致する。
- F06 / 該当なし: 直接引用はなく、Microsoftの内容はすべて言い換えで紹介している。言い換えの正確さはF09で確認した。
- F07 / 問題なし: 本文の2リンクはどちらも開けて、説明どおりのページだった（test typesの解説、go-live checklist）。canonUrlはCRM / RevOps Implementationのサービスページとして実在する。相対リンクはない。
- F08 / 該当なし: 「業界No.1」「多くの企業が導入」のような最上級・普及度の主張はない。
- F09 / 問題なし: 以下の要約はいずれも原典と合っている。①『Its user acceptance tests involve business users in a dedicated integrated test environment』：原典は 'done by business users in a dedicated and integrated test environment'。②『process testing also considers role-based access』：原典は 'requires role-based security'。表現は控えめだが誤りではない。③go-live checklistの『migrated data, appropriate security roles and an environment approximating production』：原典の該当3項目と一致する。④cutoverとintegrationを別の確認項目として扱っている点：原典にCutoverとSystem integration testing completionの別セクションがある。⑤mock cutoverの説明：原典の 'validate connectivity, ... access, integration' 'always plan for a mock cutover' と一致する。
- F10 / 問題なし: 冒頭の例は『Consider a hypothetical example』『It is an editorial analysis, not a reported customer case』と明記されている。旧版にあった東京の3人の事例は削除済み。架空の調査・実績はない。
- F11 / 問題なし: 『This guidance applies to Dynamics 365. Our broader point is…』のように、Microsoftのガイダンスと自社の分析を分けて書いている。環境の安全性やタイミングの判断は提言として書かれており、Microsoftの見解のようには書かれていない。
- F12 / 問題なし: 出典のない記述は一般的な理屈か条件付きの提言にとどまり、出典が必要な事実として断定していない（例：『connected systems and automations may still act on them』『The required controls depend on the product and integration design』）。
- P01 / 問題なし: タイトル（Japan's go-live sign-offが何をカバーするか）、description、各見出し、本文の結論（根拠をたどり、足りない部分だけ埋める）は一貫している。スラッグが旧版の二分法を示唆する点は、既存リンク維持のための判断として資料に記録されており、タイトル・見出し・本文の間の矛盾ではない。
- P02 / 問題なし: 日付・固有名詞・URLは今回すべて照合した。原稿に数値はない。ただし公開URLは現在も旧版（更新日2026-10-17）のため、デプロイ後に公開ページを再照合する必要がある。
- P03 / 問題なし: TODOや仮の文章、未確認の旨の注記は本文にない。draft: falseである。
- P04 / 問題なし: Microsoftの文章を転載・直接引用しておらず、短い言い換えとリンクで出典を示している。画像の権利はP06で別に確認が必要。
- P05 / 問題なし: 外部の事実に触れる箇所すべてに、該当するMicrosoft Learnページへのリンクがある。
- P06 / 要確認: 資料には既存画像を維持するとあるが、画像・alt・キャプションが提供されておらず、今回確認できていない。本文だけでは公開可と判断できない。
- P07 / 要確認: 改訂で旧版の中心主張（rehearsalとtestの対立）が修正されている。資料には、組織としての権限内の通常訂正であり核心は維持していると記録されているが、筆者・代表が意図と一致すると承認した記録はない。
- P08 / 問題なし: 事例は架空と明記され、体験・実績・成果は主張していない。旧版にあった、創作の疑いがある事例は削除済み。
- P09 / 問題なし: 各章の役割が分かれている（移行とoperational readinessの関係、アクセスとハンドオーバー、環境、タイミングと判断）。主張の重複は見当たらない。
- P10 / 要確認: 組織名義の記事で、筆者本人の監修や独立した人のレビュー、代表の全文最終OKはまだ記録されていない。AIのレビューは本人確認の代わりにならない。

## 編集レビュー

編集レビュー（S/C/R）の結果、Critical・Majorはありませんでした。Minorが2件あります。今回はリンク先を実際に開いて確認しました。Microsoft Learnの2ページ（testing-strategy-test-types、prepare-go-live-checklist）を読み、本文の言い換えと一致することを確かめました。一致した内容は、UATは業務ユーザーが統合テスト環境で行うこと、process testingにrole-based securityが必要なこと、go-live checklistでは移行データ・適切なsecurity roles・本番に近い環境でUATを行い、Cutover・SIT・データ移行を別の確認項目にしていること、mock cutoverは本番環境で接続・アクセス・統合を確かめるもので、常に計画するよう推奨されていることです。canonUrl（https://consilegy.com/en/services/crm-revops-implementation/）も存在し、CRMのワークフロー、統合、E2Eテスト、日本向け業務を扱っていて記事のテーマに合います。公開URLは旧版（旧タイトル、HubSpot節、1週間ルール、旧canon /en/services-en/、更新日Oct 17, 2026）のままです。そのため、今回の原稿が反映された表示、画像、構造化データ、更新日は確認していません。デプロイ後に別途確認が必要です。冒頭の例は仮想例と明記され、実在の事例として書かれていません。日本との接点は条件付きの例（現地から地域チームへの引き継ぎ、日本語コンテンツ、翻訳された役職名）に絞られ、タイトルと説明文でも一般原則を日本チームに当てはめる記事だと明示しているため、過度な一般化はありません。Minorの1件目は、タイトルの「Japan’s go-live sign-off」が誰の承認を指すのか読み取りにくい点です。2件目は、最後の判断基準と次の行動が「Set timing」の見出しの下に入っていて見つけにくい点です。このAIレビューは、独立した人によるレビューや本人・代表の最終承認の代わりにはなりません。

Claude session: `03d199a2-f7e2-4fee-add0-5d96b2b63a37`

### editorial-1: Minor / S01

> Global CRM rollouts: what Japan’s go-live sign-off covers

理由: 本文では、問いの主体は本社です（「The question for headquarters is what its sign-off actually covers」）。一方、タイトルの「Japan’s go-live sign-off」は、日本チームが出す承認とも読めます。そのため、誰のどの承認を問題にしているのかが一瞬読み取りにくくなっています。主張自体は一致しており、表現上の曖昧さです。

修正案: 承認の主体を本文に合わせて明確にする選択肢を筆者が検討します。例：「what headquarters’ go-live sign-off covers for Japan」「what a go-live sign-off covers for the Japan team」など。主張は変えず、どの案にするかは筆者が判断します。

確認根拠: 本文第2段落との照合による（外部の根拠は不要）。説明文の「Check what local handover evidence the go-live sign-off covers」とも比べました。

対応状況: 未対応（原稿は変更していない）

### editorial-2: Minor / R09

> The rollout decision should distinguish a blocker from an inconvenience with an accepted workaround.

理由: 可否判断の基準（blockerか、回避策のある不便さか）と、最終段落の「take one essential local handover and trace the evidence」という次の行動は、記事全体の結論です。しかしどちらもスケジュールの見出しの下にあり、見出しを拾い読みする読者が判断基準を見つけにくくなっています。

修正案: 内容は変えずに、可否判断と最後の行動の段落を独立した見出しの下に移すことを検討します（例：go-live判断と次のレビューで何を確認するかを示す見出し）。見出しの文言は筆者が決め、新しい基準や閾値は加えません。

確認根拠: 本文の構成を確認した結果による。外部の確認は不要です。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- S01 / 問題あり: 本文は本社が日本チーム分の承認で何を確認できているかを扱っており、タイトルの趣旨と合っています。ただし「Japan’s go-live sign-off」は日本側が出す承認とも読め、本文の「The question for headquarters is what its sign-off actually covers」（本社の承認）と主体がずれて読める余地があります（Minor）。なおスラッグ rehearsal-tests-people-not-data は、本文が否定している「テスト対人」の二項対立を想起させます。ただし証跡によれば、既存の流入リンクを守るために維持すると判断済みです。
- S02 / 問題なし: 第2段落の太字の一文「Before launching in Japan, establish that representative local users can complete the work...」で、冒頭から答えを示しています。仮想例による状況説明と、記事の範囲（編集上の分析であり、日本専用の手法ではないこと）も明記されています。
- S03 / 問題なし: 本社が知りたい「既存の証拠で足りるか」「引き継ぎを想定どおりの権限で確認したか」「環境の限界」「スケジュールと可否判断」を順に説明しており、優先順位は妥当です。
- S04 / 問題なし: 「移行成功は準備完了の一部にすぎない」→「想定どおりの権限で引き継ぎを確認する」→「環境の差を埋める」→「修正と再テストから時期を決める」と、範囲・中身・環境・時期の順に論理的につながっています。
- S05 / 問題なし: 各章の役割（どこまで確認できているかの考え方、シナリオ設計、環境と本番での安全策、スケジュールと可否判断）は分かれており、重複はありません。Microsoftへの言及も、1章は「テストは人もカバーできる」根拠、3章は本番利用の区別と、使い分けられています。
- S06 / 問題なし: 記事の中心である引き継ぎシナリオの章と本番環境の安全策の章に厚みがあります。各章の長さは機械的に揃えられていません。
- S07 / 問題なし: 章ごとに構成が異なります（出典の検討、仮想例の展開、注意喚起と条件、判断基準と最後の行動）。同じ型の繰り返しではありません。
- S08 / 問題なし: ログインできる→編集できる→受け手が次の作業に進める、という段階を分けて論じています。Microsoftのガイドは「Dynamics 365向け」と範囲を限定したうえで、筆者の推論（Our broader point...）を区別しています。リンク先の記載とも一致し、飛躍は見られません。
- S09 / 問題なし: 「A simulated integration ... cannot by itself prove that a particular production connection is configured correctly」「the extra steps alone do not prove that launch must stop」など、証拠から言えることの限界を区別しています。因果の混同はありません。
- S10 / 問題なし: 冒頭はすぐに仮想例と結論に入り、一般論による水増しはありません。
- S11 / 問題なし: mock cutoverの説明も、本番での確認をUATと区別するという結論に関係しています。脱線はありません。
- S12 / 問題なし: 最終段落は要約ではなく、一つの重要な引き継ぎについて「誰が・どの権限で・どの環境で・何が未確認か」を追跡するという次の行動を示しています。本文の単純な繰り返しではありません（ただし見出し上の位置はR09を参照）。
- C01 / 問題なし: 「representative」「credible failures」などの抽象語はあります。いずれも「choose scenarios from the work it is expected to perform」など判断の手がかりと組み合わされており、曖昧語の過用ではありません。
- C02 / 問題なし: 数字はありませんが、統計を主張する記事ではないため不要です。固有名詞（Microsoft Learnの2ページ）と、具体的な仮想シナリオ（案件の引き継ぎ、地域の導入チームへの引き渡し）があります。数字の創作もありません。
- C03 / 問題なし: 管理者権限を借りずに想定どおりの役割で行う、件数照合では分からない「使えるか」の問い、テストレコードだけでは隔離にならない、削除は復旧計画ではない、など実務上の示唆があります。
- C04 / 問題なし: Microsoftの2つのガイド（テスト種別とgo-live checklist）を比べ、UATと本番でのmock cutoverを分けて扱う分析があります。編集上の分析だと明示し、実体験は創作していません。比較分析による独自性として評価できます。
- C05 / 問題なし: テストの名称ではなく、何をカバーしたかで判断するという枠組みと、一つの引き継ぎを証拠でたどる4つの問いが判断材料になっています。日本固有の要素（翻訳された役職名から権限を推測しない、合意した範囲内での日本語コンテンツ）は条件付きで、タイトルと説明文も一般原則を当てはめる記事として誠実に位置づけています。
- C06 / 問題なし: 冒頭の仮想の案件を2章で再び取り上げ、引き継ぎの両側を確認する主張の理解に役立てています。
- C07 / 問題なし: 「Consider a hypothetical example」「It is an editorial analysis, not a reported customer case」と仮想例であることを明示しています。
- C08 / 問題なし: Microsoftのガイドの適用範囲がDynamics 365に限られること、例が当てはまる条件、本番での確認に必要な安全策と、進めてはいけない条件、事前に早くテストした場合の再確認など、制約と適用条件を示しています。
- C09 / 問題なし: 想定読者はグローバル展開を担う本社の責任者です。UATやcutoverといった用語の水準は読者に合っており、浅すぎも深すぎもしません。
- C10 / 問題なし: なぜ引き継ぎの両側を確認するのか（移動しただけか、次の担当者が使えるか）、なぜ本番を遊び場にしないのか（接続先のシステムや自動処理が反応する）など、理由が説明されています。
- C11 / 問題なし: blockerと、合意済みの回避策がある不便さの区別、重要な作業を始める前に解決するか代替策に合意すること、本番での確認を中止する条件、最後の4つの問いなど、実務で使える判断基準があります。閾値は創作されていません。
- R01 / 問題なし: 「The question for headquarters」「the Japan team’s part of a global rollout」から、対象読者はグローバルCRM展開の本社側の責任者だと明確です。
- R02 / 問題なし: 承認で何を確認できているか、という問いに、確認すべき範囲・方法・環境・時期・可否判断で答えています。
- R03 / 問題なし: 冒頭の仮想例で、データは移行できたのに業務が止まるというずれを示し、続けて結論を太字で示しています。principleの項目（旧版の表示ではKey Takeawayとして出ている模様）も合わせ、記事の価値はすぐに伝わります。
- R04 / 問題なし: 全体が短く、各段落が判断に関わる内容です。冗長さによる離脱の懸念は小さいです。
- R05 / 問題なし: 仮想例、適用範囲、例外条件が説明されています。理解に必要な説明の欠落はありません。
- R06 / 問題なし: mock cutoverは「to verify deployment, access and connections」と目的を添えて説明しています。UATやcutoverは想定読者が知っている用語です。
- R07 / 問題なし: 管理者と担当営業の対比、ログイン・編集・受け手の対比、件数照合と使えるかどうかの対比が、理解を助けています。
- R08 / 問題なし: 4つの見出しは主張を含む文になっており、見出しだけでも要点（移行成功は一部、想定どおりの権限で引き継ぎを確認、本番を遊び場にしない、修正と再テストから時期を決める）が分かります。判断基準の配置はR09で扱います。
- R09 / 問題あり: blockerかどうかの可否判断と、最後の4つの問いは、記事の結論にあたる判断材料です。しかし「Set timing from the work needed to fix and retest」の見出しの下に入っており、見出しから探しにくくなっています（Minor）。
- R10 / 問題なし: 最終段落で、次回のgo-liveレビューで重要な引き継ぎを一つ選び、証拠をたどること、既存の結果があれば重複するイベントを避け、なければその部分を埋めることを示しています。読後の行動は明確です。
- R11 / 問題なし: canonUrl https://consilegy.com/en/services/crm-revops-implementation/ は実在します。CRMのワークフロー、統合、E2Eテストを扱い、記事のテーマに合っています。旧版の公開ページではcanonがFramework欄とConsultationのCTAとして表示されています。ただし新版をデプロイした後の表示は未確認のため、ビルド後に別途確認が必要です。

## 校正・推敲

校正・推敲工程（J01〜J28、P01〜P10）の審査結果です。英語記事のため、日本語特有の項目は理由を付けて該当なしにしました。

【事実確認】リンク先の一次情報を2026-12-01にWebFetchで開いて照合しました。
・Microsoft Learn「Types of tests」：本文の記述と一致します。process testingは役割ベースのセキュリティを使う、UATはビジネスユーザーが専用の統合テスト環境で行う、mock cutoverは本番環境で実施しaccessやintegrationなどを検証し常に計画することを推奨、の3点です。
・同「go-live checklist」：本文の記述と一致します。移行データを使う、適切なセキュリティロールを付与する（全員にSystem Adminを付けない）、本番に近い環境でUATを行う、CutoverとSIT（統合テスト）が別の確認項目になっている、の各点です。
・canonUrl（Consilegyのサービスページ）：取得でき、CRM・統合・end-to-end testingを扱うページでした。ただし取得ツールが「ライブURL自体は確認していない」と付記したため、最終的な表示確認は別途必要です。

【言語面】文法・自然さに大きな問題はなく、仮想例である旨の明示、Microsoftの記述と編集部の推論の区別もできています。

【残っている問題】
・Major 1件（P06）：公開中のページは旧版で、ヒーロー画像のalt（画像の代替テキスト）が旧タイトル「Why Japan CRM go-lives need a rehearsal, not just a test」のままです。新しいタイトル・本文の主張（rehearsalという名称は完全性を意味しない）と食い違う可能性があります。画像そのものは提供されておらず確認できていません。
・Minor：タイトルの「Japan’s go-live sign-off」が誰の承認を指すか曖昧（P01）、条件の言い直しによる重複（J16）、アポストロフィの直線・曲線の混在（J28）。
・要確認：AIが筆者の意図にない主張を足していないか（P07）と、筆者の見解・文体の反映（P10）。本人と独立した人のレビューが済んでいないため、確認済みにはしていません。

【公開判定】未解決のMajorが残り、画像・本人確認も済んでいないため、現時点では公開可と判定しません。

Claude session: `d2041817-1d99-4cf5-839d-3b63358b3e56`

### copy-1: Major / P06

> Global CRM rollouts: what Japan’s go-live sign-off covers

理由: 資料では「Existing image maintained」とされています。公開中ページのヒーロー画像altは旧タイトル「Why Japan CRM go-lives need a rehearsal, not just a test」のままです。画像の中に旧タイトルや「rehearsal, not just a test」の文言が入っている場合、新本文の「Calling an activity a rehearsal does not make it more complete.」と矛盾します。読者には旧版の二項対立が残っているように見えます。画像は未提供のため、内容を確認できていません。

修正案: デプロイ前に、ヒーロー画像・OGP画像の中の文字と alt テキストを新タイトルに合わせてください。画像に文字がない場合も、alt を新タイトルに更新してください。画像を差し替えるかどうかは、編集者と代表が実画像を見て判断してください。

確認根拠: https://media.consilegy.com/en/articles/rehearsal-tests-people-not-data/ を2026-12-01に取得。ヒーロー画像altは旧タイトルで、Updated は Oct 17, 2026。画像そのものは未提供・未確認。

対応状況: 未対応（原稿は変更していない）

### copy-2: Minor / P01

> Global CRM rollouts: what Japan’s go-live sign-off covers

理由: 本文では、承認するのはHQとされています（「The question for headquarters is what its sign-off actually covers.」）。一方、タイトルの「Japan’s go-live sign-off」は「日本チームが出す承認」とも読めます。日本向けgo-liveに対するHQの承認なのか、日本側の承認なのかが曖昧です。

修正案: 主張は変えずに主体を明確にする案です。例：「Global CRM rollouts: what the Japan go-live sign-off covers」。所有格（Japan’s）をやめて、日本向けgo-liveの承認であることをはっきりさせます。採否は筆者が判断してください。

確認根拠: 本文内の照合で判断（外部確認は不要）。

対応状況: 未対応（原稿は変更していない）

### copy-3: Minor / J16

> These examples apply where the agreed rollout includes those handovers or language requirements.

理由: 直前の2文が、すでに「where local sales hands an opportunity…」「Where Japanese-language information is part of the agreed scope」と条件付きで書かれています。この文は同じ条件を言い直しているだけです。誤解を防ぐための念押しという意図であれば、残す選択肢もあります。

修正案: この文を削除するか、念押しの意図を残すなら短くします。例：「Omit either example if it is outside the agreed scope.」

確認根拠: 本文内の照合で判断（外部確認は不要）。

対応状況: 未対応（原稿は変更していない）

### copy-4: Minor / J28

> Microsoft's guidance on test types for Dynamics 365

理由: 本文冒頭の「the Japan team’s part」、title の「Japan’s」、description の「team’s」は曲線アポストロフィ（’）です。一方、本文の Microsoft's・team's actual responsibilities・administrator's は直線アポストロフィ（'）で、記号が統一されていません。

修正案: 媒体の表記ルールに合わせて、どちらかに統一してください。ルールがなければ、本文で多く使われている直線アポストロフィ（'）に揃えるのが簡単です。

確認根拠: 本文内の照合で判断（外部確認は不要）。

対応状況: 未対応（原稿は変更していない）

### 全項目の判定

- J01 / 該当なし: 「ではないでしょうか」「と言えるでしょう」は日本語の文末表現に関する項目で、英語記事には当てはまりません。英語でも、推量を重ねてごまかすような表現（it could be said 等の多用）は見当たりませんでした。
- J02 / 問題なし: 最終段落は「For the next Japan go-live review, take one essential local handover and trace the evidence...」という具体的な行動提示で終わっています。定型の締め（I hope this helps 等）はありません。
- J03 / 問題なし: 冒頭は仮想例（管理者は開けるが担当営業は更新できない案件）から直接入っています。In recent years のような不要な導入はありません。
- J04 / 問題なし: Also・Additionally・Furthermore などの接続語の連続はありません。「It also treats…」「Its process testing also considers…」は別々の段落で1回ずつ使われており、文脈上も自然です。
- J05 / 問題なし: important / key / crucial の反復はありません。主張は「establish」「confirm」など行動を示す動詞で表されています。
- J06 / 問題なし: 読者への過剰な共感や、へりくだった表現はありません。HQ向けの実務的な文体で一貫しています。
- J07 / 問題なし: revolutionary・highly effective などの誇張表現はありません。「Calling an activity a rehearsal does not make it more complete.」のように、むしろ抑制的な書き方です。
- J08 / 問題なし: 英語として不自然な直訳調は見当たりません。見出し（「Close environment gaps without treating production as a test playground」等）も自然な英語です。
- J09 / 問題なし: 「Being able to log in does not establish… Being able to edit it does not establish…」は意図的な並列構造で、論理を段階的に示しています。「alone」は3回出ますが、別々の章・別の対象に使われており、目立つ反復ではありません。
- J10 / 該当なし: 同じ語尾が3回以上続くかを見る、日本語の文末に関する項目です。英語では文頭・文型の反復をJ09で確認し、問題はありませんでした。
- J11 / 問題なし: 最長クラスの文（「Plan backwards from the time needed to investigate, correct and retest credible failures, including any dependency on teams outside Japan.」等）も、読み下せる長さに収まっています。
- J12 / 問題なし: 複数の主張を含む文は、セミコロンで2つの節を明確に分けています（「The required controls depend on…; a generic instruction… is not a recovery plan.」）。詰め込みすぎの文はありません。
- J13 / 問題なし: 主語と述語のずれはありません。「Its user acceptance tests involve business users…」「That planned verification has a different purpose…」など、主語と述語が正しく対応しています。
- J14 / 問題なし: 「This can expose a question」の This は直前のシナリオ、「That is not a blanket instruction」の That は直前段落の検証の話を指し、文脈から特定できます。「If it does, use it.」も対象（existing evidence）が明確です。
- J15 / 問題なし: 英語として余分な語句は少なく、簡潔です。条件の言い直しによる重複はJ16で扱いました。
- J16 / 問題あり: 「Use intended access to test the handover」章の最後の文「These examples apply where…」が、直前の2文の where 節（Where local sales hands… / Where Japanese-language information is part of the agreed scope）の条件をもう一度言い直しています（findings参照）。
- J17 / 該当なし: 体言止め（名詞で文を終える表現）は日本語特有の項目です。英語の不完全な文（断片文）や修辞疑問の多用も見当たりません。最終段落の疑問文は、読者が確認すべき項目として機能しています。
- J18 / 問題なし: 一文ごとの機械的な改行はなく、各段落が複数の文でまとまっています。
- J19 / 問題なし: 段落は意味のまとまりで区切られています。例：環境の章は「結果が何を証明できるか」→「本番前提ではない（Microsoftの記述の区別）」→「本番での確認時の安全策」の3段落です。
- J20 / 問題なし: 箇条書きは使っていません。手順も文章で十分に追える分量で、箇条書きが必要な箇所はありません。
- J21 / 問題なし: 綴りの誤りは確認されませんでした。programme・authorised などイギリス英語の綴りで統一されており、アメリカ英語の綴りとの混在は見当たりません。
- J22 / 該当なし: 敬体・常体の統一は日本語特有の項目です。英語の文体（命令形中心の実務的な語り口）は全体で一貫しています。
- J23 / 問題なし: go-live / sign-off / user acceptance testing / Dynamics 365 / mock cutover の表記は一貫しています。launch / rollout / go-live は文脈によって使い分けられており、表記ゆれではありません。
- J24 / 問題なし: 本文に数値・単位はありません。日付は frontmatter の ISO 形式のみです。
- J25 / 問題なし: Microsoft、Dynamics 365、CRM の大文字・小文字は正しく表記されています。タイトルと見出しは sentence case（文頭だけ大文字）で統一されています。
- J26 / 問題なし: 想定読者はグローバルCRM導入を担うHQ側の責任者です。user acceptance testing、cutover、end-to-end といった用語の水準はその読者に合っています。
- J27 / 問題なし: 同じ意味の語を重ねた二重表現はありません。
- J28 / 問題あり: アポストロフィの形が混在しています。title・description・本文冒頭では曲線（’：Japan’s、team’s）、本文の他の箇所では直線（'：Microsoft's、team's、administrator's）です（findings参照）。
- P01 / 問題あり: 本文の方向性（既存の受け入れテストで足りればそれを使い、重複したリハーサルは不要）は、description・principle と整合しています。一方、タイトルの「Japan’s go-live sign-off」は、本文の「The question for headquarters is what its sign-off actually covers.」と承認の主体の読み取り方がずれる余地があります（Minor、findings参照）。なお slug の rehearsal-tests-people-not-data は旧版の二項対立を示す名称です。既存の流入リンクを守るため維持すると資料に明記されているので、指摘にはしていません。
- P02 / 問題なし: 本文の2つのMicrosoft Learnリンクを開き、各記述が原文と一致することを確認しました。canonUrl も取得できました。ただしツールが「ライブURL未確認」と付記したため、表示の最終確認は別途必要です。publishedAt の 2026-09-27 は公開中ページの初出日（Sep 27, 2026）と一致します。updatedAt の 2026-12-01 は今回の改稿日で、未デプロイのため公開中ページは Oct 17 のままです。
- P03 / 問題なし: TODO や仮置きの文、未確認のまま断定している数値・事例はありません。仮想例は「Consider a hypothetical example」「It is an editorial analysis, not a reported customer case」と明示されています。
- P04 / 問題なし: Microsoftの文章は直接引用しておらず、範囲を絞った言い換えに出典リンクを付けています。転載による権利上の問題は見当たりません。
- P05 / 問題なし: 事実の主張（test types、go-live checklist）にはそれぞれ一次情報へのリンクがあります。「This guidance applies to Dynamics 365. Our broader point is…」とあり、出典の範囲と編集部の推論が区別されています。
- P06 / 要確認: 画像は提供されていません。公開中ページのヒーロー画像altは旧タイトル「Why Japan CRM go-lives need a rehearsal, not just a test」で、新しいタイトル・本文と一致しない可能性があります（Major、findings参照）。
- P07 / 要確認: 資料上は、本人の監修や新しい個人的見解は主張していないと整理されています。しかし、改稿で加わった主張（環境の安全策、blocker と inconvenience の区別など）が筆者・組織の意図に合っているかは、本人の確認が取れておらず判定できません。
- P08 / 問題なし: 旧版の架空に見える東京の事例やHubSpot関連の記述は削除されています。新しい例は仮想例と明示されており、数値・実績・顧客事例の創作はありません。
- P09 / 問題なし: 「Calling an activity a rehearsal does not make it more complete.」と「the gap is in coverage, not in the name of the meeting」は同じ論点に近いものの、前者は一般論、後者はJapanの証拠への当てはめで、役割が違います。全体として大きな重複はありません。細かな重複はJ16で指摘しました。
- P10 / 要確認: 組織名義の編集記事です。資料上、独立した人によるレビューと本人（代表）の最終承認は未実施とされています。筆者の見解・文体の反映を確認済みとはできません。

