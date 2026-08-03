import Link from 'next/link';
import { TOOLS_BY_CATEGORY, CATEGORIES } from '../../../data';
import ToolCard from '../../../components/ToolCard';

// 合集页主题：每分类自动生成 2 个合集（best free + best no-signup）
// 分类名 → 合集主题词
function buildTopics() {
  const topics = [];
  for (const cat of CATEGORIES) {
    const tools = TOOLS_BY_CATEGORY[cat.slug] || [];
    if (tools.length < 3) continue;

    // 主题词：从分类名派生（去掉 " Tools" 后缀）
    const subject = cat.name.replace(/ Tools$/, '').toLowerCase();

    // 1. best free {subject}
    const freeTools = tools.filter(t => t.pricing === 'free');
    if (freeTools.length >= 2) {
      topics.push({
        slug: `best-free-${cat.slug.replace('-tools', '')}`,
        title: `Best Free ${cat.name} (No Cost, Tested by Us)`,
        category: cat.slug,
        filter: t => t.pricing === 'free',
        intro: `Looking for free ${subject} tools that actually work? We tested every option below — these are the best free ${cat.name.toLowerCase()} that don't cost a thing, with honest pros and cons.`,
      });
    }

    // 2. best {subject} no sign-up
    const noSignup = tools.filter(t => !t.requires_signup);
    if (noSignup.length >= 2) {
      topics.push({
        slug: `best-${cat.slug.replace('-tools', '')}-no-signup`,
        title: `Best ${cat.name} With No Sign-Up (Instant Use)`,
        category: cat.slug,
        filter: t => !t.requires_signup,
        intro: `Hate creating accounts just to use a tool? These ${subject} tools work instantly with no sign-up required — we verified each one personally.`,
      });
    }

    // 3. best {subject} for privacy / local processing
    const local = tools.filter(t => t.local_processing);
    if (local.length >= 2) {
      topics.push({
        slug: `best-${cat.slug.replace('-tools', '')}-local-processing`,
        title: `Best ${cat.name} With Local Processing (No Upload)`,
        category: cat.slug,
        filter: t => t.local_processing,
        intro: `Privacy matters — these ${subject} tools process everything in your browser, so your files never leave your device. Hand-tested and verified.`,
      });
    }
  }
  return topics;
}

const TOPICS = buildTopics();

export function generateStaticParams() {
  return TOPICS.map(t => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const topic = TOPICS.find(t => t.slug === params.slug);
  if (!topic) return { title: 'Not Found - GetToolver' };
  return {
    title: `${topic.title} | GetToolver`,
    description: `${topic.intro} We tested and ranked the top options with honest pros and cons.`,
    alternates: { canonical: `/best/${topic.slug}` },
    openGraph: { title: topic.title, description: topic.intro, url: `https://gettoolver.com/best/${topic.slug}`, siteName: 'GetToolver', type: 'website' },
  };
}

export default function BestPage({ params }) {
  const topic = TOPICS.find(t => t.slug === params.slug);
  if (!topic) return <div className="p-8 text-center text-ink-muted">Not found</div>;

  const tools = (TOOLS_BY_CATEGORY[topic.category] || [])
    .filter(topic.filter)
    .sort((a, b) => (b.local_processing ? 1 : 0) - (a.local_processing ? 1 : 0) || b.rating - a.rating);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <nav className="mb-6 text-xs text-ink-muted">
        <Link href="/" className="hover:text-brand">Home</Link>
        <span className="mx-1.5">/</span>
        <Link href={`/category/${topic.category}`} className="hover:text-brand">Back to category</Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink">Best picks</span>
      </nav>

      <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{topic.title}</h1>
      <p className="mt-3 text-sm leading-relaxed text-ink-light sm:text-base">{topic.intro}</p>

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5">
        {tools.map((tool, i) => (
          <div key={tool.slug}>
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-white text-xs font-bold">{i + 1}</span>
              <span className="text-xs text-ink-muted">Our pick #{i + 1}</span>
            </div>
            <ToolCard tool={tool} />
          </div>
        ))}
      </div>
    </div>
  );
}
