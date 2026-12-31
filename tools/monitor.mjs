// A small monitoring tool, outside ServiceNow. It watches a website and sends alarms to the app by REST.
// It asks for the account when it starts and keeps the password in memory only.
//
//   npm run demo:monitor
//   npm run demo:monitor -- --site http://localhost:8080 --system "Atlas Booking Website" --every 10
import readline from 'node:readline/promises'
import { parseArgs } from 'node:util'

const { values: options } = parseArgs({
    options: {
        site: { type: 'string', default: 'http://localhost:8080' },
        system: { type: 'string', default: 'Atlas Booking Website' },
        every: { type: 'string', default: '10' },
    },
})
const TIMEOUT = 5000
// One missed answer can be bad luck. Two in a row is an outage.
const FAILURES_BEFORE_ALARM = 2

async function ask(question, fallback) {
    if (fallback) return fallback
    const input = readline.createInterface({ input: process.stdin, output: process.stdout })
    const text = await input.question(question)
    input.close()
    return text.trim()
}

function askHidden(question) {
    if (process.env.MONITOR_PASSWORD) return Promise.resolve(process.env.MONITOR_PASSWORD)
    return new Promise((resolve) => {
        let secret = ''
        process.stdout.write(question)
        process.stdin.setRawMode(true)
        process.stdin.setEncoding('utf8')
        process.stdin.resume()
        const onData = (text) => {
            for (const key of text) {
                if (key === '\r' || key === '\n') {
                    process.stdin.off('data', onData)
                    process.stdin.setRawMode(false)
                    process.stdin.pause()
                    process.stdout.write('\n')
                    return resolve(secret)
                }
                if (key === '\u0003') process.exit(1)
                if (key === '\b' || key === '\u007f') secret = secret.slice(0, -1)
                else secret += key
            }
        }
        process.stdin.on('data', onData)
    })
}

function say(text) {
    console.log(new Date().toLocaleTimeString() + '  ' + text)
}

async function isUp() {
    try {
        return (await fetch(options.site, { signal: AbortSignal.timeout(TIMEOUT) })).ok
    } catch {
        return false
    }
}

const address = await ask('Instance address (https://...): ', process.env.MONITOR_INSTANCE)
const instance = new URL(address.includes('://') ? address : 'https://' + address)
if (instance.protocol !== 'https:' && instance.hostname !== 'localhost') {
    console.error('The address must start with https, or the password would travel unprotected.')
    process.exit(1)
}
const user = await ask('User of the monitoring account: ', process.env.MONITOR_USER)
const password = await askHidden('Password (nothing shows while you type): ')
const login = 'Basic ' + Buffer.from(user + ':' + password).toString('base64')

/** Returns true when ServiceNow received the alarm. */
async function send(status) {
    const alarm = { source: 'Atlas Monitor', system: options.system, status, severity: 'critical' }
    if (status === 'down') alarm.message = 'No good answer from ' + options.site
    try {
        const response = await fetch(new URL('/api/x_2057823_whatchg/v1/alarms', instance), {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json', Authorization: login },
            body: JSON.stringify(alarm),
            signal: AbortSignal.timeout(30000),
        })
        if (response.status === 401 || response.status === 403) {
            say('ServiceNow refused this account (' + response.status + '). Check the user, the password and the role.')
            process.exit(1)
        }
        const reply = await response.json().catch(() => ({}))
        say('  ServiceNow answers ' + response.status + ': ' + JSON.stringify(reply))
        return response.ok
    } catch (error) {
        say('  ServiceNow did not answer: ' + error.message + '. I will try again.')
        return false
    }
}

say('Watching ' + options.site + ' every ' + options.every + ' seconds.')
let failures = 0
let alarmSent = false
for (;;) {
    if (await isUp()) {
        failures = 0
        say('The website works.')
        // Kept true until ServiceNow has received the good news.
        if (alarmSent) alarmSent = !(await send('up'))
    } else {
        failures++
        say('No good answer. Failures in a row: ' + failures)
        if (failures >= FAILURES_BEFORE_ALARM && (await send('down'))) alarmSent = true
    }
    await new Promise((resolve) => setTimeout(resolve, Number(options.every) * 1000))
}
