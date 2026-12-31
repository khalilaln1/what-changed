// What an alarm must contain and what to do with it. No database here, so it can be tested on its own.

// Impact and urgency of the incident, from 1 (high) to 3 (low).
export const SEVERITIES = { critical: 1, major: 2, minor: 3 }

const LIMITS = { source: 100, system: 255, message: 1000 }

function readText(body, name) {
    const value = body[name]
    return value === undefined || value === null ? '' : String(value).trim()
}

/** Checks the message sent by the tool. Returns { alarm, errors }, with every error at once. */
export function readAlarm(body) {
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
        return { alarm: null, errors: ['Send one JSON object.'] }
    }

    const alarm = {
        source: readText(body, 'source'),
        system: readText(body, 'system'),
        status: readText(body, 'status').toLowerCase(),
        severity: readText(body, 'severity').toLowerCase(),
        message: readText(body, 'message'),
    }
    const errors = []
    if (!alarm.source) errors.push('source is missing: the name of the tool that sends the alarm.')
    if (!alarm.system) errors.push('system is missing: the name of the system, as written in the CMDB.')
    if (alarm.status !== 'down' && alarm.status !== 'up') errors.push('status must be down or up.')
    if (alarm.status === 'down' && !Object.prototype.hasOwnProperty.call(SEVERITIES, alarm.severity)) {
        errors.push('severity must be critical, major or minor.')
    }
    Object.keys(LIMITS).forEach((name) => {
        if (alarm[name].length > LIMITS[name]) errors.push(name + ' is longer than ' + LIMITS[name] + ' characters.')
    })
    return { alarm: errors.length ? null : alarm, errors }
}

/** The same tool talking about the same system is the same alarm. */
export function alarmKey(source, systemId) {
    return source.toLowerCase() + '|' + systemId
}

/**
 * open: nothing is known yet, so open an incident.
 * repeat: the same alarm rings again.
 * again: it rings after its incident was resolved, so this is a new incident.
 * clear: the system works again.
 * nothing: it says "works again", but no alarm was ringing.
 */
export function whatToDo(status, { ringing, incidentDone }) {
    if (status === 'up') return ringing ? 'clear' : 'nothing'
    if (!ringing) return 'open'
    return incidentDone ? 'again' : 'repeat'
}

/** A tool may repeat an alarm every minute. After the third time, only every tenth one is written down. */
export function isWorthANote(times) {
    return times <= 3 || times % 10 === 0
}
