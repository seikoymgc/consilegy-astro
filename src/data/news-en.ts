// English news (press releases and talks). Add new items at the top.
// Only items with a slug have a detail page. Talks are listed with a summary only.
import type { NewsItem } from './news';

export type NewsItemEn = Omit<NewsItem, 'category'> & {
	category: 'Press release' | 'Announcement' | 'Talk' | 'Media';
};

export const newsEn: NewsItemEn[] = [
	{
		date: '2026-12-03',
		category: 'Announcement',
		title: 'Consilegy signs a sales partnership with CIPHER-CORE Co, Ltd. for information security training',
		summary: 'Consilegy has signed a sales partnership agreement with CIPHER-CORE Co, Ltd. and now introduces two of its information security training courses: "AI-Era Productivity Training: Protecting Information Itself with Advanced Encryption" (eligible for Japan\'s reskilling subsidy) and "Practical Information Security Course" (3 hours). Clients can consult us on information security training for their employees alongside a CRM implementation.',
		url: '/en/contact/',
		linkLabel: 'Ask about the training →',
	},
	{
		date: '2026-12-01',
		category: 'Announcement',
		title: 'Consilegy is certified under Japan’s DX Certification program',
		summary: 'Consilegy has been certified by Japan’s Minister of Economy, Trade and Industry under the DX Certification program (Article 28 of the Act on Facilitation of Information Processing; No. DX-2026-12-0008-01, valid from December 1, 2026 to November 30, 2028). The program certifies companies that are ready to transform their business with digital technology.',
		image: '/images/news/dx-certified-en-2026-12-01.png',
		imageAlt: 'Digital Transformation Certification logo',
		imageFit: 'logo',
	},
	{
		date: '2026-11-27',
		category: 'Announcement',
		title: 'Team with our CEO Seiko Yamaguchi wins overall 1st place at Hack × Hokkaido Build Week 2026',
		summary: 'Team Data Center, with our CEO Seiko Yamaguchi, won overall 1st place at Hack × Hokkaido Build Week 2026, an AI build week held in Sapporo from November 23 to 27, 2026. At the event, international engineers and people from Hokkaido build prototypes for Hokkaido’s problems from open data. The team built an optimization model that decides how to deliver waste heat from data centers in the Ishikari Bay New Port to nearby pools, schools, greenhouses, road heating and other sites. The team also received four sponsor awards.',
		linkLabel: 'Watch the team’s demo video ↗',
		url: 'https://youtu.be/Li4JpvjNKig',
	},
	{
		date: '2026-11-18',
		category: 'Announcement',
		title: 'Revenue CRM is now listed in the Zapier app directory',
		summary: 'Revenue CRM is now listed in the Zapier app directory. Search for “Revenue CRM” in Zapier to connect it with other apps, no code required. Trigger on new contacts, new deals and updated deals, create contacts, companies and deals, and find contacts. You can also now connect ChatGPT and Claude to Revenue CRM without an API key.',
		url: 'https://zapier.com/apps/revenue-crm/integrations',
	},
	{
		date: '2026-10-30',
		category: 'Announcement',
		title: 'Revenue CRM’s AI features are listed in CSA STAR for AI (Level 1)',
		summary: 'We have answered the Cloud Security Alliance (CSA) AI questionnaire for the AI features in Revenue CRM, and our answers are now published in the CSA STAR Registry as STAR for AI Level 1. This follows the cloud listing published on October 28, and anyone can review our answers.',
		image: '/images/news/csa-star-for-ai-level1-2026-10-30.png',
		imageAlt: 'CSA STAR for AI Level One: Self-Assessment badge',
		imageFit: 'logo',
		url: 'https://cloudsecurityalliance.org/star/registry/consilegy-llc',
	},
	{
		date: '2026-10-28',
		category: 'Announcement',
		title: 'Revenue CRM is listed in the CSA STAR Registry (Level 1)',
		summary: 'We have answered the Cloud Security Alliance (CSA) Consensus Assessments Initiative Questionnaire (CAIQ) for Revenue CRM, and our answers are now published in the CSA STAR Registry. Level 1 is a self-assessment, and anyone can review our answers. We have also updated our Security page and security questionnaire.',
		image: '/images/news/csa-star-level1-2026-10-28.png',
		imageAlt: 'CSA STAR Level One: Self-Assessment badge',
		imageFit: 'logo',
		url: 'https://cloudsecurityalliance.org/star/registry/consilegy-llc',
	},
	{
		date: '2026-10-22',
		category: 'Announcement',
		title: 'Consilegy declares SECURITY ACTION two stars with IPA',
		summary: 'Following its one-star declaration, Consilegy has declared the two-star level of SECURITY ACTION, a self-declaration program run by the Information-technology Promotion Agency, Japan (IPA). We assessed our own practices with the program’s self-check and have set and published an Information Security Policy.',
		image: '/images/news/security-action-futatsuboshi-2026-10-22.png',
		imageAlt: 'SECURITY ACTION two-star self-declaration logo',
		imageFit: 'logo',
	},
	{
		date: '2026-10-22',
		category: 'Announcement',
		title: 'We have published our Security page',
		summary: 'One page now explains how Consilegy and Revenue CRM protect the information our customers trust us with: where data is stored (Tokyo, Japan), how each company’s data is isolated, permissions, backups, and how we handle AI. Our answers to 28 common security review questions can be downloaded without registration.',
		url: '/security/',
	},
	{
		slug: 'revenue-crm-release',
		date: '2026-09-28',
		category: 'Press release',
		title: 'From a CRM your team has to feed, to a CRM that does the work: Revenue CRM for small and mid-sized companies is now generally available',
		summary: 'AI-drafted records, 175 automations, and editions set up for each type of business cut the data entry, configuration, and upkeep a CRM usually demands. Marketing, sales, and customer management run on one customer record.',
	},
	{
		date: '2026-06-25',
		category: 'Media',
		title: 'See News (花蓮視新聞) in Taiwan features CEO Seiko Yamaguchi and the build of Revenue CRM',
		summary: 'Reporting on the second cohort of Hualien Cloud Hub (花蓮雲基地), run by Hualien County, Taiwan, the article features CEO Seiko Yamaguchi as a first-cohort member and the CRM and AI product she built during her stay, now Revenue CRM.',
		host: 'See News (花蓮視新聞)',
		url: 'https://www.seenews.com.tw/news_data.php?news_id=2325&k_code=A',
		image: '/images/news/seenews-hualien-2026-06-25-photo.jpg',
		imageAlt: 'CEO Seiko Yamaguchi in front of the Hualien Cloud Hub signs and banner (photo from See News, 25 June 2026)',
	},
	{
		date: '2026-04',
		category: 'Talk',
		title: 'CEO Seiko Yamaguchi speaks at The Complete Masterclass for Japanese Startups, SusHi Tech Tokyo 2026',
		summary: 'Presented at a flagship startup masterclass hosted by IdeaBoxes at the Google for Startups campus in Tokyo, as part of SusHi Tech Tokyo 2026. Shared frameworks for startup growth and go-to-market strategy tailored to the realities of the Japanese market.',
		host: 'IdeaBoxes',
	},
	{
		date: '2026-04',
		category: 'Talk',
		title: 'CEO Seiko Yamaguchi speaks on Designing a One-of-a-Kind Career',
		summary: 'Spoke to freelancers and business owners in Shibuya, Tokyo, on building a career with no set path, drawing on experience as a nomad worker, consultant, and founder.',
		host: 'MyConsul',
	},
	{
		date: '2026-04',
		category: 'Talk',
		title: 'CEO Seiko Yamaguchi speaks at a Bizibl Technologies webinar: A "Next Move" Workflow Built on AI and Human Oversight',
		summary: 'Many companies stop at notifications and routing after adopting marketing automation. This online session explained how to design workflows that pair AI with human oversight so every prospect signal turns into a next action, using HubSpot examples.',
		host: 'Bizibl Technologies, Inc.',
	},
	{
		date: '2025-11',
		category: 'Talk',
		title: 'CEO Seiko Yamaguchi leads a video editing for marketing workshop at Nomad Experience in Shimoda',
		summary: 'Led a 3-day intensive workshop on video editing for marketing as part of Nomad Experience in Shimoda, Japan, a program for location-independent professionals. Focused on techniques participants could apply immediately to create compelling marketing content, delivered in English.',
		host: '風まち下田 (Kazemachi Shimoda)',
	},
	{
		date: '2025-11',
		category: 'Talk',
		title: 'CEO Seiko Yamaguchi teaches AI for Local Businesses in Shimoda',
		summary: 'A practical session for local business owners new to AI, covering which tools to use for which everyday tasks, including how to combine them with English-language social media.',
		host: 'Shimoda City and ELENTO LLC',
	},
	{
		date: '2025-10',
		category: 'Talk',
		title: 'CEO Seiko Yamaguchi speaks at Demo Day in Fukuoka: How to Sell Automation',
		summary: 'Spoke at Demo Day in Fukuoka. Reframed the core challenge in selling automation: clients don\'t buy tools, they buy outcomes. Shared how to lead with measurable results such as inquiry-to-booking time and conversion rates, and how to translate technical capabilities into business value.',
		host: 'Manabu Hubs and Fukuoka Startup Collective',
	},
	{
		date: '2025-06',
		category: 'Talk',
		title: 'CEO Seiko Yamaguchi speaks at Marketing Tuesday in Bansko: SEO to GEO, How to Get Found in the Age of AI Search',
		summary: 'Explored how the shift from traditional search to AI-generated answers is changing the rules of online visibility, and shared practical ways to adapt content and positioning to stay discoverable in AI-first search.',
		host: 'AltSpace Bansko',
	},
	{
		date: '2025-05',
		category: 'Talk',
		title: 'CEO Seiko Yamaguchi teaches an AI workshop in Shimoda: When in Doubt, Ask ChatGPT First',
		summary: 'A beginner-friendly session in Shimoda, Japan, walking through how to use AI in everyday life and work, for people who find AI intimidating.',
		host: 'ELENTO LLC',
	},
	{
		date: '2025-03',
		category: 'Talk',
		title: 'CEO Seiko Yamaguchi speaks at Vietnam Nomad Festival: Boost Your Efficiency with Notion × AI',
		summary: 'Shared practical systems combining Notion and AI tools to streamline daily tasks and project management for remote workers and freelancers, with workflows that cut manual work and free up time for higher-value activities.',
		host: 'Vietnam Nomad Festival',
	},
];

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

export function formatNewsDateEn(date: string): string {
	const [y, m, d] = date.split('-').map(Number);
	return d ? `${MONTHS[m - 1]} ${d}, ${y}` : `${MONTHS[m - 1]} ${y}`;
}
