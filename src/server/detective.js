import { gs, GlideDateTime, GlideRecord } from '@servicenow/glide'
import { findConnected, rankSuspects, toMillis } from './scoring.js'
import { isDecided } from './decision-rules.js'

const SUSPECT_TABLE = 'x_2057823_whatchg_suspect'
const MAX_CHANGES = 500

// Implement, Review, Closed. Before that nothing was touched yet, and a canceled change never happened.
const STATES_THAT_TOUCHED_SOMETHING = '-1,0,3'

function numberProperty(name, fallback) {
    const value = parseInt(gs.getProperty('x_2057823_whatchg.' + name, ''), 10)
    return value > 0 ? value : fallback
}

// In a CI relationship the parent depends on the child, so "down" goes from parent to child.
function getLinks(ids, direction) {
    const from = direction === 'down' ? 'parent' : 'child'
    const to = direction === 'down' ? 'child' : 'parent'
    const links = []
    const relation = new GlideRecord('cmdb_rel_ci')
    relation.addQuery(from, 'IN', ids.join(','))
    relation.query()
    while (relation.next()) {
        links.push({
            from: relation.getValue(from),
            to: relation.getValue(to),
            name: relation.getDisplayValue(to),
        })
    }
    return links
}

function findChanges(systemIds, openedAt, days) {
    const touched = {}
    const remember = (changeId, systemId) => {
        touched[changeId] = touched[changeId] || []
        if (touched[changeId].indexOf(systemId) < 0) touched[changeId].push(systemId)
    }

    // The systems listed in the Affected CIs of a change.
    const affected = new GlideRecord('task_ci')
    affected.addQuery('ci_item', 'IN', systemIds.join(','))
    affected.addQuery('task.sys_class_name', 'change_request')
    affected.query()
    while (affected.next()) remember(affected.getValue('task'), affected.getValue('ci_item'))

    // A change that worked inside the window was also updated since the window began.
    // The creation date is not used: emergency changes are often written down after the work.
    const windowStart = new GlideDateTime(openedAt)
    windowStart.addDaysUTC(-days)

    const changes = []
    const change = new GlideRecord('change_request')
    const place = change.addQuery('cmdb_ci', 'IN', systemIds.join(','))
    const affectedIds = Object.keys(touched)
    if (affectedIds.length > 0) place.addOrCondition('sys_id', 'IN', affectedIds.join(','))
    change.addQuery('state', 'IN', STATES_THAT_TOUCHED_SOMETHING)
    change.addQuery('sys_updated_on', '>=', windowStart.getValue())
    change.orderByDesc('sys_updated_on')
    change.setLimit(MAX_CHANGES)
    change.query()
    while (change.next()) {
        const id = change.getUniqueValue()
        const mainSystem = change.getValue('cmdb_ci')
        if (mainSystem && systemIds.indexOf(mainSystem) >= 0) remember(id, mainSystem)
        changes.push({
            id,
            systemIds: touched[id] || [],
            type: change.getValue('type'),
            workStart: change.getValue('work_start'),
            workEnd: change.getValue('work_end'),
            plannedStart: change.getValue('start_date'),
            plannedEnd: change.getValue('end_date'),
        })
    }
    return changes
}

// Updates the suspects already saved, adds the new ones and removes those that no longer match.
// A suspect with a decision is kept exactly as it was when the person decided.
function saveSuspects(incidentId, suspects) {
    const waiting = {}
    suspects.forEach((suspect) => {
        waiting[suspect.changeId] = suspect
    })
    const fill = (row, suspect) => {
        row.setValue('changed_ci', suspect.systemId)
        row.setValue('score', suspect.score)
        row.setValue('level', suspect.level)
        row.setValue('place', suspect.place)
        row.setValue('timing', suspect.time)
        row.setValue('reason', suspect.reason)
        row.setValue('path', suspect.path)
        row.setValue('distance', suspect.distance)
    }

    const saved = new GlideRecord(SUSPECT_TABLE)
    saved.addQuery('incident', incidentId)
    saved.query()
    while (saved.next()) {
        const changeId = saved.getValue('change')
        if (isDecided(saved.getValue('decision'))) {
            delete waiting[changeId]
        } else if (waiting[changeId]) {
            fill(saved, waiting[changeId])
            saved.update()
            delete waiting[changeId]
        } else {
            saved.deleteRecord()
        }
    }

    Object.keys(waiting).forEach((changeId) => {
        const row = new GlideRecord(SUSPECT_TABLE)
        row.initialize()
        row.setValue('incident', incidentId)
        row.setValue('change', changeId)
        fill(row, waiting[changeId])
        row.insert()
    })
}

/**
 * Looks for the changes that may explain an incident and saves them as suspects.
 * Returns null when the incident names no broken system.
 */
export function investigate(incident) {
    const field = incident.getValue('cmdb_ci') ? 'cmdb_ci' : 'business_service'
    const brokenId = incident.getValue(field)
    if (!brokenId) return null

    const days = numberProperty('window_days', 7)
    const broken = { id: brokenId, name: incident.getDisplayValue(field) }
    const around = findConnected(broken, getLinks, numberProperty('max_depth', 3), numberProperty('max_systems', 200))
    const openedAt = incident.getValue('opened_at')
    const changes = findChanges(Object.keys(around.systems), openedAt, days)
    const suspects = rankSuspects(changes, around.systems, broken.name, toMillis(openedAt), days)
    saveSuspects(incident.getUniqueValue(), suspects)

    return {
        suspects,
        brokenName: broken.name,
        systemsChecked: around.count,
        days,
        incomplete: around.truncated || changes.length === MAX_CHANGES,
    }
}
