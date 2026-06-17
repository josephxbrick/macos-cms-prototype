# Project Rules — CMS Navigation

## Trigger: "start session"

When the user says **"start session"** (also accept: "pick up", "where were
we", "get oriented", "catch up"), reorient yourself before doing anything else:

1. **Read `TODO.md`** — note the "Last session" line, the "Next up" items, and
   scan the dated "Done" log for recent context.
2. **Read `CLAUDE.md`** (this file) — reload the project rules, the live-file
   vs. snapshot convention, and the available triggers.
3. **Identify the live working file** — the unnumbered file (e.g.
   `CMS Navigation - Apple Concept.html`) and its helper scripts
   (`concept-app.js`, `concept-tweaks.js`). Numbered `… vN.html` files are
   frozen snapshots — do not edit them.

Then give a short orientation summary: where we left off, the current "Next up"
items, and ask what the user wants to tackle this session.

### Notes
- Like "wrap up", this is **user-initiated** — it only runs on the trigger
  phrase. But reading `TODO.md`/`CLAUDE.md` to orient is always safe to do.

## Trigger: "wrap up"

When the user says **"wrap up"** (also accept: "close out", "end session"),
run this exact checklist, in order, then report what was done:

1. **Snapshot** — Make a *fully-isolated* historical copy of the file we were
   working on:
   - Snapshots are numbered as ascending historical checkpoints: the first
     wrap-up saves `… v1.html`, the next `… v2.html`, and so on. The
     unnumbered live file (e.g. `CMS Navigation - Apple Concept.html`) always
     stays the working file — "the latest / the future" — and we keep editing
     it after a wrap-up.
   - Copy the live HTML to the next free version number.
   - Also copy any helper scripts it depends on (e.g. `concept-app.js`) to
     matching versioned names, and point the snapshot HTML at those copies —
     so the snapshot is frozen and cannot drift later.
   - Leave the live file untouched.

2. **Update `TODO.md`** — Move anything completed this session into a
   "Done" section (with the date), and list what's still open / next under
   "Next up".

3. **Leave-off summary** — Write a single line at the top of `TODO.md` under
   "Last session" noting the date and where we stopped, so the next session
   can pick up instantly.

After running the three steps, give the user a short confirmation listing the
snapshot filename(s) created and the current "Next up" items.

### Notes
- This routine is **user-initiated** — it only runs when the user says the
  trigger phrase. It does not and cannot fire automatically.
- If there's no clear "current file" (e.g. nothing was edited this session),
  ask which file to snapshot before proceeding.
