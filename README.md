# demo-app — cmux video recording kit

Throwaway project built to film the LinkedIn video for the cmux multi-agent post.
Everything here is generic and disposable. Delete after recording.

A tiny revenue dashboard (Vite + React + recharts): a header, 3 stat cards, one bar
chart. It exists to make the four video beats *real* on camera, not staged.

---

## The planted bug (the heart of the self-verify beat)

`src/components/RevenueChart.jsx` reads `<Bar dataKey="amount" />`, but the data in
`src/data.js` is keyed `revenue`. So:

- the page loads, axes and grid render, **but the bars are blank**
- `npm run build` **passes**
- `npm test` **passes** (the data tests don't touch rendering)

The bug is *invisible to the source reader and to CI — only a screenshot catches it.*
That is the entire point of the "let the workspace verify itself" section in the post.
The fix is one word: `dataKey="amount"` → `dataKey="revenue"`. Do NOT pre-fix it —
the build agent fixes it live on camera.

---

## Setup (run once on the PC, before filming)

```
npm install
npm run dev        # dev server, usually http://localhost:5173
```

Open the dev server in the cmux browser pane — you should see the dashboard with a
**blank chart area** (axes, no bars). That's the correct starting state.

Push to a throwaway GitHub repo to get the CI beat (green run streamed back):

```
git init && git add -A && git commit -m "scaffold demo dashboard"   # already done if you cloned
gh repo create demo-app --private --source . --push
```

CI (`.github/workflows/ci.yml`) runs build + test on every push and goes green.
(Want it faster for filming? Drop the `npm run build` line so it's just test.)

---

## Cockpit layout (one workspace, role-named panes)

Open `demo-app` as a workspace and split panes:

- **agent pane × 3** — three claude code sessions on branches/worktrees named by ROLE:
  `explore`, `build`, `verify` (so the tab rail reads clean)
- **shell pane** — for `npm run dev`, git, the push
- **file-explorer pane**
- **browser pane** — pointed at the localhost dev server (never an internal site)

For the tab RAIL to read as a *fleet*, add 2–3 throwaway filler workspaces with generic
names (`demo-app`, `notes`, `scratch`) each on a branch with a PR — they just add texture.

---

## Agent prompts (paste these to stage each beat honestly)

**explore** (read-only — maps the data flow):
> Read-only. Map how the revenue chart gets its data: which file holds the numbers,
> what shape they are, and how `RevenueChart.jsx` consumes them. Don't edit anything —
> just report the data flow and the exact prop the chart reads.

**build** (produces the fix — and the blue-ring moment):
> The revenue chart renders blank in the browser. Using the explorer's map, find why
> and fix it. Before you change anything, confirm with me which file you're about to edit.
> ← that "confirm with me" line makes the build tab go **blue-ring** (waiting on you) —
>   that's beat 2. Approve, and it fixes the dataKey.

**verify** (the novel beat — screenshots its own output):
> Open the dev server in the browser pane, screenshot the dashboard, and read the image
> back inline. Confirm the bar chart now renders 12 bars climbing Jan→Dec. If anything's
> still off, say so.

---

## Shot list (~30s — lead with the strongest 3s)

| t | shot | action on screen | burned-in caption |
|---|------|------------------|-------------------|
| 0–4s  | full cockpit, slow pan | the 3 role panes + browser + populated tab rail | one workspace per project — the whole fleet on one screen |
| 4–9s  | **blue ring** on `build` → click in | build is waiting on your confirm; ring glows, you click | blue ring = an agent is waiting on me |
| 9–18s | **browser self-verify** | verify screenshots the page; image renders inline; blank chart → fixed bars | the agent screenshots its own frontend and reads the image back |
| 18–25s| **CI streams green** | push the fix; CI run status streams back into a pane | slow jobs run in the background — the result comes back as a notification |
| 25–30s| pull back to full cockpit | end card | the full playbook → [Substack] |

Notes:
- LinkedIn autoplays **muted** — captions are mandatory; the wide cockpit is the thumbnail.
- The self-verify (blank→fixed chart) and the CI-green moments are fine to record
  separately and cut in. Editing for **time**, not faking — the bug and fix are real.
- Keep it raw: clean capture + trims + captions. No music, no transitions. 16:9 (or 4:5
  that still shows the rail).

---

## IP scrub — do this pass at 100% zoom before posting

Everything here is throwaway, but a recording leaks by accident. Check for:

- [ ] no real repo / branch / PR names in the tab rail (only `demo-app`, `explore`,
      `build`, `verify`, and the generic fillers)
- [ ] no full home paths or usernames in shell prompts / file-explorer
- [ ] browser pane only ever shows localhost or a public page — never an internal dashboard
- [ ] no real code from other projects in any pane
- [ ] Do Not Disturb ON (no notification banners), shell scrollback cleared
- [ ] no employer/customer names anywhere in frame
