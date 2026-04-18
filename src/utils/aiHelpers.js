const CATEGORY_KEYWORDS = {
  Programming: ['react', 'javascript', 'python', 'bug', 'code', 'css',
    'node', 'api', 'html', 'database', 'error', 'js', 'git', 'typescript', 'frontend', 'backend'],
  Design: ['ui', 'ux', 'figma', 'design', 'color', 'layout', 'logo', 'wireframe', 'prototype'],
  Math: ['math', 'calculus', 'algebra', 'equation', 'statistics', 'geometry'],
  Science: ['physics', 'chemistry', 'biology', 'science', 'lab', 'experiment'],
  Language: ['english', 'grammar', 'essay', 'writing', 'urdu', 'arabic', 'spanish'],
}

const STOPWORDS = new Set(['the', 'is', 'in', 'at', 'of', 'and', 'a',
  'to', 'for', 'with', 'that', 'this', 'it', 'on', 'are', 'was', 'need', 'help'])

export function autoCategory(title) {
  const lower = title.toLowerCase()
  for (const [cat, kws] of Object.entries(CATEGORY_KEYWORDS)) {
    if (kws.some(kw => lower.includes(kw))) return cat
  }
  return 'Other'
}

export function detectUrgency(desc) {
  const lower = desc.toLowerCase()
  const high = ['urgent', 'asap', 'immediately', 'deadline',
    'exam tomorrow', 'help now', 'critical', 'emergency', 'today']
  const med = ['soon', 'by tomorrow', 'need this', 'this week', 'quickly', 'couple days']
  if (high.some(w => lower.includes(w))) return 'high'
  if (med.some(w => lower.includes(w))) return 'medium'
  return 'low'
}

export function suggestTags(desc) {
  return desc.toLowerCase().replace(/[^a-z\s]/g, '').split(/\s+/)
    .filter(w => w.length > 4 && !STOPWORDS.has(w))
    .filter((v, i, a) => a.indexOf(v) === i)
    .slice(0, 5)
}