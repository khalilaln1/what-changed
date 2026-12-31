import { Acl, RestApi } from '@servicenow/sdk/core'
import { postAlarm } from '../server/alarm-api'
import { alarmSender } from './roles.now'

// The lock: only an account with the alarm_sender role can use the API.
const canSendAlarms = Acl({
    $id: Now.ID['alarm-api-acl'],
    name: 'x_2057823_whatchg_alarms',
    type: 'rest_endpoint',
    operation: 'execute',
    roles: [alarmSender],
    description: 'Monitoring tools that may send alarms',
})

// POST /api/x_2057823_whatchg/v1/alarms
RestApi({
    $id: Now.ID['alarm-api'],
    name: 'What Changed alarms',
    serviceId: 'alarms',
    shortDescription: 'Receives alarms from monitoring tools and opens one incident per real outage',
    consumes: 'application/json',
    produces: 'application/json',
    enforceAcl: [canSendAlarms],
    versions: [{ $id: Now.ID['alarm-api-v1'], version: 1, isDefault: true }],
    routes: [
        {
            $id: Now.ID['alarm-api-post'],
            name: 'Send an alarm',
            method: 'POST',
            path: '/',
            version: 1,
            script: postAlarm,
            authentication: true,
            authorization: true,
            enforceAcl: [canSendAlarms],
            shortDescription: 'status down opens an incident or counts a repeat. status up says the system works again',
            requestExample: `{
    "source": "Atlas Monitor",
    "system": "Atlas Booking Website",
    "status": "down",
    "severity": "critical",
    "message": "No answer for 60 seconds"
}`,
        },
    ],
})
