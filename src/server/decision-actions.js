import { gs, GlideDateTime, GlideRecord } from '@servicenow/glide'
import { CAUSE, DISMISSED, OPEN, problemTitle, whyRefused } from './decision-rules.js'

const SUSPECT_TABLE = 'x_2057823_whatchg_suspect'

function findOtherCause(suspect) {
    const other = new GlideRecord(SUSPECT_TABLE)
    other.addQuery('incident', suspect.getValue('incident'))
    other.addQuery('decision', CAUSE)
    other.addQuery('sys_id', '!=', suspect.getUniqueValue())
    other.setLimit(1)
    other.query()
    return other.next() ? other.getDisplayValue('change') : ''
}

function isRefused(wanted, suspect) {
    const refusal = whyRefused(wanted, {
        decision: suspect.getValue('decision'),
        note: suspect.getValue('decision_note'),
        otherCause: wanted === CAUSE ? findOtherCause(suspect) : '',
    })
    if (refusal) gs.addErrorMessage(refusal)
    return refusal !== ''
}

function sign(suspect, decision) {
    suspect.setValue('decision', decision)
    suspect.setValue('decided_by', gs.getUserID())
    suspect.setValue('decided_at', new GlideDateTime().getValue())
}

// Writes on the incident. The field "Caused by Change" only exists where its plugin is active.
function tellIncident(suspect, note, updateCause) {
    const incident = new GlideRecord('incident')
    if (!incident.get(suspect.getValue('incident'))) return
    if (incident.isValidField('caused_by')) updateCause(incident)
    // Not setValue: it does not save a work note.
    incident.work_notes = note
    incident.update()
}

export function markAsCause(current, action) {
    action.setRedirectURL(current)
    if (isRefused(CAUSE, current)) return

    const change = new GlideRecord('change_request')
    const changeText = change.get(current.getValue('change')) ? change.getValue('short_description') : ''
    const changeNumber = current.getDisplayValue('change')

    sign(current, CAUSE)
    current.setValue('problem_title', problemTitle(changeNumber, current.getDisplayValue('incident'), changeText))
    // This update starts the flow that opens the problem.
    current.update()

    tellIncident(
        current,
        'Cause chosen: ' + changeNumber + '. ' + current.getValue('reason'),
        (incident) => incident.setValue('caused_by', current.getValue('change'))
    )
    gs.addInfoMessage(changeNumber + ' is saved as the cause of ' + current.getDisplayValue('incident') +
        '. Its problem opens in a few seconds: refresh the page to see it.')
}

export function dismiss(current, action) {
    action.setRedirectURL(current)
    if (isRefused(DISMISSED, current)) return

    sign(current, DISMISSED)
    current.update()
    gs.addInfoMessage(current.getDisplayValue('change') + ' is set aside.')
}

export function undoDecision(current, action) {
    action.setRedirectURL(current)
    if (isRefused(OPEN, current)) return

    const wasCause = current.getValue('decision') === CAUSE
    const changeNumber = current.getDisplayValue('change')
    current.setValue('decision', OPEN)
    ;['decided_by', 'decided_at', 'decision_note', 'problem', 'problem_title'].forEach((field) => {
        current.setValue(field, '')
    })
    current.update()

    if (!wasCause) return
    tellIncident(current, changeNumber + ' is no longer the chosen cause.', (incident) => {
        if (incident.getValue('caused_by') === current.getValue('change')) incident.setValue('caused_by', '')
    })
    // The incident still needs an explanation, so its problem stays open for the next choice.
    gs.addInfoMessage('Decision undone. The problem stays open, and the next cause you choose will use it.')
}
