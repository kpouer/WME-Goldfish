# Goldfish

Goldfish is a userscript (Tampermonkey / Greasemonkey) for the **Waze Map Editor (WME)**. It supports **Koifish**, the code name of Waze's project to integrate Google Maps into WME. It helps clean up segments imported or drawn in the editor: tiny segments, dangling nodes, unnamed segments, overly detailed geometry. It also aligns segments on a line or on the GPS traces, clones them, shifts them and reshapes roundabouts.

The UI follows the WME language (French and English are supported, English by default).

## What it does

### 1. Visual detection

Layers are added to the map to spot problems. Detection updates automatically while you edit.

| Detection | Criterion | Display |
|---|---|---|
| Segments that are too short | Unsaved segments shorter than 1 m (haversine length). Existing segments are never reported. | Red circle at the segment's midpoint (a segment under 1 m is invisible). A badge on the fish shows their count. |
| Unconnected nodes | Dangling node (on a new or existing segment) with another segment closer than 5 m (at any distance for Primary Street, Minor/Major Highway, Freeway and Ramp). | A marker on the node. |
| Google segment suggestions | Open segment-creation suggestions whose author account contains "Google", with a road type above Street (Primary Street, Minor/Major Highway, Freeway, Ramp). Read only. | Green halo along the suggestion. |

### 2. The toolbar

The toolbar sits in WME's edit bar (it can also be dragged to float freely). From left to right:

- the **fish** (**Clean**): runs every checked cleanup action, with the short-segment badge and the hourly edit counter;
- the **standalone buttons**: straighten, align, GPS traces, clone (see §4). They act on the selection and apply at once, without a summary; the fish never runs them;
- one button per **cleanup action** (runs that action alone, with its summary);
- **rollback**: undoes every unsaved change at once (WME's undo repeated back to the start, after a confirmation; WME's redo restores them);
- **options**: which cleanup actions the fish runs;
- **«** collapses the bar down to the fish and its counters (**»** expands it again).

A halo around the bar compares your version with the one published on [Greasy Fork](https://greasyfork.org/fr/scripts/609887-wme-goldfish): green when up to date, red when a newer version is available (an update button then appears next to the fish), orange when yours is newer.

### 3. Cleanup actions

Applied in this order, after a summary (§6):

| Button | Action | Segments concerned | Effect |
|---|---|---|---|
| 🗑 | Delete short segments | Unsaved segments < 1 m | Deletes them. |
| ⌫ | Clean | Unsaved segments | Sets their street and city to "None", as the WME address form does. The name of a saved road is never erased. |
| St | Street type | Unsaved segments | Sets the *Street* road type. |
| ⛰ | Remove "unpaved" | Unsaved segments | Removes the *unpaved* attribute. |
| ⇄ | Two-way | Unsaved segments | Makes them two-way. |
| 〰 | Simplify geometry | Selection, otherwise the unsaved segments, otherwise the segments visible on the map | Merges segments joined by a useless node (see the country rules below), then removes useless shape points (see below). Segments created by the merges are simplified too. Roundabout segments are never touched. Saved segments are only processed when visible on screen and when your rank (lock level) and editing area allow it. |

A node is useless when it joins exactly two segments with the same road type, street, direction, *unpaved* flag, restrictions and speed limits, and the two segments meet at the node at an angle of at least 120° (a sharper turn is kept), unless the merge would create a loop or a segment joining the same two nodes as an existing segment.

Shape points are simplified with Douglas-Peucker (1 m tolerance, end points kept, repeated until nothing changes):

- shape points closer than 5 m to an end node are removed (a dogleg that small is dropped whatever its angle);
- the first and last remaining shape points are kept when they lie within 10 m of their node and the line turns there by at least 5° (micro-doglegs, which set the junction angle and so the turn instruction);
- a shape point where the line makes an angle sharper than 20° (spike) is always removed. This rule applies to every geometry Goldfish recomputes, GPS traces alignment included.

### 4. Standalone buttons

These buttons act on the selected segments only and are applied directly, without a summary (WME's undo reverts them). Nothing is done when a segment or node they would touch is not visible on screen or not editable with your rank and editing area.

- **Straighten** removes every shape point of the selected segments: each becomes a straight line between its two nodes, which do not move.
- **Align** straightens the selected segments and lines them up on one straight line. The selection must be a single chain of segments: its two end nodes stay in place, every intermediate node is moved perpendicularly onto the line joining them (unselected segments connected to a moved node follow), then every segment of the chain loses its shape points. Nothing is done when the selection is not a single chain, or when a node would go backwards along the line or leave a segment shorter than 1 m.
- **GPS traces** aligns the selected segments on WME's GPS traces layer (the layer does not need to be shown). A progress bar follows the reading.
  - The tiles of that layer are read from WME's own server. Each trace is an arrow whose color gives its heading, so only the traces running the segment's way count (both ways for a two-way road, which is then centered between its two directions, never moved onto one lane).
  - Every 5 m along the segment, the traces within 10 m before and after and up to 15 m on each side give the offset of the road; the nearest dense band wins over a busier parallel road. In curves the window along the segment is shortened, and the measure is repeated along the corrected line (up to 5 passes, never more than 12 m away from the original segment), so that a segment cutting a curve ends up following it.
  - A segment that stays within 2 m of the traces is aligned and left alone (a message gives the largest offset). Otherwise it is redrawn onto them (shape points simplified to 0.5 m, no angle sharper than 20°) and its end nodes move by the offset measured there (unselected segments connected to a moved node follow; roundabout nodes never move).
  - Not changed: segments shorter than 10 m, roundabout segments, tunnel or underground segments (no GPS signal there: the traces nearby belong to other roads), segments whose traces jump from one road to another (stacked ramps of an interchange), and segments with traces on less than 60% of their length. A segment needing more than 64 tiles (roughly over 1 km) is refused: select part of it.
- **Clone** only appears when segments are selected and none of them belongs to a roundabout. It creates a copy of each selected segment (road type, direction, street and city, elevation, flags and speed limits), shifted 5 m to the right when the selection is rather vertical, 5 m down otherwise. The copies of segments connected to each other are connected too (also at junctions of 3 or 4 selected segments; a closed loop stays open where it starts), but never to existing segments: nothing is done when a copy's end would land within 0.5 m of an existing node, and a copy that WME connected to an existing segment anyway is deleted at once. The copies are selected afterwards, ready to be shifted.

### 5. Shift panel and roundabouts

Hovering the fish while segments are selected opens a panel below it:

- four **arrows** shift the selection north, south, east or west by the distance in the field (1 m by default, up to 100 m). Nodes move with the segments; unselected segments connected to a moved node follow by that end. A roundabout touched by the selection moves as a whole;
- when every selected segment belongs to the same roundabout, a **Rotation** section turns the whole roundabout around its center (angle in degrees, left = counterclockwise, right = clockwise) and a **Diameter** section shrinks or grows it by the distance in the field (never below 5 m);
- with a single roundabout segment selected, a **Nodes** section moves node A or node B one geometry point along the ring ("in" shortens the selected segment, "out" lengthens it); the roundabout's shape does not change.

These moves are applied directly and never count toward the hourly cap. Nothing moves when a segment would become shorter than 1 m, or when a touched segment or node is not visible on screen or not editable.

### 6. Summary before applying

The cleanup actions never write anything directly. Clicking the fish or a cleanup button first shows a **summary**: a table listing each segment that will change, saved or unsaved, with its name, id (or "new"), length and every change on its own line as "before → after" (previous name, road type, merge partner and removed node, number of shape points), plus an estimate of the scripted edits against the hourly cap. Clicking a row selects the segment, and the planned segments are surrounded by a halo. Nothing is changed until you click **Apply**. If the map changed in the meantime, the summary is recomputed. The summary window is modal: while it is open, the map, the Save button and every WME keyboard shortcut (Save included) are blocked; Escape closes it.

During the run, the same window stays open (buttons disabled), then closes; a message gives the number of changes applied. The changes can be reverted with WME's own undo. Goldfish never saves anything by itself and never adds any road on its own (a merge only replaces segments with one; only the clone button creates copies, on request).

### 7. Settings (WME *Scripts* tab)

- **Halo color** of the segments planned by the summary (green by default).
- **Debug mode**: explains in the browser console why each selected segment is or is not changed by each action (merges, alignment, GPS traces measures, etc.).
- **Keyboard shortcuts**: `1` runs the fish, `2` straightens the selected segments, `3` aligns them and `4` aligns them on the GPS traces (clone has none). A default key is only assigned when no other shortcut (WME's or another script's) already uses it. Click a field, then press the key combination (Escape cancels, Backspace removes the shortcut).

## Country rules

Goldfish follows by default the French community's [charter on scripts and mass editing](https://www.waze.com/discuss/t/scripts-et-edition-de-masse-la-doctrine-de-la-communaute-france/414279). The country is taken from the map (the main country in view) and shown in the toolbar, with the edit counter when the country is capped.

The **Default** row applies to France, to every country not configured in the script, and when the country is unknown (map without country, SDK error). Each other row is a configured country.

Settings that depend on the country:

| Country | Scripted edits per hour | 〰 Merge useless nodes |
|---|---|---|
| Default (France, non-configured countries, unknown country) | 500 (sliding hour) | Unsaved segments only (merging recreates the segment, charter §3.1) |
| AG | No cap (∞) | All segments (selection, otherwise unsaved ones, otherwise visible ones), saved ones within your rank and editing area |

Functions that are the same in every country (not configurable):

| Function | Segments concerned |
|---|---|
| 🗑 Delete segments < 1 m | Unsaved segments only |
| ⌫ Clean (no name, no city) | Unsaved segments only |
| St Street type | Unsaved segments only |
| ⛰ Remove "unpaved" | Unsaved segments only |
| ⇄ Two-way | Unsaved segments only |
| 〰 Remove useless shape points | Selection, otherwise unsaved segments, otherwise visible segments; never roundabouts; saved ones only when visible on screen and within your rank and editing area; micro-doglegs kept |
| Straighten, align, GPS traces, shift, roundabouts | Selection (and the segments connected to a moved node); saved ones only when visible on screen and within your rank and editing area |
| Clone | Selection; the originals are never modified |
| Summary before applying | Cleanup actions (fish and cleanup buttons) |

How the hourly cap is counted:

- Every modified object (segment or moved node) counts **once until it is saved**, whatever the number of actions on it. Deleting a short segment does not count (it was never saved).
- A merge counts its segments, plus the segment it creates. A clone counts one edit per copy.
- Shifts and roundabout changes (rotation, diameter, node moves) never count.
- The count is kept per country, over a sliding hour, and shared between WME tabs. Edits move from *pending* to the hour's count when you save; they are dropped if every unsaved change is undone.
- Before applying, the summary shows the estimated edits against what is left this hour. When the cap is reached during a run, the run stops, the following steps are skipped and a message is shown.

Configuring a country (top of `goldfish.user.js`, by WME country code or country name):

| Constant | Role | Current value |
|---|---|---|
| `DEFAULT_HOURLY_LIMIT` | Cap for every country absent from `COUNTRY_HOURLY_LIMITS` | `500` |
| `COUNTRY_HOURLY_LIMITS` | Per-country cap (`Infinity` = no cap) | `{ AG: Infinity }` |
| `PERMISSIVE_COUNTRIES` | Countries where merging is allowed on all segments | `['AG']` |

## Installation

1. Install a userscript manager: [Tampermonkey](https://www.tampermonkey.net/) or Greasemonkey.
2. Install the script from [Greasy Fork](https://greasyfork.org/fr/scripts/609887-wme-goldfish), or open `goldfish.user.js` and install it in the manager (or paste its contents into a new script).
3. Open <https://www.waze.com/editor> (or the beta editor). The Goldfish toolbar appears in the edit bar.

## Usage

1. Draw or import segments, or select the ones to process.
2. Open the **options** button to choose the actions run by the fish, or click a single action button.
3. Check the summary, then click **Apply** (the standalone buttons and the shift panel apply at once).
4. Check the result (WME undo reverts it), then save in WME as usual. Goldfish never saves anything by itself.

## Limitations

- Connecting two overlapping nodes is not possible: the WME SDK exposes no method that really merges two nodes.
- GPS traces alignment depends on the traffic recorded by Waze: little-used roads, tunnels and stacked interchanges are left alone, and the traces are only precise to a meter or two.
- No test suite or build: the script is a single file.

## Development

See [CLAUDE.md](CLAUDE.md) for the architecture. The script uses the official WME SDK (`getWmeSdk`).

## License

[MIT](LICENSE)
