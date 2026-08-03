// 数据聚合入口：所有工具统一导出
import { PDF_TOOLS } from './tools/pdf-tools.js';
import { IMAGE_TOOLS } from './tools/image-tools.js';
import { TEXT_TOOLS } from './tools/text-tools.js';
import { CONVERTER_TOOLS } from './tools/converter-tools.js';
import { GAME_TOOLS } from './tools/game-tools.js';
import { CALCULATOR_TOOLS } from './tools/calculator-tools.js';
import { DEVELOPER_TOOLS } from './tools/developer-tools.js';
import { WRITING_TOOLS } from './tools/writing-tools.js';
import { FILE_TOOLS } from './tools/file-tools.js';
import { SECURITY_TOOLS } from './tools/security-tools.js';
import { DESIGN_TOOLS } from './tools/design-tools.js';
import { TIME_TOOLS } from './tools/time-tools.js';
import { SOCIAL_TOOLS } from './tools/social-tools.js';
import { AI_TOOLS } from './tools/ai-tools.js';
import { VIDEO_TOOLS } from './tools/video-tools.js';
import { AUDIO_TOOLS } from './tools/audio-tools.js';
import { QR_TOOLS } from './tools/qr-tools.js';
import { SEO_TOOLS } from './tools/seo-tools.js';
import { TRANSLATE_TOOLS } from './tools/translate-tools.js';
import { PRODUCTIVITY_TOOLS } from './tools/productivity-tools.js';
import { DATA_TOOLS } from './tools/data-tools.js';
import { EMAIL_TOOLS } from './tools/email-tools.js';
import { NETWORK_TOOLS } from './tools/network-tools.js';
import { FINANCE_TOOLS } from './tools/finance-tools.js';
import { HEALTH_TOOLS } from './tools/health-tools.js';
import { LEGAL_TOOLS } from './tools/legal-tools.js';
import { AI_UTILITY_TOOLS } from './tools/ai-utility-tools.js';
import { SCREENSHOT_TOOLS } from './tools/screenshot-tools.js';
import { CATEGORIES, getCategory } from './categories.js';

// 按分类获取工具
export function getToolsByCategory(categorySlug) {
  return ALL_TOOLS.filter(t => t.category_slug === categorySlug);
}

// 分类 → 工具列表 映射
export const TOOLS_BY_CATEGORY = {
  'pdf-tools': PDF_TOOLS,
  'image-tools': IMAGE_TOOLS,
  'text-tools': TEXT_TOOLS,
  'converter-tools': CONVERTER_TOOLS,
  'game-tools': GAME_TOOLS,
  'calculator-tools': CALCULATOR_TOOLS,
  'developer-tools': DEVELOPER_TOOLS,
  'writing-tools': WRITING_TOOLS,
  'file-tools': FILE_TOOLS,
  'security-tools': SECURITY_TOOLS,
  'design-tools': DESIGN_TOOLS,
  'time-tools': TIME_TOOLS,
  'social-tools': SOCIAL_TOOLS,
  'ai-tools': AI_TOOLS,
  'video-tools': VIDEO_TOOLS,
  'audio-tools': AUDIO_TOOLS,
  'qr-tools': QR_TOOLS,
  'seo-tools': SEO_TOOLS,
  'translate-tools': TRANSLATE_TOOLS,
  'productivity-tools': PRODUCTIVITY_TOOLS,
  'data-tools': DATA_TOOLS,
  'email-tools': EMAIL_TOOLS,
  'network-tools': NETWORK_TOOLS,
  'finance-tools': FINANCE_TOOLS,
  'health-tools': HEALTH_TOOLS,
  'legal-tools': LEGAL_TOOLS,
  'ai-utility-tools': AI_UTILITY_TOOLS,
  'screenshot-tools': SCREENSHOT_TOOLS,
};

// 按 slug 查找工具（含分类定位）
export function getTool(slug) {
  for (const [cat, tools] of Object.entries(TOOLS_BY_CATEGORY)) {
    const tool = tools.find(t => t.slug === slug);
    if (tool) return { ...tool, category_slug: cat };
  }
  return null;
}

// 按分类列出工具（带 category_slug）
export function getToolsWithCategory(catSlug) {
  return (TOOLS_BY_CATEGORY[catSlug] || []).map(t => ({ ...t, category_slug: catSlug }));
}

// 所有工具（带分类），供 sitemap 等使用
export function getAllToolsWithCategory() {
  const all = [];
  for (const [cat, tools] of Object.entries(TOOLS_BY_CATEGORY)) {
    tools.forEach(t => all.push({ ...t, category_slug: cat }));
  }
  return all;
}

// 全量工具列表（按分类聚合）
export const ALL_TOOLS = getAllToolsWithCategory();

export { CATEGORIES, getCategory };
