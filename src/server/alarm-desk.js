import { gs, GlideDateTime, GlideRecord } from '@servicenow/glide'
import { alarmKey, isWorthANote, readAlarm, SEVERITIES, whatToDo } from './alarm-rules.js'
import { investigate } from './detective.js'

const ALARM_TABLE = 'x_2057823_whatchg_alarm'
const RETIRED = '7'
// Resolved, Closed, Canceled
const DONE_STATES = ['6', '7', '8']

function answer(httpStatus, body) {
    return { httpStatus, body }
}

function now() {
    return new GlideDateTime().getValue()
}

function findSystems(name) {
    const found = []
    const system = new GlideRecord('cmdb_ci')
    system.addQuery('name', name)
    system.addQuery('install_status', '!=', RETIRED)
    system.setLimit(2)
    system.query()
    while (system.next()) found.push({ id: system.getUniqueValue(), name: system.getValue('name') })
    return found
}

function findRinging(key) {
    const row = new GlideRecord(ALARM_TABLE)
    return row.get('open_key', key) ? row : null
}

function getIncident(id) {
    const incident = new GlideRecord('incident')
    return id && incident.get(id) ? incident : null
}

function addNote(incident, note) {
    if (!incident) return
    incident.work_notes = note
    incident.update()
}

// Frees the key, so the next alarm on this system starts a new row.
function stopRinging(row, state) {
    row.setValue('state', state)
    row.setValue('open_key', 'done|' + row.getUniqueValue())
    row.update()
}

function openIncident(alarm, system) {
    const incident = new GlideRecord('incident')
    incident.initialize()
    incident.setValue('caller_id', gs.getUserID())
    incident.setValue('short_description', system.name + ' is down')
    incident.setValue('description', 'Alarm from ' + alarm.source + '. ' + (alarm.message || 'No message.'))
    incident.setValue('cmdb_ci', system.id)
    incident.setValue('impact', SEVERITIES[alarm.severity])
    incident.setValue('urgency', SEVERITIES[alarm.severity])
    return getIncident(incident.insert())
}

function open(alarm, system, key) {
    const row = new GlideRecord(ALARM_TABLE)
    row.initialize()
    row.setValue('open_key', key)
    row.setValue('source', alarm.source)
    row.setValue('system', system.id)
    row.setValue('severity', alarm.severity)
    row.setValue('message', alarm.message)
    row.setValue('state', 'ringing')
    row.setValue('times', 1)
    row.setValue('first_seen', now())
    row.setValue('last_seen', now())
    // open_key is unique. When two identical alarms arrive together, only one insert succeeds.
    if (!row.insert()) {
        const other = findRinging(key)
        return other ? repeat(other) : answer(500, { outcome: 'error', message: 'The alarm could not be saved.' })
    }

    const incident = openIncident(alarm, system)
    if (!incident) {
        row.deleteRecord()
        return answer(500, { outcome: 'error', message: 'The incident could not be opened. Send the alarm again.' })
    }
    // Read again: the same alarm may have rung while the incident was opening, and its count must stay.
    const saved = new GlideRecord(ALARM_TABLE)
    if (saved.get(row.getUniqueValue())) {
        saved.setValue('incident', incident.getUniqueValue())
        saved.update()
    }

    const result = investigate(incident)
    return answer(201, {
        outcome: 'incident_opened',
        incident: incident.getValue('number'),
        suspects: result ? result.suspects.length : 0,
    })
}

function repeat(row) {
    const times = parseInt(row.getValue('times'), 10) + 1
    row.setValue('times', times)
    row.setValue('last_seen', now())
    row.update()

    const incident = getIncident(row.getValue('incident'))
    if (isWorthANote(times)) addNote(incident, 'The alarm from ' + row.getValue('source') + ' rang again. Times: ' + times + '.')
    return answer(200, {
        outcome: 'already_known',
        incident: incident ? incident.getValue('number') : '',
        times,
    })
}

function clear(row) {
    stopRinging(row, 'cleared')
    const incident = getIncident(row.getValue('incident'))
    addNote(incident, row.getValue('source') + ' says the system works again. Check it, then resolve the incident.')
    return answer(200, { outcome: 'recovered', incident: incident ? incident.getValue('number') : '' })
}

/** Handles one alarm and returns what to answer: { httpStatus, body }. */
export function receiveAlarm(body) {
    const { alarm, errors } = readAlarm(body)
    if (!alarm) return answer(400, { outcome: 'refused', errors })

    const systems = findSystems(alarm.system)
    if (systems.length !== 1) {
        const problem = systems.length === 0 ? 'No system has this name' : 'More than one system has this name'
        return answer(422, { outcome: 'refused', errors: [problem + ' in the CMDB: ' + alarm.system] })
    }

    const system = systems[0]
    const key = alarmKey(alarm.source, system.id)
    const row = findRinging(key)
    const incident = row && getIncident(row.getValue('incident'))
    const step = whatToDo(alarm.status, {
        ringing: row !== null,
        incidentDone: !!incident && DONE_STATES.indexOf(incident.getValue('state')) >= 0,
    })

    if (step === 'repeat') return repeat(row)
    if (step === 'clear') return clear(row)
    if (step === 'nothing') return answer(200, { outcome: 'nothing_to_do' })
    if (step === 'again') stopRinging(row, 'cleared')
    return open(alarm, system, key)
}
