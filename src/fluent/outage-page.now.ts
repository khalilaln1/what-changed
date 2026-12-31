import { SPPage, SPWidget } from '@servicenow/sdk/core'

// The page employees open to see what is down now. It shows the system and the time, never the suspects.
// Created by hand in the instance, then brought here with the same IDs.
const outageWidget = SPWidget({
    $id: Now.ID['outage-widget'],
    name: 'Outage page',
    id: 'x_2057823_whatchg_outages',
    description: 'Shows employees which systems are down now, and which were repaired in the last 24 hours',
    serverScript: Now.include('../portal/outage-server.js'),
    clientScript: Now.include('../portal/outage-client.js'),
    htmlTemplate: Now.include('../portal/outage.html'),
    customCss: Now.include('../portal/outage.scss'),
})

SPPage({
    pageId: 'x_2057823_whatchg_outages',
    title: 'Service status',
    shortDescription: 'Shows employees which systems are down now',
    category: 'custom',
    containers: [
        {
            $id: Now.ID['outage-container'],
            name: 'Service status - Container 1',
            semanticTag: 'main',
            order: 1,
            rows: [
                {
                    $id: Now.ID['outage-row'],
                    order: 1,
                    columns: [
                        {
                            $id: Now.ID['outage-column'],
                            order: 1,
                            instances: [{ $id: Now.ID['outage-instance'], widget: outageWidget, order: 1 }],
                        },
                    ],
                },
            ],
        },
    ],
})
