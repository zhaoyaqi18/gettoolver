import Link from 'next/link';

// 工具卡片：分类页/首页共用
// featured=true 时显示星标高亮（Top pick）
export default function ToolCard({ tool, featured }) {
  const { slug, name, tagline, rating, pricing, requires_signup, local_processing, category_slug } = tool;

  return (
    <Link href={`/tool/${slug}`} className={`card group flex flex-col ${featured ? 'border-brand-light ring-1 ring-brand-light/30' : ''}`}>
      <div className="mb-2 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          {featured && (
            <span className="badge bg-brand text-white shrink-0">★ Top pick</span>
          )}
          <h3 className="font-display text-base font-bold text-ink group-hover:text-brand transition-colors truncate">
            {name}
          </h3>
        </div>
        {rating && (
          <span className="badge bg-amber-100 text-amber-700 shrink-0">
            ★ {rating.toFixed(1)}
          </span>
        )}
      </div>
      <p className="text-sm text-ink-light line-clamp-2 flex-1">{tagline}</p>

      {/* Privacy badges */}
      <div className="mt-3 flex flex-wrap gap-1.5">
        {local_processing && <span className="badge badge-green">✓ Local</span>}
        {!requires_signup && <span className="badge badge-green">No sign-up</span>}
        {pricing === 'free' && <span className="badge badge-green">Free</span>}
        {pricing === 'freemium' && <span className="badge badge-amber">Freemium</span>}
        {pricing === 'paid' && <span className="badge badge-slate">Paid</span>}
        {!local_processing && <span className="badge badge-slate">Server-side</span>}
      </div>
    </Link>
  );
}
