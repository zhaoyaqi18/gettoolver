import { getAllToolsWithCategory, CATEGORIES, TOOLS_BY_CATEGORY } from '../data';
import { getAllCompareSlugs } from '../lib/compare-utils';

// 与 best/[slug] 的 generateStaticParams 保持一致
function generateBestSlugs() {
  const slugs = [];
  for (const cat of CATEGORIES) {
    const tools = TOOLS_BY_CATEGORY[cat.slug] || [];
    const stem = cat.slug.replace('-tools', '');
    if (tools.filter(t => t.pricing === 'free').length >= 2) slugs.push(`best-free-${stem}`);
    if (tools.filter(t => !t.requires_signup).length >= 2) slugs.push(`best-${stem}-no-signup`);
    if (tools.filter(t => t.local_processing).length >= 2) slugs.push(`best-${stem}-local-processing`);
  }
  return slugs;
}

export default function sitemap() {
  const baseUrl = 'https://gettoolver.com';
  const now = new Date();

  const entries = [
    { url: baseUrl, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/about`, lastModified: now, changeFrequency: 'monthly', priority: 0.4 },
  ];

  for (const cat of CATEGORIES) {
    entries.push({ url: `${baseUrl}/category/${cat.slug}`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 });
  }

  for (const tool of getAllToolsWithCategory()) {
    entries.push({ url: `${baseUrl}/tool/${tool.slug}`, lastModified: new Date(tool.updated_date || tool.added_date), changeFrequency: 'monthly', priority: 0.7 });
  }

  for (const slug of getAllCompareSlugs()) {
    entries.push({ url: `${baseUrl}/compare/${slug}`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 });
  }

  for (const slug of generateBestSlugs()) {
    entries.push({ url: `${baseUrl}/best/${slug}`, lastModified: now, changeFrequency: 'monthly', priority: 0.6 });
  }

  return entries;
}
