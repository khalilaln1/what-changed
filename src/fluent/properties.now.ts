import { Property } from '@servicenow/sdk/core'
import { appAdmin, investigator } from './roles.now'

Property({
    $id: Now.ID['prop-window-days'],
    name: 'x_2057823_whatchg.window_days',
    type: 'integer',
    value: 7,
    description: 'How many days before the incident the search looks at',
    roles: { read: [investigator], write: [appAdmin] },
})

Property({
    $id: Now.ID['prop-max-depth'],
    name: 'x_2057823_whatchg.max_depth',
    type: 'integer',
    value: 3,
    description: 'How many steps the search follows in the systems that the broken one depends on',
    roles: { read: [investigator], write: [appAdmin] },
})

Property({
    $id: Now.ID['prop-max-systems'],
    name: 'x_2057823_whatchg.max_systems',
    type: 'integer',
    value: 200,
    description: 'The search stops after this number of systems, to stay fast in a large CMDB',
    roles: { read: [investigator], write: [appAdmin] },
})
