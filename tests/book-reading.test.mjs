import assert from 'node:assert/strict'
import { readdirSync, readFileSync } from 'node:fs'
import { test } from 'node:test'
import MiniSearch from 'minisearch'
import { runInNewContext } from 'node:vm'
import { indexWords, searchOptions } from '../.vitepress/search.mjs'

const dist = '.vitepress/dist'
test('numbered chapter sections are headings, not part of a code example', () => {
  const files = readdirSync(dist, { recursive: true }).filter(f => /(^|\/)ch\d+_.*\.html$/.test(f))
  assert.ok(files.length >= 94)
  for (const file of files) {
    const html = readFileSync(dist + '/' + file, 'utf8')
    for (const [block] of html.matchAll(/<pre\b[^>]*>[\s\S]*?<\/pre>/g)) {
      assert.doesNotMatch(block.replace(/<[^>]*>/g, ''), /^##\s+\d+\.\d+\s/m, file)
    }
    const section = file.match(/kimi\/ch03_|kimi\/ch10_|gemini\/ch04_/)?.[0]
    if (section) {
      const number = { 'kimi/ch03_': '3.2', 'kimi/ch10_': '10.2', 'gemini/ch04_': '4.3' }[section]
      assert.ok([...html.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].some(m => m[1].replace(/<[^>]+>/g, '').startsWith(number + ' ')), file)
    }
  }
})

test('Chinese navigation labels rank their destination first in the built index', async () => {
  const chunks = dist + '/assets/chunks'
  const files = readdirSync(chunks).filter(f => /^@localSearchIndexroot\..+\.js$/.test(f))
  assert.equal(files.length, 1)
  const { default: json } = await import('../' + chunks + '/' + files[0])
  const index = MiniSearch.loadJSON(json, {
    fields: ['title', 'titles', 'text'], storeFields: ['title', 'titles'],
    // VitePress sends function source to the browser without its module scope.
    tokenize: runInNewContext('(' + indexWords.toString() + ')'),
    searchOptions: {
      fuzzy: 0.2, prefix: true, ...searchOptions,
      boostDocument: runInNewContext('(' + searchOptions.boostDocument.toString() + ')')
    }
  })
  for (const [query, expected] of Object.entries({
    最近更新: '/updates', 更新日志: '/updates',
    规则生成器: '/generator', 生成器: '/generator', 项目规则: '/generator',
    严格只读: '/generator', 工具对比: '/compare', 横向选型: '/compare',
    沙箱: '/chapters/ch03_sandbox', 飞书助理: '/chapters/ch08_mobile_workflow'
  })) {
    assert.equal(index.search(query)[0]?.id.split('#')[0], expected, query)
  }
})

test('each reading anchor has a translated destination and each book ends with resources', async () => {
  const { counterpart } = await import('../.vitepress/sections.mjs')
  const files = readdirSync(dist, { recursive: true }).filter(f => /^en\/(?:\w+\/)?ch\d+_.*\.html$/.test(f))
  assert.equal(files.length, 47)
  for (const en of files) {
    const zh = en.slice(3).replace(/^ch(\d+)/, 'chapters/ch$1')
    for (const [source, target] of [[zh, en], [en, zh]]) {
      const html = readFileSync(dist + '/' + source, 'utf8')
      const translated = readFileSync(dist + '/' + target, 'utf8')
      const anchors = [...html.matchAll(/<span id="(section-[\d-]+)"/g)].map(m => m[1])
      assert.ok(anchors.length > 0, source)
      assert.equal(new Set(anchors).size, anchors.length, source)
      for (const id of anchors) {
        const dest = counterpart(source, id).slice(1)
        assert.ok(translated.includes('id="' + dest + '"'), source + '#' + id + ' -> ' + dest)
      }
      if (/\/(?:claude|kimi|gemini)\/ch11_|\/ch14_/.test('/' + source)) {
        const footer = html.match(/<footer class="VPDocFooter".*?<\/footer>/s)?.[0] ?? ''
        assert.match(footer, /配套资源|Further resources/, source)
        assert.doesNotMatch(footer, /pager-link next/, source)
      }
    }
  }
  for (const prefix of ['', 'en/']) {
    for (const tool of ['codex', 'claude', 'gemini', 'kimi']) {
      const html = readFileSync(dist + '/' + prefix + tool + '/index.html', 'utf8')
      assert.ok(html.includes('href="/' + prefix + 'generator?agent=' + tool + '"'), tool)
    }
  }
})

test('reading estimates and update links are present in both languages', () => {
  const files = readdirSync(dist, { recursive: true }).filter(f => /(^|\/)ch\d+_.*\.html$/.test(f))
  for (const file of files) {
    const html = readFileSync(dist + '/' + file, 'utf8')
    assert.match(html, file.startsWith('en/')
      ? /class="reading-time">Estimated reading time · [1-9]\d* min</
      : /class="reading-time">预计阅读 [1-9]\d* 分钟</, file)
  }
  for (const prefix of ['', 'en/']) {
    const home = readFileSync(dist + '/' + prefix + 'index.html', 'utf8')
    const updates = readFileSync(dist + '/' + prefix + 'updates.html', 'utf8')
    assert.ok(home.includes('href="/' + prefix + 'updates"'))
    const shortcuts = home.match(/<nav class="book-starts".*?<\/nav>/s)?.[0] ?? ''
    for (const tool of ['codex', 'claude', 'gemini', 'kimi']) {
      const hub = readFileSync(dist + '/' + prefix + tool + '/index.html', 'utf8')
      const first = hub.match(/href="([^"]*\/ch01_[\w-]+)"/)?.[1]
      assert.ok(first && shortcuts.includes('href="' + first + '"'), prefix + tool)
      assert.ok(hub.includes('href="/' + prefix + 'updates#' + tool + '"'))
      assert.ok(updates.includes('<h3 id="' + tool + '"'))
    }
    const article = updates.match(/<main\b.*?<\/main>/s)?.[0] ?? ''
    const links = [...article.matchAll(/href="(\/[^"#]+)"/g)]
    assert.ok(links.length >= 10)
    for (const [, link] of links) {
      assert.equal(link.startsWith('/en/'), Boolean(prefix), link)
      readFileSync(dist + link + (link.endsWith('/') ? 'index.html' : '.html'))
    }
  }
})

test('Kimi exercises share the printed sample and have live links from both editions', () => {
  for (const prefix of ['', 'en/']) {
    const chart = prefix + 'kimi/ch07_kimi_slides_decks'
    const lamp = prefix + 'kimi/ch08_3d_make_blender_freecad'
    const html = readFileSync(dist + '/' + chart + '.html', 'utf8')
    const csv = readFileSync(chart + '.md', 'utf8').match(/```csv\n([\s\S]*?)```/)[1]
    const download = html.match(/href="data:text\/csv;charset=utf-8,([^"]+)"/)[1]
    assert.equal(decodeURIComponent(download).replaceAll('\r\n', '\n'), csv)
    const collection = readFileSync('kimi_blue_book_' + (prefix ? 'en' : 'zh') + '.md', 'utf8')
    for (const [page, id] of [[chart, 'chart'], [lamp, 'lamp']]) {
      assert.ok(collection.includes('https://book.pmer.cn/' + page + '#' + id))
      const built = readFileSync(dist + '/' + page + '.html', 'utf8')
      assert.equal(built.split('id="' + id + '"').length, 2)
    }
  }
})
