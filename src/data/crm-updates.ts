// Revenue CRM の更新履歴（/crm/updates/・/en/crm/updates/）。
//
// 載せるのは、使う人に見える新しい変化だけ。不具合の修正や内部の変更は載せない。
// LP・FAQ に以前から書いてある機能は、直したり作り直したりしても載せない
// （「LPの機能が今まで動いていなかった」と読めるため。2026-10-18 レビューで外した）。
// タイトルは「〜ようになりました」を避け、「〜できます」「〜を公開」の形で。1件は1〜3行。
// 日付は本番に出た日（日本時間）。根拠の PR は crm リポジトリの番号で残す。
// 新しいものを上に足す。メルマガの「お知らせ」枠とSNSは、ここへリンクする。

export type UpdateEdition = 'all' | 'b2b' | 'contractor' | 'reseller' | 'school';

export interface CrmUpdate {
  date: string; // YYYY-MM-DD（JST）
  editions: UpdateEdition[];
  title: { ja: string; en: string };
  body: { ja: string; en: string };
  /** 根拠の PR（crm リポジトリ） */
  prs: number[];
  /** 日本語ページにだけ出す（英語の読み先が無いもの） */
  jaOnly?: boolean;
}

export const EDITION_LABEL: Record<UpdateEdition, { ja: string; en: string }> = {
  all: { ja: '全エディション', en: 'All editions' },
  b2b: { ja: '法人営業', en: 'B2B sales' },
  contractor: { ja: '受託開発・制作', en: 'Development' },
  reseller: { ja: '代理店', en: 'Resellers' },
  school: { ja: 'スクール', en: 'Schools' },
};

export const CRM_UPDATES: CrmUpdate[] = [
  {
    date: '2026-12-09',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'ホームに「次に連絡する人」が並びます',
      en: 'See who to contact next on Home',
    },
    body: {
      ja: '名刺から登録してまだ連絡していない人、未対応の有望リード、優先度が高いのに14日以上連絡していない人を、理由つきで最大5人まで並べます。メールや電話で連絡した人は欄から外れ、LinkedInやLINEなどCRMに入らない連絡は「連絡済みにする」を押すと記録して外せます。',
      en: 'Home now lists up to five people to contact next, each with a reason: people from scanned cards you have not contacted, qualified leads nobody has picked up, and high-priority contacts with no contact for 14 days or more. For contacts that happen outside the CRM, such as LinkedIn or LINE, press Mark contacted to log it and clear the row.',
    },
    prs: [557, 572],
  },
  {
    date: '2026-12-09',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'LinkedInの会話を、Chrome拡張機能からCRMに記録できます',
      en: 'Log LinkedIn conversations to the CRM from the Chrome extension',
    },
    body: {
      ja: 'LinkedInのメッセージの画面に「この会話をRevenue CRMに記録」を足しました。押したスレッドだけが、相手のコンタクトの活動として残ります。相手はLinkedInのURL、同じ名前の1人、なければ新規作成の順で探し、同じスレッドをもう一度押すと上書きします。',
      en: 'The Chrome extension adds Log this conversation to Revenue CRM on LinkedIn message threads. Only the thread you press is saved, as an activity on the other person’s contact. The contact is matched by LinkedIn URL, then by a single contact with the same name, and a new one is created if none is found. Pressing the same thread again updates the earlier log.',
    },
    prs: [572],
  },
  {
    date: '2026-12-09',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '会社の登録で、法人番号やドメインから入力できます',
      en: 'Fill in a company from its corporate number or domain',
    },
    body: {
      ja: '会社の入力画面に「法人番号から入力」と「ドメインから調べる」を足しました。国税庁のデータやAIの調査から空欄だけを埋め、保存するまでは確定しません。人が入れた値は書き換えません。',
      en: 'The company form now has Fill from number and Look up by domain. They fill only empty fields, using the National Tax Agency registry and AI research. Nothing is saved until you save, and values you typed are never overwritten.',
    },
    prs: [562, 566, 571],
    jaOnly: true,
  },
  {
    date: '2026-12-09',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '返事が止まっている商談を、朝のまとめの一番上に出します',
      en: 'Stalled deals now come first in the morning digest',
    },
    body: {
      ja: '進行中の商談で、最後のやり取りから設定した日数（初期値は7日）がたち、次の予定も先の期日のタスクもないものを、確度の高い順に最初に出します。連絡先が付いていない商談も対象になります。',
      en: 'Open deals with no activity for the set number of days (7 by default), and no next step or upcoming task, now appear first, with the most likely to close at the top. Deals with no contact attached are included too.',
    },
    prs: [568],
  },
  {
    date: '2026-12-09',
    editions: ['all'],
    title: {
      ja: 'サイドバーの「業務」の表示を、どの端末でも引き継げます',
      en: 'Your sidebar work view now follows you across devices',
    },
    body: {
      ja: 'サイドバーで選んだ「業務」の表示を、ブラウザではなくアカウントごとに覚えます。PCで選んだ表示がスマホや別のPCでも同じになり、複数の組織を行き来しても表示が混ざりません。共用のデモアカウントでは保存しません。',
      en: 'The work view you pick in the sidebar is now saved to your account instead of your browser. It stays the same on your phone and other computers, and does not mix up when you switch between organizations. Shared demo accounts do not save it.',
    },
    prs: [467],
  },
  {
    date: '2026-12-08',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '表示する範囲を絞っているときは、画面の上でお知らせします',
      en: 'A banner shows when your view is limited to one scope',
    },
    body: {
      ja: '表示する範囲を「全体」以外にしていると、「○○の記録だけを表示しています」という帯と「全体を表示する」ボタンを出します。絞ったことを忘れて、ほかの人の記録が消えたように見えることを防ぎます。上部の切り替えの名前も「表示する範囲」に変えました。',
      en: 'When the view is limited to anything other than All, a banner says only that scope’s records are shown, with a Show all button. This keeps a forgotten filter from making other people’s records look missing. The switcher at the top is now labeled for the display scope.',
    },
    prs: [548],
  },
  {
    date: '2026-12-07',
    editions: ['all'],
    title: {
      ja: '招待メールを日本語・英語・繁体字で送れます',
      en: 'Send invitation emails in Japanese, English or Traditional Chinese',
    },
    body: {
      ja: 'メンバーを招待する画面に「メールの言語」を足しました。最初は自分の画面の言語で、相手に合わせて変えられます。招待リンクを開いた先の画面も同じ言語になり、再送も同じ言語で届きます。',
      en: 'The invite screen now has an Email language option. It starts with your own screen language and you can change it to suit the person you invite. The page the invite link opens uses the same language, and resent invites keep it.',
    },
    prs: [546],
  },
  {
    date: '2026-12-07',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '活動履歴を削除でき、取り込みもまとめて取り消せます',
      en: 'Delete activities, and undo an activity import in one step',
    },
    body: {
      ja: 'コンタクト・会社・商談・チケットのタイムラインと活動の一覧に削除ボタンを足しました。設定 → 権限 でアクティビティの削除が許された人にだけ出ます。活動の一覧ではチェックを付けて最大500件までまとめて消せ、取り込み直後の画面の「この取り込みを取り消す」で、その取り込みで入った活動をまとめて消せます。どれも削除すると元に戻せません。',
      en: 'Timelines for contacts, companies, deals and tickets, and the activity list, now have a delete button. It shows only for people allowed to delete activities under Settings → Permissions. In the activity list you can select up to 500 activities and delete them together. Right after an import, Undo this import removes everything that import added. Deleted activities cannot be restored.',
    },
    prs: [540, 543],
  },
  {
    date: '2026-12-07',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'メンバーの氏名を登録でき、名字だけのコンタクトも作れます',
      en: 'Set member names, and add contacts with only a last name',
    },
    body: {
      ja: '設定 → メンバー に「氏名を登録／変更」を足しました（オーナー・管理者・マネージャー）。氏名が未登録の人は、使い始める前に氏名の入力画面が出ます。コンタクトは姓だけで登録でき、CSVの取り込みでも名が空のままで入ります。',
      en: 'Settings → Members now has Add name and Edit name for owners, admins and managers. People with no name are asked to enter one before they start using the CRM. Contacts can be saved with only a last name, and CSV import accepts rows with a blank first name.',
    },
    prs: [541, 543],
  },
  {
    date: '2026-12-04',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '紹介し合う相手との貸し借りを記録できます',
      en: 'Track referrals you give and receive with partners',
    },
    body: {
      ja: '会社とコンタクトの画面に「紹介し合う」タブを足しました。こちらから紹介した件と紹介された件を記録し、貸し借りを集計します。一覧はサイドバーの 集客 →「紹介し合う相手」で見られます。商談の画面の「紹介」タブから記録すると、流入元が空の商談は自動で「紹介」になります。',
      en: 'Companies and contacts now have a Referrals tab that records referrals you gave and received, with a running balance. See them all under Acquire → Referral partners in the sidebar. Record one from the Referrals tab on a deal, and the deal source is set to Referral if it was empty.',
    },
    prs: [503, 523],
  },
  {
    date: '2026-12-04',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '受信箱の問い合わせを、AIが仕分けて返信の下書きを作ります',
      en: 'AI sorts inbox messages and drafts replies',
    },
    body: {
      ja: '受信箱ごとに「AIで仕分ける」をオンにすると、よくある質問には社内Wikiの公開記事をもとに返信の下書きを作ります。送るのは人で、下書きを直してから送れます。怒っている・困っている・解約を考えていそうな問い合わせは、下書きを作らずに担当者へ知らせます。1件ごとに燃料を使います（初期値はオフ）。',
      en: 'Turn on AI triage for an inbox, and common questions get a reply draft based on your published internal wiki articles. A person always sends the reply, after editing the draft. Messages that sound upset, stuck or close to cancelling get no draft and go straight to the owner as an alert. Each message uses fuel. Off by default.',
    },
    prs: [503],
  },
  {
    date: '2026-12-04',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'スプレッドシートのサポート記録を取り込めます',
      en: 'Import support logs from a spreadsheet',
    },
    body: {
      ja: 'チケット一覧のCSV取り込みで、スプレッドシートで管理していた問い合わせの記録を取り込めます。お客様はメールで、メールが空の行は名前と会社で紐づけます。お客様の画面には「問い合わせ」タブを足し、チケットと受信箱の会話を新しい順に並べます。',
      en: 'Use CSV import on the Tickets page to bring in support records you kept in a spreadsheet. Rows are matched to customers by email, or by name and company when the email is blank. A new Inquiries tab on each customer lists their tickets and inbox conversations, newest first.',
    },
    prs: [503, 522],
  },
  {
    date: '2026-12-04',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'LinkedInのつながりの一覧を取り込めます',
      en: 'Import your LinkedIn connections',
    },
    body: {
      ja: 'LinkedInの「データのコピーをダウンロード」で出したConnections.csvを、コンタクトのCSV取り込みにそのまま入れられます。会社も作り、LinkedInのURLとつながった日を残します。同じ人は重ねて作らず、取り込み直しても重複しません。',
      en: 'Drop the Connections.csv from LinkedIn’s data export straight into contact CSV import. Companies are created, and each profile URL and connection date are kept. Existing people are not duplicated, even if you import again.',
    },
    prs: [504],
  },
  {
    date: '2026-12-04',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'ChatGPT・Claudeから、商談を会社とコンタクトに紐づけられます',
      en: 'Link deals to companies and contacts from ChatGPT and Claude',
    },
    body: {
      ja: 'つないだAIから商談を作る・直すときに、会社とコンタクトを指定できます。コンタクトを作るときは、役職と会社も入れられます。',
      en: 'When the connected AI creates or edits a deal, it can now set the company and contact. New contacts can include a job title and company.',
    },
    prs: [516, 517, 521],
  },
  {
    date: '2026-12-03',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'ワークフローのメールに、相手ごとの値を差し込めます',
      en: 'Personalize workflow emails with contact fields',
    },
    body: {
      ja: 'ワークフローの「メール送信」の件名と本文に {{first_name}} のように書くと、そのコンタクトの値が入ります。基本項目とカスタム項目が使えます。フォームに答えた人へ、答えに合わせた結果メールを自動で送れます。',
      en: 'Write {{first_name}} and similar tags in the subject or body of a workflow email, and each contact’s own values are filled in. Standard and custom fields both work, so you can send form respondents an automatic email based on their answers.',
    },
    prs: [498],
  },
  {
    date: '2026-11-29',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'ヘルプ記事に操作動画を付けました',
      en: 'Help articles now include how-to videos',
    },
    body: {
      ja: '名刺の読み取り、タスク、週次レビュー、フォーム、リスト、メール配信、ステップメールなどのヘルプ記事に、実際の画面で操作を見せる動画を付けました。',
      en: 'Help articles for business card scanning, tasks, weekly reviews, forms, lists, email campaigns, sequences and more now include videos that walk through the real screens.',
    },
    prs: [481, 487, 490],
    jaOnly: true,
  },
  {
    date: '2026-11-25',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'Outlookで送ったメールが、すぐCRMに残ります',
      en: 'Emails sent from Outlook show up in the CRM right away',
    },
    body: {
      ja: 'Outlookをつないでいると、送受信したメールが翌朝を待たずにCRMへ取り込まれます。GmailとOutlookのどちらも、宛先・CC・BCCに入れた社外の全員の記録に残り、取り込んだメールは会社と進行中の商談のアクティビティにも並びます。',
      en: 'With Outlook connected, sent and received emails reach the CRM without waiting for the next morning. For both Gmail and Outlook, an email is recorded for every external recipient in To, CC and BCC, and it also appears in the activities of the company and its open deal.',
    },
    prs: [479, 483],
  },
  {
    date: '2026-11-25',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '予定表の取り込みだけを、ワークスペースごとに止められます',
      en: 'Turn off calendar import for the whole workspace',
    },
    body: {
      ja: 'GoogleやOutlookをつなぐとメールと予定表の両方を取り込みますが、予定表だけを止められるスイッチを付けました。設定 → Google連携／Outlook連携 で、管理者がワークスペース全体に対して切り替えます。メールだけ使いたい会社に向けた設定です。',
      en: 'Connecting Google or Outlook imports both mail and calendar. Admins can now turn off calendar import for the whole workspace in Settings → Google / Outlook, and keep using mail only.',
    },
    prs: [478, 480],
  },
  {
    date: '2026-11-20',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'Sansan・Eightの名刺を取り込めます',
      en: 'Import business cards from Sansan and Eight',
    },
    body: {
      ja: 'SansanやEightから書き出した名刺のCSVを、コンタクトのCSV取り込みにそのまま入れられます。見出しから自動で判別し、会社も作ります。同じ人は重ねて作らず、空いている項目だけを埋めます。Sansanは 設定 → 連携 → Sansan でAPIキーをつなぐと、毎晩自動で取り込みます。',
      en: 'Drop a business card CSV exported from Sansan or Eight into the contact CSV import. The format is detected from the headers, companies are created, duplicates are skipped and only empty fields are filled. Connect a Sansan API key in Settings → Integrations → Sansan to import every night.',
    },
    prs: [468],
    jaOnly: true,
  },
  {
    date: '2026-11-19',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'MicrosoftログインとOutlook連携を、すべての組織で使えます',
      en: 'Microsoft sign-in and Outlook are now available to every organization',
    },
    body: {
      ja: '一部の組織で先に使っていたMicrosoftアカウントでのログインとOutlookとの連携を、すべての組織に広げました。ログイン画面の「Microsoft で続行」から入れます。設定 → 連携 → Outlook でつなぐと、1対1のメールとステップメールを自分のOutlookから送り、メールと予定表を取り込めます。取り込んだメールと予定は、コンタクトのメールアドレスと一致したものがタイムラインに並びます。',
      en: 'Microsoft sign-in and the Outlook connection, previously available to some organizations, are now open to all. Use “Continue with Microsoft” on the sign-in screen. Connect in Settings → Integrations → Outlook to send one-to-one emails and sequences from your own Outlook and import mail and calendar events. Imported items that match a contact’s email address appear on their timeline.',
    },
    prs: [453],
  },
  {
    date: '2026-11-19',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'リストを詳細画面から削除できます',
      en: 'Delete a list from its detail page',
    },
    body: {
      ja: 'リストの詳細画面に「このリストを削除」ボタンを付けました。',
      en: 'List detail pages now have a “Delete this list” button.',
    },
    prs: [459],
  },
  {
    date: '2026-11-19',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'AIエージェントのボタンを好きな位置に動かせます',
      en: 'Move the AI agent button where you like',
    },
    body: {
      ja: '画面の隅に出るAIエージェントのボタンを、ドラッグで動かせます。表の操作や入力の邪魔になるときに使えます。',
      en: 'Drag the AI agent button in the corner of the screen to another spot when it gets in the way of a table or form.',
    },
    prs: [461],
  },
  {
    date: '2026-11-19',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'フォームの項目の種類を、分かりやすい名前にしました',
      en: 'Clearer names for form field types',
    },
    body: {
      ja: 'フォームを作るときに選ぶ項目の種類の名前を、「テキスト」は「1行テキスト」、「テキストエリア」は「自由記述（複数行）」に変えました。',
      en: 'In the form builder, “Text” is now “Single-line text” and “Textarea” is now “Free text (multi-line)”.',
    },
    prs: [460],
  },
  {
    date: '2026-11-18',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'Zapierのアプリ一覧に公開しました',
      en: 'Now listed in the Zapier app directory',
    },
    body: {
      ja: 'Zapierで「Revenue CRM」を探すと見つかります。新しいコンタクト・新しい商談・更新された商談をきっかけに動かし、コンタクト・会社・商談の作成やコンタクトの検索ができます。つなぐときは 設定 → APIキー で作ったキーを使います。',
      en: 'Search for “Revenue CRM” in Zapier. Trigger on new contacts, new deals and updated deals, create contacts, companies and deals, and find contacts. Connect with a key from Settings → API keys.',
    },
    prs: [404, 406],
  },
  {
    date: '2026-11-17',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '入力した内容の自動翻訳を、組織ごとに選べます',
      en: 'Choose auto-translation of entered data per organization',
    },
    body: {
      ja: '設定で、入力された記録を画面の言語に自動で訳すかどうかを選べます。最初はオフで、オフのときはマウスを乗せて出る「翻訳」で1件ずつ訳せます。',
      en: 'A setting decides whether entered records are translated into each viewer’s language automatically. It starts off; when off, hover and click “Translate” to translate one record at a time.',
    },
    prs: [],
  },
  {
    date: '2026-11-16',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'コンタクトの「メール・予定」タブをいつでも開けます',
      en: 'The Email & events tab is always on a contact',
    },
    body: {
      ja: 'これまではGmailのやり取りやGoogleカレンダーの予定があるときだけ出ていたタブを、いつも出すようにしました。まだ何もないときは、Googleを接続すると自動で並ぶことを案内します。',
      en: 'The tab used to appear only when there were Gmail threads or Google Calendar events. It now always shows, and explains that connecting Google fills it automatically.',
    },
    prs: [],
  },
  {
    date: '2026-11-16',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '英語・繁体中国語の画面で、一覧の見出しも訳して出します',
      en: 'Lists are translated on English and Traditional Chinese screens',
    },
    body: {
      ja: 'タスク名、活動の件名、商談名、予定名、項目の値などを、英語や繁体中国語の画面ではその言語に訳して表示します。',
      en: 'Task names, activity subjects, deal names, event names and field values appear in English or Traditional Chinese when that is your screen language.',
    },
    prs: [],
  },
  {
    date: '2026-11-17',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'サイドバーの業務の切り替えを1行にしました',
      en: 'Role switcher in the sidebar is now one line',
    },
    body: {
      ja: 'サイドバー上部の「業務を切り替え」を、ボタンの並びから1行の選択欄にまとめ、メニューが上から見えるようにしました。「管理」の役割でも「自動化」と「ワークフロー」が出ます。',
      en: 'The role switcher at the top of the sidebar is now a single dropdown instead of a block of buttons, so the menu starts higher. The Admin role now also shows Automation and Workflows.',
    },
    prs: [442, 444],
  },
  {
    date: '2026-11-17',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '営業・マーケなど業務ごとに、出すメニューを決められます',
      en: 'Choose which menu items each role sees',
    },
    body: {
      ja: '設定 → 業務ごとのメニュー で、営業・マーケ・CS・経営・管理それぞれに出すメニューをチェックで選べます。保存すると全員のサイドバーに反映されます。変えられるのはオーナーと管理者です。',
      en: 'In Settings → Menus by role, tick which items Sales, Marketing, CS, Executive and Admin each see. Saving updates everyone’s sidebar. Owners and admins can change it.',
    },
    prs: [445, 447],
  },
  {
    date: '2026-11-17',
    editions: ['all'],
    title: {
      ja: 'パスワードの再設定は、メールの確認コードで行います',
      en: 'Password resets now use a verification code',
    },
    body: {
      ja: '再設定のメールにはリンクではなく確認コードが届きます。画面にコードを入れると、新しいパスワードを設定できます。会社のメールの安全チェックが先にリンクを開いてしまい、再設定できないことがなくなります。',
      en: 'The reset email now contains a code instead of a link. Enter it on the reset screen to set a new password. Company email security scanners can no longer use up the link before you do.',
    },
    prs: [448],
  },
  {
    date: '2026-11-16',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '取り込んだ会議から、参加したお客さんを開けます',
      en: 'Open the customer from an imported meeting',
    },
    body: {
      ja: '設定 → 会議ツール連携 の「最近の取り込み」に「参加者のお客さんを開く」ボタンを付けました。押すと、会議の記録が入ったそのお客さんのページが開きます。',
      en: 'Recent imports in Settings → Meeting tools now have an “Open attendee” button. It opens that customer’s page, where the meeting record is saved.',
    },
    prs: [439],
  },
  {
    date: '2026-11-12',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'コンタクトの画面から商談を作れます',
      en: 'Create a deal from a contact',
    },
    body: {
      ja: 'コンタクトの詳細画面の「新規商談」を押すと、そのコンタクトと所属の会社が入った状態で商談の作成画面が開きます。',
      en: 'Click “New deal” on a contact’s page. The deal form opens with that contact and their company already filled in.',
    },
    prs: [434],
  },
  {
    date: '2026-11-12',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '商談で会社を選ぶと、その会社の人だけが候補に出ます',
      en: 'Picking a company narrows the contact list',
    },
    body: {
      ja: '商談の作成・編集で会社を選ぶと、コンタクト（主担当）の候補がその会社の人だけになります。名前やメールで絞り込む検索欄もあります。会社にまだ人が登録されていないときは、全員が候補に出ます。',
      en: 'When you pick a company on a new or existing deal, the primary contact list shows only that company’s people, with a search box for name or email. If the company has no contacts yet, everyone is listed.',
    },
    prs: [434, 435],
  },
  {
    date: '2026-11-10',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'ChatGPT・Claudeから、APIキーなしでつなげます',
      en: 'Connect ChatGPT and Claude without an API key',
    },
    body: {
      ja: 'ChatGPTやClaudeのコネクタからRevenue CRMにログインするだけでつながります。読み取りのみか、書き込みも許すかは、つなぐときに選べます。つないだAIから、コンタクト・会社・商談を調べるほか、商談の更新や活動の記録もできます。接続中のAIアプリは 設定 → APIキー で確認・解除できます。',
      en: 'Sign in to Revenue CRM from a ChatGPT or Claude connector and you are connected. Choose read-only or read and write when you connect. From the AI you can look up contacts, companies and deals, update deals and log activities. See and disconnect AI apps in Settings → API keys.',
    },
    prs: [416, 417],
  },
  {
    date: '2026-11-09',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'フォームのドロップダウンとラジオに選択肢を入れられます',
      en: 'Add choices to form dropdowns and radio buttons',
    },
    body: {
      ja: '項目を追加するときに、選択肢を1行に1つ入れます。追加したあとも、一覧から選択肢を直せます。',
      en: 'Enter one choice per line when adding the field. You can edit the choices later from the field list.',
    },
    prs: [429],
  },
  {
    date: '2026-11-09',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'スマホで使いやすくしました',
      en: 'Easier to use on a phone',
    },
    body: {
      ja: '上のバーを1段にまとめ、メンバー管理・社内Wiki・見積書・フォームなどの表示を整えました。スマホのメニューからワークスペースも切り替えられます。',
      en: 'The top bar is now a single row, and members, wiki, quotes, forms and other screens fit a phone. You can also switch workspaces from the phone menu.',
    },
    prs: [423, 426],
  },
  {
    date: '2026-11-04',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'Makeとつなげます。APIキーは書き込みも選べます',
      en: 'Connect with Make, plus write-access API keys',
    },
    body: {
      ja: 'Makeから、コンタクト・会社・商談の作成やコンタクトの検索ができ、新しい登録や更新をきっかけにシナリオを動かせます。設定 → APIキー で、キーごとに「読み取りのみ」か「読み取りと書き込み」を選べます。',
      en: 'Use Make to create contacts, companies and deals, search contacts, and start scenarios when records are added or updated. In Settings → API keys, choose read-only or read and write for each key.',
    },
    prs: [415],
  },
  {
    date: '2026-10-29',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '外注先や代理店を「取引区分」で分けられます',
      en: 'Separate vendors and partners with relationship types',
    },
    body: {
      ja: '設定 → 取引区分で「外注先」「代理店」など自社の呼び方で区分を作り、会社・コンタクトに付けます。お客様以外の相手は、見込み客の数やファネル、自動の段階移動から外れます。一覧の絞り込み・グループ化とCSVインポートにも使えます。あわせて画面の「ライフサイクル」を「段階」に改めました。',
      en: 'In Settings → Relationship types, create your own types such as “Vendor” or “Reseller” and assign them to companies and contacts. Anyone who isn’t a customer is left out of lead counts, the funnel and automatic stage changes. Types also work in list filters, grouping and CSV import. “Lifecycle” is now labeled “Stage” on screen.',
    },
    prs: [402],
  },
  {
    date: '2026-10-29',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '資料をダウンロードした人への追客を、手順どおりに回せます',
      en: 'Follow up on content downloads with a set routine',
    },
    body: {
      ja: 'フォームの設定で有効にすると、当日の電話、つながらなければ承認待ちのメール下書き、送信から3営業日後の再連絡、という順でタスクを作ります。返信・面談予約・辞退・連絡不可で止まります。相手と再連絡の日を約束したら、その日まで自動の追客を止めて担当者のタスクに切り替えます。',
      en: 'Turn it on for a form and the CRM sets up a same-day call, a draft email for approval if the call doesn’t connect, and a follow-up three business days after sending. It stops on a reply, a booked meeting, a decline or a do-not-contact. When you agree on a callback date, automatic follow-up pauses until then and becomes a task for the owner.',
    },
    prs: [396],
  },
  {
    date: '2026-10-29',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '商談ごとに、次のアクションと期日を1つずつ持てます',
      en: 'Every open deal carries one next action with a due date',
    },
    body: {
      ja: '商談を完了にするときは、次の内容・担当・期日を決めてから閉じます。商談のあとや提案・見積の送付、先方待ちを記録すると、次の予定と承認待ちのメール下書きを作ります。受注・失注で終わります。',
      en: 'To complete the current action, you set the next one, its owner and due date. Logging a meeting, a proposal or quote sent, or waiting on the client sets up the next step and a draft email for approval. The action ends when the deal is won or lost.',
    },
    prs: [396],
  },
  {
    date: '2026-10-28',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'AI機能を会社ごとに止められます。AIが作った内容には印が付きます',
      en: 'Turn off AI for your whole company, and see what AI wrote',
    },
    body: {
      ja: '設定 → AI機能の利用で、オーナーと管理者がAIをまとめてオフにできます。オフのあいだは燃料も減りません。AIの返答やメールの下書き、要約などには「AI生成」の印が付き、使う前に確かめるよう案内します。',
      en: 'In Settings → AI features, owners and admins can switch off all AI at once. No fuel is used while it’s off. AI replies, email drafts, summaries and similar content now carry an “AI-generated” label with a reminder to check before use.',
    },
    prs: [395],
  },
  {
    date: '2026-10-28',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '記録やウェブに紛れた命令に、AIが従いません',
      en: 'AI ignores instructions hidden in your records or the web',
    },
    body: {
      ja: 'AIに渡すCRMの記録や検索で読んだページは「データ」として区切り、中に「以前の指示を無視して」のような文が紛れていても指示として扱いません。こうした文を見つけたら記録に残します。',
      en: 'CRM records and web pages passed to AI are marked as data, so text inside them like “ignore previous instructions” is never treated as a command. When such text is found, it is logged.',
    },
    prs: [393],
  },
  {
    date: '2026-10-25',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '会社の国（日本・米国・台湾・シンガポール）で、通貨・税・住所・タイムゾーンを切り替えられます',
      en: 'Set your company’s country: Japan, US, Taiwan or Singapore',
    },
    body: {
      ja: '設定 → 国と税・タイムゾーンで選ぶと、金額の通貨、見積書の税、登録番号、住所の並び、日付の区切りがその国に合います。画面の言語とは別に選べます。姓名の順番はコンタクトごとに入れ替えられます。',
      en: 'Choose it in Settings → Country, tax & time zone, and currency, quote tax, registration numbers, address order and date boundaries follow that country. It’s separate from the display language. Name order can be switched per contact.',
    },
    prs: [375],
  },
  {
    date: '2026-10-24',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '自社で作った項目名・ステージ名を、言語ごとに付けられます',
      en: 'Name your custom fields and stages in each language',
    },
    body: {
      ja: '設定の商談ステージとカスタムフィールドで、日本語・英語・中国語（繁体字）の名前を入れられます。見る人の画面の言語で表示し、空欄の言語は元の名前のままです。',
      en: 'In Settings, add Japanese, English and Traditional Chinese names to deal stages and custom fields. Each person sees the names in their display language; any left blank show the original.',
    },
    prs: [359, 360],
  },
  {
    date: '2026-10-24',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '活動履歴やメモを、自分の言語に訳して読めます',
      en: 'Read activity notes in your own language',
    },
    body: {
      ja: '議事録・通話・メール・メモ・通話のAIサマリーに「翻訳」ボタンが付き、画面の言語で読めます。「原文」で戻せます。同じ記録を同じ言語で読むのは、社内で2人目から燃料を使いません。',
      en: 'Meeting notes, calls, emails, notes and AI call summaries have a “Translate” button that shows them in your display language, with “Original” to switch back. Once someone in your company has translated a record, others reading it in the same language use no fuel.',
    },
    prs: [358],
  },
  {
    date: '2026-10-23',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '名刺: 並べて撮れば1枚ずつ切り出し、配信の可否もその場で決められます',
      en: 'Business cards: one photo for several cards, and consent on the spot',
    },
    body: {
      ja: '何枚も並べて撮った写真から、名刺を1枚ずつ切り出して各人に添付します。確認画面で「営業メールを送ってよい」「メルマガを送ってよい」を1人ずつ選べます。1通目の下書きは「AIで調整」で、短く・丁寧になど指示どおりに書き直せます。',
      en: 'Photograph several cards together and each one is cropped and attached to the right person. On the review screen, choose per person whether you may send sales emails and newsletters. The first email draft can be rewritten with “Adjust with AI”, for example shorter or more formal.',
    },
    prs: [348, 349, 353],
  },
  {
    date: '2026-10-21',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'Slackとボタン1つでつなげます',
      en: 'Connect Slack with one button',
    },
    body: {
      ja: '設定 → 通知の「Slackとつなぐ」を押し、Slackでワークスペースと送り先のチャンネルを選ぶだけです。WebhookのURLを用意する必要はありません。アプリの追加に管理者の承認が要るSlackでは、承認されたあとにもう一度押します。',
      en: 'In Settings → Notifications, click “Connect Slack” and pick the workspace and channel in Slack. No webhook URL to set up. If your Slack requires admin approval for new apps, click it again once approved.',
    },
    prs: [335, 336],
  },
  {
    date: '2026-10-21',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '夜間のAIの報告を、Slackでも受け取れます',
      en: 'Overnight AI reports, now in Slack too',
    },
    body: {
      ja: '停滞商談の報告と、狙っている会社のニュースを、担当者のタスクに加えて、通知先のSlackチャンネルにも流します。',
      en: 'Stalled-deal reports and target-account news go to your notification Slack channel as well as to the owner’s tasks.',
    },
    prs: [334],
  },
  {
    date: '2026-10-21',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '狙っている会社のニュースに、次の一手とお祝いメールの下書き',
      en: 'Target-account news now comes with a next step and a congratulations draft',
    },
    body: {
      ja: 'ニュースを届けるタスクの先頭に、AIが考えた次の一手が付きます。前向きなニュースなら、先方へのお祝いメールを下書きしておきます。送るのは担当者で、自動では送りません。',
      en: 'Each news task opens with a next step suggested by AI. For good news, a congratulations email to your contact is drafted for you. You send it; nothing goes out automatically.',
    },
    prs: [332],
  },
  {
    date: '2026-10-20',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '活動・メモ・タスク・メール・添付まで、CSVで書き出せます',
      en: 'Export activities, notes, tasks, emails, and attachments to CSV',
    },
    body: {
      ja: '設定 →「データの書き出し」から、コンタクト・会社・商談に加えて、活動・メモ・タスク・メール・添付ファイルを種類ごとにCSVで書き出せます。件数の上限はありません。書き出せるのはオーナーと管理者です。',
      en: 'From Settings → Data export, download contacts, companies, and deals, plus activities, notes, tasks, emails, and attachments, as one CSV per type. No row limit. Owners and admins only.',
    },
    prs: [319],
  },
  {
    date: '2026-10-19',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '狙っている会社のニュースを、担当者に届けます',
      en: 'News on your target accounts, delivered to the owner',
    },
    body: {
      ja: '狙っている会社の資金調達・新サービス・人事異動などの公開ニュースを週1回調べ、出典つきで担当者のタスクに届けます。会社の画面に「ニュース」タブが加わります。設定 → 通知で有効にします。',
      en: 'Once a week, public news on your target accounts, such as funding, launches, and leadership changes, is checked and delivered to the owner as a task, with sources. Companies get a News tab. Turn it on in Settings → Notifications.',
    },
    prs: [318],
  },
  {
    date: '2026-10-19',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '止まっている商談を、AIが調べて報告します',
      en: 'AI looks into stalled deals and reports back',
    },
    body: {
      ja: '設定で有効にすると、14日以上動きのない商談をAIが毎朝10時に調べ、状況と次の打ち手を担当者のタスクに書きます。AIは記録を読むだけで、書き換えません。',
      en: 'Once enabled in Settings, AI reviews deals with no movement for 14+ days every morning at 10 a.m. JST and writes the situation and next steps into the owner’s tasks. It only reads your records; it never changes them.',
    },
    prs: [317],
  },
  {
    date: '2026-10-19',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'メールの署名を設定できます',
      en: 'Set your email signature',
    },
    body: {
      ja: '設定 → アカウントで、自分の署名を登録できます。1対1のメールを書き始めると、本文の末尾に入っています。',
      en: 'Add your own signature in Settings → Account. It’s already at the end of the body when you start a one-to-one email.',
    },
    prs: [322],
  },
  {
    date: '2026-10-19',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '名刺の読み取り結果は、画面を離れても続きから確認できます',
      en: 'Scanned business cards wait for you if you leave the screen',
    },
    body: {
      ja: '登録前に別の画面へ移っても、戻れば続きから確認できます。結果はお使いの端末の中にだけ残します。ブラウザにカメラを許可していないときは、端末のカメラアプリで撮れます。',
      en: 'Move to another screen before saving, and the scans are still there when you come back. They stay on your device only. If the browser has no camera permission, you can shoot with your device’s camera app instead.',
    },
    prs: [315, 320],
  },
  {
    date: '2026-10-19',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '画面の中で、新機能のお知らせを見られます',
      en: 'What’s new, right inside the app',
    },
    body: {
      ja: '上部バーのボタンから、最近の更新を10件まで見られます。新しいお知らせがあると印が付きます。',
      en: 'The button in the top bar shows the latest 10 updates, with a dot when there’s something new.',
    },
    prs: [314],
  },
  {
    date: '2026-10-17',
    editions: ['b2b'],
    title: {
      ja: 'ホームが、選んだ部署に合わせて切り替わります',
      en: 'The home screen follows the team you pick',
    },
    body: {
      ja: '営業・マーケ・CS・経営・管理のどれを選ぶかで、ホームの見出し、先に出す情報、業務への入口、AIへの質問候補が変わります。',
      en: 'Pick Sales, Marketing, CS, Leadership, or Admin, and the home screen’s headings, top information, shortcuts, and suggested AI questions change to match.',
    },
    prs: [309],
  },
  {
    date: '2026-10-16',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'AIエージェントに、契約・MRR・解約リスクを聞けます',
      en: 'Ask the AI agent about contracts, MRR, and churn risk',
    },
    body: {
      ja: '今月更新の契約、MRRの内訳、解約リスクの高い顧客、止まっている商談、今週の空き人日に答えます。数字は画面と同じ計算で出します。',
      en: 'It answers which contracts renew this month, how MRR breaks down, which customers are at risk, which deals are stuck, and how many person-days are free this week, using the same math as the screens.',
    },
    prs: [302, 304],
  },
  {
    date: '2026-10-16',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'フォームの送り主を、返信したときに連絡先にできます',
      en: 'Form senders can become contacts only when you reply',
    },
    body: {
      ja: 'フォームごとに設定すると、送信の時点では受信箱の会話だけを作り、返信したときに連絡先を作ります。営業のご連絡がリードとして数えられません。',
      en: 'Turn it on per form, and a submission only opens an inbox conversation. The contact is created when you reply, so sales pitches don’t count as leads.',
    },
    prs: [300],
  },
  {
    date: '2026-10-16',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '契約にお客様を選べます。一覧に次回更新日を表示',
      en: 'Pick the customer on a contract, and see the next renewal date in the list',
    },
    body: {
      ja: '契約の登録・編集で、お客様を名前・メール・会社名から検索して選べます。会社はお客様の所属から自動で入ります。',
      en: 'When adding or editing a contract, search for the customer by name, email, or company. The company fills in from the customer.',
    },
    prs: [301],
  },
  {
    date: '2026-10-16',
    editions: ['school'],
    title: {
      ja: 'スクール版：月次レポートの見出しを5つに整理',
      en: 'Schools: monthly report headings, now five',
    },
    body: {
      ja: '今月やったこと・できるようになったこと・まだ難しいこと・来月の目標・講師からのひと言です。レッスン記録に無い項目は「記録がありません」と表示します。',
      en: 'What we did this month, what they can do now, what’s still hard, next month’s goal, and a note from the teacher. Anything not in the lesson notes shows as “no record.”',
    },
    prs: [293],
  },
  {
    date: '2026-10-16',
    editions: ['school'],
    jaOnly: true,
    title: {
      ja: 'スクール版のよくあるご質問を公開',
      en: '',
    },
    body: {
      ja: '料金と契約、導入、LINE連携、AI、データとセキュリティについて、スクール版の答えを20問にまとめました。',
      en: '',
    },
    prs: [],
  },
  {
    date: '2026-10-16',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '一斉配信の前に、宛先を確認できます',
      en: 'Check recipients before a bulk send',
    },
    body: {
      ja: '送信ボタンを押すと、宛先リスト・送る人数・配信対象から外れる人数とその理由・差出人・件名が確認画面に出ます。',
      en: 'Before a bulk email goes out, a confirmation screen shows the list, how many people it goes to, how many are excluded and why, the sender, and the subject.',
    },
    prs: [294],
  },
  {
    date: '2026-10-16',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '設定を検索できます',
      en: 'Search your settings',
    },
    body: {
      ja: '設定の一覧に検索欄を付けました。項目名で探して、そのまま開けます。',
      en: 'The settings list now has a search box. Find a setting by name and open it directly.',
    },
    prs: [292],
  },
  {
    date: '2026-10-15',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'タスクの期限を、プッシュ通知とSlackで受け取れます',
      en: 'Task due dates by push notification and Slack',
    },
    body: {
      ja: '期限の前日と当日の朝10時に、PCやスマホへ通知します。iPhoneはホーム画面に追加して使います。Slackにも流せます。',
      en: 'Get a reminder at 10 a.m. the day before and the day a task is due, on your computer or phone (on iPhone, add the app to your home screen). You can also send them to Slack.',
    },
    prs: [285],
  },
  {
    date: '2026-10-15',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'メールの受信箱を、自分でつなげます',
      en: 'Connect your support inbox yourself',
    },
    body: {
      ja: '受信箱ごとに転送先のアドレスが出ます。いまの問い合わせアドレスから転送を設定するだけで、届いたメールが会話として入ります。',
      en: 'Each inbox has its own forwarding address. Forward your current support address to it and incoming email arrives as conversations.',
    },
    prs: [276],
  },
  {
    date: '2026-10-14',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'フォームの送信が、インボックスの会話になります',
      en: 'Form submissions arrive in the inbox',
    },
    body: {
      ja: '公開フォームに届いた内容がインボックスの会話として入り、そこからメールで返信できます。',
      en: 'Submissions from your public forms land in the inbox as conversations, and you can reply by email from there.',
    },
    prs: [264],
  },
  {
    date: '2026-10-14',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '名刺の相手が登録済みなら、名刺の内容で更新します',
      en: 'Business cards update existing contacts',
    },
    body: {
      ja: '撮った名刺の相手がすでにいれば、新しく作らずに、役職や連絡先を名刺の内容で更新します。',
      en: 'If the person on a scanned card is already in your CRM, their title and contact details are updated from the card instead of creating a duplicate.',
    },
    prs: [263],
  },
  {
    date: '2026-10-13',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: '会社のTierを、自社のICPで判定します',
      en: 'Company tiers judged against your ICP',
    },
    body: {
      ja: '自社で書いたICPの説明をもとに、会社の自動調査がTierを判定します。確信度の低い判定は、人の確認を待ちます。',
      en: 'Company research now assigns a tier against the ICP you describe. Low-confidence calls wait for a person to review.',
    },
    prs: [237],
  },
  {
    date: '2026-10-13',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'コンタクトに「出会った場所」を残せます',
      en: 'Record where you met a contact',
    },
    body: {
      ja: '展示会や紹介など、どこで会ったかをコンタクトに残して、あとから編集できます。流入元に「名刺交換」も選べます。',
      en: 'Note where you met someone, such as a trade show or an introduction, and edit it later. “Business card exchange” is now a lead source.',
    },
    prs: [233, 259],
  },
  {
    date: '2026-10-12',
    editions: ['b2b', 'contractor', 'reseller'],
    title: {
      ja: 'ホームに「今やること」',
      en: '“Today” on the home screen',
    },
    body: {
      ja: 'ホームを開くと、自分のタスクのうち、期限が過ぎたもの・今日が期限のもの・期限のないものが、優先度と商談の金額の順に並びます。丸を押せば完了です。',
      en: 'Open the home screen to see your open tasks: overdue, due today, and undated, ordered by priority and deal size. Tick one off right there.',
    },
    prs: [241],
  },
];
