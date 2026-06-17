# CMS Navigation — Working Backlog

**Last session:** 2026-06-17 — Removed all hardcoded pixel values for rail/splitter: rail width is now the CSS source of truth (80px), JS measures it via offsetWidth and writes --rail-w, splitter and animSidebar both consume the var. Collapse/expand animation reduced to 200ms. Snapshotted as v11.

---

## Next up

1. **Publishing Target in Options** — show it by default; disable refresh-button toggle. (Was attempted on the wrong prototype — still to do.)
2. **Megamenu inset** — confirm the edge-to-edge fullwidth look is wanted, or dial in a small even inset.
3. **Preview pass** — confirm what remaining items need finishing.

---

## Done

### 2026-06-17 (session 5)
- Rail width hardcoded 56px removed; CSS `width: 80px` on `.rail` is now the single source of truth
- JS measures `#rail.offsetWidth` on load + resize and writes `--rail-w` to `:root`
- Splitter `left` calc and `animSidebar` collapsed width both consume `var(--rail-w)` — no hardcoded numbers
- Collapse/expand animation reduced from 233ms → 200ms (sidebar + nav-region + cleanup timeout)

### 2026-06-16 (session 4)
- Check-in toolbar button (right of megamenu toolbar): reverted to icon-only (no label), restored proper Check In icon (document + arrow), removed the delimiter to its left
- Converted it from a dropdown trigger to a plain command button — no menu, just a click flash
- mm command-button click flash: changed fill to soft-accent (`--accent-soft-strong`), background-only (text/icon colors unchanged), duration 167ms (applies to all mm command rows + the check-in button)

### 2026-06-16 (session 3)
- Swapped in new site-preview image (demo/site-preview.png)
- Renamed duplicate "Actions" megamenu tab → "New" (Edit mode only)
- Changed tree node "Tuition & Financial Aid" → "Tuition, Financial Aid and Scholarships"
- Fixed tool tab persistence: selected tab (Edit/Preview/etc.) now survives node navigation
- Fixed palette icon: "Site Tree" icon becomes selected when tree is opened via "Site >" header click

### 2026-06-16 (session 2)
- Fixed Preview content area: image renders at native size, symmetric padding, left gap always fixed, scrolls both axes correctly
- Root cause: `#toolSheet` had `.sheet` class (width:758px; margin:0 auto), centering the image inside a 758px box
- Removed `min-width` from `.app` and `.workspace` to allow the content area to shrink freely
- Fixed `.sheet` to use fixed 758px (was max-width)
- Added `overflow: auto` (both axes) to `.content`

### 2026-06-16 (session 1)
- Animated the View menu's middle column (Form / In Context Options) open & close
- Fixed the hide-direction radio lag
- Restored the "Page" column (Save / Rename / Delete) to the Edit tool's Actions megamenu
- Made site-cell icon 24×24px, vertically centered with "Site" label
- Added Site Tree collapse: left chevron in header collapses panel to rail width (233ms ease-out), right chevron or palette Site Tree icon re-expands it
- Both directions animate cleanly; label fades + slides out on collapse
- Clicking already-selected Site Tree palette icon also collapses
- Chevrons: tight viewBox for full-height rendering, 12×12px, 1px gap from icon
