// 共享的对比页组合生成逻辑（对比页路由 + 详情页引用共用）
import { getAllToolsWithCategory, TOOLS_BY_CATEGORY } from '../data';

// 规范化：返回字典序小者在前 的 slug（避免 sort 原地修改导致顺序不一致）
function normPair(a, b) {
  return a < b ? [a, b] : [b, a];
}

// 生成所有对比组合（与 compare/[a-vs-b] 路由一致）
export function generateCompareCombos() {
  const combos = [];

  // 每分类评分前 5 两两配对
  for (const tools of Object.values(TOOLS_BY_CATEGORY)) {
    const top = [...tools].sort((a, b) => b.rating - a.rating).slice(0, 5);
    for (let i = 0; i < top.length; i++) {
      for (let j = i + 1; j < top.length; j++) {
        combos.push(normPair(top[i].slug, top[j].slug));
      }
    }
  }

  // 自有工具 vs 同分类大牌
  const all = getAllToolsWithCategory();
  const ownTools = all.filter(t => t.is_own_product);
  for (const own of ownTools) {
    const catTools = (TOOLS_BY_CATEGORY[own.category_slug] || [])
      .filter(t => !t.is_own_product && t.slug !== own.slug)
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 2);
    for (const other of catTools) {
      combos.push(normPair(own.slug, other.slug));
    }
  }

  // 去重 + 过滤不存在的
  const seen = new Set();
  const result = [];
  for (const [a, b] of combos) {
    if (!all.some(t => t.slug === a) || !all.some(t => t.slug === b)) continue;
    const key = `${a}-vs-${b}`; // 已是规范顺序
    if (seen.has(key)) continue;
    seen.add(key);
    result.push([a, b]);
  }
  return result;
}

// 生成某工具参与的对比页 slug 列表（规范顺序）
export function getCompareSlugsForTool(toolSlug) {
  const slugs = [];
  for (const [a, b] of generateCompareCombos()) {
    if (a === toolSlug || b === toolSlug) {
      slugs.push(`${a}-vs-${b}`);
    }
  }
  return slugs;
}

// 全部对比页 slug（供 sitemap 等使用）
export function getAllCompareSlugs() {
  return generateCompareCombos().map(([a, b]) => `${a}-vs-${b}`);
}
