# 2026-12-08 表紙写真13本（文字SVGだった既刊の差し替え）

- 対象: 写真の表紙が無く文字SVGに落ちていた既刊13本（代表指定のslug）
- 生成: Recraft API（recraftv4_1、1536x768→1200x630 WebP）。計画は `cover-plans/2026-12-08-batch13.json`、作り直し分は `-r2`・`-r3`
- 色調: 12/08に承認済みの Contemporary editorial photograph / white walls and light wood / clean neutral colors / soft daylight を共通の前置きに使用
- 生成18枚・採用13枚・630 API units（$0.63）。生成前の残高 8,345 units
- 視覚レビュー: このClaude Codeセッションで、生成した画像を全部実際に見て確認（縮小一覧と原寸）。`scripts/claude-article-review.py` による別のClaude CLI審査ではない

## 判定

| slug | 採用 | 判定 |
|---|---|---|
| ai-policy-undecided-so-the-whole-rollout-stalls | 1回目 | 問題なし。ガラスの会議室で3人が規程の案を前に結論が出ない |
| closed-days-still-count-as-missed-lessons | 1回目 | Minor: 人物がやや小さい。2回目は顔の極端な寄りと椅子の破綻で不採用 |
| crm-data-pasted-into-chatgpt-by-hand | 1回目 | 問題なし。窓際の高いカウンターで印刷した一覧をノートPCに打ち込む |
| english-interface-still-shows-the-wrong-business-day | 1回目 | 問題なし。数字のない壁時計と腕時計を見比べる |
| inquiry-form-emails-retyped-by-hand | 1回目 | Minor: 紙に文字状の模様（判読不能）。2回目は模様が大きく不採用 |
| lesson-notes-vanish-when-the-teacher-changes | 1回目 | 問題なし。廊下でコート姿の前任者がノートを手渡す |
| line-says-connected-but-nothing-comes-in | 1回目 | 問題なし。ロビーのソファでスマホを見て待つ（画面は見えない） |
| managers-chase-reps-for-the-monday-numbers | 1回目 | 問題なし。立ったマネージャーと座った営業の会話 |
| monday-meetings-end-without-deciding-what-to-focus-on | 3回目 | 1回目: 発表者の顔が紙で隠れ机が半分（Major）。2回目: 半透明の手と紙が重なる破綻（Major）。3回目は問題なし |
| new-teachers-share-the-owners-login | 1回目 | 問題なし。代表が自分のタブレットを新任の先生に渡す |
| partners-and-vendors-counted-as-leads | 2回目 | 1回目: 背景に男性（Major）。2回目は全員女性、名刺は無地 |
| staff-ask-who-changed-the-student-status | 1回目 | 問題なし。ファイルを持つスタッフが座った先生2人に尋ねる |
| teachers-ask-the-owner-for-every-manual | 1回目 | 問題なし。棚のバインダーを探す代表と待つ先生 |

直近の採用写真（12/07の14本、12/08の2本）と比べ、場所・人数・撮影方向が重なるものは無い。同じ机とPCの場面は「商談一覧」と「フォーム」の2本だけで、カウンターの横からとデスクの正面からで撮り方を分けた。

## サムネイル

`generate-crm-media-thumbs.py --suffix -2026b` で日英26枚を作成。この環境では顔の自動検出が効かず13枚とも中央で切られたため、`scripts/data/crm-media-thumb-x0.json` に切り出し位置を記事ごとに指定して作り直し、日英の一覧サイズで顔が線に切られないことを確認した。
