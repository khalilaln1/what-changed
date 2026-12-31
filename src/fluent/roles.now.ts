import { Role } from '@servicenow/sdk/core'

// Contains itil because an investigator must already be allowed to read incidents and changes.
export const investigator = Role({
    name: 'x_2057823_whatchg.investigator',
    description: 'Can ask "What changed?" on an incident and read the suspects',
    containsRoles: ['itil'],
})

export const decider = Role({
    name: 'x_2057823_whatchg.decider',
    description: 'Can also say which change is the cause, set a suspect aside, or undo a decision',
    containsRoles: [investigator],
})

export const appAdmin = Role({
    name: 'x_2057823_whatchg.admin',
    description: 'Can change how far and how long the search goes, and delete suspects',
    containsRoles: [decider],
})

// For the account of a monitoring tool. It contains nothing else, so a stolen account can only send alarms.
export const alarmSender = Role({
    name: 'x_2057823_whatchg.alarm_sender',
    description: 'Can send alarms to the app, and nothing else',
})
