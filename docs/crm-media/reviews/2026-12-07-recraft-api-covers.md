# Recraft API 表紙14枚 独立レビュー（2026-12-07）

## 結論

**公開不可（未解決 Major 2件）。** Critical はなし。直すのは2点だけで、ほかの12枚はこのまま出せる。

- Major-1: `homework-reminders-for-lessons-with-no-homework` で、4人全員の顔が上の端で切れている
- Major-2: `reviewed-homework-gets-no-feedback` と `reseller-share-terms-live-in-spreadsheets` は同じ日（2026-12-01）の記事で、構図がほぼ同じ

この2点を直して再確認し、新たな Critical/Major が出なければ公開してよい。

## 確認範囲

- 原寸 PNG 14枚（`outputs/cover-repair-2026-12-07/api/<slug>.png`、1536x768）をすべて Read で目で見た。未確認の画像はない
- 比較一覧 `api-comparison-final.jpg`、以前の一覧 `before-1.jpg`、対応表 `2026-12-07-recraft-api.json` を確認した
- 記事の frontmatter と冒頭を読んだのは5本だけ（主題と日付の確認のため）：reviewed-homework / reseller-share / homework-reminders / team-member-capacity / stop-school-fees / sales-call
- 画像・コード・キー・API レスポンスファイルには触れていない

## 全体の評価

- **女性:** 14枚すべて日本人女性に見える。男性は写っていない
- **トンマナ:** 13枚は、暖かい自然光の明るい室内という条件を満たす。#6 だけ逆光で、ほかより明暗差が大きい（Minor）
- **製品画面:** 製品画面とわかるものは1枚もない。ノートPCとスマホの画面は、ぼけているか向こうを向いている
- **文字・ロゴ:** 判読できる実在の文字・数字・ロゴはない。写真の上に文字を重ねたものもない。ラベル・帳簿・ノートの細い線や疑似文字はあるが、どれも読めない。読めそうに見える箇所は2つ（#8、#14）で、どちらも Minor とした
- **以前との比較:** `before-1.jpg` は「木の机＋ノートPC＋観葉植物＋1〜2人が座る」構図が24枚続いていた。今回はその反復がなくなり、場所・人数・距離・動作が散らばっている。全体の改善は大きい

## Critical

なし。

## Major

### Major-1 `homework-reminders-for-lessons-with-no-homework`

- **位置:** 画像の上端（y=0〜90 付近）。左から2人目と3人目は目から上が切れている。1人目と4人目も額から上がない
- **ほかの問題:** 手前の空いた椅子2脚（中央、x=570〜1100）が、背もたれをこちらに向けて画面の中心を占めている。人より椅子と床（下半分すべて）が主役に見える
- **理由:** 主題は「会話のクラス」。なのに主役の顔がそろって切れていて、一覧で見ると構図の失敗作に見える。読者が最初に受け取る印象に直接響く
- **修正案:** 同じ場面で再生成する。プロンプトに次を足す
  - "full heads and faces fully inside the frame with headroom"
  - "camera at seated eye level, no empty chairs in the foreground"
  - 「4人の半円を斜め前から」
  - 床の比率を下げ、viewpoint を "medium-wide, eye level from side of the semicircle" に変える

### Major-2 `reviewed-homework-gets-no-feedback` と `reseller-share-terms-live-in-spreadsheets` の構図が重なっている

- **事実:** 2本とも `date: 2026-12-01`（frontmatter で確認）。一覧では同じ日の b2c/b2b として隣に並ぶ（以前の一覧が日付2件ずつの並びだったため。新サイトの並び順は未確認）
- **重なっている要素:**
  - 人数は同じ2人
  - 距離は同じで、顔のアップ
  - 配置が同じ。左手前に黒いボブの女性が右を向き、その右にもう1人がいる
  - 視線が同じ。2人とも画面下の書類を見下ろす
  - 逆光で暖色のカーテン、または壁という背景も同じ
- **違う要素:** 動作（ペンで添削する／フォルダを読む）と、服の色（紺／ベージュ）。この程度の差では、一覧で見て同じ写真の色違いに見える
- **理由:** 同じ日に並ぶ2枚が同じ構図だと、今回の作り直しの目的（反復をなくすこと）が、いちばん目立つ場所で崩れる
- **修正案:** reseller 側を作り直すのがよい。記事の主題に合うのは対応表の「ショールームで契約フォルダ」の場面だが、今の画像ではフォルダが下の端で切れていて、主題もほとんど見えていない。プロンプトに次を足す
  - "medium-wide three-quarter view, both women standing at a display counter"
  - "agreement folder open and fully visible on the counter"
  - "no extreme facial close-up, no bob-haired woman in foreground"
  - 製品棚を画面の半分ほど入れる

  reviewed-homework 側は、主題（感想が生徒に届く場面）とよく合っているので、そのままでよい。

## Minor（公開を止めない。余裕があれば直す）

| 画像 | 位置 | 内容 | 修正案 |
|---|---|---|---|
| sales-call-starts-before-support-history-is-checked | 中央右の受話器（x=870〜1010, y=320〜550） | 受話器の下端が口元と頬に当たり、耳（x=1300〜1430）は空いている。原寸だと、受話器を耳に当てていないとわかる。一覧の大きさでは電話中に見える | 再生成するときは "handset earpiece against her ear, mouthpiece near mouth" を指定する |
| morning-booking-slots-for-an-afternoon-only-teacher | 左半分の掲示板 | 逆光で、ボードの面が暗く沈んでいる。ほかの13枚より明暗差が強く、暗い | 明るさを持ち上げるか、"evenly lit board, window light from side" で再生成する |
| linkedin-prospects-stay-in-personal-bookmarks | 左中央、テーブルの手帳（x≈355〜420, y≈625〜640） | 手書き風の文字列が "Dalai"／"Dalal" のように読めそうに見える。ぼけていて実在の語とは断定できない。また、ペン先がスマホ画面を指していて、メモではなくスタイラス操作に見える | 手帳の部分をぼかす。または再生成で "writing in the notebook, phone held in other hand" と指定する |
| reseller-share-terms-live-in-spreadsheets | 下端中央のフォルダ表紙（x≈880〜1000, y≈755〜768） | 大文字の欠片が "ICA…" のように見える。下端で切れていて、語としては読めない（Major-2 で作り直すなら同時に消える） | 作り直す。作り直さない場合はその部分をぼかす |
| team-member-cannot-see-their-own-capacity と stop-school-fees-without-changing-student-status | 2枚とも（2026-12-02、同じ日） | 1人の女性が横顔で書類を見下ろし、手元をのぞく構図が近い。ただし距離（顔＋指の極端なアップ／肩越しの中景）と動作（指でたどる／札を差す）が違うので、同じ構図とは言えない | 対応不要。気になるなら stop-school-fees を引きの構図にする |
| partner-referrals-lost-after-the-introduction | 全体 | 色をやや抑えた、寒色寄りのトーン。暖かいトンマナの範囲には収まっている | 対応不要 |
| new-project-promised-before-checking-team-capacity | 右の女性の両手（x≈1290〜1420, y≈160〜340） | 両手を上げ、片方で指し、もう片方も指を伸ばしている。破綻ではないが、少しわざとらしい | 対応不要 |

## 問題なし

- support-history-stays-in-a-separate-spreadsheet: 青いファイル棚とラベルは疑似文字で読めない。手と顔は自然
- new-teacher-missing-from-lesson-log-choices: 2人の表情と指さしが自然で、主題と合っている
- term-end-lesson-records-copied-profile-by-profile: 左のホワイトボードの格子と付箋は読めない。ノートPCは向こう向き
- unconfirmed-line-friends-mixed-with-trial-bookings: スマホは横向きで、画面の中身は見えない。帳簿の文字は読めない
- reviewed-homework-gets-no-feedback: 単独で見れば問題なし（Major-2 は並びの問題）

## 次にやること

1. homework-reminders を再生成する（Major-1 の修正案のプロンプトで）
2. reseller-share を再生成する（Major-2 の修正案のプロンプトで）
3. 新しい2枚を原寸で確認し、2026-12-01 と 12-03 の前後の記事と並べて見る。Critical/Major がゼロなら公開してよい
