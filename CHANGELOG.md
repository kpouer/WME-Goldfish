# Changelog

## Since 0.29.2 (version 0.31.0)

### New

- **Goose feet** button in read-only mode: analyzes GPS traces on roads entering a selected roundabout and detects clear forks with their two contacts, refusing nearby roads and ambiguous intersections. It reports the number of candidates and refuses the write, because the public SDK cannot modify roundabout topology; big junctions are specifically refused for splits and junction deletion.

**Koifish**
- With segment suggestions selected, the fish becomes two koi. It rejects the zero-length suggestions ("Looks like a bug"), also those already added to the map but not saved, and adds the others to the map with WME's own button.
- The segments added from suggestions get "None" street and city, the Street type, no *unpaved* flag and two-way, then the useless nodes between them are merged and their geometry simplified. Pieces of an existing segment cut by a suggestion keep their name and road type.
- Before adding suggestions to the map, the ends they share are given the same coordinates: otherwise WME failed to connect them and cancelled the whole approval ("Could not find connecting node").
- The segments added from suggestions are simplified over their whole length (no dogleg to keep).
- Two buttons appear next to the fish while suggestions are selected: one rejects them all ("There is nothing here"), the other adds to the selection the open suggestions connected to them (visible area, step by step).
- Open zero-length suggestions are circled in dashed red.

**Direction analysis**
- A new button lists the segments (selection, otherwise visible ones) whose direction does not match the GPS traces, with a fix button for each. The list is not modal and stays open across a save, without the fixed rows.

**Summary**
- Hovering a row circles its segment in red, a click centers the map on it (zoom 17, or enough to show the whole segment) and selects it.
- A cross removes a segment from the plan. The nodes removed by merges are listed below the table (hover circles the node, click centers on it), and a cross keeps a node (its merge is dropped). The shape points removed by a simplification are listed per segment.
- The map can be panned and zoomed while the summary is open.

**Detection**
- Segment ends less than 1 m from the next shape point are circled in purple (roundabouts excluded).

**Interface**
- Scripts tab: actions run by the fish, buttons shown in the toolbar, toolbar orientation (horizontal or vertical), button to bring the toolbar back into view.
- The move panel opens above the toolbar when it sits in the lower half of the window.
- The clone button is always shown; the selection-only buttons (straighten, align, GPS traces, clone) are disabled while nothing is selected.
- The fish is the script icon. Its tooltip and shortcut label say what it does.
- The Scripts tab shows whether the script is up to date, with an update button when a newer version is on Greasy Fork.

### Changes
- Simplification is gentler: Douglas-Peucker tolerance 1 m -> 0.5 m, doglegs are never simplified (before, those under 5 m from a node were dropped).
- Merging no longer depends on the angle at the node (120° limit removed).
- A segment over 50 m is only simplified when it loses at least 10 shape points.
- While edits are in progress, only new segments are simplified. Without a selection nor edits in progress, the visible segments are limited to 20 changed objects, nearest the map center first.
- Phantom (virtual) nodes are never merged away nor moved.
- GPS traces alignment: the measured offsets are smoothed, so the noise no longer creates waves; when a straight shift or rotation is enough, the segment keeps its shape.
- A segment counts as visible when any part of its line crosses the screen, even if none of its points is on it.
- Dead-end detection only involves routable segments: dangling non-routable paths are ignored and a non-routable segment nearby is not a connection target.
- The rollback button undoes only Goldfish's own actions, not the editor's.
- Hourly cap: a segment created by the script counts with the one it comes from, a whole roundabout counts once, and undone edits release their reservation (taken back on redo).
- Shift and roundabout changes no longer require saved segments to be visible on screen.
- The "None" street and city, Street type, unpaved and two-way changes are only made by the koi (no button nor checkbox anymore).
- The fish options moved from the toolbar to the Scripts tab; the summary no longer has action checkboxes (use the crosses).
- Unnamed segments (no street) are put on "None" street and city too.

### Removed
- The short segment delete action (short unsaved segments come from suggestions, which the koi rejects; they are still circled and counted).

## Since 0.22 (version 0.29.2)

### New

**Segment alignment**
- **Align** (shortcut `3`): the selected chain of segments is made straight on the line joining its two end points. Intermediate nodes are projected onto that line. The action is refused if it would crush a segment or change the order of the nodes.
- **Align on GPS traces** (shortcut `4`): the script reads WME's GPS layer and fits segments and curves to the real traces.
  - Trace arrows are filtered by heading, so only traces going the right way count.
  - Curves are followed better: the measuring window adapts to the curvature and the measure is repeated along the corrected line.
  - Tunnel segments, underground ones and segments with inconsistent traces (for example stacked ramps) are skipped.
  - A progress bar is shown while the traces are being read.

**Clone**
- The selected segments (roundabouts excluded) are copied with a 5 m offset, to the right if the selection is rather vertical, downwards otherwise. Useful for dual carriageways.
- The copies are connected to each other (chains cut at nodes, intersections at junctions), but never to existing segments.
- The copies keep road type, direction, elevation, speed limits and street name.

**Shift and roundabouts**
- A panel opens when hovering the fish, with 4 arrows and a remembered distance (1 m by default), to shift the selected segments. A touched roundabout is shifted as a whole.
- With a roundabout selected, the panel offers a **rotation** (remembered angle, 1° by default) and a **diameter change**.
- With a single roundabout segment selected, node A or B can be moved closer to or further from a geometry point, without changing the roundabout's geometry.
- These manipulations never count toward the scripted-edit counter.

**Shortcuts and interface**
- Keyboard shortcuts are configurable in the "Scripts" tab: `1` fish, `2` straighten, `3` align, `4` GPS traces.
- A **Straighten** button (second button after the fish) keeps only the two end points of the selected segments.
- The version halo (green up to date, red outdated with an update button, orange newer version) is drawn around the toolbar border. The version check starts as soon as the script loads.

### Rules and safety
- Simplification (shape points and merging of useless nodes) never touches a roundabout segment anymore.
- No recomputed geometry (simplification, GPS traces) keeps an angle sharper than 20°.
- Eligibility rules (geometry rights, rank, zone, merge, node moves) are written once. The plan, the debug output and the re-checks at write time all rely on the same rules.

### Fixes
- Shortcuts: asynchronous SDK calls are now awaited. Previously `deleteShortcut` was rejected and shortcuts were never registered.

### Internal
- Attribute actions (Street type, unpaved, two-way) are declared once in `ATTRIBUTE_ACTIONS` and walked by the plan, the debug output, the summary and the apply step, so adding one is simple.
