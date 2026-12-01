// @vitest-environment jsdom
import { describe, it, expect } from 'vitest'
import fs from 'node:fs'
import path from 'node:path'
import { createRequire } from 'node:module'

const read = (name) => fs.readFileSync(path.resolve(process.cwd(), name), 'utf8')
const require = createRequire(import.meta.url)

function luminance(hex) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}
const ratio = (a, b) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

describe('phrasebook helpers', () => {
  const api = require('../phrasebook.js')

  it('gives every one of the 20 target languages a thumb-index glyph', () => {
    const html = read('index.html')
    const codes = [...html.matchAll(/class="lang-option" data-lang="(\w+)"/g)].map((m) => m[1])
    const unique = [...new Set(codes)]
    expect(unique).toHaveLength(20)
    for (const code of unique) expect(api.GLYPHS[code], code).toBeTruthy()
  })

  it('writes the tone as a bracketed label', () => {
    expect(api.toneLabel('formal')).toBe('[FORMAL]')
    expect(api.toneLabel('informal')).toBe('[CASUAL]')
    expect(api.toneLabel('neutral')).toBe('[NEUTRAL]')
    expect(api.toneLabel('anything else')).toBe('[NEUTRAL]')
  })

  it('builds one labelled button per language and marks the selected one pressed', () => {
    document.body.innerHTML = '<div class="target-lang"><div class="lang-option selected" data-lang="es"><span class="lang-label">Spanish</span></div><div class="lang-option" data-lang="ja"><span class="lang-label">Japanese</span></div></div><div class="out"></div>'
    const picked = []
    document.querySelectorAll('.lang-option').forEach((o) => o.addEventListener('click', () => picked.push(o.dataset.lang)))
    const nav = api.buildThumbIndex(document, document.querySelector('.out'))
    const tabs = [...nav.querySelectorAll('button')]
    expect(tabs).toHaveLength(2)
    expect(tabs[0].getAttribute('aria-label')).toBe('Spanish')
    expect(tabs[0].getAttribute('aria-pressed')).toBe('true')
    expect(tabs[1].textContent).toBe('あ')
    tabs[1].click()
    expect(picked).toEqual(['ja'])
  })

  it('moves focus with the arrow keys', () => {
    document.body.innerHTML = '<div class="target-lang"><div class="lang-option" data-lang="es"><span class="lang-label">Spanish</span></div><div class="lang-option" data-lang="ja"><span class="lang-label">Japanese</span></div></div><div class="out"></div>'
    const nav = api.buildThumbIndex(document, document.querySelector('.out'))
    const [a, b] = nav.querySelectorAll('button')
    a.focus()
    a.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }))
    expect(document.activeElement).toBe(b)
    b.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowUp', bubbles: true }))
    expect(document.activeElement).toBe(a)
  })
})

describe('page markup', () => {
  const html = read('index.html')
  const css = read('site.css')

  it('drops the generic pill, the feature trio and the four-colour stripe', () => {
    expect(html).not.toContain('AI-powered translation')
    expect(html).not.toContain('feature-strip')
    expect(css).not.toMatch(/linear-gradient\(90deg,\s*var\(--macaw-red\)/)
  })

  it('labels the four icon buttons with visible text', () => {
    for (const cls of ['fullscreen-toggle', 'settings-toggle', 'theme-toggle', 'history-toggle']) {
      const tag = html.match(new RegExp(`<button[^>]*class="${cls}"[\\s\\S]*?</button>`))[0]
      expect(tag, cls).toMatch(/<span class="tool-label">[A-Za-z ]+<\/span>/)
      expect(tag, cls).toContain('aria-label=')
    }
  })

  it('loads Literata and the per-script Noto faces, and uses the dictionary entry slots', () => {
    expect(html).toContain('family=Literata:wght@800')
    for (const face of ['Noto+Sans+Arabic', 'Noto+Sans+Hebrew', 'Noto+Sans+Devanagari', 'Noto+Sans+Thai', 'Noto+Sans+SC', 'Noto+Sans+KR']) {
      expect(html, face).toContain(face)
    }
    expect(html).toContain('class="entry-tone"')
    expect(html).toContain('<script src="phrasebook.js"></script>')
    expect(html).toContain('/assets/entry-card.png')
  })

  it('keeps ink on saffron and white on scarlet text above 4.5:1', () => {
    expect(ratio('#12162a', '#f2b705')).toBeGreaterThan(4.5)
    expect(ratio('#ffffff', '#c8281a')).toBeGreaterThan(4.5)
    expect(css).toMatch(/--cover:\s*#f2b705/i)
    expect(css).toMatch(/--ink:\s*#12162a/i)
  })

  it('has no cream paper ground', () => {
    expect(css).toMatch(/--paper:\s*#eef1f8/i)
  })
})

describe('pronunciation line', () => {
  it('asks for a pronunciation for every target language, not only non-Latin scripts', () => {
    const source = read('script.js')
    expect(source).not.toContain('nonLatinLangs')
    expect(source).toContain('fetchPronunciation(translationText, requestVersion)')
  })
})

describe('service worker', () => {
  it('precaches phrasebook.js and moves to the next cache version', () => {
    const sw = read('sw.js')
    expect(sw).toContain("'/phrasebook.js'")
    expect(sw).toContain("'pollyglot-v10'")
  })
})
