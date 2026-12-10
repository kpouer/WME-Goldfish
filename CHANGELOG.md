# Changelog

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
- Open Google segment suggestions on road types above Street get a green halo.
- The version halo (green up to date, red outdated with an update button, orange newer version) is drawn around the toolbar border. The version check starts as soon as the script loads.

### Rules and safety
- Simplification (shape points and merging of useless nodes) never touches a roundabout segment anymore.
- No recomputed geometry (simplification, GPS traces) keeps an angle sharper than 20°.
- Eligibility rules (geometry rights, rank, zone, merge, node moves) are written once. The plan, the debug output and the re-checks at write time all rely on the same rules.

### Fixes
- Shortcuts: asynchronous SDK calls are now awaited. Previously `deleteShortcut` was rejected and shortcuts were never registered.
- Google suggestions are read asynchronously.

### Internal
- Attribute actions (Street type, unpaved, two-way) are declared once in `ATTRIBUTE_ACTIONS` and walked by the plan, the debug output, the summary and the apply step, so adding one is simple.
