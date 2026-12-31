import test from 'node:test'
import assert from 'node:assert/strict'
import { CAUSE, DISMISSED, OPEN, isDecided, problemTitle, whyRefused } from '../src/server/decision-rules.js'

test('a suspect without a decision can become the cause', () => {
    assert.equal(whyRefused(CAUSE, { decision: OPEN }), '')
    assert.equal(whyRefused(CAUSE, { decision: null }), '')
})

test('an incident has only one cause', () => {
    assert.match(whyRefused(CAUSE, { decision: OPEN, otherCause: 'CHG0099001' }), /CHG0099001 is already the cause/)
})

test('setting a suspect aside needs a real reason', () => {
    assert.match(whyRefused(DISMISSED, { decision: OPEN, note: '' }), /Decision note/)
    assert.match(whyRefused(DISMISSED, { decision: OPEN, note: '   ' }), /Decision note/)
    assert.equal(whyRefused(DISMISSED, { decision: OPEN, note: 'Only colours changed' }), '')
})

test('a suspect can be set aside even when the cause is known', () => {
    assert.equal(whyRefused(DISMISSED, { decision: OPEN, note: 'No link', otherCause: 'CHG0099001' }), '')
})

test('a decision must be undone before another one', () => {
    assert.match(whyRefused(CAUSE, { decision: DISMISSED }), /Undo it first/)
    assert.match(whyRefused(DISMISSED, { decision: CAUSE, note: 'x' }), /Undo it first/)
    assert.equal(whyRefused(OPEN, { decision: CAUSE }), '')
    assert.match(whyRefused(OPEN, { decision: OPEN }), /no decision to undo/)
    assert.equal(isDecided(null), false)
})

test('the problem title says what happened and fits in the field', () => {
    assert.equal(problemTitle('CHG1', 'INC1', 'Patch'), 'Why CHG1 caused INC1: Patch')
    assert.equal(problemTitle('CHG1', 'INC1', ''), 'Why CHG1 caused INC1')
    assert.equal(problemTitle('CHG1', 'INC1', 'x'.repeat(300)).length, 160)
})
