import {
    Acl,
    ChoiceColumn,
    DateTimeColumn,
    IntegerColumn,
    List,
    ReferenceColumn,
    StringColumn,
    Table,
    default_view,
} from '@servicenow/sdk/core'
import { appAdmin, investigator } from './roles.now'

// The notebook: one row = one outage announced by one tool, however many times it rings.
export const x_2057823_whatchg_alarm = Table({
    name: 'x_2057823_whatchg_alarm',
    label: 'Alarm',
    display: 'message',
    allowWebServiceAccess: true,
    schema: {
        source: StringColumn({ label: 'Sent by', maxLength: 100, readOnly: true }),
        system: ReferenceColumn({ label: 'System', referenceTable: 'cmdb_ci', readOnly: true, cascadeRule: 'clear' }),
        state: ChoiceColumn({
            label: 'State',
            readOnly: true,
            dropdown: 'dropdown_without_none',
            choices: {
                ringing: { label: 'Ringing', sequence: 0 },
                cleared: { label: 'Works again', sequence: 1 },
            },
        }),
        severity: ChoiceColumn({
            label: 'Severity',
            readOnly: true,
            dropdown: 'dropdown_without_none',
            choices: {
                critical: { label: 'Critical', sequence: 0 },
                major: { label: 'Major', sequence: 1 },
                minor: { label: 'Minor', sequence: 2 },
            },
        }),
        message: StringColumn({ label: 'Message', maxLength: 1000, readOnly: true }),
        times: IntegerColumn({ label: 'Times it rang', readOnly: true }),
        first_seen: DateTimeColumn({ label: 'First time', readOnly: true }),
        last_seen: DateTimeColumn({ label: 'Last time', readOnly: true }),
        incident: ReferenceColumn({ label: 'Incident', referenceTable: 'incident', readOnly: true, cascadeRule: 'clear' }),
        // Tool and system while the alarm rings. Unique, so the same outage cannot open two incidents.
        open_key: StringColumn({ label: 'Open key', maxLength: 140, readOnly: true }),
    },
    index: [{ name: 'open_key', unique: true, element: 'open_key' }],
})

List({
    table: 'x_2057823_whatchg_alarm',
    view: default_view,
    columns: ['last_seen', 'system', 'state', 'severity', 'times', 'incident', 'source', 'message'],
})

Acl({
    $id: Now.ID['alarm-read'],
    type: 'record',
    table: 'x_2057823_whatchg_alarm',
    operation: 'read',
    roles: [investigator],
    description: 'Investigators can read the alarms',
})

Acl({
    $id: Now.ID['alarm-create'],
    type: 'record',
    table: 'x_2057823_whatchg_alarm',
    operation: 'create',
    roles: ['nobody'],
    adminOverrides: false,
    description: 'Only the alarm API creates alarms',
})

Acl({
    $id: Now.ID['alarm-write'],
    type: 'record',
    table: 'x_2057823_whatchg_alarm',
    operation: 'write',
    roles: ['nobody'],
    adminOverrides: false,
    description: 'Only the alarm API changes alarms',
})

Acl({
    $id: Now.ID['alarm-delete'],
    type: 'record',
    table: 'x_2057823_whatchg_alarm',
    operation: 'delete',
    roles: [appAdmin],
    description: 'Only the application admin can delete alarms by hand',
})
