import { UiAction } from '@servicenow/sdk/core'
import { whatChanged } from '../server/what-changed-action'
import { investigator } from './roles.now'

UiAction({
    $id: Now.ID['what-changed-button'],
    table: 'incident',
    name: 'What changed?',
    actionName: 'x_2057823_whatchg_ask',
    hint: 'Find the recent changes that may have caused this incident',
    active: true,
    showInsert: false,
    showUpdate: true,
    form: { showButton: true, style: 'primary' },
    roles: [investigator],
    order: 50,
    script: whatChanged,
})
