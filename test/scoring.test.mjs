import test from 'node:test'
import assert from 'node:assert/strict'
import { describeGap, findConnected, rankSuspects, scoreChange, toMillis } from '../src/server/scoring.js'

const OPENED = toMillis('2026-12-29 09:40:00')
// parent depends on child
const RELATIONS = [
    ['mobile', 'website'],
    ['website', 'app'],
    ['app', 'database'],
    ['database', 'server'],
    ['server', 'disk'],
]
const getLinks = (ids, direction) =>
    RELATIONS.filter(([parent, child]) => ids.includes(direction === 'down' ? parent : child)).map(([parent, child]) =>
        direction === 'down' ? { from: parent, to: child, name: child } : { from: child, to: parent, name: parent }
    )
const around = (depth = 3, max = 200) => findConnected({ id: 'website', name: 'website' }, getLinks, depth, max)
const change = (id, system, type, workStart, workEnd, more = {}) => ({
    id,
    systemIds: [].concat(system),
    type,
    workStart,
    workEnd,
    ...more,
})
const rank = (...changes) => rankSuspects(changes, around().systems, 'website', OPENED, 7)

test('walks down to the depth limit, and up one step only', () => {
    const { systems, count } = around()
    assert.deepEqual(Object.keys(systems).sort(), ['app', 'database', 'mobile', 'server', 'website'])
    assert.equal(count, 5)
    assert.equal(systems.database.path, 'website > app > database')
})

test('a loop in the CMDB does not run forever, and the size limit is reported', () => {
    const loop = (ids) => ids.map((id) => ({ from: id, to: id === 'a' ? 'b' : 'a', name: 'x' }))
    assert.equal(findConnected({ id: 'a', name: 'a' }, loop, 50, 200).count, 2)
    const small = around(3, 2)
    assert.equal(small.count, 2)
    assert.equal(small.truncated, true)
})

test('the demo company gives the expected order and leaves the traps out', () => {
    const result = rank(
        change('website', 'website', 'normal', '2026-12-24 10:00:00', '2026-12-24 11:00:00'),
        change('mobile', 'mobile', 'normal', '2026-12-29 06:00:00', '2026-12-29 07:30:00'),
        change('app', 'app', 'standard', '2026-12-27 21:00:00', '2026-12-27 21:30:00'),
        change('database', 'database', 'emergency', '2026-12-29 08:30:00', '2026-12-29 09:10:00'),
        change('after', 'website', 'emergency', '2026-12-29 10:15:00', '2026-12-29 10:45:00'),
        change('old', 'database', 'normal', '2026-11-28 08:00:00', '2026-11-28 09:00:00'),
        change('payroll', 'payroll', 'emergency', '2026-12-29 08:50:00', '2026-12-29 09:20:00')
    )
    assert.deepEqual(
        result.map((s) => [s.changeId, s.score, s.level]),
        [
            ['database', 80, 'high'],
            ['website', 63, 'medium'],
            ['app', 53, 'medium'],
            ['mobile', 48, 'medium'],
        ]
    )
    assert.equal(
        result[0].reason,
        'It touched database, and website depends on it (2 steps away). It ended 30 minutes before the incident. ' +
            'It was an emergency change, so it had less time for checks.'
    )
})

test('the short texts fit in a list, which cuts after 40 characters', () => {
    Object.values(around().systems).forEach((system) => {
        const at = '2026-12-29 08:00:00'
        const { place, time } = scoreChange({ workStart: at, workEnd: at }, system, 'website', OPENED, 7)
        assert.ok(place.length <= 40 && time.length <= 40, place + ' / ' + time)
    })
})

test('the broken system itself beats a connected one, all else equal', () => {
    const [first] = rank(
        change('x', ['app', 'website', 'mobile'], 'normal', '2026-12-29 08:00:00', '2026-12-29 09:00:00')
    )
    assert.equal(first.systemId, 'website')
    assert.equal(first.score, 93)
})

test('work still open counts as recent, and an old change never closed does not', () => {
    const [open] = rank(change('open', 'website', 'normal', '2026-12-29 09:00:00', null))
    assert.match(open.reason, /still open/)
    assert.equal(rank(change('forgotten', 'website', 'normal', '2026-10-01 09:00:00', null)).length, 0)
})

test('planned dates are used only when the real ones are empty, and it is said', () => {
    const [planned] = rank(
        change('p', 'app', 'normal', null, null, {
            plannedStart: '2026-12-29 08:00:00',
            plannedEnd: '2026-12-29 09:00:00',
        })
    )
    assert.match(planned.reason, /planned dates/)
    assert.equal(rank(change('none', 'app', 'normal', null, null)).length, 0)
})

test('the window limit is exact, and an unknown type is accepted', () => {
    const website = around().systems.website
    const at = (end) => scoreChange({ type: 'model', workStart: end, workEnd: end }, website, 'website', OPENED, 7)
    assert.equal(at('2026-12-22 09:40:00').score, 60)
    assert.equal(at('2026-12-22 09:39:59'), null)
    assert.equal(at('2026-12-29 09:40:00').score, 90)
})

test('durations read like normal English', () => {
    assert.equal(describeGap(0), '1 minute')
    assert.equal(describeGap(59.8 * 60000), '59 minutes')
    assert.equal(describeGap(3 * 3600000), '3 hours')
    assert.equal(describeGap(5 * 86400000), '5 days')
})
