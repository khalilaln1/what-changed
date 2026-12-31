import { Record } from '@servicenow/sdk/core'

/*
 * Atlas Travel, a small invented company, so the app can be shown without touching real data.
 *
 *   Mobile App > Booking Website > Booking App > Booking Database > Database Server
 *
 * The incident: customers cannot book, 29 December 2026 at 09:40 UTC.
 * Four changes are suspects. The other four are traps that the search must leave out.
 */

const website = Record({
    $id: Now.ID['demo-website'],
    $meta: { installMethod: 'demo' },
    table: 'cmdb_ci_service',
    data: {
        name: 'Atlas Booking Website',
        sys_class_name: 'cmdb_ci_service',
        short_description: 'Demo: where customers book their trips',
        operational_status: 1,
        install_status: 1,
    },
})

const mobile = Record({
    $id: Now.ID['demo-mobile'],
    $meta: { installMethod: 'demo' },
    table: 'cmdb_ci_appl',
    data: { name: 'Atlas Mobile App', sys_class_name: 'cmdb_ci_appl', operational_status: 1, install_status: 1 },
})

const app = Record({
    $id: Now.ID['demo-app'],
    $meta: { installMethod: 'demo' },
    table: 'cmdb_ci_appl',
    data: { name: 'Atlas Booking App', sys_class_name: 'cmdb_ci_appl', operational_status: 1, install_status: 1 },
})

const database = Record({
    $id: Now.ID['demo-database'],
    $meta: { installMethod: 'demo' },
    table: 'cmdb_ci_db_instance',
    data: {
        name: 'Atlas Booking Database',
        sys_class_name: 'cmdb_ci_db_instance',
        operational_status: 1,
        install_status: 1,
    },
})

const server = Record({
    $id: Now.ID['demo-server'],
    $meta: { installMethod: 'demo' },
    table: 'cmdb_ci_linux_server',
    data: {
        name: 'Atlas Database Server',
        sys_class_name: 'cmdb_ci_linux_server',
        operational_status: 1,
        install_status: 1,
    },
})

const payroll = Record({
    $id: Now.ID['demo-payroll'],
    $meta: { installMethod: 'demo' },
    table: 'cmdb_ci_appl',
    data: { name: 'Atlas Payroll', sys_class_name: 'cmdb_ci_appl', operational_status: 1, install_status: 1 },
})

// Relationship types that come with ServiceNow: "Depends on::Used by" and "Runs on::Runs".
const dependsOn = '1a9cb166f1571100a92eb60da2bce5c5'
const runsOn = '60bc4e22c0a8010e01f074cbe6bd73c3'

Record({
    $id: Now.ID['demo-rel-mobile-website'],
    $meta: { installMethod: 'demo' },
    table: 'cmdb_rel_ci',
    data: { parent: `${mobile.$id}`, child: `${website.$id}`, type: dependsOn },
})

Record({
    $id: Now.ID['demo-rel-website-app'],
    $meta: { installMethod: 'demo' },
    table: 'cmdb_rel_ci',
    data: { parent: `${website.$id}`, child: `${app.$id}`, type: dependsOn },
})

Record({
    $id: Now.ID['demo-rel-app-database'],
    $meta: { installMethod: 'demo' },
    table: 'cmdb_rel_ci',
    data: { parent: `${app.$id}`, child: `${database.$id}`, type: dependsOn },
})

Record({
    $id: Now.ID['demo-rel-database-server'],
    $meta: { installMethod: 'demo' },
    table: 'cmdb_rel_ci',
    data: { parent: `${database.$id}`, child: `${server.$id}`, type: runsOn },
})

Record({
    $id: Now.ID['demo-incident'],
    $meta: { installMethod: 'demo' },
    table: 'incident',
    data: {
        number: 'INC0099001',
        sys_class_name: 'incident',
        active: true,
        state: 1,
        incident_state: 1,
        impact: 1,
        urgency: 1,
        priority: 1,
        category: 'software',
        short_description: 'Customers cannot book a trip on the website',
        description: 'Demo: the booking page shows an error.',
        // The System Administrator that exists on every instance. A caller is mandatory on the form.
        caller_id: '6816f79cc0a8016401c5a33be04be441',
        cmdb_ci: `${website.$id}`,
        opened_at: '2026-12-29 09:40:00',
    },
})

// The four suspects

const patch = Record({
    $id: Now.ID['demo-chg-database'],
    $meta: { installMethod: 'demo' },
    table: 'change_request',
    data: {
        number: 'CHG0099001',
        sys_class_name: 'change_request',
        type: 'emergency',
        state: 3,
        active: false,
        short_description: 'Urgent security patch on the booking database',
        cmdb_ci: `${server.$id}`,
        work_start: '2026-12-29 08:30:00',
        work_end: '2026-12-29 09:10:00',
    },
})

Record({
    $id: Now.ID['demo-chg-website'],
    $meta: { installMethod: 'demo' },
    table: 'change_request',
    data: {
        number: 'CHG0099002',
        sys_class_name: 'change_request',
        type: 'normal',
        state: 3,
        active: false,
        short_description: 'New colours on the booking page',
        cmdb_ci: `${website.$id}`,
        work_start: '2026-12-24 10:00:00',
        work_end: '2026-12-24 11:00:00',
    },
})

Record({
    $id: Now.ID['demo-chg-app'],
    $meta: { installMethod: 'demo' },
    table: 'change_request',
    data: {
        number: 'CHG0099003',
        sys_class_name: 'change_request',
        type: 'standard',
        state: 3,
        active: false,
        short_description: 'Monthly restart of the booking app',
        cmdb_ci: `${app.$id}`,
        work_start: '2026-12-27 21:00:00',
        work_end: '2026-12-27 21:30:00',
    },
})

Record({
    $id: Now.ID['demo-chg-mobile'],
    $meta: { installMethod: 'demo' },
    table: 'change_request',
    data: {
        number: 'CHG0099004',
        sys_class_name: 'change_request',
        type: 'normal',
        state: 0,
        active: true,
        short_description: 'New version of the mobile app',
        cmdb_ci: `${mobile.$id}`,
        work_start: '2026-12-29 06:00:00',
        work_end: '2026-12-29 07:30:00',
    },
})

// The patch was filed on the server, and the database is in its Affected CIs. The search must see both.

Record({
    $id: Now.ID['demo-affected-database'],
    $meta: { installMethod: 'demo' },
    table: 'task_ci',
    data: { task: `${patch.$id}`, ci_item: `${database.$id}` },
})

// The four traps

Record({
    $id: Now.ID['demo-chg-after'],
    $meta: { installMethod: 'demo' },
    table: 'change_request',
    data: {
        number: 'CHG0099005',
        sys_class_name: 'change_request',
        type: 'emergency',
        state: 3,
        active: false,
        short_description: 'Trap: started after the incident',
        cmdb_ci: `${website.$id}`,
        work_start: '2026-12-29 10:15:00',
        work_end: '2026-12-29 10:45:00',
    },
})

Record({
    $id: Now.ID['demo-chg-canceled'],
    $meta: { installMethod: 'demo' },
    table: 'change_request',
    data: {
        number: 'CHG0099006',
        sys_class_name: 'change_request',
        type: 'normal',
        state: 4,
        active: false,
        short_description: 'Trap: canceled, nothing was touched',
        cmdb_ci: `${app.$id}`,
        start_date: '2026-12-29 08:00:00',
        end_date: '2026-12-29 09:00:00',
    },
})

Record({
    $id: Now.ID['demo-chg-old'],
    $meta: { installMethod: 'demo' },
    table: 'change_request',
    data: {
        number: 'CHG0099007',
        sys_class_name: 'change_request',
        type: 'normal',
        state: 3,
        active: false,
        short_description: 'Trap: too old, one month before',
        cmdb_ci: `${database.$id}`,
        work_start: '2026-11-28 08:00:00',
        work_end: '2026-11-28 09:00:00',
    },
})

Record({
    $id: Now.ID['demo-chg-payroll'],
    $meta: { installMethod: 'demo' },
    table: 'change_request',
    data: {
        number: 'CHG0099008',
        sys_class_name: 'change_request',
        type: 'emergency',
        state: 3,
        active: false,
        short_description: 'Trap: recent, but on a system that is not connected',
        cmdb_ci: `${payroll.$id}`,
        work_start: '2026-12-29 08:50:00',
        work_end: '2026-12-29 09:20:00',
    },
})
