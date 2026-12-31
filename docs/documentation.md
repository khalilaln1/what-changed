# What Changed? Technical documentation

[Back to the presentation](../README.md)

**On this page:** [How it fits together](#how-it-fits-together) | [The search](#the-search) | [The score](#the-score) | [The decision](#the-decision) | [The alarm API](#the-alarm-api) | [Status page](#the-status-page) | [Article](#the-knowledge-article) | [Tables](#tables) | [Security](#security) | [Settings](#settings) | [Install](#install) | [Try the demo](#try-the-demo) | [Tests](#tests) | [Limits](#limits)

## How it fits together

```mermaid
flowchart LR
    M[Monitoring tool] -->|REST| A[Alarm API]
    A --> AL[(Alarm)]
    A --> I[Incident]
    U[Support person] -->|What changed?| D[The search]
    I --> D
    D -->|follows| C[(CMDB)]
    D -->|reads| CH[Change requests]
    D --> S[(Suspect change)]
    S -->|This is the cause| F[Flow]
    F --> P[Problem]
    I -->|Prepare article| K[Knowledge draft]
    S --> K
    AL --> W[Status page]
    E[Employees] --> W
```

The rules and the database are kept apart. The files that decide, [scoring.js](../src/server/scoring.js), [decision-rules.js](../src/server/decision-rules.js) and [alarm-rules.js](../src/server/alarm-rules.js), never touch a record, so they can be tested on any computer in less than a second.

| Folder | What is in it |
|---|---|
| [src/fluent](../src/fluent) | Tables, roles, ACLs, buttons, menu, flow, REST API and portal page, written as code |
| [src/server](../src/server) | The search, the score, the decisions and the alarm desk |
| [src/portal](../src/portal) | The widget of the status page |
| [src/knowledge](../src/knowledge) | The Script Include that writes the article, and its button |
| [test](../test) | 22 automated tests |
| [tools](../tools) | A demo website and a small monitoring tool |

## The search

File: [detective.js](../src/server/detective.js)

1. Take the **Configuration item** of the incident, or its Service if that field is empty.
2. Follow the CMDB relationships **down**: what the broken system depends on, up to 3 levels. A fault there climbs up.
3. Look one level **up**: what uses the broken system. It is rarely guilty, so it gets few points.
4. Find the changes on those systems, from the main system of the change **and** from its Affected CIs.
5. Keep the changes that really touched something (Implement, Review or Closed), started before the incident and ended at most 7 days before it.
6. Score them and save one row for each suspect.

The real work dates win. If nobody filled them in, the planned dates are used, and the reason says so.

## The score

| Part | Points |
|---|---|
| **Place** | The broken system 50, one step down 40, two steps 30, three steps 20, a system that uses it 10 |
| **Time since the work ended** | Still open or up to 1 hour 35, up to 4 hours 30, up to 1 day 20, up to 3 days 10, up to 7 days 5 |
| **Type of change** | Emergency 15, normal 8, standard 3, unknown 5 |

From 70 the suspicion is **high**, from 40 it is **medium**, below that it is **low**. When one change touched several systems, the one with the highest score speaks for it.

## The decision

| Button | What it does |
|---|---|
| **This is the cause** | Signs the decision with the name and the time, writes a note on the incident, and starts the flow |
| **Not this one** | Sets the suspect aside. A note with the reason is mandatory |
| **Undo decision** | Reopens the choice. The problem stays open for the next cause |

An incident has only one cause at a time. The flow [What Changed: open the problem](../src/fluent/flows/open-problem.now.ts) looks for an open problem of the same incident. If there is none, it creates one. If there is one, it updates it.

## The alarm API

`POST /api/x_2057823_whatchg/v1/alarms`

```json
{
  "source": "Atlas Monitor",
  "system": "Atlas Booking Website",
  "status": "down",
  "severity": "critical",
  "message": "No answer for 60 seconds"
}
```

| Field | Rule |
|---|---|
| `source` | The name of the tool. Mandatory |
| `system` | The name of the system, as written in the CMDB. Mandatory |
| `status` | `down` or `up` |
| `severity` | `critical`, `major` or `minor`. Mandatory when the status is `down` |
| `message` | Optional, up to 1000 characters |

| Answer | Meaning |
|---|---|
| `201` `incident_opened` | New outage. The answer gives the incident and the number of suspects |
| `200` `already_known` | The same alarm rang again. No new incident |
| `200` `recovered` | The system works again. A note is added, and a person resolves the incident |
| `200` `nothing_to_do` | The system works, and no alarm was ringing |
| `400` `refused` | Something is missing or wrong. All the errors come in one answer |
| `422` `refused` | No system, or more than one, has this name in the CMDB |
| `500` `error` | The alarm or the incident could not be saved. Send it again |

A tool can ring every minute. The incident gets a note for the second and third time, then only every tenth time.

## The status page

`/sp?id=x_2057823_whatchg_outages`

It reads the alarms that are ringing, plus those cleared in the last 24 hours, and refreshes every 15 seconds. The server sends only the name of the system and the time. The incident number, the message and the technical details never reach the browser.

## The knowledge article

**Prepare article** shows only when the incident is resolved or closed **and** a cause was chosen. It writes a draft in the Known Error knowledge base with four parts: what happened, the cause, how it was repaired, and what to check if it happens again.

One article for each incident: a second click opens the first one. Text typed by people is escaped, so it can never become code inside the article. The app never publishes: a person reads it first.

## Tables

**Suspect change** `x_2057823_whatchg_suspect`: one row is one change that may explain one incident.

| Field | What it holds |
|---|---|
| `incident`, `change` | The two records. Unique together |
| `changed_ci`, `distance`, `path` | The system that was changed, and how it connects to the broken one |
| `score`, `level`, `reason` | The points, the suspicion, and the explanation in plain words |
| `decision`, `decision_note`, `decided_by`, `decided_at` | What a person decided, why, who and when |
| `problem` | The problem opened by the flow |

**Alarm** `x_2057823_whatchg_alarm`: one row is one outage announced by one tool.

| Field | What it holds |
|---|---|
| `source`, `system`, `severity`, `message` | What the tool said |
| `state` | Ringing, or works again |
| `times`, `first_seen`, `last_seen` | How often it rang, and when |
| `incident` | The incident it opened |
| `open_key` | Tool and system while the alarm rings. Unique, so one outage can't open two incidents |

## Security

| Role | What it can do |
|---|---|
| `investigator` | Ask "What changed?", read suspects and alarms, prepare an article. Contains `itil` |
| `decider` | Also choose the cause, set a suspect aside, undo |
| `admin` | Also change the settings and delete suspects or alarms |
| `alarm_sender` | Send alarms, and nothing else. For the account of a monitoring tool |

11 ACLs. Nobody creates or edits a suspect by hand, not even an admin: only the search writes them. The one field a person can write is the decision note, and only until the decision is made.

## Settings

| Property | Default | What it does |
|---|---|---|
| `x_2057823_whatchg.window_days` | 7 | How many days before the incident to look at |
| `x_2057823_whatchg.max_depth` | 3 | How many steps down to follow |
| `x_2057823_whatchg.max_systems` | 200 | Where the search stops, to stay fast in a large CMDB |

## Install

You need Node.js and a ServiceNow developer instance with Incident, Change, Problem, Knowledge and Service Portal. I built and installed it on the Australia release.

```bash
npm install
npx now-sdk auth --add https://YOUR-INSTANCE.service-now.com --type oauth --alias mine
npm run build
npm run deploy -- --auth mine
```

The demo company Atlas Travel is installed too: 6 systems, 8 changes and 1 incident. Add `--demoData false` to the last command if you don't want it.

## Try the demo

**The search:** open incident `INC0099001` and click **What changed?** You should see 4 suspects, with `CHG0099001` first at 80.

**The alarm:** create a machine user with the role `x_2057823_whatchg.alarm_sender`, then open two terminals.

```bash
npm run demo:site
```

```bash
npm run demo:monitor
```

Stop the first one, and watch the second one open the incident. Start it again to see the recovery. The monitor asks for the password when it starts and never saves it.

## Tests

```bash
npm test
```

22 tests cover the score, the dates, the dependencies, the decisions and the alarm rules. They need no instance.

## Limits

- **It is as good as your CMDB.** If a dependency isn't recorded, the app can't follow it.
- **A high score is a lead, not a verdict.** That is why a person makes the decision.
- **It needs only ITSM and the CMDB.** ServiceNow offers its own root cause analysis in its operations products. This app is for teams that don't have them, and it explains every point it gives.
