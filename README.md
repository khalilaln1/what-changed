<img src="docs/images/hero.svg" alt="What Changed? A ServiceNow scoped application. The website is down. The app follows what it depends on and finds the main suspect: CHG0099001, an urgent security patch on the database, score 80 out of 100." width="100%">

**[See the evidence](#the-case-minute-by-minute)** | **[Read the documentation](docs/documentation.md)** | **[Meet the developer](https://github.com/khalilaln1)** | **[Ask me for a live demo](mailto:khalilalouanekp@gmail.com)**

A website goes down. The phones ring. And in every support team, someone asks the same question: **"What changed?"**

The answer is usually already in ServiceNow, spread over change requests, the CMDB and somebody's memory. This app puts the pieces together in one click. It gives you a short list of suspects, a score for each one, and the reason in plain words.

No AI and no black box. If the app accuses a change, it shows its proof.

<img src="docs/images/story.svg" alt="The six steps: alarm, incident, suspects, cause, problem, article. A person decides the cause. Meanwhile, employees see a live status page." width="100%">

## The case, minute by minute

*Atlas Travel is an invented company. The screenshots are real: they come from the app running on my ServiceNow instance.*

### 1. The website stops answering

A small monitoring tool, outside ServiceNow, checks the website every 10 seconds. After two failures it calls the app's REST API. One second later the incident exists, with 4 suspects already waiting.

<img src="docs/images/1-alarm.png" alt="Output of the monitoring tool. ServiceNow answers 201, incident opened, 4 suspects. Then 200, already known, times 2 and 3. Then 200, recovered." width="100%">

### 2. One outage, one incident

The alarm keeps ringing. The app doesn't open fifty incidents: it adds a note to the same one. When the website comes back, it writes that too.

<img src="docs/images/2-incident.png" alt="The incident Atlas Booking Website is down, with the work notes: rang again, times 2, times 3, then the system works again." width="100%">

### 3. The suspects

Support clicks **What changed?** The app starts from the broken system, follows its dependencies in the CMDB, and ranks the changes it finds on the way.

<img src="docs/images/3-suspects.png" alt="List of four suspect changes with score, suspicion, decision, system that was changed, link to the broken system, and time." width="100%">

The obvious suspect was the change on the website itself. It only comes second. The first one is on the **database, two systems away**: easy to miss when the phones are ringing.

### 4. The proof, in plain words

Every suspect explains itself. Nobody can edit a score by hand, not even an admin.

<img src="docs/images/4-reason.png" alt="A suspect change. It touched Atlas Booking Database, and Atlas Booking Website depends on it, 2 steps away. It ended 30 minutes before the incident. It was an emergency change, so it had less time for checks." width="100%">

### 5. A person decides, a flow does the rest

The app suggests. A person clicks **This is the cause**. Then a flow opens the problem, already filled in. Changed your mind? Undo it and choose again: the same problem is used, never a second one.

| The flow | The problem it opened |
|---|---|
| <img src="docs/images/5-flow.png" alt="The flow in Workflow Studio: look up problem records, create one if there is none, else reuse the open one" width="100%"> | <img src="docs/images/6-problem.png" alt="Problem: Why CHG0099001 caused INC0099001, urgent security patch on the booking database" width="100%"> |

### 6. Meanwhile, nobody needs to call support

Employees see a live page in the Service Portal. It turns red by itself, then green, without a reload. It shows only the name of the system and the time, never the technical details.

<img src="docs/images/7-status-page.png" alt="The Service status page, first red: we know about the problem and our team is working on it. Then green: all monitored services work." width="100%">

### 7. The case becomes knowledge

Once the incident is resolved, one click prepares the article: what happened, the cause, how it was repaired, and where to look next time. It stays a draft until a person has read it.

<img src="docs/images/8-article.png" alt="Draft knowledge article: Customers cannot book a trip on the website. What happened, the cause, how it was repaired, if it happens again." width="100%">

## How a change gets its score

<img src="docs/images/lineup.svg" alt="Security patch 80: place 30, time 35, type 15. New page colours 63: 50, 5, 8. Monthly restart 53: 40, 10, 3. New mobile version 48: 10, 30, 8. Four other changes were left out." width="100%">

- **Place, up to 50.** How close is it to the broken system, following real dependencies?
- **Time, up to 35.** How long before the outage did the work end?
- **Type, up to 15.** An emergency change had less time for checks than a routine one.

The rules are in one file, without any database call: [scoring.js](src/server/scoring.js). You can read them, argue with them and test them.

## Decisions I can defend

**The database stops duplicates, not a promise.**
Two identical alarms can arrive in the same second. Checking first and inserting after isn't enough, because both can pass the check. So the alarm table has a unique key, and only one insert can win. The other one becomes a repeat:

```javascript
// open_key is unique. When two identical alarms arrive together, only one insert succeeds.
if (!row.insert()) {
    const other = findRinging(key)
    return other ? repeat(other) : answer(500, { outcome: 'error', message: 'The alarm could not be saved.' })
}
```

**A stolen monitoring account can only send alarms.**
Its role opens one door: the alarm API. It gives no right to read an incident or see a suspect, and the account I tested with is a machine user that can't sign in to the interface.

**A decision is evidence.**
Run the search again and the scores are refreshed. A suspect that someone already judged stays exactly as it was when they decided.

**The platform does the work it already does well.**
Incidents, changes, problems, knowledge and the CMDB stay in their own tables. The app adds only two: one for the suspects and one for the alarms.

## Tested, with results

| I tried to | The app answered |
|---|---|
| Hide 4 false suspects among 8 changes: too old, canceled, not connected, started after | 4 real suspects found, 4 false ones left out |
| Let the same alarm ring 3 times | 1 incident, 2 notes |
| Bring the website back | A note on the incident, and the status page turned green |
| Undo a decision and choose another cause | Same problem, updated |
| Click **Prepare article** twice | 1 article, opened again |
| Search as a support person, not an admin | The same button, and the list of suspects |
| Run the automated tests of the rules | 22 of 22 passed |

## What's inside

| | |
|---|---|
| **ITSM and CMDB** | Incident, change, problem, knowledge, dependencies between systems |
| **Automation** | 1 flow, 5 buttons, 1 Script Include, server modules in modern JavaScript |
| **Integration** | 1 Scripted REST API, and a small monitoring tool to try it |
| **Portal** | 1 Service Portal page with its own widget |
| **Security** | 4 roles, 11 ACLs, down to a single field |
| **Quality** | 22 automated tests of the rules |

Tables, roles, API, settings and installation: **[everything is in the documentation](docs/documentation.md)**.

## Who built this

I'm **Khalil Alouane**, ServiceNow Developer in Marrakech, certified CSA and CAD. I designed this app and tested it on my own instance.

I chose this subject because the first minutes of an outage should go to repairing, not to asking around. If your team knows that feeling, **[write to me](mailto:khalilalouanekp@gmail.com)** or **[find me on LinkedIn](https://www.linkedin.com/in/khalilalouane)**. Give me twenty minutes: I'll break the website, and you'll watch the app find out why.

My other ServiceNow app: **[Equipment Hub](https://github.com/khalilaln1/equipment-hub)**, the life of a company laptop from request to return.

<details>
<summary><b>En français</b></summary>
<br>

Un site tombe en panne, et tout le monde pose la même question : **qu'est-ce qui a changé ?**

What Changed? est une application ServiceNow qui y répond en un clic. Elle part du système en panne, suit ses dépendances dans la CMDB, retrouve les changements récents et donne à chacun un score, avec la raison en mots simples. Une personne choisit la cause, puis un flow ouvre le problème. Les employés suivent la panne sur une page du portail, et un article de connaissance est préparé pour la prochaine fois. Une API REST reçoit les alarmes et ouvre un seul incident par panne.

Je suis Khalil Alouane, développeur ServiceNow certifié CSA et CAD, disponible immédiatement. **[Écrivez-moi](mailto:khalilalouanekp@gmail.com)** : en vingt minutes, je mets le site en panne et l'application trouve pourquoi.

</details>
