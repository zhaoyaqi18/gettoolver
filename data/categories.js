// 工具分类定义（一级分类）
export const CATEGORIES = [
  { slug: 'pdf-tools', name: 'PDF Tools', desc: 'Compress, merge, split, convert, and edit PDF files without uploading them to a server.', icon: 'document' },
  { slug: 'image-tools', name: 'Image Tools', desc: 'Compress, convert, crop, resize, and edit images entirely in your browser.', icon: 'image' },
  { slug: 'text-tools', name: 'Text Tools', desc: 'Case converters, character counters, invisible characters, and text utilities.', icon: 'text' },
  { slug: 'converter-tools', name: 'Generators & Converters', desc: 'Timestamp generators, encoders, QR codes, and format converters.', icon: 'convert' },
  { slug: 'game-tools', name: 'Game Tools', desc: 'Calculators, databases, and utilities for popular games.', icon: 'game' },
  { slug: 'calculator-tools', name: 'Calculators', desc: 'Unit converters, baking calculators, and everyday math tools.', icon: 'calc' },
  { slug: 'developer-tools', name: 'Developer Tools', desc: 'JSON formatters, regex testers, code generators, and utilities for programmers.', icon: 'code' },
  { slug: 'video-tools', name: 'Video Tools', desc: 'Convert, compress, edit, and generate video — all in your browser.', icon: 'video' },
  { slug: 'audio-tools', name: 'Audio Tools', desc: 'Convert, edit, and generate audio — from format conversion to AI music.', icon: 'audio' },
  { slug: 'ai-tools', name: 'AI Tools', desc: 'Chatbots, AI writers, image generators, and productivity tools powered by AI.', icon: 'sparkle' },
  { slug: 'writing-tools', name: 'Writing & Study', desc: 'Citation generators, resume builders, readability checkers, and learning aids.', icon: 'pen' },
  { slug: 'file-tools', name: 'File Management', desc: 'Unzip, rename, archive, and organize files — all in your browser.', icon: 'folder' },
  { slug: 'security-tools', name: 'Security & Privacy', desc: 'Password generators, breach checkers, and privacy verification tools.', icon: 'shield' },
  { slug: 'design-tools', name: 'Design Tools', desc: 'Color palettes, fonts, icons, and quick design utilities for creators.', icon: 'palette' },
  { slug: 'time-tools', name: 'Time & Date', desc: 'Timezone converters, epoch timestamps, countdowns, and date utilities.', icon: 'clock' },
  { slug: 'social-tools', name: 'Social Media Tools', desc: 'Link shorteners, bio builders, hashtag helpers, and content utilities.', icon: 'share' },
  { slug: 'qr-tools', name: 'QR & Barcode Tools', desc: 'QR code generators, barcode makers, and scanner utilities.', icon: 'qr' },
  { slug: 'seo-tools', name: 'SEO & Website Analysis', desc: 'Search console tools, rank trackers, speed tests, and site audits.', icon: 'seo' },
  { slug: 'translate-tools', name: 'Translation & Language', desc: 'Translators, dictionaries, and language learning tools.', icon: 'lang' },
  { slug: 'productivity-tools', name: 'Productivity & Notes', desc: 'To-do lists, notes, project boards, and time management tools.', icon: 'check' },
  { slug: 'data-tools', name: 'Data & Spreadsheet', desc: 'CSV/Excel processing, data conversion, and table tools.', icon: 'table' },
  { slug: 'email-tools', name: 'Email Tools', desc: 'Temp email, email verification, and mailbox utilities.', icon: 'mail' },
  { slug: 'network-tools', name: 'Domain & Network', desc: 'WHOIS lookup, DNS checks, speed tests, and network utilities.', icon: 'globe' },
  { slug: 'finance-tools', name: 'Finance & Currency', desc: 'Currency converters, tax calculators, and financial tools.', icon: 'dollar' },
  { slug: 'health-tools', name: 'Health & Wellness', desc: 'BMI, calorie, sleep, and daily health calculators.', icon: 'heart' },
  { slug: 'legal-tools', name: 'Legal Document Tools', desc: 'Contract templates, agreement generators, and legal formatters.', icon: 'scale' },
  { slug: 'ai-utility-tools', name: 'AI Utility Tools', desc: 'AI detectors, summarizers, paraphrasing, and text enhancement tools.', icon: 'wand' },
  { slug: 'screenshot-tools', name: 'Screenshot & Recording', desc: 'Screenshots, screen recording, and capture tools.', icon: 'camera' },
];

export function getCategory(slug) {
  return CATEGORIES.find(c => c.slug === slug);
}