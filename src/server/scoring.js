// The rules of the detective. Nothing here touches the database, so every rule can be tested alone.

const HOUR = 60 * 60 * 1000
const DAY = 24 * HOUR

const CHANGE_TYPE = {
    emergency: { points: 15, text: 'It was an emergency change, so it had less time for checks.' },
    normal: { points: 8, text: 'It was a normal change.' },
    standard: { points: 3, text: 'It was a standard change, a routine and low risk type.' },
}

// ServiceNow stores dates as "2026-12-29 09:10:00" in UTC. Returns null when empty or not a date.
export function toMillis(value) {
    const parts = /^(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})$/.exec(value || '')
    if (!parts) return null
    return Date.UTC(+parts[1], +parts[2] - 1, +parts[3], +parts[4], +parts[5], +parts[6])
}

function plural(count, word) {
    return count + ' ' + word + (count === 1 ? '' : 's')
}

export function describeGap(millis) {
    if (millis < HOUR) return plural(Math.max(1, Math.floor(millis / 60000)), 'minute')
    if (millis < 2 * DAY) return plural(Math.round(millis / HOUR), 'hour')
    return plural(Math.round(millis / DAY), 'day')
}

/**
 * Finds the systems around the broken one.
 * Down: what the broken system depends on, level by level, up to maxDepth. A fault there climbs up to us.
 * Up: only the systems that use it directly. They rarely break it, so they weigh less.
 *
 * getLinks(ids, direction) returns [{ from, to, name }], where "from" is one of the ids.
 */
export function findConnected(start, getLinks, maxDepth, maxSystems) {
    const found = {}
    found[start.id] = { id: start.id, name: start.name, direction: 'self', distance: 0, path: start.name }
    let count = 1
    let truncated = false

    function visit(ids, direction, distance) {
        const next = []
        getLinks(ids, direction).forEach((link) => {
            if (!link.to || found[link.to]) return
            if (count >= maxSystems) {
                truncated = true
                return
            }
            found[link.to] = {
                id: link.to,
                name: link.name,
                direction,
                distance,
                path: found[link.from].path + ' > ' + link.name,
            }
            count++
            next.push(link.to)
        })
        return next
    }

    let level = [start.id]
    for (let distance = 1; distance <= maxDepth && level.length > 0; distance++) {
        level = visit(level, 'down', distance)
    }
    visit([start.id], 'up', 1)

    return { systems: found, count, truncated }
}

// The real work dates win. The planned dates are used only when nobody filled the real ones.
export function changeWindow(change) {
    const start = toMillis(change.workStart)
    const end = toMillis(change.workEnd)
    if (start !== null || end !== null) {
        return { start: start !== null ? start : end, end, planned: false }
    }
    const plannedStart = toMillis(change.plannedStart)
    const plannedEnd = toMillis(change.plannedEnd)
    if (plannedStart === null && plannedEnd === null) return null
    return { start: plannedStart !== null ? plannedStart : plannedEnd, end: plannedEnd, planned: true }
}

function scorePlace(system, brokenName) {
    if (system.direction === 'self') {
        return { points: 50, short: 'It is the broken system', text: 'It touched ' + system.name + ', the system that is broken.' }
    }
    if (system.direction === 'up') {
        return {
            points: 10,
            short: 'It uses the broken system',
            text: 'It touched ' + system.name + ', which uses ' + brokenName + '. This is rarely the cause.',
        }
    }
    const points = system.distance === 1 ? 40 : system.distance === 2 ? 30 : 20
    return {
        points,
        short: 'Needed by it, ' + plural(system.distance, 'step') + ' away',
        text:
            'It touched ' + system.name + ', and ' + brokenName + ' depends on it (' +
            plural(system.distance, 'step') + ' away).',
    }
}

function scoreTime(window, incidentTime) {
    const note = window.planned ? ' This uses the planned dates, the real ones are empty.' : ''
    if (window.end === null || window.end > incidentTime) {
        return { points: 35, text: 'The work was still open when the incident started.' + note }
    }
    const gap = incidentTime - window.end
    const points = gap <= HOUR ? 35 : gap <= 4 * HOUR ? 30 : gap <= DAY ? 20 : gap <= 3 * DAY ? 10 : 5
    return { points, text: 'It ended ' + describeGap(gap) + ' before the incident.' + note }
}

export function levelOf(score) {
    return score >= 70 ? 'high' : score >= 40 ? 'medium' : 'low'
}

/**
 * Gives a change its score out of 100 (place 50, time 35, type 15) and the reason in plain words.
 * Returns null when the change cannot be a suspect.
 */
export function scoreChange(change, system, brokenName, incidentTime, windowDays) {
    const window = changeWindow(change)
    if (!window || window.start > incidentTime) return null
    // Without an end date, the start date decides if the change is too old.
    const lastSign = window.end !== null ? window.end : window.start
    if (incidentTime - lastSign > windowDays * DAY) return null

    const place = scorePlace(system, brokenName)
    const time = scoreTime(window, incidentTime)
    const type = CHANGE_TYPE[change.type] || { points: 5, text: '' }
    const score = place.points + time.points + type.points

    return {
        score,
        level: levelOf(score),
        place: place.short,
        time: time.text,
        reason: [place.text, time.text, type.text].filter(Boolean).join(' '),
    }
}

// A change can touch several connected systems. The one that gives the highest score speaks for it.
export function rankSuspects(changes, systems, brokenName, incidentTime, windowDays) {
    const suspects = []
    changes.forEach((change) => {
        let best = null
        change.systemIds.forEach((id) => {
            const system = systems[id]
            const result = system && scoreChange(change, system, brokenName, incidentTime, windowDays)
            if (result && (!best || result.score > best.score)) {
                best = Object.assign(
                    { changeId: change.id, systemId: id, distance: system.distance, path: system.path },
                    result
                )
            }
        })
        if (best) suspects.push(best)
    })
    return suspects.sort((a, b) => b.score - a.score)
}
