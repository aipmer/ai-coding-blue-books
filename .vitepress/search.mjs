// VitePress serializes this function into the client without its module scope.
// MiniSearch supplies a field name when indexing, but not for search queries.
export function indexWords(text, field) {
  const words = text.split(/[\n\r\s\p{P}]+/u)
  if (!field || !/\p{Script=Han}/u.test(text)) return words
  const segmenter = new Intl.Segmenter('zh-CN', { granularity: 'word' })
  for (const { segment, isWordLike } of segmenter.segment(text)) {
    if (isWordLike && segment.length > 1 && /\p{Script=Han}/u.test(segment)) words.push(segment)
  }
  return words
}

// Boost matching tool names, not every mention of an agent on a tool page.
export const searchOptions = {
  boost: { title: 6, text: 2, titles: 1 },
  boostDocument: (id, term) => {
    const route = id.split('#')[0]
    if (route.endsWith('/generator') && /^(规则生成器|生成器|项目规则|严格只读|generator)$/.test(term)) return 5
    if (route.endsWith('/compare') && /^(工具对比|对比|选型|comparison|compare)$/.test(term)) return 5
    return 1
  }
}
