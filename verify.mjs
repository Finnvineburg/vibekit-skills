import assert from 'node:assert/strict'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { createHash } from 'node:crypto'
const read = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const sums = JSON.parse(read('checksums.json'))
const list = readdirSync(new URL('skills/', import.meta.url)).filter((n) => !n.startsWith('.'))
assert.equal(list.length, 76)
const actual = {}
for (const name of list) {
  const path = 'skills/' + name + '/SKILL.md',
    text = read(path)
  assert.match(name, /^[a-z0-9]+(-[a-z0-9]+)*$/)
  assert(text.startsWith('---\nname: ' + name + '\ndescription: '))
  assert(
    text.includes('## Worked example') &&
      text.includes('Expected result') &&
      text.includes('## Verify'),
  )
  assert(read('README.md').includes('(' + path + ')'))
  actual[path] = createHash('sha256').update(text).digest('hex')
}
if (process.argv.includes('--refresh'))
  writeFileSync(new URL('checksums.json', import.meta.url), JSON.stringify(actual, null, 2) + '\n')
else assert.deepEqual(actual, sums)
let count = 0
for (const id of ['json', 'xml', 'csv', 'tokens']) {
  const { cases } = JSON.parse(read('examples/' + id + '/cases.json'))
  if (process.argv[2] === id) {
    const item = cases[Number(process.argv[3]) - 1]
    assert(item, 'Use a one-based case number')
    assert.equal(
      readFileSync(process.argv[4], 'utf8'),
      item[2],
      item[0] + ' differs from the reference',
    )
    console.log(item[0] + ' matched the reference')
  }
  for (const [name, source, expected] of cases) {
    assert(name && source && expected)
    if (id === 'json')
      assert.equal(
        source.replace(/"(?:\\.|[^"\\])*"|\s+/g, (s) => (s.startsWith('"') ? s : '')),
        expected,
      )
    if (id === 'xml') assert.equal(source, expected.replace(/>\n[ ]*</g, '><'))
    if (id === 'csv') assert.equal(source, expected)
    if (id === 'tokens') assert.match(expected, /^\d+ \/ \d+$/)
    count++
  }
}
assert.equal(count, 20)
console.log(list.length + ' skills and ' + count + ' example pairs verified.')
