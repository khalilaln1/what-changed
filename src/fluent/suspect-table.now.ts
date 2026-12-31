import {
    Acl,
    ChoiceColumn,
    DateTimeColumn,
    Form,
    IntegerColumn,
    List,
    ReferenceColumn,
    StringColumn,
    Table,
    default_view,
} from '@servicenow/sdk/core'
import { appAdmin, decider, investigator } from './roles.now'

// One row = one change that may explain one incident.
export const x_2057823_whatchg_suspect = Table({
    name: 'x_2057823_whatchg_suspect',
    label: 'Suspect change',
    display: 'reason',
    allowWebServiceAccess: true,
    schema: {
        incident: ReferenceColumn({
            label: 'Incident',
            referenceTable: 'incident',
            mandatory: true,
            readOnly: true,
            cascadeRule: 'cascade',
        }),
        change: ReferenceColumn({
            label: 'Change',
            referenceTable: 'change_request',
            mandatory: true,
            readOnly: true,
            cascadeRule: 'cascade',
        }),
        changed_ci: ReferenceColumn({
            label: 'System that was changed',
            referenceTable: 'cmdb_ci',
            readOnly: true,
            cascadeRule: 'clear',
        }),
        score: IntegerColumn({ label: 'Score', readOnly: true }),
        level: ChoiceColumn({
            label: 'Suspicion',
            readOnly: true,
            dropdown: 'dropdown_without_none',
            choices: {
                high: { label: 'High', sequence: 0 },
                medium: { label: 'Medium', sequence: 1 },
                low: { label: 'Low', sequence: 2 },
            },
        }),
        // Long texts are StringColumn, because the form shows no label on a MultiLineTextColumn.
        // Short texts, because lists cut everything after 40 characters. The form shows the full reason.
        place: StringColumn({ label: 'Link to the broken system', maxLength: 250, readOnly: true }),
        timing: StringColumn({ label: 'When', maxLength: 250, readOnly: true }),
        reason: StringColumn({ label: 'Why it is a suspect', maxLength: 1000, readOnly: true }),
        path: StringColumn({ label: 'Path from the broken system', maxLength: 1000, readOnly: true }),
        distance: IntegerColumn({ label: 'Steps away', readOnly: true }),
        decision: ChoiceColumn({
            label: 'Decision',
            readOnly: true,
            default: 'open',
            dropdown: 'dropdown_without_none',
            choices: {
                open: { label: 'Not decided', sequence: 0 },
                cause: { label: 'This is the cause', sequence: 1 },
                dismissed: { label: 'Not this one', sequence: 2 },
            },
        }),
        decision_note: StringColumn({ label: 'Decision note', maxLength: 1000 }),
        decided_by: ReferenceColumn({ label: 'Decided by', referenceTable: 'sys_user', readOnly: true }),
        decided_at: DateTimeColumn({ label: 'Decided at', readOnly: true }),
        // Filled by the flow "What Changed: open the problem", which takes its title from problem_title.
        problem: ReferenceColumn({ label: 'Problem', referenceTable: 'problem', readOnly: true, cascadeRule: 'clear' }),
        problem_title: StringColumn({ label: 'Problem title', maxLength: 160, readOnly: true }),
    },
    index: [{ name: 'incident_change', unique: true, element: ['incident', 'change'] }],
})

List({
    table: 'x_2057823_whatchg_suspect',
    view: default_view,
    columns: ['score', 'level', 'decision', 'change', 'change.short_description', 'changed_ci', 'place', 'timing'],
})

Form({
    table: 'x_2057823_whatchg_suspect',
    view: default_view,
    sections: [
        {
            caption: 'Suspect change',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'incident', type: 'table_field' },
                        { field: 'change', type: 'table_field' },
                        { field: 'changed_ci', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'score', type: 'table_field' },
                        { field: 'level', type: 'table_field' },
                        { field: 'distance', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [
                        { field: 'reason', type: 'table_field' },
                        { field: 'path', type: 'table_field' },
                    ],
                },
            ],
        },
        {
            caption: 'Decision',
            content: [
                {
                    layout: 'two-column',
                    leftElements: [
                        { field: 'decision', type: 'table_field' },
                        { field: 'problem', type: 'table_field' },
                    ],
                    rightElements: [
                        { field: 'decided_by', type: 'table_field' },
                        { field: 'decided_at', type: 'table_field' },
                    ],
                },
                {
                    layout: 'one-column',
                    elements: [{ field: 'decision_note', type: 'table_field' }],
                },
            ],
        },
    ],
})

// People read suspects and write one field, the decision note. The scripts write everything else,
// so nobody can edit a score by hand, not even an admin.
Acl({
    $id: Now.ID['suspect-read'],
    type: 'record',
    table: 'x_2057823_whatchg_suspect',
    operation: 'read',
    roles: [investigator],
    description: 'Investigators can read the suspects',
})

Acl({
    $id: Now.ID['suspect-delete'],
    type: 'record',
    table: 'x_2057823_whatchg_suspect',
    operation: 'delete',
    roles: [appAdmin],
    description: 'Only the application admin can delete suspects by hand',
})

Acl({
    $id: Now.ID['suspect-create'],
    type: 'record',
    table: 'x_2057823_whatchg_suspect',
    operation: 'create',
    roles: ['nobody'],
    adminOverrides: false,
    description: 'Only the search creates suspects',
})

Acl({
    $id: Now.ID['suspect-write'],
    type: 'record',
    table: 'x_2057823_whatchg_suspect',
    operation: 'write',
    roles: [decider],
    description: 'Deciders can open a suspect for writing. The field rules below limit what they can change',
})

Acl({
    $id: Now.ID['suspect-write-fields'],
    type: 'record',
    table: 'x_2057823_whatchg_suspect',
    field: '*',
    operation: 'write',
    roles: ['nobody'],
    adminOverrides: false,
    description: 'Nobody edits the fields of a suspect by hand',
})

Acl({
    $id: Now.ID['suspect-write-note'],
    type: 'record',
    table: 'x_2057823_whatchg_suspect',
    field: 'decision_note',
    operation: 'write',
    roles: [decider],
    condition: 'decisionISEMPTY^ORdecision=open',
    adminOverrides: false,
    description: 'Deciders can write the note until the decision is made',
})
