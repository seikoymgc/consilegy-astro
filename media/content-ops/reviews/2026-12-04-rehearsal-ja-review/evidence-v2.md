# JA既刊リハーサル記事の訂正根拠・企画
確認日2026-12-04。対象URL https://media.consilegy.com/rehearsal-tests-people-not-data/
最新main 6d65663 と同じ原稿を修正。旧稿はoriginal.md、初回Claude全3工程は共有正台帳reports/20b24727583be9a8/report.jsonに保存。初回に原稿変更せず審査した工程をやり直したと偽らない。

## 目的と承認範囲
本人の11/20全件チェック→通常修正→更新指示による訂正。読者は顧客管理システムの稼働判定を承認する責任者。問いはデータ移行テスト合格が実務開始のどこまでを示すか。既存の論点を、実際に担当する権限で引き継ぎが完了する根拠の確認へ正す。
本人が体験したという確認済み記録はない。旧稿・ロールは実話の証明ではない。3人ログイン不可の未確認事例は削除し、管理者が見られる商談を担当者が更新できない仮定と明示。新しい本人の体験・実績・製品推奨は作らない。一般的な受け入れ原則の編集部による分析であり本人監修と表示しない。人による独立レビュー・本人の全文最終OKは未実施。
旧稿の断定を訂正するための編集で、新規日次記事ではない。既刊ENは12/2に修正公開済み、論理を照合済み。JAは日本の責任者向けの稼働判断。日本固有の慣習・頻度・効果は主張しない。

## 一次資料を実際に開いた結果
1. https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/testing-strategy-test-types
Microsoft Learn「Types of tests」、2026-12-04全文の該当箇所を閲覧。Process testingはユーザーの役割と引き継ぎを含め、role-based securityを使う。UATはbusiness usersがdedicated integrated test environmentで実施。End-to-end testingは複数サイクルを推奨。Mock cutoverはproduction environmentでdeployment sequence/access/connectivity等を確認。Microsoftが本番での切り替え検証を否定していると解釈しない。記事はDynamics 365向けという適用範囲を明記し、他製品の実装方法や仕様は主張しない。
2. https://learn.microsoft.com/en-us/dynamics365/guidance/implementation-guide/prepare-go-live-checklist
同日本文閲覧。UAT completion: migrated data/correct security roles/not all System Admin/approximate production environment。Cutover別チェック・sign-offとexit criteria、external dependencies、migration readinessは別項目。記事はここから、テスト範囲と権限を確認するという編集判断を説明する。これだけで権限テストが全ての稼働条件を網羅するとはしない。
記事の実施タイミング・重複イベント回避・復旧を制御する必要は編集部の条件付き推奨。固定の日数や人数、製品ごとの保証を一次資料の結論として捏造しない。統計・効果数値は使わない。

## 当事者の困りごとを確認した範囲
- https://community.dynamics.com/forums/thread/details/?threadid=f2fd2012-37b9-4892-900d-fe7571005929 「Security role testing」本文を2026-12-04閲覧。投稿・返信日時は表示欠落で不明。F&O導入担当者が、旧AX等の権限リストを受け取って設定しても利用者が検証を引き受けず、稼働後に使えない状態を避けたいと相談。返信は実装側検証と利用者の確認・組織のsign-offを区別。
- https://community.dynamics.com/forums/thread/details/?threadid=f069b0db-8906-46f6-8fed-aa8d8d4612c8 「User Testing Login」同日本文閲覧。投稿日時不明、返信画像名2022を投稿日と誤認しない。別の投稿者が本番前にユーザー別の見え方をテストしたいが、本人のパスワードを尋ねたり多数のテストユーザーを作ったりする負担に困る。仕様の回答は古い可能性があるため記事には採用しない。
いずれも海外製品コミュニティの限定された相談。日本市場全体の需要・発生頻度・一般的な失敗原因へ一般化しない。今回は既存の誤説明訂正であり、これらを日本の実案件や本人経験と置換しない。

## 初回Claude指摘への対応
F10/C07/P08 未確認実話→仮定に変更、人数削除。F09/S08/S09/P01 ログインと閲覧権限の因果矛盾→ログイン不具合の物語と頻度断定を削除。F02/F05/P02/P05 HubSpot出典不明・旧日付→製品仕様段落を削除、確認できたMicrosoft一次資料に出典と適用範囲を付記。
追加で、テストは仕組み／リハーサルは人という二分法を撤回、1週間が最後の窓という無根拠な閾値を撤回、テストレコードと削除だけで安全という本番試行手順を削除。固定の責任者2人・現場最低1人・異動期の一般化も削除。
関連記事の未審査な実体験・効果に読者を誘導する本文リンクは削除。関連サービスcanonは実際の権限・引き継ぎ・実装を扱うJA /services/crm-revops-redesign/ のソース本文を閲覧して変更（旧抽象的正典より近い）。カテゴリへの導線はテンプレート共通欄を維持。

## 公開準備（まだ実施前）
既存画像development-japan-2026c-20261113n.png、配信slug-20261113n.webp/jpgは変更しない予定。画面での目視・リンク/schema・両サイトビルド・main差分・push・公開後確認は未実施。本文審査と別工程で実施する。未実施を合格としない。ClaudeはAIレビューで、本人監修・人間レビューではない。

## v1のClaude全3工程と並行AI役割レビュー後のv2対応
実Claude全3工程完了、本文Critical/Majorなし。ただし要確認（人・画像・公開未反映）がありexit2。v1 rawは変更せず保存。
F02/R05/J14 出典指示語→2資料の該当リンクを直接分けて記述。F06/S01 自説の引用が曖昧→かぎ括弧を使う旧二分法を除き、テスト範囲の説明に変更。「よく言われる」と頻度を補う提案は採らない。
P01/S01 slugは外部リンクや既存日英URLを維持するため継続。内容とタイトルを正す通常訂正のためにURLを変えない。slug自体を記事の結論の根拠としない。
R08 稼働承認の判断を最後の独立H2に分けた。J13 予定する権限の主語→運用開始後に使う予定の権限。J14の導入担当者→受注後の顧客対応を担うという仮定の役割を明記（実話ではないので本人の体験・見解を追加した扱いにしない）。会→同じ確認を繰り返すリハーサル。J12 source要約を2文に。J22兼務を敬体へ。
並行AI3役は全員本文公開可、高/中なし。低の資料指示語・直前まで待つ断定・復旧の硬い表現も修正。role-reviews.mdに保存。AIの独立役割レビューで人の審査と表示しない。

## 画像・表示の実確認（v1プレビュー時点）
ブラウザ操作ツールはこの実行に提供されていないため、許可済みのプロジェクト検証用Playwright-coreと独立した一時headless Chrome for Testingでビルド出力を表示。ユーザーのChromeプロフィール・ログイン・タブへ接続しない。
元PNG・配信WebP/JPEG・承認済みfounder-sales-editorial-posture-v4.pngを実際に開いて比較。日本のオフィスでPCを操作する場面、現場操作を確かめる題材に対応。自然な明暗と黒の締まり・木の素材感、主役の頭と胴体が切れない構図、文字ロゴなし。社員や取材の実景だとは本文で表示しない。既存画像のままであり、今回生成・Nikon撮影ではない。
記事1395pxと390px、CRMカテゴリ一覧とトップの全画面を撮影し画像を開いて目視。記事タイトルと本文の見出し、画像とトリミングを確認。横スクロールなし。本文desktop17/mobile16px、H2desktop28/mobile24px。旧記事なのでトップの最新枠には載らない。カテゴリカードには新タイトルと既存画像が表示され、主役が小さくても識別できる。サイト全体では同じ写真の重複が多いが、今回の本文訂正で全サイト画像刷新を完了したとはしない。
両サイトbuild成功（root430/media228）。schema: authorはConsilegy メディア編集部のOrganization、datePublished9/27保持/dateModified12/4、selfcanonical/hreflangja/en、OGPは既存の正しいJPEG。v2変更後にmedia再ビルドと表示の再確認予定。
P02/R11公開反映は未実施、P07/P10本人全文OK・人間レビューは未実施。通常訂正の事前承認範囲で公開工程へ進むが本人監修と表示しない。
