import Link from 'next/link';

export const metadata = {
  title: 'About GetToolver — Our Testing Standard & How We Rate Tools',
  description: 'GetToolver is a hand-tested directory of online tools. Learn how we test, rate, and select every tool we list — and why honest reviews matter.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">About GetToolver</h1>
      <p className="mt-3 text-sm text-ink-light sm:text-base">
        GetToolver exists because most "online tool roundups" are written by people who never opened the tool. We think you deserve better.
      </p>

      <div className="mt-8 space-y-6">
        <section className="card">
          <h2 className="text-lg font-bold text-ink mb-2">Our testing standard</h2>
          <p className="text-sm text-ink-light leading-relaxed">
            Every tool on this site is <strong className="text-ink">personally tested by our team</strong> before it's listed.
            We actually open it, run a real task, and note what works and what doesn't. We cover PDF, image, text,
            converters, calculators, and more — the everyday tools people search for.
          </p>
        </section>

        <section className="card">
          <h2 className="text-lg font-bold text-ink mb-2">What we always tell you</h2>
          <p className="text-sm text-ink-light leading-relaxed">
            For every tool we list, we answer the questions that actually matter:
          </p>
          <ul className="mt-3 space-y-1.5 text-sm text-ink-light">
            <li className="flex gap-2"><span className="text-brand">✓</span> How much does it cost — really? (Free tier limits, hidden paywalls)</li>
            <li className="flex gap-2"><span className="text-brand">✓</span> Do you need an account?</li>
            <li className="flex gap-2"><span className="text-brand">✓</span> Where do your files go? (Local browser processing vs. uploaded to servers)</li>
            <li className="flex gap-2"><span className="text-brand">✓</span> What's genuinely good, and what's genuinely annoying?</li>
            <li className="flex gap-2"><span className="text-brand">✓</span> Who should use it — and who should look elsewhere</li>
          </ul>
        </section>

        <section className="card">
          <h2 className="text-lg font-bold text-ink mb-2">A note on our own tools</h2>
          <p className="text-sm text-ink-light leading-relaxed">
            Some tools on this site are built by our team. They're listed under the same rules, rated by the same
            standard, and given no special placement or badge. If a review of our own product seems critical,
            that's intentional — we'd rather be honest than look good.
          </p>
        </section>

        <section className="card">
          <h2 className="text-lg font-bold text-ink mb-2">Suggest a tool</h2>
          <p className="text-sm text-ink-light leading-relaxed">
            Built something useful? We'd love to review it.{' '}
            <a href="https://tally.so/r/PdW5lx" target="_blank" rel="noopener" className="text-brand hover:underline">Submit your tool →</a>
          </p>
        </section>
      </div>

      <p className="mt-8 text-xs text-ink-muted">
        <Link href="/" className="text-brand hover:underline">← Back to home</Link>
      </p>
    </div>
  );
}
