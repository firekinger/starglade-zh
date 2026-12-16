// Refresh this release's existing allowlist without adding obsolete bundles.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const root = new URL('../', import.meta.url)
const read = name => readFileSync(new URL(name, root))
const hash = data => createHash('sha256').update(data).digest('hex').slice(0, 16)
const table = JSON.parse(read('site-index.json'))
delete table['sw.js']
for (const name of Object.keys(table)) {
  if (name.startsWith('i18n/')) delete table[name]
}
for (const name of readdirSync(new URL('i18n/', root)).sort()) {
  if (/\.(js|css)$/.test(name)) table['i18n/' + name] = ''
}

const lengths = Object.keys(table).map(name => {
  const data = read(name)
  table[name] = hash(data)
  return data.length
})
const worker = read('sw.js').toString()
const header = /^const table=.*\nconst lengths=.*\n/
if (!header.test(worker)) throw Error('Missing service worker manifest')
const updated = worker.replace(header, () =>
  'const table=' + JSON.stringify(table) + '\nconst lengths=' + JSON.stringify(lengths) + '\n')
writeFileSync(new URL('sw.js', root), updated)
table['sw.js'] = hash(updated)
writeFileSync(new URL('site-index.json', root), JSON.stringify(table))
console.log('Updated', lengths.length, 'offline files')
