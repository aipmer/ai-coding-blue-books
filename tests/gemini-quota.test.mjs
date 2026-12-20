import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import test from 'node:test'

const run = (...args) => spawnSync(process.execPath, [
  'examples/gemini-antigravity-kit/scripts/check_gemini_quota.mjs', '--date', '2026-12-20', ...args
], { encoding: 'utf8' })

test('quota examples apply cache discounts and block over-budget runs', () => {
  for (const [model, expected, status] of [
    ['gemini-helium', 2.0475, 0], ['gemini-4-carbon', 5.46, 2], ['gemini-4-argon', 5.46, 2]
  ]) {
    const result = run('--model', model, '--input-tokens', '900000', '--cached-tokens', '300000',
      '--output-tokens', '150000', '--budget', '5')
    assert.equal(result.status, status, result.stderr)
    assert.equal(JSON.parse(result.stdout).estimatedUsd, expected)
  }
})

test('invalid usage and misspelled options cannot pass the budget gate', () => {
  for (const args of [['--output-tokens', '-1'], ['--input-tokens', 'bad'], ['--cached-tokens', '1'],
    ['--budget', 'Infinity'], ['--video-seconds', '-1'], ['--date', '2026-02-30'], ['--budget'], ['--buget', '1']]) {
    const result = run(...args)
    assert.equal(result.status, 1, args.join(' '))
    assert.equal(result.stdout, '')
  }
})
