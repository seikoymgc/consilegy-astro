// Revenue CRM 使い方メディア（/crm/media/）の共通定義。
// 記事本体は src/content/crm-media/{ja,en}/<slug>.md。カテゴリは3つで固定。

import { getCollection, type CollectionEntry } from 'astro:content';
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export type Lang = 'ja' | 'en';
export type Category = 'input' | 'setup' | 'operate';
export type Segment = 'b2b' | 'b2c';
export type Article = CollectionEntry<'crmMedia'>;

export const SEGMENT_ORDER: Segment[] = ['b2b', 'b2c'];

export const B2B_CATEGORIES = {
  standard: { ja: 'スタートアップ・中小企業', en: 'Startups and small businesses' },
  contractor: { ja: '受託開発・制作', en: 'Development and production' },
  services: { ja: 'コンサル・マーケティング支援', en: 'Consulting and marketing agencies' },
  reseller: { ja: '代理店', en: 'SaaS resellers' },
} as const;


/** 一覧は /crm/media/b2b/ と /crm/media/b2c/ に分かれる。読者の痛みが違うため。 */
export const SEGMENTS: Record<Segment, {
  ja: string; en: string;
  jaTitle: string; enTitle: string;
  jaLead: string; enLead: string;
  jaMetaTitle: string; enMetaTitle: string;
  jaMetaDesc: string; enMetaDesc: string;
}> = {
  b2b: {
    ja: '法人向け', en: 'For businesses',
    jaTitle: '現場の困りごとから、どの画面で消えるかまで',
    enTitle: 'From what goes wrong on the ground to the screen that fixes it',
    jaLead: '中小企業の営業・管理の現場で実際に起きている困りごとを一つずつ取り上げ、Revenue CRMのどの画面・どのボタンで解消するか、具体的な操作と注意点を案内します。',
    enLead: 'One real problem from small-company sales and operations at a time, and the exact screen and button in Revenue CRM that removes it, with practical steps and limitations to check.',
    jaMetaTitle: '法人向けの記事 | Revenue CRM | Consilegy',
    enMetaTitle: 'B2B field guide | Revenue CRM | Consilegy',
    jaMetaDesc: '法人の営業・管理の現場の困りごと（名刺が溜まる、止まった商談に気づかない、自動化を選べない）から、Revenue CRMのどの画面で解消するかまでを1本ずつ書いた記事。',
    enMetaDesc: 'One article per real B2B sales problem (cards piling up, stalled deals nobody sees, too many automations to choose from) and the exact Revenue CRM screen that removes it.',
  },
  b2c: {
    ja: 'オンラインスクール', en: 'Online schools',
    jaTitle: '教室運営の困りごとから、どの画面で消えるかまで',
    enTitle: 'From what goes wrong in running a school to the screen that fixes it',
    jaLead: 'スクールや教室で実際に起きている困りごと（問い合わせがLINEに埋もれる、体験から入会までが追えない、振替と請求が月末作業になる）を一つずつ取り上げ、Revenue CRMのどの画面で解消するかを書いています。',
    enLead: 'One real problem from running a school or studio at a time (inquiries buried in chat, trials that never convert, make-up lessons and billing piling up at month end) and the exact Revenue CRM screen that removes it.',
    jaMetaTitle: 'オンラインスクールの記事 | Revenue CRM | Consilegy',
    enMetaTitle: 'School field guide | Revenue CRM | Consilegy',
    jaMetaDesc: 'オンラインスクール運営の困りごと（問い合わせがLINEに埋もれる、体験から入会が追えない、振替と請求が月末作業になる）から、Revenue CRMのどの画面で解消するかまでを1本ずつ書いた記事。',
    enMetaDesc: 'One article per real school-operations problem (inquiries buried in chat, trials that never convert, make-up lessons and billing at month end) and the exact Revenue CRM screen that removes it.',
  },
};

export const CATEGORY_ORDER: Category[] = ['input', 'setup', 'operate'];

type Bilingual = { ja: string; en: string };
export const CATEGORIES: Record<Category, Bilingual & { lead: Record<Segment, Bilingual> }> = {
  input: {
    ja: '入力する仕事',
    en: 'The work of entering data',
    lead: {
      b2b: {
        ja: '名刺、手書きメモ、通話、チャット。人が画面に向かって打ち込まなくても、記録が残るようにする。',
        en: 'Business cards, handwritten notes, calls, chat. Records that get kept without a person typing them in.',
      },
      b2c: {
        ja: 'LINE の問い合わせ、体験のヒアリング、レッスン後のメモ。先生が画面に向かって打ち込まなくても、生徒の記録が残るようにする。',
        en: 'Chat inquiries, trial-lesson notes, what happened in class. Student records that get kept without the teacher typing them in.',
      },
    },
  },
  setup: {
    ja: '設定する仕事',
    en: 'The work of setting up',
    lead: {
      b2b: {
        ja: '空のCRMを渡されて設定から始める、を無くす。業種別の初期設定と、迷わない自動化の選び方。',
        en: 'No more starting from an empty CRM. Industry presets and a way to pick automations without guessing.',
      },
      b2c: {
        ja: 'コース、料金、休校日、担当の先生。教室の形をそのまま入れて、初日から使える状態にする。',
        en: 'Courses, fees, closed days, teachers. Put the shape of your school in as it is and use it from day one.',
      },
    },
  },
  operate: {
    ja: '運用を回す仕事',
    en: 'The work of running it',
    lead: {
      b2b: {
        ja: '催促、割り当て、進み具合の確認。運用担当を置かなくても回る状態にする。',
        en: 'Reminders, assignments, checking where deals stand. Keeping it running without a dedicated operator.',
      },
      b2c: {
        ja: '振替、欠席、月謝の未納、退会の兆候。事務の人を置かなくても回る状態にする。',
        en: 'Make-up lessons, absences, unpaid fees, students about to leave. Keeping it running without an office manager.',
      },
    },
  },
};

export const COPY = {
  ja: {
    kicker: 'Revenue CRM',
    siteName: 'Revenue CRM 使い方メディア',
    tagline: 'Revenue CRM を現場で使う人のための、使い方の記事',
    backToSite: 'Consilegy',
    productPage: 'Revenue CRM について',
    homeProductIntro: 'Revenue CRMは、スタートアップ、中小企業（標準版）、システム開発・Web制作、コンサル・マーケティング支援、SaaS販売代理店、オンラインスクールの6エディションを用意した顧客管理システムです。',
    homeProductLink: '製品を見る',
    homeMetaTitle: '使い方の記事 | Revenue CRM | Consilegy',
    homeMetaDesc: '現場の困りごとから、Revenue CRMのどの画面で解消するかまでを1本ずつ書いた記事。法人向けと、オンラインスクール向け。',
    segmentLabel: '読者',
    allIn: '記事をすべて見る',
    more: 'もっと見る',
    latest: '新着記事',
    popular: 'よく読まれている記事',
    categoriesLabel: 'カテゴリ',
    listLabel: '記事一覧',
    problem: '現場の困りごと',
    feature: 'Revenue CRMの機能',
    where: '画面',
    published: '公開',
    updated: '更新',
    readNext: '次に読む',
    ctaText: 'メールアドレスだけで、デモ環境に入れます。',
    demo: 'デモを試す',
    consult: '30分無料相談',
    backToList: '記事一覧へ',
    author: 'Revenue CRM CS担当',
    authorBio: 'Revenue CRMの画面・機能を確認し、業務での使い方を案内します。',
    why: 'なぜ起きるかを知りたい方は、構造の話を扱う media.consilegy.com へ',
    crumbRoot: 'Revenue CRM',
  },
  en: {
    kicker: 'Revenue CRM',
    siteName: 'Revenue CRM Field Guide',
    tagline: 'How-to articles for the people who run Revenue CRM every day',
    backToSite: 'Consilegy',
    productPage: 'About Revenue CRM',
    homeProductIntro: 'Revenue CRM is a customer management system with six editions: startups, small businesses (standard), development and production, consulting and marketing agencies, SaaS resellers, and online schools.',
    homeProductLink: 'Explore Revenue CRM',
    homeMetaTitle: 'Field guide | Revenue CRM | Consilegy',
    homeMetaDesc: 'One article per real problem and the exact Revenue CRM screen that removes it. For businesses and for online schools.',
    segmentLabel: 'For',
    allIn: 'See all articles',
    more: 'See more',
    latest: 'New articles',
    popular: 'Most read',
    categoriesLabel: 'Categories',
    listLabel: 'All articles',
    problem: 'The problem',
    feature: 'Revenue CRM feature',
    where: 'Where',
    published: 'Published',
    updated: 'Updated',
    readNext: 'Read next',
    ctaText: 'The demo opens with just an email address.',
    demo: 'Try the demo',
    consult: 'Book a 30-minute call',
    backToList: 'Back to all articles',
    author: 'Revenue CRM Customer Support',
    authorBio: 'Practical guidance on using Revenue CRM, based on its screens and product behavior.',
    why: 'For the structural "why" behind these problems, see media.consilegy.com',
    crumbRoot: 'Revenue CRM',
  },
} as const;

/** サイドバー「よく読まれている記事」。frontmatter の featured 昇順。 */
export async function featuredArticles(lang: Lang, limit = 5): Promise<Article[]> {
  const all = await crmMediaArticles(lang);
  return all
    .filter((a) => a.data.featured != null)
    .sort((a, b) => (a.data.featured ?? 0) - (b.data.featured ?? 0))
    .slice(0, limit);
}

export async function crmMediaArticles(lang: Lang, segment?: Segment): Promise<Article[]> {
  const all = await getCollection(
    'crmMedia',
    (e) => e.data.lang === lang && !e.data.draft && (!segment || e.data.segment === segment),
  );
  return all.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** /crm/media/ … 入口。/crm/media/<segment>/ … 一覧。/crm/media/<segment>/<slug>/ … 記事。 */
export function mediaRoot(lang: Lang): string {
  return lang === 'ja' ? '/crm/media/' : '/en/crm/media/';
}

export function mediaPath(lang: Lang, segment: Segment, slug = ''): string {
  const base = `${mediaRoot(lang)}${segment}/`;
  return slug ? `${base}${slug}/` : base;
}

export function articlePath(a: Article): string {
  return mediaPath(a.data.lang, a.data.segment, a.data.slug);
}

export function fmtDate(d: Date, lang: Lang): string {
  return lang === 'ja'
    ? `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`
    : d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}

/**
 * アイキャッチ。場面の写真 public/images/crm/media/hero2/<slug>.webp（1200x630、日英共通）があればそれ。
 * 無い記事は scripts/generate-eyecatches.mjs が出す文字の SVG に落ちる（写真ができたら差し替える）。
 */
const HERO_FILENAMES: Record<string, string> = {
  'ai-policy-undecided-so-the-whole-rollout-stalls': 'ai-policy-undecided-so-the-whole-rollout-stalls-recraft-api-20261208',
  'closed-days-still-count-as-missed-lessons': 'closed-days-still-count-as-missed-lessons-recraft-api-20261208',
  'crm-data-pasted-into-chatgpt-by-hand': 'crm-data-pasted-into-chatgpt-by-hand-recraft-api-20261208',
  'english-interface-still-shows-the-wrong-business-day': 'english-interface-still-shows-the-wrong-business-day-recraft-api-20261208',
  'inquiry-form-emails-retyped-by-hand': 'inquiry-form-emails-retyped-by-hand-recraft-api-20261208',
  'lesson-notes-vanish-when-the-teacher-changes': 'lesson-notes-vanish-when-the-teacher-changes-recraft-api-20261208',
  'line-says-connected-but-nothing-comes-in': 'line-says-connected-but-nothing-comes-in-recraft-api-20261208',
  'managers-chase-reps-for-the-monday-numbers': 'managers-chase-reps-for-the-monday-numbers-recraft-api-20261208',
  'monday-meetings-end-without-deciding-what-to-focus-on': 'monday-meetings-end-without-deciding-what-to-focus-on-recraft-api-20261208',
  'new-teachers-share-the-owners-login': 'new-teachers-share-the-owners-login-recraft-api-20261208',
  'partners-and-vendors-counted-as-leads': 'partners-and-vendors-counted-as-leads-recraft-api-20261208',
  'staff-ask-who-changed-the-student-status': 'staff-ask-who-changed-the-student-status-recraft-api-20261208',
  'teachers-ask-the-owner-for-every-manual': 'teachers-ask-the-owner-for-every-manual-recraft-api-20261208',
  'school-invitation-arrives-in-the-wrong-language': 'school-invitation-arrives-in-the-wrong-language-recraft-api-20261208',
  'activity-import-added-the-wrong-records': 'activity-import-added-the-wrong-records-recraft-api-20261208',
  'homework-reminders-for-lessons-with-no-homework': 'homework-reminders-for-lessons-with-no-homework-recraft-api-20261207',
  'linkedin-prospects-stay-in-personal-bookmarks': 'linkedin-prospects-stay-in-personal-bookmarks-recraft-api-20261207',
  'morning-booking-slots-for-an-afternoon-only-teacher': 'morning-booking-slots-for-an-afternoon-only-teacher-recraft-api-20261207',
  'new-project-promised-before-checking-team-capacity': 'new-project-promised-before-checking-team-capacity-recraft-api-20261207',
  'new-teacher-missing-from-lesson-log-choices': 'new-teacher-missing-from-lesson-log-choices-recraft-api-20261207',
  'partner-referrals-lost-after-the-introduction': 'partner-referrals-lost-after-the-introduction-recraft-api-20261207',
  'reseller-share-terms-live-in-spreadsheets': 'reseller-share-terms-live-in-spreadsheets-recraft-api-20261207',
  'reviewed-homework-gets-no-feedback': 'reviewed-homework-gets-no-feedback-recraft-api-20261207',
  'sales-call-starts-before-support-history-is-checked': 'sales-call-starts-before-support-history-is-checked-recraft-api-20261207',
  'starting-a-deal-means-finding-the-same-contact-again': 'starting-a-deal-means-finding-the-same-contact-again-woman-20261113',
  'stop-school-fees-without-changing-student-status': 'stop-school-fees-without-changing-student-status-recraft-api-20261207',
  'support-history-stays-in-a-separate-spreadsheet': 'support-history-stays-in-a-separate-spreadsheet-recraft-api-20261207',
  'team-member-cannot-see-their-own-capacity': 'team-member-cannot-see-their-own-capacity-recraft-api-20261207',
  'term-end-lesson-records-copied-profile-by-profile': 'term-end-lesson-records-copied-profile-by-profile-recraft-api-20261207',
  'unconfirmed-line-friends-mixed-with-trial-bookings': 'unconfirmed-line-friends-mixed-with-trial-bookings-recraft-api-20261207',
};

export function eyecatchPath(lang: Lang, slug: string): string {
  const hero = `/images/crm/media/hero2/${HERO_FILENAMES[slug] ?? slug}.webp`;
  if (existsSync(join(process.cwd(), 'public', hero))) return hero;
  return lang === 'ja' ? `/images/crm/media/${slug}-2026b.svg` : `/images/crm/media/en/${slug}-2026b.svg`;
}

/**
 * 一覧のカードとOGに使うサムネイル（見出し入り）。scripts/generate-crm-media-thumbs.py が作る。
 * 無い記事（場面の写真がまだ無い記事）は eyecatchPath に落ちる。見た目を変えたら接尾辞を上げる。
 */
// 新しい順に探す。作り直すときは同名で上書きせず、1つ上の接尾辞で作る（Cloudflareが旧画像を返すため）
const THUMB_SUFFIXES = ['-2026c', '-2026b', '-2026a'];
function thumbFile(lang: Lang, slug: string): string | null {
  for (const suffix of THUMB_SUFFIXES) {
    const thumb = `/images/crm/media/thumb/${lang}/${slug}${suffix}.webp`;
    if (existsSync(join(process.cwd(), 'public', thumb))) return thumb;
  }
  return null;
}

export function thumbPath(lang: Lang, slug: string): string {
  return thumbFile(lang, slug) ?? eyecatchPath(lang, slug);
}

/** OG 画像。見出し入りのサムネイル、無ければ記事の写真、どちらも無ければ製品の OG。 */
export function ogImagePath(lang: Lang, slug: string): string {
  const thumb = thumbFile(lang, slug);
  if (thumb) return thumb;
  const hero = `/images/crm/media/hero2/${HERO_FILENAMES[slug] ?? slug}.webp`;
  if (existsSync(join(process.cwd(), 'public', hero))) return hero;
  return lang === 'ja' ? '/images/og/crm-ja-2026f.png' : '/images/og/crm-en-2026c.png';
}
