import { UiAction } from '@servicenow/sdk/core'
import { dismiss, markAsCause, undoDecision } from '../server/decision-actions'
import { decider } from './roles.now'

const NOT_DECIDED = "current.decision.nil() || current.decision == 'open'"

UiAction({
    $id: Now.ID['decision-cause'],
    table: 'x_2057823_whatchg_suspect',
    name: 'This is the cause',
    actionName: 'x_2057823_whatchg_cause',
    hint: 'Link this change to the incident and open a problem',
    active: true,
    showInsert: false,
    showUpdate: true,
    condition: NOT_DECIDED,
    form: { showButton: true, style: 'primary' },
    roles: [decider],
    order: 50,
    script: markAsCause,
})

UiAction({
    $id: Now.ID['decision-dismiss'],
    table: 'x_2057823_whatchg_suspect',
    name: 'Not this one',
    actionName: 'x_2057823_whatchg_dismiss',
    hint: 'Set this change aside. Write why in the Decision note first',
    active: true,
    showInsert: false,
    showUpdate: true,
    condition: NOT_DECIDED,
    form: { showButton: true },
    roles: [decider],
    order: 60,
    script: dismiss,
})

UiAction({
    $id: Now.ID['decision-undo'],
    table: 'x_2057823_whatchg_suspect',
    name: 'Undo decision',
    actionName: 'x_2057823_whatchg_undo',
    hint: 'Go back to a suspect without a decision',
    active: true,
    showInsert: false,
    showUpdate: true,
    condition: "current.decision == 'cause' || current.decision == 'dismissed'",
    form: { showButton: true },
    roles: [decider],
    order: 70,
    script: undoDecision,
})
