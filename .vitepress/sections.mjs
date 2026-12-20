// English merges sections in Claude 4 and 5. Some translations omit nested headings.
export function counterpart(path, id) {
  if (!id) return ''
  const [, index] = id.split('-')
  const english = path.startsWith('en/')
  const n = Number(index)
  if (path.includes('claude/ch04_')) {
    // English 4.1 covers both Whiteboards and workspace roles.
    return '#section-' + (english ? [0, 1, 2, 4, 5, 6] : [0, 1, 2, 3, 3, 4, 5])[n]
  }
  if (path.includes('claude/ch05_')) {
    // English 5.2 includes multi-format delivery.
    return '#section-' + (english ? [0, 1, 2, 3, 4, 6] : [0, 1, 2, 3, 4, 4, 5])[n]
  }
  if (/(gemini\/ch05_|claude\/ch0[389]_|kimi\/ch03_)/.test(path)) return '#section-' + index
  return '#' + id
}
