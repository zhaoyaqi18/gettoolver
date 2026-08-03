import Link from 'next/link';
import { getTool, getToolsWithCategory, getCategory, getAllToolsWithCategory } from '../../../data';
import { getCompareSlugsForTool } from '../../../lib/compare-utils';
import ToolCard from '../../../components/ToolCard';

export function generateStaticParams() {
  return getAllToolsWithCategory().map(t => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const tool = getTool(params.slug);
  if (!tool) return { title: 'Tool Not Found - GetToolver' };
  const title = `${tool.name} Review: Pros, Cons, Pricing & Alternatives (2026) | GetToolver`;
  const description = `Honest ${tool.name} review: pricing (${tool.pricing}), sign-up required (${tool.requires_signup ? 'yes' : 'no'}), local processing (${tool.local_processing ? 'yes' : 'no'}), pros, cons, and alternatives. ${tool.tagline}`;
  return {
    title,
    description,
    alternates: { canonical: `/tool/${tool.slug}` },
    openGraph: { title, description, url: `https://gettoolver.com/tool/${tool.slug}`, siteName: 'GetToolver', type: 'website' },
  };
}

export default function ToolPage({ params }) {
  const tool = getTool(params.slug);
  if (!tool) return <div className="p-8 text-center text-ink-muted">Tool not found</div>;

  const cat = getCategory(tool.category_slug);
  // 替代品推荐：自有工具优先，其次同分类评分高的（承接大牌流量）
  const related = getToolsWithCategory(tool.category_slug)
    .filter(t => t.slug !== tool.slug)
    .sort((a, b) => {
      // 自有产品排前（替代品叙事），同级别按评分
      if (a.is_own_product !== b.is_own_product) return a.is_own_product ? -1 : 1;
      return b.rating - a.rating;
    })
    .slice(0, 3);

  // SoftwareApplication schema
  const appSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.name,
    description: tool.tagline,
    url: tool.url,
    applicationCategory: 'UtilityApplication',
    operatingSystem: 'Any',
    offers: {
      '@type': 'Offer',
      price: tool.pricing === 'free' ? '0' : '0',
      priceCurrency: 'USD',
    },
    aggregateRating: tool.rating ? {
      '@type': 'AggregateRating',
      ratingValue: tool.rating,
      reviewCount: 1,
      bestRating: 5,
    } : undefined,
  };

  // Breadcrumb schema
  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://gettoolver.com/' },
      { '@type': 'ListItem', position: 2, name: cat?.name || 'Tools', item: `https://gettoolver.com/category/${tool.category_slug}` },
      { '@type': 'ListItem', position: 3, name: tool.name, item: `https://gettoolver.com/tool/${tool.slug}` },
    ],
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      {/* schemas */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Breadcrumb */}
      <nav className="mb-6 text-xs text-ink-muted">
        <Link href="/" className="hover:text-brand">Home</Link>
        <span className="mx-1.5">/</span>
        <Link href={`/category/${tool.category_slug}`} className="hover:text-brand">{cat?.name}</Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink">{tool.name}</span>
      </nav>

      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-brand to-brand-light text-white text-lg font-bold">
              {tool.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{tool.name}</h1>
              <p className="mt-1.5 text-sm text-ink-light sm:text-base">{tool.tagline}</p>
            </div>
          </div>
          {tool.rating && (
            <div className="text-right">
              <div className="text-2xl font-bold text-amber-500">★ {tool.rating.toFixed(1)}</div>
              <div className="text-xs text-ink-muted">Our hands-on rating</div>
            </div>
          )}
        </div>

        {/* Quick facts */}
        <div className="mt-4 flex flex-wrap gap-2">
          <span className={`badge ${tool.pricing === 'free' ? 'badge-green' : 'badge-amber'}`}>
            {tool.pricing === 'free' ? 'Free' : tool.pricing === 'freemium' ? 'Freemium' : 'Paid'}
          </span>
          <span className={`badge ${!tool.requires_signup ? 'badge-green' : 'badge-slate'}`}>
            {tool.requires_signup ? 'Sign-up required' : 'No sign-up'}
          </span>
          <span className={`badge ${tool.local_processing ? 'badge-green' : 'badge-slate'}`}>
            {tool.local_processing ? '✓ Local processing' : 'Server-side processing'}
          </span>
          <a href={tool.url} target="_blank" rel="nofollow noopener" className="btn-primary text-xs">
            Visit {tool.name} ↗
          </a>
        </div>
      </header>

      {/* Pros / Cons */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5">
        <div className="card">
          <h2 className="mb-3 flex items-center gap-2 font-semibold text-ink">
            <span className="text-emerald-600">✓</span> Pros
          </h2>
          <ul className="space-y-2 text-sm text-ink-light">
            {tool.pros.map((p, i) => <li key={i} className="flex gap-2"><span className="text-emerald-500 mt-0.5">✓</span>{p}</li>)}
          </ul>
        </div>
        <div className="card">
          <h2 className="mb-3 flex items-center gap-2 font-semibold text-ink">
            <span className="text-red-500">✗</span> Cons
          </h2>
          <ul className="space-y-2 text-sm text-ink-light">
            {tool.cons.map((c, i) => <li key={i} className="flex gap-2"><span className="text-red-400 mt-0.5">✗</span>{c}</li>)}
          </ul>
        </div>
      </div>

      {/* Rating note */}
      {tool.rating_note && (
        <p className="mt-4 text-xs text-ink-muted italic">{tool.rating_note}</p>
      )}

      {/* Best for / Not for */}
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5">
        <div className="card bg-emerald-50/50">
          <h3 className="mb-1.5 font-semibold text-emerald-800">Best for</h3>
          <p className="text-sm text-ink-light">{tool.best_for}</p>
        </div>
        <div className="card bg-red-50/50">
          <h3 className="mb-1.5 font-semibold text-red-700">Not for</h3>
          <p className="text-sm text-ink-light">{tool.not_for}</p>
        </div>
      </div>

      {/* Comparisons — 动态生成：只显示该工具真实参与的对比页 */}
      {(() => {
        const compareSlugs = getCompareSlugsForTool(tool.slug);
        if (compareSlugs.length === 0) return null;
        return (
          <div className="mt-8">
            <h2 className="mb-3 text-lg font-bold text-ink">Compare {tool.name}</h2>
            <div className="flex flex-wrap gap-2">
              {compareSlugs.map(c => (
                <Link key={c} href={`/compare/${c}`} className="badge badge-slate hover:bg-brand-bg hover:text-brand transition-colors">
                  {c.split('-vs-').join(' vs ').replace(/-/g, ' ')} →
                </Link>
              ))}
            </div>
          </div>
        );
      })()}

      {/* Related tools */}
      {related.length > 0 && (
        <div className="mt-10">
          <h2 className="mb-4 text-lg font-bold text-ink">More {cat?.name}</h2>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {related.map(t => <ToolCard key={t.slug} tool={t} />)}
          </div>
        </div>
      )}
    </div>
  );
}
