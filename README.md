# T-Level placement assessment: problem-solving activity

A 25–30 minute browser activity for T-Level Digital Software Development applicants. It needs no programming knowledge and runs on PCs and iPads. Candidates' actions and reflections are logged automatically, and an assessor dashboard compares candidates side by side.

| Part | What the candidate does | What it shows you |
|---|---|---|
| **1 · Robot routes** (~14 min) | Programs a robot with command tiles over five levels that get much harder: a warm-up route that collects a gem, a **loop**, **loops inside loops**, a colleague's program with **two bugs** to fix, and a final level where **one program must steer two robots** through corridors of different lengths. | Breaking problems down, spotting patterns, generalising, testing and debugging, planning versus trial and error. |
| **2 · Design challenge** (15 min) | Plans a lab equipment booking app: lists questions for the client, prioritised features (Must, Should, Could, Won't), risks and a sketch. **Four client messages arrive while they work** (supervision rules, double bookings, accessibility, a budget cut). | Asking clarifying questions, prioritising, thinking about users, adapting to change. |

A **💭 Note a thought** button is always on screen. It's the written equivalent of thinking aloud, which matters when five people are in the room at once.

## Files

```
index.html        candidate activity (computers)
tablet.html       candidate activity (iPads and tablets)
assessor.html     assessor dashboard (scores, evidence, timelines, CSV export)
config.js         settings: candidate numbers, timings, optional live-collection URL
samples/          five simulated candidates for demonstrating the dashboard
google-apps-script/Code.gs   optional: collect results live in a Google Sheet
```

## 1. Put it on GitHub Pages (about 10 minutes, free)

1. Create a GitHub account if you don't have one, then click **New repository**. Name it something like `placement-activity`, set it to **Public**, and click **Create**.
2. On the new repository page, click **uploading an existing file**. Drag in **everything from this folder**, keeping the `samples` and `google-apps-script` folders, then click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, choose **Deploy from a branch**, then **main** and **/(root)**, and click **Save**.
4. After a minute or two your site is live at `https://YOUR-USERNAME.github.io/placement-activity/`:
   - Candidates: `…/placement-activity/`
   - Assessor: `…/placement-activity/assessor.html`

> The pages contain no personal data, but the address is public. Candidates are only ever identified by a number (C1–C5).

## 2. Try it first (demo mode)

- **Candidate view, sped up:** add `?demo=1` to the address. Part 2 then lasts about a minute, so you can see all four client messages arrive quickly.
- **Dashboard with sample data:** open `assessor.html` and click **Load sample candidates (demo)**. The five samples behave very differently: a strong planner, a trial-and-error approach, a candidate who struggles, a mixed profile and a quiet but capable candidate.

## 3. Running a session with five candidates

**Before the session**
- On each device, open the candidate address in Safari or Chrome. **Don't use Private/Incognito mode**, because results are saved in the browser.
- Optional: give each device its own link so the candidate number is pre-selected, for example `…/?id=C3&session=JAN15-AM`.
- On iPads, consider **Guided Access** (Settings → Accessibility) to keep the candidate in Safari.

**During the session**
- Candidates pick their number, read the welcome screen and press **Start**. Everything after that is timed and guided on screen. Part 1 shows a gentle "time to move on" prompt after 14 minutes. Part 2 ends automatically after 15 minutes with three reflection questions.
- If a page is refreshed or the browser closed by accident, reopening the same address on the same device carries on where the candidate left off.

**After the session**
1. On each device, the finish screen has **⬇ Download results file**. On an iPad the file goes to the *Files* app (Downloads), and you can AirDrop or email it to the assessor's computer.
2. Open `assessor.html` on the assessor's computer and drag in all five files.
3. Press **Reset for next candidate** on each device (type RESET to confirm).

To reach download or reset in the middle of a session (for example, if a candidate has to leave), open the candidate address with `?assessor=1` added.

## 3b. Running it on iPads (tablet version)

Use `tablet.html` instead of the main page, for example `https://YOUR-USERNAME.github.io/placement-activity/tablet.html` (add `?demo=1` to try it quickly). It's the same activity, uses the same `config.js` settings, and its results load into the same dashboard, marked "tablet version". What's different:

- **Landscape layout with bigger tap targets.** In portrait, a tip suggests turning the iPad sideways.
- **Easier editing.** Tap a tile to **Replace it**, **Add before**, **Add after** or **Delete** it.
- **A "Progress!" clue on the bug-fix level** once the first bug is fixed.
- **Pop-ups sit at the top of the screen,** so the on-screen keyboard doesn't cover the text box.
- **Apple Pencil support in the sketch.** Once a Pencil touches the screen, the sketch ignores your palm, and there's an eraser.
- **No accidental zooming or text selection, and the screen stays awake** during the activity.
- **📤 Send results** at the end opens the iPad's share sheet, so you can **AirDrop** or email the file straight to the assessor's computer. **Save to Files** is a backup.

**Recommended iPad set-up (once per iPad):**
1. Open the `tablet.html` address in Safari, tap the **Share** button, then **Add to Home Screen**. The activity then opens full-screen like an app, with no address bar or tabs to wander off to.
2. Turn on **Guided Access** (Settings → Accessibility → Guided Access). Triple-click the side or top button once the activity is open to lock the iPad to it.
3. Always open the activity the same way, either from the Home Screen icon or always in Safari. Saved progress isn't shared between the two.
4. Make sure AirDrop is set to receive from *Contacts only* or *Everyone for 10 minutes* on the assessor's Mac.

## 4. Live collection (optional, avoids moving files around)

If you have a Google account, results can go straight into a Google Sheet as candidates work. The dashboard can then **Fetch latest results** at any time, including mid-session to see progress.

1. Create a new Google Sheet, then choose **Extensions → Apps Script**.
2. Replace the code with the contents of `google-apps-script/Code.gs`. Change `ASSESSOR_KEY` to a long random phrase, then save.
3. Click **Deploy → New deployment**, choose type **Web app**, set *Execute as* **Me** and *Who has access* **Anyone**, then **Deploy** and authorise. Copy the **Web app URL**.
4. In `config.js` on GitHub (click the file, then the ✏️ pencil), paste the URL into `endpoint: ""` and commit.
5. In the dashboard, enter your assessor key and click **Fetch latest results**.

Devices send results after Part 1, after each client message, and at the end. The download button still works as a backup. Anyone with the key can read results, so keep the key private.

> Check with the University's data protection guidance before storing applicants' work in a personal Google account. The file-only route stores nothing online.

## 5. How scoring works

The dashboard suggests a band (1–4) for each of six criteria, using the logged evidence. The evidence is listed under each criterion, so you can see why a band was suggested. **Suggestions are a starting point. Tap a band to confirm or override it.** The maximum total is 24.

| Criterion | Main evidence used |
|---|---|
| Breaking problems down, patterns and generalising | Levels 2, 3 and 5 (loop, loops inside loops, two robots): solved or not, attempts, tiles used, hints |
| Testing and debugging | Level 4 (two bugs): whether both were found, edits needed (the minimum is 5 on computers, 3 on the tablet version), attempts, use of **Step** to trace |
| Asking clarifying questions | Number of client questions and range of topics |
| Prioritising and thinking about users | Features listed, percentage prioritised, use of Must/Should/Could/Won't, coverage of clashes, training, no-shows and accessibility |
| Adapting to change | For each client message, whether they updated the plan and whether they replied thoughtfully (the budget message needs re-prioritising) |
| Explaining reasoning | Words across reflections, replies and notes, and whether the "build first" answer gives a reason |

The full descriptors for each band are at the bottom of the dashboard. Each candidate's page also shows:

- A timeline of the session, showing where the time went and when crashes, hints, notes and client messages happened.
- Per-level statistics, including **average think time between attempts**. Many quick retries suggest trial and error; longer gaps suggest planning.
- Their lists, sketch, replies and reflections, word for word.
- A full action log, and a flag if they left the page during the activity.

Use **Export CSV** to save scores, notes and decisions, or **Print / PDF** to file a candidate summary.

## 6. Changing things

- **Timings, candidate numbers and message times:** `config.js`.
- **Client brief and messages:** search for `const BRIEF` and `const MESSAGES` in `index.html`.
- **Robot levels:** search for `const LEVELS` in `index.html`. Each level is a small text map, where `#` is a wall, `S` is the start, `G` is the goal and `D` is a gem.

Everything is plain HTML and JavaScript with no build step and no external libraries.
