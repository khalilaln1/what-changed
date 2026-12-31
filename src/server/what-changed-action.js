import { gs } from '@servicenow/glide'
import { investigate } from './detective.js'

// Runs when someone clicks "What changed?" on an incident, then opens the list of suspects.
export function whatChanged(current, action) {
    // Saves what was typed on the form first, so nothing is lost when the list opens.
    current.update()

    const result = investigate(current)
    action.setRedirectURL(current)

    if (!result) {
        gs.addErrorMessage('Fill in the Configuration item first. I need to know which system is broken.')
        return
    }
    if (result.incomplete) {
        gs.addInfoMessage('There was too much to check, so this list may be incomplete.')
    }
    if (result.suspects.length === 0) {
        gs.addInfoMessage(
            'No change found on ' + result.brokenName + ' or its connected systems in the ' + result.days +
                ' days before this incident. Systems checked: ' + result.systemsChecked + '.'
        )
        return
    }

    gs.addInfoMessage(
        'Systems checked: ' + result.systemsChecked + '. Suspects found: ' + result.suspects.length +
            '. The most likely one is at the top.'
    )
    action.setRedirectURL(
        'x_2057823_whatchg_suspect_list.do?sysparm_query=incident=' + current.getUniqueValue() + '^ORDERBYDESCscore'
    )
}
