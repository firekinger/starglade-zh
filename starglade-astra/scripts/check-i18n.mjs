// Run with Node 22+ from any directory. No browser or external packages needed.
import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { pilots, districts } from '../i18n/pilots.js'

const read = file => readFileSync(new URL('../' + file, import.meta.url))
const chinese = /\p{Script=Han}/u
globalThis.document = { documentElement: { lang: 'zh-CN' } }
const { o: roster, u: skills } = await import('../assets/formation-BJ2HbTJH.js')
const { pilotLookup, wardrobe } = await import('../i18n/roster.js')
const { uiText } = await import('../i18n/messages.js')

assert.equal(Object.keys(roster).length, 200)
assert.deepEqual(Object.keys(pilots).sort(), Object.keys(roster).sort())
assert.equal(new Set(Object.values(roster).map(p => p.name)).size, 200)
for (const [id, pilot] of Object.entries(roster)) {
  assert.equal(pilotLookup(pilot.name)(id), 0)
  for (const record of [pilot, ...skills.map(key => pilot.skills[key])]) {
    for (const field of ['name', 'desc', 'short']) assert.match(record[field], chinese, id + ' ' + field)
  }
  for (const term of [pilot.title, wardrobe('palma', id), wardrobe('jackpot', id)]) {
    assert.match(term, chinese, id)
    assert.ok(pilotLookup(term)(id) >= 0, term)
  }
  if (pilot.atlas) assert.match(districts[pilot.atlas.district], chinese, id)
}
assert.equal(pilotLookup('Tavi')('pip'), 0)
assert.equal(pilotLookup('rose revue')('vela'), 1)
assert.equal(pilotLookup('泳池巡卫')('sola'), 1)
assert.equal(pilotLookup('未找到的英雄')('sola'), -1)

const manifest = JSON.parse(read('site-index.json'))
const [table, lengths] = read('sw.js').toString().split('\n', 2).map(line => JSON.parse(line.slice(line.indexOf('=') + 1)))
const { 'sw.js': workerHash, ...offline } = manifest
assert.ok(workerHash)
assert.deepEqual(table, offline)
assert.deepEqual(lengths, Object.keys(table).map(file => read(file).length))
for (const [file, hash] of Object.entries(manifest)) {
  const data = read(file)
  assert.equal(createHash('sha256').update(data).digest('hex').slice(0, 16), hash, file)
  if (!/^assets\/(index|game|select)-.*\.js$/.test(file)) continue
  for (const [, raw] of data.toString().matchAll(/uiText\(("([^"\\]|\\.)*")/g)) {
    const source = JSON.parse(raw)
    const translated = uiText(source)
    assert.match(translated, chinese, source)
    const slots = text => (text.match(/\{\d+\}/g) ?? []).sort()
    assert.deepEqual(slots(translated), slots(source), source)
  }
}
console.log('Verified 200 pilots, 800 skills, 400 outfits, UI messages and', lengths.length, 'offline files.')
