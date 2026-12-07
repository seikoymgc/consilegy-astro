# 2026-12-07 著者表記の訂正 独立レビュー

- 担当: Claude（独立レビュー）。原稿・実装・CRMは変更していない。指摘のみ。
- 前提: 2026-12-07 のユーザー指示「AIが書いた記事を山口聖子本人の執筆として署名しない。Revenue CRM CS担当とかにして」は、過去の seiko persona・README の「本人として執筆」より優先する。seiko.md は文体と判断基準の参照であり、本人が書いたという帰属ではない。
- 対象: `src/components/CrmMediaArticle.astro`、`src/lib/crm-media.ts`、`src/content/crm-media/{ja,en}` 全222本の author 行、`docs/crm-media/README.md`・`daily-run.md` の現行指示。本文は author 行と個人の経歴・一人称の Grep に限って確認し、全文の再レビューはしていない。
- 未確認: `npm run build`・dist・本番の HTML（Codex が後続で検証）。

## 結論

**公開可。** Critical・Major なし。ユーザー指定（JA「Revenue CRM CS担当」、EN「Revenue CRM Customer Support」）と完全に一致し、個人名・Person・founder の著者IDは crm-media の出力経路から消えている。Minor 4件は公開を止める理由にならないが、M-1 は draft の記事を公開する前に必ず直す。

## 確認できたこと（根拠つき）

| 項目 | 結果 | 根拠 |
|---|---|---|
| frontmatter author（JA 111本） | 全件 `"Revenue CRM CS担当"` | Grep `^author:` を全件出力して目視 |
| frontmatter author（EN 111本） | 全件 `"Revenue CRM Customer Support"` | 完全一致の Grep が 111/111 件。author 行は合計222本 |
| byline | `t.author` のみ。個人名＋Consilegy の付記なし | `CrmMediaArticle.astro:65` |
| 末尾の紹介 | 代表経歴ではなく製品案内の説明 | `crm-media.ts:131-132`（JA）、`163-164`（EN） |
| JSON-LD author | `{"@type":"Organization","name":t.author,"url":".../crm/"}`。Person・`/company/#founder` なし | `CrmMediaArticle.astro:31` |
| JSON-LD publisher | 実在の `https://consilegy.com/#organization` のまま | `CrmMediaArticle.astro:32` |
| B2B 共通 lead の「8年の導入経験から書いた」 | 削除済み。JA/EN とも機能と操作の説明だけ | `crm-media.ts:35-36` |
| crm-media のコンポーネントに個人名・founder・経歴の残り | なし | `src/components/CrmMedia*.astro` を Grep（8年・founder・Person・代表・山口） |
| crm-media 用ページに Person・author の別出力 | なし | `src/pages/**/media/**` を Grep |
| founder 著者IDを要求する監査 | `scripts/audit-insights.mjs:50` は `/insights/` だけが対象。crm-media には効かず、今回の変更と衝突しない | 同ファイル 24-50行 |
| README の現行指示 | frontmatter 定義を CS 名に変更（53行）。411-416行で「執筆はCodex、独立確認はClaude。山口聖子本人の執筆として扱わない」「founderのPerson著者IDを使わない」を明記 | README |
| daily-run の現行指示 | 5行で「seiko.md は表現と判断基準。本人執筆として扱わず、著者はCS名」と帰属と参照を分けている | daily-run.md:5 |
| Schema の妥当性 | Article の author に Organization は schema.org・Google の構造化データとも有効。`about` の SoftwareApplication も残っている | 実装を目視。リッチリザルトテストは未実施 |
| 個人の経歴を CS の実績にすり替えていないか | 公開記事・共通テンプレートにはない。**draft 1本の本文に残る**（M-1） | 下記 |

## 指摘

### Minor

**M-1　draft の記事の本文に、個人の経歴が CS 名義で残っている**
- 対象: `ja/setup-takes-the-whole-first-day.md:18`、`en/setup-takes-the-whole-first-day.md:18`（両方 `draft: true`）
- 引用: 「CRMの導入支援を8年やってきて、止まる導入の多くは…」／"In eight years of CRM implementation work, most of the rollouts I saw stall…"
- 理由: 「8年の導入支援」は山口さん個人の経歴。著者を CS 担当にした今、このまま公開すると、個人の実績を部門の実績にすり替える形になる。今回の訂正（lead から「8年」を消した判断）と矛盾する。
- 公開可否: 現時点は draft で公開されていないので、全体の公開判定は止めない。**この記事を公開する前に必ず直す。**
- 修正案: 経歴の主語を外し、観察として書く。JA「止まる導入の多くは、使い始める前の設定で止まります。法人でも教室でも、形は同じです。」／EN "Most rollouts that stall do so in setup, before anyone has used the thing. Companies and schools stall in the same place."

**M-2　公開記事の一人称単数「私は」が、部門名の署名と噛み合わない**
- 対象: JA 約19本（例: `which-automations-to-turn-on-first.md:27`「私は上限を8本に置いています」、`afraid-to-delete-so-nobody-cleans-the-list.md:25`「私は、〜を勧めます」、`bosses-get-screenshots-instead-of-crm-access.md:49`「私は、ここに1席払うのは惜しくないと思います」）。EN も 19本に "I recommend" / "My recommendation" 系の文がある（Grep 件数。全文は未読）。
- 理由: 事実の帰属の誤りではない（推奨・方針の表明で、経歴や実績の主張ではない）。ただ「CS担当」名義で「私」と書くと、読者は特定の個人を思い浮かべ、seiko.md の文体と合わせて「中の人＝代表」と読める余地が残る。
- 公開可否: 公開可。
- 修正案（どちらにするかはユーザーの好みで決まるので、Codex は勝手に直さない）: (a) そのまま残す（CS の担当者の推奨として読める）、(b) 新規記事から「私たちは」「CSとしては」に寄せ、既刊は触らない、(c) 既刊も「〜を勧めます」と主語を落とす。推奨は (b)。既刊222本の一括置換は文の調子が崩れるリスクに見合わない。

**M-3　品質チェックリストの「筆者独自の経験」が、経歴の創作を誘う**
- 対象: `docs/crm-media/article-quality-checklist.md:38`「筆者独自の視点・経験・観察・分析」、`:95`「筆者の見解・文体・専門性を反映」、`:125`「筆者固有の知見が1つ以上」
- 理由: README・daily-run は直ったが、毎回のレビュー基準は「筆者＝個人」を前提にしたまま。CS 名義で「経験」を求めると、M-1 のような個人経歴の流用が再発しやすい。93行の「体験・実績の創作がない」とも緊張する。
- 公開可否: 公開可（運用文書の問題）。
- 修正案: 38行に「著者は Revenue CRM CS担当。独自性は製品の実装・画面・制約の確認から出す。個人の経歴・導入年数・支援実績を書かない」を添える。125行の「筆者固有の知見」を「この記事ならではの、実装で確かめた情報」に置き換える。

**M-4　frontmatter の author が表示に使われず、型も自由文字列**
- 対象: `CrmMediaArticle.astro:31,65` は `COPY[lang].author` を使い、frontmatter の `author` を読まない。`content.config.ts:144` は `author: z.string()`。
- 理由: 現状は全件一致しているので実害はない。ただ将来の日次タスクが個人名を frontmatter に入れても、ビルドは通り、画面にも出ないため気づけない（データだけ食い違う）。
- 公開可否: 公開可。
- 修正案: `author: z.enum(['Revenue CRM CS担当', 'Revenue CRM Customer Support'])` にして、言語との組み合わせも refine で検査する。任意で JSON-LD の author に `parentOrganization: { '@id': 'https://consilegy.com/#organization' }` を足すと、部門と実在の会社の関係が機械にも伝わる。

## 既存の実行記録（runs/・過去の reviews/）を書き換えない方針について

妥当。理由は3つ。
1. runs/ と過去の reviews/ は「その日に何が起き、何を基準にしたか」の記録で、ここを書き換えると履歴が事実でなくなる（AGENTS の「過去の出来事は履歴で答える」と同じ考え方）。
2. 今後の運用を決めるのは README の 411-416行と daily-run の 5行・14行で、どちらも「古い記録は当時の事実、今後は適用しない」と明記している。古い imagegen 代替や「本人の声」の記述が現行指示として読まれる経路は塞がれている。
3. 公開物（記事・テンプレート・JSON-LD）は直してあり、外から見える帰属は訂正済み。

1点だけ: README 230〜373行の日次記録（「imagegenで生成」等）は runs/ ではなく README 本体に混ざっている。411行の見出しより上にあるため、上から読んだ実行者が先に古い手順を拾う余地がある。411-416行のブロックを README の冒頭（「決めたこと」の直後）に移すか、230行の手前に「以下は当時の記録。現行の手順は『2026-12-07 著者表記と表紙の訂正』」の1行を置くと確実になる。記録の中身は書き換えない。

## 公開判定

- 著者表記の訂正（実装・frontmatter 222本・README・daily-run）: **公開可**
- `setup-takes-the-whole-first-day`（draft、日英）: M-1 を直すまで公開しない
- build・dist・本番の HTML で JSON-LD と byline が上記のとおり出ているかは、Codex の後続検証で確認すること（本レビューは未確認）
