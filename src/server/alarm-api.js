import { receiveAlarm } from './alarm-desk.js'

// The door: reads the message, hands it to the desk and sends the answer back.
export function postAlarm(request, response) {
    let body = null
    try {
        body = JSON.parse(request.body.dataString)
    } catch (error) {
        // Not JSON. The desk refuses it and says why.
    }
    const result = receiveAlarm(body)
    response.setStatus(result.httpStatus)
    // Written as text, because setBody would send the number 2 as 2.0.
    response.setContentType('application/json')
    response.getStreamWriter().writeString(JSON.stringify(result.body))
}
