import test from 'node:test'
import assert from 'node:assert/strict'
import { alarmKey, isWorthANote, readAlarm, whatToDo } from '../src/server/alarm-rules.js'

const GOOD = { source: 'Atlas Monitor', system: 'Atlas Booking Website', status: 'down', severity: 'critical' }

test('a good alarm is accepted and cleaned', () => {
    const { alarm, errors } = readAlarm({ ...GOOD, system: '  Atlas Booking Website ', status: 'DOWN' })
    assert.deepEqual(errors, [])
    assert.equal(alarm.system, 'Atlas Booking Website')
    assert.equal(alarm.status, 'down')
    assert.equal(alarm.message, '')
})

test('a bad alarm is refused, with every reason at once', () => {
    const { alarm, errors } = readAlarm({ status: 'broken' })
    assert.equal(alarm, null)
    assert.equal(errors.length, 3)
    for (const body of [null, 'down', [GOOD], 5]) assert.equal(readAlarm(body).errors.length, 1)
})

test('severity must be one we know, and only matters when the system is down', () => {
    assert.match(readAlarm({ ...GOOD, severity: 'huge' }).errors[0], /severity/)
    assert.match(readAlarm({ ...GOOD, severity: 'constructor' }).errors[0], /severity/)
    assert.deepEqual(readAlarm({ ...GOOD, status: 'up', severity: undefined }).errors, [])
})

test('a text that is too long is refused', () => {
    assert.match(readAlarm({ ...GOOD, message: 'x'.repeat(1001) }).errors[0], /message is longer/)
})

test('ten identical alarms open one incident', () => {
    let ringing = false
    let incidents = 0
    for (let i = 0; i < 10; i++) {
        if (whatToDo('down', { ringing, incidentDone: false }) === 'open') incidents++
        ringing = true
    }
    assert.equal(incidents, 1)
})

test('the other cases', () => {
    assert.equal(whatToDo('up', { ringing: true }), 'clear')
    assert.equal(whatToDo('up', { ringing: false }), 'nothing')
    assert.equal(whatToDo('down', { ringing: true, incidentDone: true }), 'again')
    assert.equal(alarmKey('Atlas MONITOR', 'abc'), alarmKey('atlas monitor', 'abc'))
    assert.notEqual(alarmKey('Atlas Monitor', 'abc'), alarmKey('Atlas Monitor', 'abd'))
})

test('a noisy tool does not flood the incident with notes', () => {
    const notes = Array.from({ length: 60 }, (_, i) => i + 1).filter(isWorthANote)
    assert.deepEqual(notes, [1, 2, 3, 10, 20, 30, 40, 50, 60])
})
