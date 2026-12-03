// 収益診断（Revenue Diagnostic）— questions, scoring, and result copy.
// Single source of truth for the self-diagnostic at /diagnostic/start/.
// Scoring: each option carries a leak-risk score 0/1/2 (higher = leaking).
// Category score = sum of its 2 questions (0–4): 0–1 green / 2–3 yellow / 4 red.
// Total = sum of all 12 (0–24, lower is healthier).

export interface DiagnosticOption {
	label: string;
	score: 0 | 1 | 2;
}

export interface DiagnosticQuestion {
	text: string;
	options: DiagnosticOption[];
}

export interface DiagnosticCategory {
	id: string;
	name: string;
	shortName: string;
	questions: DiagnosticQuestion[];
	insight: string;    // shown when category is yellow/red
	quant: string;      // 相対定量フレーム (shown under insight when yellow/red)
	firstStep: string;  // 最初の一手 (shown for the worst category)
	actions?: string[]; // 推奨施策 (shown under each leaking seam — Consilegyの実務の打ち手)
}

export const CATEGORIES: DiagnosticCategory[] = [
	{
		id: 'handoff',
		name: 'マーケ→営業の受け渡し',
		shortName: '受け渡し',
		questions: [
			{
				text: '「商談にしてよい見込み客」の条件を、営業とマーケが同じ言葉で説明できますか？',
				options: [
					{ label: 'はっきり言語化され、両部門で一致している', score: 0 },
					{ label: 'なんとなく共有しているが曖昧', score: 1 },
					{ label: '部門ごとにバラバラ／決まっていない', score: 2 },
				],
			},
			{
				text: '展示会・交流会・セミナーで交換した名刺は、どれくらいで営業のフォローにつながっていますか？',
				options: [
					{ label: '数日以内に担当が決まり、連絡している', score: 0 },
					{ label: '担当者の手元に残ったままで、人による', score: 1 },
					{ label: 'ほとんどフォローできていない／数えていない', score: 2 },
				],
			},
		],
		insight: '問い合わせや名刺はあっても、商談の前に消えています',
		quant: 'マーケが渡した見込み客の3〜5割が、商談の手前で「対応しなくていい」と判断されて消えるのが典型です。展示会で集めた名刺も、担当者の手元に残ったまま1週間たつと、相手はもう覚えていません。出展費や広告費が、商談の一歩手前で消えている状態です。',
		firstStep: '営業とマーケで「商談にしてよい見込み客の条件」を1枚に書く',
		actions: [
			'「商談にしてよい見込み客」の条件を、営業とマーケが一緒に1枚に書く',
			'展示会・交流会の名刺は、その日のうちに取り込み、担当とお礼の連絡まで決める',
			'受け渡したあとの「対応した／見送った」を顧客管理システムに残し、どこで減っているかを見えるようにする',
		],
	},
	{
		id: 'dependence',
		name: '営業の属人化',
		shortName: '属人化',
		questions: [
			{
				text: 'トップ営業が抜けたら、来期の売上はどれくらい落ちますか？',
				options: [
					{ label: 'ほぼ落ちない（仕組み化されている）', score: 0 },
					{ label: 'そこそこ落ちる', score: 1 },
					{ label: '大きく落ちる', score: 2 },
				],
			},
			{
				text: '人事異動や担当替えのとき、お客様とのこれまでの経緯は引き継がれていますか？',
				options: [
					{ label: '記録で引き継がれる', score: 0 },
					{ label: '口頭や引き継ぎ書頼み', score: 1 },
					{ label: 'ほぼ引き継がれず、関係が切れる', score: 2 },
				],
			},
		],
		insight: '売上が人に依存し、予測が立ちません',
		quant: '売上が上位2〜3名に集中している組織では、その1人の退職や異動が、来期の売上見込みを最も大きく揺らします。4月の異動のたびに、お客様との経緯が担当者と一緒に移っていく会社も少なくありません。営業のリスクが、そのまま経営のリスクになっている状態です。',
		firstStep: 'トップ営業の「判断基準」を3つ言語化して共有する',
		actions: [
			'トップ営業の受注までの進め方を、誰でも読める手順書にする',
			'異動や担当替えの前に、お客様との経緯を記録で渡す（口頭の引き継ぎに頼らない）',
			'売上の見込みを、個人の感覚から「商談の段階×確度」の積み上げに切り替える',
		],
	},
	{
		id: 'stages',
		name: '商談ステージのズレ',
		shortName: 'ステージ',
		questions: [
			{
				text: '商談の記録で、相手先の稟議・決裁の進み具合（誰が、いつ、どの会議で決めるか）を追えていますか？',
				options: [
					{ label: '追えている', score: 0 },
					{ label: '担当者の頭の中にだけある', score: 1 },
					{ label: '「検討します」のあとは分からない', score: 2 },
				],
			},
			{
				text: '売上の見込みは、どれくらい当たりますか？',
				options: [
					{ label: 'おおむね当たる', score: 0 },
					{ label: '月によってブレる', score: 1 },
					{ label: '毎回ズレる', score: 2 },
				],
			},
		],
		insight: '商談の記録が自社の活動止まりで、相手の社内で何が起きているかが見えていません',
		quant: '日本の法人の買い物は、担当者→課長→部長と稟議が回り、決めるまでに何か月もかかるのが普通です。商談の段階が「自社が何をしたか」しか表していないと、売上の見込みは月ごとに±20〜30%ぶれるのが目安です。打ち手がいつも後手に回ります。',
		firstStep: '商談の段階を「お客様の社内の状態」で決め直す',
		actions: [
			'商談の段階を「自社の活動」ではなく「お客様の社内の状態」で決め直す',
			'稟議の流れと決める人、決める会議の日を、商談の記録に残す',
			'各段階に「次へ進める条件」を決め、入力のしかたをそろえる',
		],
	},
	{
		id: 'silos',
		name: 'データの分断',
		shortName: 'データ分断',
		questions: [
			{
				text: '経営会議の数字は、どう作っていますか？',
				options: [
					{ label: '一元化され、ほぼ自動で出る', score: 0 },
					{ label: '複数のシステムから一部手作業', score: 1 },
					{ label: '毎回、人が手集計している', score: 2 },
				],
			},
			{
				text: '部門間で同じ指標の数字が食い違うことは？',
				options: [
					{ label: 'ほぼない', score: 0 },
					{ label: 'たまにある', score: 1 },
					{ label: 'よくある／どれが正か分からない', score: 2 },
				],
			},
		],
		insight: '数字がバラバラで、経営判断が遅れています',
		quant: '名刺は名刺入れ、やり取りはメールと電話、議事録は紙やFAX、数字は部署ごとのスプレッドシート。こうして分かれていると、経営会議の準備だけで毎月数十時間がかかります。しかも「どれが正しいか」の話し合いで、決めるのが遅れます。',
		firstStep: '経営会議で見る指標を1つの正データに統一する',
		actions: [
			'名刺・メール・電話・議事録を、お客様ごとに1か所にまとめる',
			'経営会議で見る数字を、顧客管理システムから自動で出す形に移す',
			'部署をまたいで、同じ指標の定義をそろえる',
		],
	},
	{
		id: 'adoption',
		name: 'システムの非定着',
		shortName: '非定着',
		questions: [
			{
				text: '現場は毎日、顧客管理・営業支援システムを開いて使っていますか？',
				options: [
					{ label: '日常的に使っている', score: 0 },
					{ label: '一部のメンバーだけ', score: 1 },
					{ label: '結局スプレッドシートに戻っている', score: 2 },
				],
			},
			{
				text: '導入したシステム（顧客管理・マーケティング自動化ツールなど）は、期待した役割を果たしていますか？',
				options: [
					{ label: '果たしている', score: 0 },
					{ label: '一部だけ', score: 1 },
					{ label: 'ほぼ使われていない／形骸化している', score: 2 },
				],
			},
		],
		insight: 'システムが現場の日常になっていません',
		quant: '現場の合意がないまま上で決めて入れると、入力の仕事だけが増え、「使えないから使わない」の悪循環に入ります。データは古く、抜けが多くなり、払い続けている利用料がそのまま無駄になります。',
		firstStep: '現場が毎日開く理由（1機能）に絞って運用を立て直す',
		actions: [
			'入れる前に現場と話し、毎日開く理由になる1つの機能に絞って使い方を決め直す',
			'入力の手間を減らす（名刺は撮るだけ、メールや議事録は自動で記録、必須項目は最小に）',
			'使われているかを毎月見て、定着を目標の数字として追う',
		],
	},
	{
		id: 'expansion',
		name: '受注後の継続・拡大',
		shortName: '継続・拡大',
		questions: [
			{
				text: '契約の更新や追加の提案を、お客様の予算取りの時期（年度・半期）に合わせて動いていますか？',
				options: [
					{ label: '予算の時期をつかんで、前もって動いている', score: 0 },
					{ label: '更新の直前に動く', score: 1 },
					{ label: '特に決まっていない', score: 2 },
				],
			},
			{
				text: '受注後の担当者（更新・継続・カスタマーサクセス等）への引き継ぎ設計はありますか？',
				options: [
					{ label: 'ある', score: 0 },
					{ label: '口頭・属人的', score: 1 },
					{ label: 'ない／取って終わり', score: 2 },
				],
			},
		],
		insight: '受注後の継続と追加の提案が設計されず、1社あたりの売上が伸びていません',
		quant: '新しいお客様をとるコストは、今のお客様に広げるコストの数倍かかると一般に言われます。日本の会社は年度で予算を決めるため、予算が決まったあとに提案しても、次の年度まで待つことになります。受注後の設計がないことは、最も高くつく取りこぼしです。',
		firstStep: 'お客様ごとの予算の時期と、受注後の担当を決める',
		actions: [
			'営業から受注後の担当への引き継ぎ項目と、引き継ぐ時点を決める',
			'お客様の予算の時期から逆算して、更新と追加の提案の時期を顧客管理システムに入れる',
			'利用の状況や更新の見込みを見えるようにし、離れそうな兆しを早めにつかむ',
		],
	},
];

// Q1（採点外）— 案件の主な経路。この診断は「マーケ施策から案件が生まれる会社」を
// 前提に設計しているため、紹介・代理店中心の会社では「受け渡し」を対象から外す。
// 前提が合わない設問に答えさせて偽の赤を出すより、範囲外と明示するほうが正確。
export const CHANNEL_QUESTION = '新規案件は、主にどこから来ますか？';

export const CHANNELS = [
	{ id: 'marketing', label: 'マーケ施策から（広告・Web・展示会など）' },
	{ id: 'referral', label: '紹介・代理店・パートナーが中心' },
	{ id: 'mixed', label: '半々／どちらもある' },
] as const;

// 経路によって診断対象から外すカテゴリ。
export function isExcluded(catId: string, channel?: string): boolean {
	return channel === 'referral' && catId === 'handoff';
}

export const EXCLUDED_LABEL = '対象外';

export const REFERRAL_SCOPE_NOTE =
	'この診断は、マーケ施策から案件が生まれる会社を主対象にしています。紹介・代理店が中心の場合、入口（マーケ→営業の受け渡し）は前提が合わないため、診断の対象から外しています。先に効くのは、属人化の解消と、案件・契約を個人の頭から記録へ移すことです。';

// 売り切り型（製造・商社/卸）向けの「継続・拡大」差し替えコピー。
// 業種はリードフォームで取得するため、設問は共通・結果コピーだけ分岐する。
export const EXPANSION_ONE_SHOT = {
	insight: '受注後のリピート・紹介が設計されず、次の売上が毎回ゼロから始まっています',
	quant: '売り切り型でも、既存顧客からの追加発注・リピート・紹介は、新規開拓より低コストで確度の高い売上です。ここが設計されていないと、営業は毎期ゼロから数字を積み直すことになります。',
	firstStep: '納品後フォローの時点（例：納品1か月後）と担当者を決める',
	actions: [
		'納品後フォローの時期と担当を決めて、顧客管理システムのタスクにする',
		'追加発注・リピートのトリガー（消耗・更新・増設）を顧客ごとに記録する',
		'紹介を依頼する時点を、営業プロセスに組み込む',
	],
} as const;

// Overall band — derived from the leak structure (not the raw total), so the
// headline can never contradict the per-category map shown below it.
export const BANDS = {
	green: {
		key: 'green',
		label: '健全',
		headline: '収益の流れは概ね設計されています。伸ばす余地は「拡大」側にあります',
	},
	yellow: {
		key: 'yellow',
		label: '注意',
		headline: 'いくつかの境目で、売上が静かに漏れています。裏を返せば、早く整えるほど取り戻せる幅は大きい',
	},
	red: {
		key: 'red',
		label: '要改善',
		headline: '複数の境目で売上が漏れています。裏を返せば、つなぎ方を設計し直すほど伸びしろが大きい',
	},
} as const;

export type Band = (typeof BANDS)[keyof typeof BANDS];

// Category signal from its 0–4 score.
export function signalOf(score: number): 'green' | 'yellow' | 'red' {
	if (score <= 1) return 'green';
	if (score <= 3) return 'yellow';
	return 'red';
}

export const SIGNAL_META = {
	green: { emoji: '🟢', label: '健全' },
	yellow: { emoji: '🟡', label: '注意' },
	red: { emoji: '🔴', label: '漏れ' },
} as const;

// Band from category scores: no leaking category = green;
// 4+ leaking or 2+ red categories = red; otherwise yellow.
export function bandOf(categoryScores: number[]): Band {
	const leaks = categoryScores.filter((s) => s >= 2).length;
	const reds = categoryScores.filter((s) => s >= 4).length;
	if (leaks === 0) return BANDS.green;
	if (leaks >= 4 || reds >= 2) return BANDS.red;
	return BANDS.yellow;
}

// ── 掛け合わせパターン ───────────────────────────────────────
// 「どのカテゴリが赤か」ではなく「漏れがどこに重なるか」で型を1本出す。
// leak = 漏れている（非グリーン＝score>=2）カテゴリの id 配列（worst順） / worstId = 最高スコアのカテゴリ id。
// 注: 1カテゴリ2問だと「赤(4点)」は稀なため、判定は「漏れている(2点以上)」を基準にする。
export interface LeakPattern {
	id: string;
	headline: string;
	body: string;
}

function nameOf(id: string): string {
	return CATEGORIES.find((c) => c.id === id)?.name ?? id;
}

export function patternOf(leak: string[], worstId: string, redCount = 0): LeakPattern | null {
	const has = (id: string) => leak.includes(id);

	if (leak.length >= 5 && redCount >= 1) {
		return {
			id: 'P1',
			headline: 'システムの追加では戻りにくく、収益の設計そのものを問い直す段階です',
			body: '複数の境目で同時に漏れているとき、原因は個別の機能やシステムではないことが多いです。収益の流れ（見込み客→商談→受注→継続・拡大）が部分最適のまま、全体として設計しきれていない可能性が高い状態です。手当てを足すほど複雑になります。一度、流れ全体を引き直すと効きやすい段階です。',
		};
	}
	if (leak.length >= 5) {
		return {
			id: 'P1b',
			headline: '壊れている境目はありません。ただ、設計されている境目もありません',
			body: 'どの境目にも決定的な断絶はない一方、定義・基準・引き継ぎがどこも「なんとなく」で回っています。この状態の弱点は、良し悪しを測れないこと。うまくいっても再現できず、崩れても原因を特定できません。1か所を深く直すより、収益の流れ全体の言語化（各境目の定義を1枚に書く）から始めるのが効率的です。',
		};
	}
	if (has('handoff') && has('expansion')) {
		return {
			id: 'P2',
			headline: '中間（営業）は動いているのに、入口と出口で失っています',
			body: '現場の営業力で受注は取れています。一方で、見込み客の入口と受注後の拡大が設計されていないため、努力が「一度きりの受注」で終わっています。獲得の費用が高いまま、1社あたりの売上も伸びない。最も入れ替わりの激しい二重の漏れです。',
		};
	}
	if (has('dependence') && has('stages')) {
		return {
			id: 'P3',
			headline: '売上が「読めない」のは、この2つが重なっているからです',
			body: '売上が個人の勘に頼り、商談の記録もお客様の社内の進み具合を表していません。この2つが重なると、売上の見込みは仕組みとして当たりません。気合や精度向上では直らない領域で、経営の意思決定が常に後手に回ります。',
		};
	}
	if (has('silos') && has('adoption')) {
		return {
			id: 'P4',
			headline: '数字が「作るもの」になっていて、土台が無い状態です',
			body: 'システムが現場に根付かず、経営の数字は毎回手集計。これでは目標の管理も投資の判断も、土台のないまま回しています。新しい施策の良し悪しを測れないため、改善のループが回りません。',
		};
	}
	if (has('handoff') && has('dependence')) {
		return {
			id: 'P5',
			headline: '入口で二重に失っています',
			body: 'マーケが渡した見込み客が定義のズレで消え、拾えるかどうかも営業個人の勘次第。せっかくの母数を、商談に入る前に二段階で削っています。マーケにかけた費用の効果が見えなくなる典型です。',
		};
	}
	if (worstId === 'dependence' || worstId === 'stages') {
		return {
			id: 'P6',
			headline: '受注はできても、再現できる形になっていません',
			body: '数字は取れていますが、「誰がやっても同じ結果」にはなっていません。スケールの天井はここです。人を増やしても売上が比例しないなら、原因はこの境目です。',
		};
	}
	if (worstId === 'handoff') {
		return {
			id: 'P7',
			headline: '一番もったいない漏れが、入口に出ています',
			body: '集めた見込み客や名刺を、商談に入る前に捨てています。新規獲得を増やす前に、ここを直すのが最も費用対効果が高い一手です。',
		};
	}
	if (worstId === 'expansion') {
		return {
			id: 'P8',
			headline: '獲得は機能しています。伸びしろは「既存の拡大」側です',
			body: '入口は回っているぶん、いま取りこぼしているのは、今のお客様から広がるはずの売上です。新規より安く、確度の高い売上が、出口の設計不在で抜けています。',
		};
	}
	if (leak.length >= 2) {
		const second = leak.find((id) => id !== worstId) ?? leak[1];
		return {
			id: 'P9',
			headline: `2つの境目が同時に漏れています：${nameOf(worstId)}と${nameOf(second)}`,
			body: `それぞれ単独でも売上を削りますが、重なると影響が掛け算になります。まずは上位の${nameOf(worstId)}から手をつけるのが順番です。`,
		};
	}
	if (leak.length >= 1) {
		return {
			id: 'P10',
			headline: `漏れは1か所、${nameOf(worstId)}に出ています`,
			body: `いまはこの境目が主因です。単独でも放置すれば広がります。まずはここから直すのが順番です。ただし一手で終わらせず、設計と現場定着まで通します。`,
		};
	}
	return null; // 漏れなし → パターン非表示
}
