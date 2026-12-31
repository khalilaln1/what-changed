import { ApplicationMenu, Record } from '@servicenow/sdk/core'
import { investigator } from './roles.now'

const menu = ApplicationMenu({
    $id: Now.ID['menu'],
    title: 'What Changed?',
    hint: 'Find the change behind an incident',
    roles: [investigator],
    active: true,
})

Record({
    $id: Now.ID['menu-open-incidents'],
    table: 'sys_app_module',
    data: {
        title: 'Open incidents with a broken system',
        application: menu,
        link_type: 'LIST',
        name: 'incident',
        filter: 'active=true^cmdb_ciISNOTEMPTY^ORDERBYDESCopened_at',
        roles: ['x_2057823_whatchg.investigator'],
        active: true,
        order: 100,
    },
})

Record({
    $id: Now.ID['menu-suspects'],
    table: 'sys_app_module',
    data: {
        title: 'All suspects',
        application: menu,
        link_type: 'LIST',
        name: 'x_2057823_whatchg_suspect',
        filter: 'ORDERBYDESCscore',
        roles: ['x_2057823_whatchg.investigator'],
        active: true,
        order: 200,
    },
})

Record({
    $id: Now.ID['menu-causes'],
    table: 'sys_app_module',
    data: {
        title: 'Changes that caused an incident',
        application: menu,
        link_type: 'LIST',
        name: 'x_2057823_whatchg_suspect',
        filter: 'decision=cause^ORDERBYDESCdecided_at',
        roles: ['x_2057823_whatchg.investigator'],
        active: true,
        order: 300,
    },
})

Record({
    $id: Now.ID['menu-alarms'],
    table: 'sys_app_module',
    data: {
        title: 'Alarms received',
        application: menu,
        link_type: 'LIST',
        name: 'x_2057823_whatchg_alarm',
        filter: 'ORDERBYDESClast_seen',
        roles: ['x_2057823_whatchg.investigator'],
        active: true,
        order: 50,
    },
})
