// The rules of a decision. No database here, so they can be tested on their own.

export const OPEN = 'open'
export const CAUSE = 'cause'
export const DISMISSED = 'dismissed'

const TITLE_LENGTH = 160

export function isDecided(decision) {
    return decision === CAUSE || decision === DISMISSED
}

/**
 * Says why a decision is refused, or returns an empty text when it is allowed.
 * otherCause is the number of the change already chosen as the cause of the same incident, if any.
 */
export function whyRefused(wanted, { decision, note, otherCause }) {
    if (wanted === OPEN) {
        return isDecided(decision) ? '' : 'There is no decision to undo on this suspect.'
    }
    if (isDecided(decision)) {
        return 'This suspect already has a decision. Undo it first.'
    }
    if (wanted === CAUSE && otherCause) {
        return otherCause + ' is already the cause of this incident. Undo that decision first.'
    }
    if (wanted === DISMISSED && !String(note || '').trim()) {
        return 'Write in the Decision note why it is not this one, so the next person does not search again.'
    }
    return ''
}

export function problemTitle(changeNumber, incidentNumber, changeText) {
    const title = 'Why ' + changeNumber + ' caused ' + incidentNumber + (changeText ? ': ' + changeText : '')
    return title.length <= TITLE_LENGTH ? title : title.slice(0, TITLE_LENGTH - 3) + '...'
}
