import Link from 'next/link';
import { getAllToolsWithCategory } from '../../../data';
import { generateCompareCombos } from '../../../lib/compare-utils';

// 自动生成对比组合：共享 compare-utils 逻辑
export function generateStaticParams() {
  return generateCompareCombos().map(([a, b]) => ({ 'a-vs-b': `${a}-vs-${b}` }));
}

export async function generateMetadata({ params }) {
  const [slugA, slugB] = params['a-vs-b'].split('-vs-');
  const all = getAllToolsWithCategory();
  const a = all.find(t => t.slug === slugA);
  const b = all.find(t => t.slug === slugB);
  if (!a || !b) return { title: 'Comparison Not Found - GetToolver' };
  const title = `${a.name} vs ${b.name}: Which Is Better? Pricing & Privacy (2026) | GetToolver`;
  const description = `${a.name} vs ${b.name} — compare pricing, privacy (local vs server-side processing), sign-up requirements, and features. Honest hands-on comparison to help you choose.`;
  return {
    title,
    description,
    alternates: { canonical: `/compare/${params['a-vs-b']}` },
    openGraph: { title, description, url: `https://gettoolver.com/compare/${params['a-vs-b']}`, siteName: 'GetToolver', type: 'website' },
  };
}

function FactRow({ label, a, b }) {
  return (
    <tr className="border-b border-slate-100">
      <td className="px-4 py-3 text-sm font-medium text-ink w-40">{label}</td>
      <td className={`px-4 py-3 text-sm ${a.ok ? 'text-emerald-700' : 'text-ink-light'}`}>{a.text}</td>
      <td className={`px-4 py-3 text-sm ${b.ok ? 'text-emerald-700' : 'text-ink-light'}`}>{b.text}</td>
    </tr>
  );
}

export default function ComparePage({ params }) {
  const [slugA, slugB] = params['a-vs-b'].split('-vs-');
  const all = getAllToolsWithCategory();
  const a = all.find(t => t.slug === slugA);
  const b = all.find(t => t.slug === slugB);
  if (!a || !b) return <div className="p-8 text-center text-ink-muted">Comparison not found</div>;

  const rows = [
    {
      label: 'Pricing',
      a: { text: a.pricing === 'free' ? 'Free' : a.pricing === 'freemium' ? 'Freemium' : 'Paid', ok: a.pricing === 'free' },
      b: { text: b.pricing === 'free' ? 'Free' : b.pricing === 'freemium' ? 'Freemium' : 'Paid', ok: b.pricing === 'free' },
    },
    {
      label: 'Local processing',
      a: { text: a.local_processing ? '✓ Yes — files stay on device' : '✗ Server-side', ok: a.local_processing },
      b: { text: b.local_processing ? '✓ Yes — files stay on device' : '✗ Server-side', ok: b.local_processing },
    },
    {
      label: 'Sign-up required',
      a: { text: a.requires_signup ? 'Yes' : 'No', ok: !a.requires_signup },
      b: { text: b.requires_signup ? 'Yes' : 'No', ok: !b.requires_signup },
    },
    {
      label: 'Our rating',
      a: { text: `★ ${a.rating.toFixed(1)}`, ok: a.rating >= b.rating },
      b: { text: `★ ${b.rating.toFixed(1)}`, ok: b.rating >= a.rating },
    },
  ];

  const localWinner = a.local_processing && !b.local_processing ? a :
                      b.local_processing && !a.local_processing ? b : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
      <nav className="mb-6 text-xs text-ink-muted">
        <Link href="/" className="hover:text-brand">Home</Link>
        <span className="mx-1.5">/</span>
        <span className="text-ink">{a.name} vs {b.name}</span>
      </nav>

      <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{a.name} vs {b.name}</h1>
      <p className="mt-2 text-sm text-ink-light sm:text-base">
        Which one should you pick? We compared pricing, privacy, and features after hands-on testing both tools.
      </p>

      {/* Comparison table */}
      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-brand text-white">
              <th className="px-4 py-3.5 text-sm font-semibold">Feature</th>
              <th className="px-4 py-3.5 text-sm font-semibold">
                <a href={a.url} target="_blank" rel="nofollow noopener" className="hover:underline">{a.name}</a>
              </th>
              <th className="px-4 py-3.5 text-sm font-semibold">
                <a href={b.url} target="_blank" rel="nofollow noopener" className="hover:underline">{b.name}</a>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => <FactRow key={r.label} {...r} />)}
          </tbody>
        </table>
      </div>

      {/* Verdict */}
      <div className="mt-6 card bg-brand-bg">
        <h2 className="mb-2 text-lg font-bold text-ink">The verdict</h2>
        <div className="space-y-2 text-sm text-ink-light leading-relaxed">
          {localWinner ? (
            <p>
              <strong className="text-ink">{localWinner.name}</strong> is the only one of the two that processes files
              locally — your data never leaves your device. If privacy matters to you, that alone settles it.
            </p>
          ) : (
            <p>
              Both tools process files {a.local_processing ? 'locally' : 'on their servers'}.
              {a.rating === b.rating
                ? ' They have similar ratings — pick based on the feature sets below.'
                : ` Our hands-on rating favors ${a.rating > b.rating ? a.name : b.name}.`}
            </p>
          )}
          <p>
            <strong className="text-ink">Choose {a.name}</strong> if: {a.best_for}
          </p>
          <p>
            <strong className="text-ink">Choose {b.name}</strong> if: {b.best_for}
          </p>
        </div>
      </div>

      {/* Links back */}
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={`/tool/${a.slug}`} className="btn-secondary text-sm">Read {a.name} review</Link>
        <Link href={`/tool/${b.slug}`} className="btn-secondary text-sm">Read {b.name} review</Link>
      </div>
    </div>
  );
}
