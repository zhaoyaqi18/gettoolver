import Link from 'next/link';
import { CATEGORIES, getToolsWithCategory } from '../../../data';
import ToolCard from '../../../components/ToolCard';

export function generateStaticParams() {
  return CATEGORIES.map(cat => ({ slug: cat.slug }));
}

export async function generateMetadata({ params }) {
  const cat = CATEGORIES.find(c => c.slug === params.slug);
  if (!cat) return { title: 'Category Not Found - GetToolver' };
  const title = `${cat.name} — Hand-Tested Online Tools | GetToolver`;
  const description = `${cat.desc} Every tool is personally tested and honestly reviewed — pricing, sign-up requirements, and where your files go.`;
  return {
    title,
    description,
    alternates: { canonical: `/category/${cat.slug}` },
    openGraph: { title, description, url: `https://gettoolver.com/category/${cat.slug}`, siteName: 'GetToolver', type: 'website' },
  };
}

export default function CategoryPage({ params }) {
  const cat = CATEGORIES.find(c => c.slug === params.slug);
  if (!cat) return <div className="p-8 text-center text-ink-muted">Category not found</div>;

  const allTools = getToolsWithCategory(cat.slug);
  const tools = [...allTools].sort((a, b) => b.rating - a.rating);  // 统一按评分排，自有工具无特殊待遇

  // Top picks：数量随分类规模变化（保持稀缺）
  // ≤5个工具 → 1个；6-9个 → 2个；≥10个 → 3个
  // 自有工具（若有）优先占 1 个名额，其余按评分从第三方补齐
  const total = allTools.length;
  const featuredCount = total >= 10 ? 3 : total >= 6 ? 2 : 1;

  const ownTools = allTools.filter(t => t.is_own_product);
  const thirdParty = [...allTools].filter(t => !t.is_own_product).sort((a, b) => b.rating - a.rating);
  const featuredSlugs = new Set();
  if (ownTools.length > 0) {
    // 自有工具必选评分最高的 1 个（若数量允许，评分高的自有可多占）
    const rankedOwn = ownTools.sort((a, b) => b.rating - a.rating);
    for (const t of rankedOwn) {
      if (featuredSlugs.size < featuredCount) featuredSlugs.add(t.slug);
    }
  }
  // 第三方补齐剩余名额
  for (const t of thirdParty) {
    if (featuredSlugs.size < featuredCount) featuredSlugs.add(t.slug);
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Breadcrumb */}
      <nav className="mb-4 text-xs text-ink-muted">
        <Link href="/" className="hover:text-brand">Home</Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink">{cat.name}</span>
      </nav>

      {/* Category header */}
      <div className="mb-8">
        <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{cat.name}</h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-light sm:text-base">{cat.desc}</p>
        <p className="mt-3 text-xs text-ink-muted">
          Showing {tools.length} tools · Every tool is hand-tested. Privacy notes (local vs. server-side processing) shown on each card.
        </p>
      </div>

      {/* Top picks 说明 */}
      <div className="mb-6 flex items-center gap-2 rounded-xl border border-brand-light/40 bg-brand-bg px-4 py-3 text-sm text-ink-light">
        <span className="badge bg-brand text-white shrink-0">★ Top picks</span>
        <span>Our highest-rated picks in this category — selected by score, not by preference.</span>
      </div>

      {/* Tools grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
        {tools.map(tool => (
          <ToolCard key={tool.slug} tool={tool} featured={featuredSlugs.has(tool.slug)} />
        ))}
      </div>

      {/* Category FAQ (SEO) */}
      <div className="mt-12 max-w-3xl">
        <h2 className="text-lg font-bold text-ink mb-3">How we review {cat.name.toLowerCase()}</h2>
        <div className="space-y-3 text-sm text-ink-light leading-relaxed">
          <p>
            There are a lot of {cat.slug.replace('-tools', '')} tools out there — but most roundups are written by people
            who never opened the tool. We actually test each one: we run real tasks, check the free-tier limits, and see
            where your files go.
          </p>
          <p>
            For every tool we list, you'll see: the real pricing (including hidden limits), whether an account is required,
            and whether files are processed locally in your browser or uploaded to a server. That last one matters more than
            most reviews admit.
          </p>
          <p>
            Every tool on this page was personally tested by our team. We rate each one honestly, including downsides.
          </p>
        </div>
      </div>
      {/* Other categories */}
      <div className="mt-12 border-t border-slate-200 pt-6">
        <h2 className="mb-3 text-sm font-semibold text-ink">Browse all categories</h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.filter(c => c.slug !== cat.slug).map(c => (
            <Link key={c.slug} href={`/category/${c.slug}`}
              className="badge badge-slate hover:bg-brand-bg hover:text-brand transition-colors">
              {c.name}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
