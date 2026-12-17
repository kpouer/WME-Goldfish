// ==UserScript==
// @name         WME Goldfish
// @namespace    https://github.com/kpouer/wme-goldfish
// @version      0.31.1
// @description  Goldfish, a fish to help you manage Koifish. Koi: rejects short suggestions, cleans the segments it adds (no name, Street, two-way). Merges useless nodes, simplifies geometry. Realigns segments on GPS traces, checks direction, clones, shifts. Flags short segments and unconnected nodes. Saved segments only touched if visible and allowed by your rank and area. Summary first, never saves, 500 scripted edits/h max.
// @description:fr  Goldfish, un poisson pour vous aider à gérer Koifish. Koï : rejette les suggestions trop courtes, nettoie les segments ajoutés (sans nom, Street, double sens). Fusionne les nœuds inutiles, simplifie la géométrie. Réaligne sur les traces GPS, vérifie le sens, clone, décale. Signale segments courts et nœuds non connectés. Segments enregistrés modifiés si visibles et permis par rang et zone. Résumé d'abord, n'enregistre jamais, 500 éditions/h max.
// @description:en  Goldfish, a fish to help you manage Koifish. Koi: rejects short suggestions, cleans the segments it adds (no name, Street, two-way). Merges useless nodes, simplifies geometry. Realigns segments on GPS traces, checks direction, clones, shifts. Flags short segments and unconnected nodes. Saved segments only touched if visible and allowed by your rank and area. Summary first, never saves, 500 scripted edits/h max.
// @author       kpouer
// @icon         data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20512%20512%22%3E%3Cg%20fill%3D%22%23F37934%22%3E%3Cpath%20d%3D%22M240.835%2C288.625c-19.528%2C25.107-64.51%2C122.453-145.4%2C116.873c-80.901-5.579-89.27-58.583-89.27-58.583c13.948%2C0%2C69.015%2C22.068%2C75.603-22.828c8.684-59.159%2C90.377-62.252%2C90.377-62.252c-71.131-2.79-59.039-53.905-84.949-72.347C58.974%2C169.408%2C0%2C199.074%2C0%2C199.074c61.503-209.497%2C234.181%2C16.781%2C234.181%2C16.781c-13.21%2C10.377-21.59%2C21.862-21.59%2C33.954C212.591%2C263.822%2C223.847%2C277.022%2C240.835%2C288.625z%22%2F%3E%3Cpath%20d%3D%22M428.437%2C179.378c-14.969-6.111-31.88-9.997-50.67-9.997c-23.305%2C0-66.008%2C9.52-102.632%2C24.89c-41.444-46.708%2C4.982-63.815%2C13.981-63.945c17.596-0.25%2C43.321%2C0%2C97.02-20.928C439.834%2C88.48%2C428.437%2C179.378%2C428.437%2C179.378z%22%2F%3E%3Cpath%20d%3D%22M429.368%2C367.453c-24.999%2C18.138-117.351%2C11.875-116.58-2.725c1.042-19.81%2C9.965-31.783%2C19.549-40.586c17.161%2C3.929%2C32.673%2C6.09%2C43.777%2C6.09c23.023%2C0%2C43.224-5.84%2C60.483-14.437C442.437%2C324.305%2C453.422%2C346.091%2C429.368%2C367.453z%22%2F%3E%3C%2Fg%3E%3Cpath%20fill%3D%22%23FBA026%22%20d%3D%22M512%2C249.803c0%2C0-25.313%2C45.308-73.4%2C69.243c-17.27%2C8.608-37.471%2C14.448-60.494%2C14.448c-46.22%2C0-168.77-37.471-168.77-83.69c0-22.914%2C30.133-43.68%2C66.138-58.789c36.624-15.37%2C79.327-24.89%2C102.632-24.89c18.79%2C0%2C35.701%2C3.886%2C50.67%2C9.997C483.235%2C198.319%2C512%2C249.803%2C512%2C249.803z%22%2F%3E%3Cg%20fill%3D%22%23F37934%22%3E%3Cpath%20d%3D%22M512%2C249.803c0%2C0-25.313%2C45.308-73.4%2C69.243h-0.011c-12.841-7.077-36.602-28.515-36.602-69.243s16.89-63.023%2C26.79-73.682C483.235%2C198.319%2C512%2C249.803%2C512%2C249.803z%22%2F%3E%3Cpath%20d%3D%22M363.809%2C226.055c-11.89%2C0-21.528-9.639-21.528-21.528c0-11.89%2C9.639-21.528%2C21.528-21.528V226.055z%22%2F%3E%3Cpath%20d%3D%22M363.809%2C269.113c-11.89%2C0-21.528-9.639-21.528-21.528c0-11.89%2C9.639-21.528%2C21.528-21.528V269.113z%22%2F%3E%3Cpath%20d%3D%22M363.809%2C312.169c-11.89%2C0-21.528-9.639-21.528-21.528c0-11.89%2C9.639-21.528%2C21.528-21.528V312.169z%22%2F%3E%3Cpath%20d%3D%22M304.107%2C233.808c-7.608%2C0-13.777-6.168-13.777-13.777c0-7.609%2C6.168-13.777%2C13.777-13.777V233.808z%22%2F%3E%3Cpath%20d%3D%22M304.107%2C261.361c-7.608%2C0-13.777-6.168-13.777-13.777c0-7.608%2C6.168-13.777%2C13.777-13.777V261.361z%22%2F%3E%3Cpath%20d%3D%22M304.107%2C288.913c-7.608%2C0-13.777-6.168-13.777-13.777c0-7.608%2C6.168-13.777%2C13.777-13.777V288.913z%22%2F%3E%3C%2Fg%3E%3Ccircle%20fill%3D%22%23CA463D%22%20cx%3D%22446.229%22%20cy%3D%22238.903%22%20r%3D%228.684%22%2F%3E%3C%2Fsvg%3E
// @license      MIT
// @match        https://www.waze.com/editor*
// @match        https://www.waze.com/*/editor*
// @match        https://beta.waze.com/editor*
// @match        https://beta.waze.com/*/editor*
// @exclude      https://www.waze.com/user/editor*
// @grant        GM_xmlhttpRequest
// @grant        GM.xmlHttpRequest
// @grant        unsafeWindow
// @connect      greasyfork.org
// @connect      api.greasyfork.org
// ==/UserScript==

/* global GM_info, GM_xmlhttpRequest, GM, unsafeWindow */

(function () {
    'use strict';

    const SCRIPT_ID = 'wme-goldfish';
    const SCRIPT_NAME = 'Goldfish';
    const SCRIPT_VERSION = typeof GM_info !== 'undefined' ? GM_info.script.version : '?';
    /** Page window: the script runs in the manager's sandbox (GM grants), WME globals live on the page. */
    const pageWindow = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
    /** Published version on Greasy Fork (JSON API; WME's CSP blocks fetch, so GM_xmlhttpRequest + @connect). */
    const GREASYFORK_API_URL = 'https://api.greasyfork.org/scripts/609887.json';
    const GREASYFORK_PAGE_URL = 'https://greasyfork.org/scripts/609887-wme-goldfish';
    const LAYER_NAME = 'goldfish-short-segments';
    const UNCONNECTED_LAYER_NAME = 'goldfish-unconnected-segments';
    const CLOSE_SHAPE_LAYER_NAME = 'goldfish-close-shape-points';
    const CLOSE_SHAPE_COLOR = '#9c27b0'; // purple circle: segment end closer than CLOSE_SHAPE_M to its next shape point
    const CLOSE_SHAPE_M = 1;
    const HALO_LAYER_NAME = 'goldfish-planned-segments';
    const HOVER_LAYER_NAME = 'goldfish-hovered-segment';
    const HOVER_NODE_LAYER_NAME = 'goldfish-hovered-node';
    const HOVER_HALO_COLOR = '#ff0000'; // halo of the summary row under the mouse
    const GOOGLE_SUGGESTION_LAYER_NAME = 'goldfish-google-suggestions';
    const SHORT_SUGGESTION_LAYER_NAME = 'goldfish-short-suggestions'; // open suggestions of zero length
    // Rejection reason of the selected short suggestions: SDK ROAD_EXISTS, shown in WME as "Suggestion is nearly
    // identical to Waze / Looks like a bug" (rejections_menu.reason_6).
    const SHORT_SUGGESTION_REJECT_REASON = 6;
    // Rejection reason of the toolbar "reject" button: SDK ROAD_NOT_EXISTS ("There is nothing here").
    const BUTTON_REJECT_REASON = 0;
    const GOOGLE_SUGGESTION_COLOR = '#00c853'; // green halo of the Google segment suggestions above Street
    const GOOGLE_ACCOUNT_PATTERN = /google/i;   // author account of the suggestions to highlight
    const DEFAULT_HALO_COLOR = '#00c853'; // green halo of the segments the summary plans to modify
    const NEAR_DISTANCE_M = 5;    // an unconnected node is only reported if a segment is closer than this
    // Road types (WME ids) whose unconnected nodes are reported at any distance: Primary Street, Freeway,
    // Ramp, Major Highway, Minor Highway.
    const UNLIMITED_NEAR_ROAD_TYPES = new Set([2, 3, 4, 6, 7]);
    // Road types (WME ids) that are not routable: Walking Trail, Pedestrian Boardwalk, Stairway, Railroad,
    // Runway/Taxiway. Dead-end detection ignores them (as dangling segments and as neighbours).
    const NON_ROUTABLE_ROAD_TYPES = new Set([5, 10, 16, 18, 19]);
    const SUGGESTION_JOIN_M = 1;  // suggestion ends this close (m) to another suggestion are connected
    const ZERO_LENGTH_M = 0.001;  // a segment of at most 1 mm counts as zero-length
    // Suggestions sharing a source node whose ends there differ by more than this are aligned before "Add to map"
    // (alignSuggestionEnds): otherwise WME's approval fails ("Could not find connecting node between segment ...").
    const SUGGESTION_END_MISMATCH_M = 0.001;
    const REFRESH_DELAY_MS = 250;  // refresh debounce
    const STREET_ROAD_TYPE = 1;    // WME id of the "Street" road type
    // Road types (WME ids) above Street: Primary Street, Freeway, Ramp, Major Highway, Minor Highway.
    const ABOVE_STREET_ROAD_TYPES = new Set([2, 3, 4, 6, 7]);
    const EARTH_RADIUS_M = 6371008.8;
    const SHIFT_DEFAULT_M = 1;     // shift: default distance (the last one used is kept in the prefs)
    const SHIFT_MAX_M = 100;       // shift: largest distance accepted
    const ROTATE_DEFAULT_DEG = 1;  // roundabout rotation: default angle (the last one used is kept in the prefs)
    const ROTATE_MAX_DEG = 180;    // roundabout rotation: largest angle accepted
    const ROUNDABOUT_MIN_DIAMETER_M = 5; // roundabout resize: never below this diameter
    const SHIFT_HIDE_DELAY_MS = 300; // shift panel: delay before hiding it once the mouse left the fish and the panel
    const RELOAD_WAIT_STEPS = 60; // reload button: at most 60 x 500 ms waiting for WME to load the data
    const ROLLBACK_MAX_UNDOS = 10000; // rollback: upper bound on WME undo calls (never loops forever)
    const ALIGN_TOLERANCE_M = 0.1; // align: an intermediate node closer than this to the line is not moved
    const CLONE_OFFSET_M = 5;      // clone: copies placed this far to the east (vertical selection) or to the south
    const CLONE_NODE_CLEARANCE_M = 0.5; // clone: refused when a copy's end lands closer than this to an existing node
    const CLONE_EXTENSION_M = 1;   // clone: a chain ending at a junction is extended this far to cross the other one (then trimmed)
    // GPS traces alignment: WME's GPS layer tiles (arrows whose hue is their heading) read at this zoom.
    const TRACE_TILE_ZOOM = 18;    // about 0.2 m per pixel at mid latitudes
    const TRACE_TILE_PX = 512;     // size of a GPS tile
    const TRACE_MAX_TILES = 64;    // refused past this many tiles for one segment (segment too long)
    const TRACE_CACHE_MS = 10 * 60 * 1000; // tiles read are kept this long
    const TRACE_CACHE_TILES = 256; // ...and at most this many
    const WEB_MERCATOR_RADIUS_M = 6378137;
    const TRACE_SAMPLE_M = 5;      // one measure every 5 m along the segment
    const TRACE_WINDOW_M = 10;     // each measure reads the traces within 10 m before and after it (on a straight line)
    const TRACE_WINDOW_MIN_M = 4;  // ...shortened in curves down to this, so that the curve does not smear the measure
    const TRACE_CURVE_BLUR_M = 0.5; // window shortened so that the curve drifts at most this much from its tangent
    const TRACE_PASSES = 5;        // fit repeated along the corrected line (curves), at most this many times
    const TRACE_CONVERGED_M = 0.5; // ...until the remaining offset is under this
    const TRACE_JUMP_M = 4;        // two consecutive measures this far apart: the traces jump between roads
    const TRACE_MAX_JUMPS = 0.1;   // ...on more than this share of the measures, the segment is left alone (stacked roads)
    const TRACE_MAX_SHIFT_M = 12;  // a fitted line never strays further than this from the original one (another road)
    const TRACE_DP_EPSILON_M = 0.5; // Douglas-Peucker tolerance of a line rebuilt on the traces (keeps the curves)
    const TRACE_SEARCH_M = 15;     // ...and up to 15 m on each side of the segment
    const TRACE_BIN_M = 0.5;       // cross-track histogram bins
    const TRACE_SMOOTH_M = 1.5;    // smoothing of the histogram before looking for its peak
    const TRACE_PEAK_M = 3;        // the offset is the mean of the pixels within this distance of the peak
    const TRACE_HUE_TOLERANCE_DEG = 30; // a trace counts when its heading is this close to the segment's direction
    const TRACE_MIN_PIXELS = 40;   // trace pixels needed for a measure (per direction)
    const TRACE_MIN_SHARE = 0.35;  // share of them that must lie around the peak (else too scattered)
    const TRACE_MIN_COVERAGE = 0.6; // share of the measures needed to align a segment
    const TRACE_TOLERANCE_M = 2;   // a segment (or node) closer than this to the traces is aligned (traces are noisy)
    const TRACE_SMOOTH_WAVELENGTH_M = 80; // offset bends shorter than this are smoothed out (Whittaker smoother): no waves from the GPS noise
    const TRACE_FILLED_WEIGHT = 0.1; // weight of an interpolated offset (sample without traces) in the smoother
    const TRACE_PEAK_RATIO = 0.5;  // a local peak at least this high (relative to the highest) can be the road: the nearest one wins
    const TRACE_MIN_LENGTH_M = 10; // shorter segments are not measured
    // Direction analysis: the same GPS tiles, the trace pixels counted by heading (A to B or B to A) near the road.
    const ANALYZE_BAND_M = 4;      // pixels counted within this distance of the traces' peak (a dual carriageway's other side is further)
    const ANALYZE_MIN_COVERAGE = 0.5; // share of the samples that must have a peak
    const ANALYZE_MIN_PIXELS = 200; // trace pixels needed over the whole segment
    const ANALYZE_REVERSE_SHARE = 0.8; // one-way segment: at least this share of the traces the other way = reversed
    const ANALYZE_BOTH_SHARE = 0.25; // ...at least this share = traces both ways (two-way road)
    const ANALYZE_ONE_WAY_SHARE = 0.03; // two-way segment: one direction under this share = traces one way only
    const ANALYZE_MAX_SEGMENTS = 200; // visible segments analyzed at most, nearest the map center first
    const ANALYZE_IGNORED_ROAD_TYPES = new Set([...NON_ROUTABLE_ROAD_TYPES, 15]); // non-routable paths and ferries
    const CENTER_ZOOM = 17;        // zoom level when a summary/analysis row centers the map on a segment
    const CENTER_FIT = 0.8;        // ...the segment must fill at most this share of the map extent, else zoom out
    const CENTER_MIN_ZOOM = 12;    // lowest zoom used to fit a long segment
    const DP_EPSILON_M = 0.5;       // Douglas-Peucker tolerance in meters
    const LONG_SEGMENT_M = 50;     // a simplified segment longer than this must lose at least LONG_SEGMENT_MIN_REMOVED points, else it is ignored
    const LONG_SEGMENT_MIN_REMOVED = 10;
    const MIN_SHAPE_ANGLE_DEG = 20; // a recomputed geometry never keeps a shape point whose two pieces meet at a sharper angle (spike)
    const DOGLEG_PROTECT_M = 10;   // first/last shape point kept if this close to its node (micro-dogleg: junction angle)
    const DOGLEG_REMOVE_M = 5;     // GPS traces only: shape point closer than this to an end node, removed (the simplification keeps doglegs)
    const DOGLEG_MIN_DEVIATION_DEG = 5; // ...and only if the line turns at it by at least this much (else almost aligned: no dogleg)
    const PREFS_KEY = `${SCRIPT_ID}-prefs`;
    const QUOTA_KEY = `${SCRIPT_ID}-quota`;
    const QUOTA_WINDOW_MS = 60 * 60 * 1000;  // one-hour sliding window
    const QUOTA_DISPLAY_MS = 30 * 1000;      // display refresh (edits leave the window)
    // Pending reservations of every open tab, shared so that two tabs cannot each reserve up to the cap.
    const PENDING_KEY = `${SCRIPT_ID}-pending`;
    // A tab renews its entry every QUOTA_DISPLAY_MS; past this age (tab closed or crashed) the entry is ignored.
    const PENDING_STALE_MS = 3 * 60 * 1000;
    /** Id of this tab in the shared pending reservations. */
    const TAB_ID = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    // Default rules = French charter: cap of 500 scripted edits per hour (§3.3), segment merging
    // limited to unsaved segments. They apply everywhere, including when the country is unknown.
    const DEFAULT_HOURLY_LIMIT = 500;
    // Edits (objects) planned at most when the script targets the visible segments, i.e. neither the selection
    // nor the edits in progress: the segments nearest the map center are kept.
    const VISIBLE_EDIT_LIMIT = 20;
    // Hourly cap of scripted edits per country (WME country code or country name -> number).
    // A country absent from this table gets DEFAULT_HOURLY_LIMIT; Infinity means no cap.
    // Exceptions only for countries outside France, whose local community rules allow them: the France
    // doctrine (500 per hour, merging limited to unsaved segments) never applies to them, and France itself
    // must never be listed here nor in PERMISSIVE_COUNTRIES. Each entry should cite its local rule.
    const COUNTRY_HOURLY_LIMITS = {
        AG: Infinity
    };
    // Countries where merging of all segments is allowed (not only unsaved ones).
    // Entries: WME country code (e.g. 'BE') or country name. List to be determined.
    const PERMISSIVE_COUNTRIES = new Set([
        'AG'
    ]);
    /** Unknown country (map without country, SDK error): treated like France. */
    const UNKNOWN_COUNTRY = { key: '?', label: '?', name: '?' };

    /** @type {import('wme-sdk-typings').WmeSDK} */
    let sdk;
    let toolbar;
    let countLabel;
    let cleanButton;
    /** One toolbar button per action: key -> button (runs the summary of that action only). */
    const actionButtons = {};
    /** Text nodes of the checkbox labels (some change depending on the country). */
    const optionLabels = {};
    /** Checkbox rows of the settings tab (their tooltip carries the description). */
    const optionRows = {};
    /** Shift panel shown below the fish on hover (only with selected segments): 4 arrows and the distance. */
    let shiftPanel;
    let shiftInput;
    /** Shift arrows: direction -> button. */
    const shiftButtons = {};
    let shiftHideTimer = null;
    let rotateInput;
    /** Roundabout buttons of the shift panel: rotateLeft, rotateRight, shrink, grow -> button. */
    const roundaboutButtons = {};
    /** Incremented on each opening request: an older one still reading the selection gives up. */
    let shiftOpenToken = 0;
    /** Collapse button: hides the actions, keeps the fish and the counters. */
    let collapseButton;
    /** Image of the fish button: the fish, or the koi while segment suggestions are selected (`updateFishIcon`). */
    let fishIcon;
    /** True while segment suggestions are selected: the fish button is the koi (icon and tooltip). */
    let koiMode = false;
    /** Suggestions rejected by the koi: ignored from then on by every Goldfish detection and action (`readSuggestions`). */
    const koiRejected = new Set();
    let collapsed = false;
    /** Position (px from the top-left corner) where the reset button floats the toolbar. */
    const RESET_POSITION_PX = 60;
    let floating = false;
    let grip;
    let refreshTimer = null;
    let refreshing = false;
    let refreshAgain = false;
    let quotaLabel;
    /** Current country: { key, label, name } (UNKNOWN_COUNTRY if unknown). */
    let currentCountry = UNKNOWN_COUNTRY;
    /** Unsaved scripted edits: country key -> Set of object keys (an object counts once). */
    const pendingEdits = new Map();
    /**
     * Segment created by the script (merge result, clone piece) -> edit key of the object it comes from, so that
     * later edits on it count with that object's (an object counts once per save). Cleared with the reservations.
     */
    const editKeyAliases = new Map();
    /** Segment id -> junction id, for the segments of a roundabout (see primeJunctionKeys). */
    const segmentJunctions = new Map();
    /** True when the cap interrupted the current run. */
    let quotaBlocked = false;
    /** True while Clean runs: reserved edits are not all written yet. */
    let cleanRunning = false;
    /** Log of the current Clean run: change type -> { ids, extra, actions }. */
    let runLog = null;
    let reportPanel;
    /** Covers the page while the panel is open or a run is in progress (modal: no click on the map nor on Save). */
    let reportBackdrop;
    /** True while a summary or a run is being computed. */
    let busyNow = false;

    /** Current result: [{ id, length, geometry }] (unsaved segments of zero length) */
    let shortSegments = [];
    /** Open segment suggestions of zero length (any author or road type): [{ id, geometry }] */
    let shortSuggestions = [];
    /** Unconnected nodes of the segments */
    let unconnectedNodes = [];
    /** Segment ends closer than CLOSE_SHAPE_M to the next shape point: [{ segmentId, end, coordinates }] */
    let closeShapeEnds = [];
    /** Open segment-creation suggestions from a Google account, above Street: [{ id, roadType, geometry }] */
    let googleSuggestions = [];

    // ---------------------------------------------------------------- init

    // ------------------------------------------------------------- i18n
    const MESSAGES = {
        fr: {
            grip: 'Déplacer (double-clic : réinitialiser)',
            settingsActions: 'Actions exécutées par le poisson',
            settingsToolbar: 'Barre d\'outils',
            settingsAdvanced: 'Avancé',
            settingsButtons: 'Boutons affichés dans la barre',
            rollback: 'Annuler les actions de Goldfish',
            reloadData: 'Libérer et recharger les données',
            collapse: 'Réduire la barre',
            expand: 'Afficher toutes les actions',
            cleanTitle: 'Clean : fusionne les nœuds inutiles puis simplifie la géométrie (résumé, puis application)',
            koiTitle: () => `Koifish : rejette les suggestions sélectionnées de longueur nulle (« Looks like a bug ») et ajoute les autres à la carte (type Rue, rue et ville « Aucune », non revêtu retiré, double sens, puis fusion des nœuds inutiles et simplification)`,
            cleanTitleCount: (n) => `Clean : fusionne les nœuds inutiles puis simplifie la géométrie (résumé, puis application ; ${n} segment${n > 1 ? 's' : ''} de longueur nulle)`,
            planTitle: 'Goldfish : changements prévus',
            planNone: 'Aucun changement à faire',
            planNoneToast: 'Goldfish : aucun changement à faire',
            panelMinimize: 'Réduire',
            panelRestore: 'Agrandir',
            planApply: 'Appliquer',
            planApplying: 'Goldfish : application en cours…',
            planMergedNote: 'Les segments issus des fusions seront aussi simplifiés.',
            planVisibleLimit: (n, dropped) => `Ni sélection ni édition en cours : limité à ${n} édition(s), les plus proches du centre de la carte (${dropped} autre(s) modification(s) laissée(s) de côté)`,
            tableExclude: 'Retirer ce segment du résumé',
            tableTitle: (n, saved) => `${n} segment(s) modifié(s), dont ${saved} enregistré(s) :`,
            tableHeaders: ['', 'Segment', 'Id', 'Longueur', 'Changements (avant → après)'],
            tableNew: 'nouveau',
            nodesTitle: (n) => `${n} nœud(s) supprimé(s) (survolez une ligne pour le voir sur la carte) :`,
            nodeRow: (nodeId, a, b) => `Nœud ${nodeId} (entre les segments ${a} et ${b})`,
            pointsToggle: (n) => `${n} point(s) supprimé(s)`,
            pointRow: (index) => `Point n°${index}`,
            nodeExclude: 'Garder ce nœud : ne pas fusionner ces deux segments',
            savedNoName: '(sans nom)',
            savedSelect: 'Cliquer pour centrer la carte sur ce segment et le sélectionner',
            change: {
                clean: (before) => `Rue et ville : ${before} → Aucune / Aucune`,
                roadType: (before, after) => `Type : ${before} → ${after}`,
                unpaved: () => 'Non bitumé : oui → non',
                twoWay: () => 'Sens : sens unique → double sens',
                merge: (other, nodeId) => `Fusionné avec le segment ${other} (nœud ${nodeId} supprimé)`,
                geometry: (before, after) => `Points de géométrie : ${before} → ${after}`,
                straighten: (before, after) => `Rendu rectiligne : ${before} → ${after} points`,
                align: (before, after) => `Rendu rectiligne et aligné : ${before} → ${after} points`,
                alignNode: (nodeId, m) => `Nœud ${nodeId} déplacé de ${m} m sur la ligne`,
                trace: (mean, max, before, after) => `Recalé sur les traces GPS (écart moyen ${mean} m, max ${max} m) : ${before} → ${after} points`,
                traceNode: (nodeId, m) => `Nœud ${nodeId} déplacé de ${m} m sur les traces GPS`,
                shift: (m, dir) => `Déplacé de ${m} m vers ${dir}`,
                followNode: (nodeId) => `Extrémité suivant le nœud ${nodeId} déplacé`,
                rotate: (deg, dir) => `Rond-point tourné de ${deg}° vers ${dir}`,
                resize: (before, after) => `Diamètre du rond-point : ${before} → ${after} m`,
                nodeMove: (node, nodeId, out) => `Nœud ${node} (${nodeId}) ${out ? 'écarté' : 'rapproché'} d'un point de géométrie le long du rond-point`,
                clone: (m, dir) => `Copié ${m} m vers ${dir} (nouveau segment non connecté aux segments existants)`,
            },
            planQuota: (n, left) => `Environ ${n} édition(s) scriptée(s) ; il en reste ${left} dans l'heure`,
            planQuotaOver: (n, left) => `Environ ${n} édition(s) scriptée(s) pour ${left} restante(s) dans l'heure : l'exécution s'arrêtera au plafond`,
            planQuotaNone: (n) => `Environ ${n} édition(s) scriptée(s) (pas de plafond dans ce pays)`,
            planStale: 'Goldfish : la carte a changé, résumé mis à jour',
            versionOutdated: (latest) => `Goldfish v${SCRIPT_VERSION} : la version v${latest} est disponible sur Greasy Fork`,
            versionAhead: (latest) => `Goldfish v${SCRIPT_VERSION} : plus récente que la version publiée (v${latest})`,
            versionCurrent: () => `Goldfish v${SCRIPT_VERSION} : à jour`,
            updateButton: (latest) => `Mettre à jour vers la v${latest} (ouvre l'installation depuis Greasy Fork)`,
            settingsHalo: 'Couleur du halo des segments à modifier',
            settingsHaloReset: 'Couleur par défaut',
            settingsOrientation: 'Orientation de la barre',
            resetPosition: 'Remettre la barre en vue',
            orientationHorizontal: 'Horizontale',
            orientationVertical: 'Verticale',
            settingsIntegration: 'Intégration',
            raUtilIntegration: 'Utiliser WME RA Util pour les ronds-points s\'il est installé (sa fenêtre remplace mon panneau et se place sous la barre)',
            raUtilMissing: 'WME RA Util n\'est pas installé : il permet de déplacer, tourner et redimensionner les ronds-points.',
            companionInstall: 'Installer depuis Greasy Fork',
            ssUtilIntegration: 'Utiliser WME Segment Shift Utility pour décaler les segments s\'il est installé (sa fenêtre remplace mon panneau et se place sous la barre)',
            ssUtilMissing: 'WME Segment Shift Utility n\'est pas installé : il décale des segments ou leurs nœuds sans les déconnecter.',
            ssUtilOnHover: 'Afficher Segment Shift Utility seulement après le survol du poisson',
            raUtilOnHover: 'Afficher RA Util seulement après le survol du poisson',
            settingsDebug: 'Mode debug : expliquer dans la console pourquoi les segments sélectionnés sont modifiés, fusionnés ou non',
            shortcutsTitle: 'Raccourcis clavier',
            shortcut_clean: 'Lancer le poisson (fusion des nœuds inutiles puis simplification, après résumé)',
            shortcut_straighten: 'Rendre rectilignes les segments sélectionnés',
            shortcut_align: 'Rendre rectilignes et aligner les segments sélectionnés',
            shortcut_trace: 'Aligner les segments sélectionnés sur les traces GPS',
            shortcutNone: 'Aucun',
            shortcutPress: 'Appuyez…',
            shortcutHelp: 'Cliquer puis appuyer sur la combinaison de touches (Échap : annuler, Retour arrière : retirer)',
            shortcutClear: 'Retirer le raccourci',
            shortcutReset: (keys) => `Raccourci par défaut (${keys})`,
            shortcutTaken: (keys) => `${keys} est déjà utilisé`,
            geometry: 'Simplifier la géométrie (points de forme, nœuds inutiles)',
            geometryMergeUnsaved: 'Simplifier la géométrie (points de forme, nœuds inutiles ; fusion limitée aux segments non enregistrés)',
            geometryDesc: `Sur la sélection, sinon sur les segments non enregistrés, sinon sur les segments visibles : fusionne deux segments reliés par un nœud qui n'en relie aucun autre quand ils ont les mêmes type, nom, sens, option non bitumé, restrictions et limites de vitesse (quel que soit l'angle au nœud ; jamais si le segment fusionné relierait les mêmes nœuds qu'un autre segment), puis retire les points de forme qui s'écartent de moins de ${DP_EPSILON_M} m de la ligne (les extrémités sont gardées ; les micro-doglegs, premier et dernier point de forme à moins de ${DOGLEG_PROTECT_M} m de leur nœud où la ligne tourne d'au moins ${DOGLEG_MIN_DEVIATION_DEG}°, ne sont jamais touchés). Un autre point de forme où la ligne forme un angle de moins de ${MIN_SHAPE_ANGLE_DEG}° (pointe) est toujours retiré. Un rond violet signale une extrémité de segment à moins de ${CLOSE_SHAPE_M} m du point de forme suivant.`,
            straighten: 'Rendre rectilignes les segments sélectionnés',
            straightenDesc: 'Retire tous les points de forme des segments sélectionnés : chacun devient une ligne droite entre ses deux nœuds, qui ne bougent pas. Action indépendante, appliquée directement sans résumé : le poisson ne l\'exécute jamais. Un segment enregistré doit être visible à l\'écran et modifiable avec votre rang et votre zone d\'édition.',
            straightenNoSelection: 'Goldfish : sélectionnez les segments à rendre rectilignes',
            straightenNothing: 'Goldfish : aucun segment sélectionné à rendre rectiligne (déjà droits, non visibles ou non modifiables)',
            align: 'Rendre rectilignes et aligner les segments sélectionnés',
            alignDesc: `Les segments sélectionnés doivent former une seule chaîne. Ses deux nœuds d'extrémité ne bougent pas ; les nœuds intermédiaires sont déplacés perpendiculairement sur la droite qui les relie (les segments non sélectionnés qui y sont reliés suivent), puis chaque segment perd ses points de forme. Action indépendante, appliquée directement sans résumé : le poisson ne l'exécute jamais. Rien n'est fait si un nœud déplacé ou un segment touché n'est pas visible à l'écran ou modifiable avec votre rang et votre zone d'édition.`,
            alignNoSelection: 'Goldfish : sélectionnez les segments à aligner',
            trace: 'Aligner les segments sélectionnés sur les traces GPS',
            traceDesc: `Lit le calque des traces GPS de WME (les flèches dont la direction correspond au sens du segment ; un double sens est centré entre ses deux sens) et mesure tous les ${TRACE_SAMPLE_M} m l'écart entre chaque segment sélectionné et les traces. Un segment à plus de ${TRACE_TOLERANCE_M} m des traces est redessiné sur elles, virages compris (mesure répétée le long de la ligne corrigée, géométrie simplifiée à ${TRACE_DP_EPSILON_M} m, jamais d'angle de moins de ${MIN_SHAPE_ANGLE_DEG}°) et ses nœuds d'extrémité sont déplacés (les segments non sélectionnés qui y sont reliés suivent) ; un segment sans assez de traces, de rond-point, en tunnel ou souterrain, ou dont les traces sautent d'une route à l'autre (routes empilées) n'est pas modifié. Action indépendante, appliquée directement sans résumé : le poisson ne l'exécute jamais. Rien n'est fait si un nœud déplacé ou un segment touché n'est pas visible à l'écran ou modifiable avec votre rang et votre zone d'édition.`,
            traceNoSelection: 'Goldfish : sélectionnez les segments à aligner sur les traces GPS',
            traceNothing: 'Goldfish : aucun segment sélectionné à aligner sur les traces GPS',
            traceProgress: (i, n, pct) => `Goldfish : lecture des traces GPS, segment ${i}/${n} (${pct} %)…`,
            traceAligned: (m) => `Goldfish : segments sélectionnés alignés sur les traces GPS (écart max ${m} m)`,
            traceRefused: (why) => `Goldfish : alignement sur les traces GPS impossible (${why})`,
            traceWhy: {
                noLayer: 'calque des traces GPS introuvable',
                tooManyTiles: 'segment trop long, sélectionnez-en une partie',
                fetchFailed: 'lecture des traces GPS impossible',
                noTraces: `pas assez de traces GPS fiables sur les segments sélectionnés (au moins ${TRACE_MIN_LENGTH_M} m, hors rond-point, tunnel et niveau souterrain, sans route empilée ou parallèle trop proche)`,
                shortSegment: `un segment serait de longueur nulle`,
                locked: (kind, id) => `${kind === 'node' ? 'le nœud' : 'le segment'} ${id} n'est pas visible à l'écran ou pas modifiable`,
            },
            clone: `Cloner les segments sélectionnés à ${CLONE_OFFSET_M} m`,
            cloneDesc: `Crée une copie de chaque segment sélectionné (type, sens, nom et ville, niveau, options et limites de vitesse), décalée de ${CLONE_OFFSET_M} m vers la droite si la sélection est plutôt verticale, vers le bas sinon. Les copies peuvent être connectées entre elles, jamais aux segments existants : rien n'est fait si une extrémité de copie tombe à moins de ${CLONE_NODE_CLEARANCE_M} m d'un nœud existant. Nécessite une sélection, hors rond-point. Action indépendante, appliquée directement sans résumé : le poisson ne l'exécute jamais.`,
            cloneNoSelection: 'Goldfish : sélectionnez les segments à cloner',
            cloneNothing: 'Goldfish : aucun segment sélectionné à cloner',
            cloneRefused: (why) => `Goldfish : clonage impossible (${why})`,
            cloneWhy: {
                roundabout: (id) => `le segment ${id} appartient à un rond-point`,
                nearNode: (id, nodeId) => `la copie du segment ${id} toucherait le nœud existant ${nodeId}`,
                selfLoop: (id) => `le segment ${id} commence et finit au même nœud`,
                junction: (id) => `plus de 4 segments sélectionnés se rejoignent au nœud ${id}`,
            },
            connectedSuggestions: 'Sélectionner les suggestions connectées',
            connectedSuggestionsDesc: `Avec des segments suggérés sélectionnés, ajoute à la sélection les autres suggestions ouvertes de la zone visible qui s'y rattachent, de proche en proche (extrémités à moins de ${SUGGESTION_JOIN_M} m). N'écrit rien.`,
            rejectSuggestions: 'Refuser les suggestions sélectionnées',
            rejectSuggestionsDesc: 'Avec des segments suggérés sélectionnés, refuse les suggestions ouvertes (motif « Looks like a bug »). Les suggestions refusées sont désélectionnées.',
            rejectSuggestionsNone: 'Goldfish : aucune suggestion ouverte à refuser dans la sélection',
            suggestionRejectedAny: (n) => `Goldfish : ${n} suggestion(s) refusée(s)`,
            suggestionRejectFailedAny: (n) => `Goldfish : ${n} suggestion(s) non refusée(s), voir la console`,
            connectedSuggestionsNone: 'Goldfish : aucune autre suggestion connectée dans la zone visible',
            connectedSuggestionsDone: (n, total) => `Goldfish : ${n} suggestion(s) ajoutée(s) à la sélection (${total} au total)`,
            analyze: 'Analyser le sens de circulation sur les traces GPS',
            analyzeDesc: `Lit le calque des traces GPS de WME sur les segments sélectionnés, sinon sur les segments visibles (au plus ${ANALYZE_MAX_SEGMENTS}, les plus proches du centre), et compte les flèches dans chaque sens près de la route (à ${ANALYZE_BAND_M} m de leur pic : l'autre chaussée d'une 2x2 voies n'est pas comptée). Liste les segments dont le sens ne correspond pas : sens unique avec au moins ${Math.round(ANALYZE_REVERSE_SHARE * 100)} % des traces dans l'autre sens (inversé) ou au moins ${Math.round(ANALYZE_BOTH_SHARE * 100)} % (double sens), double sens avec moins de ${Math.round(ANALYZE_ONE_WAY_SHARE * 100)} % des traces dans un sens, sens inconnu. Ignore les segments de moins de ${TRACE_MIN_LENGTH_M} m, de rond-point, en tunnel, souterrains, non routables et les ferries. N'écrit rien : chaque segment a son bouton « Corriger » ; survoler une ligne entoure le segment en rouge sur la carte.`,
            analyzeProgress: (i, n, pct) => `Goldfish : analyse des traces GPS, segment ${i}/${n} (${pct} %)…`,
            analyzeFailed: (why) => `Goldfish : analyse impossible (${why})`,
            analyzeNoSegment: `Goldfish : aucun segment analysable (au moins ${TRACE_MIN_LENGTH_M} m, routable, hors rond-point, tunnel et souterrain, avec assez de traces GPS)`,
            analyzeNothing: (n) => `Goldfish : ${n} segment(s) analysé(s), sens de circulation cohérent avec les traces GPS`,
            analyzeTitle: (n) => `Goldfish : ${n} segment(s) dont le sens ne correspond pas aux traces GPS`,
            analyzeStats: (n) => `${n} segment(s) analysé(s) avec assez de traces GPS. Vérifiez avant de corriger (panneaux, imagerie) : des traces peuvent venir d'une route voisine ou de contresens isolés.`,
            analyzeLimit: (n, dropped) => `Sans sélection : limité aux ${n} segments les plus proches du centre de la carte (${dropped} autre(s) non analysé(s))`,
            analyzeHeaders: ['Segment', 'Id', 'Longueur', 'Sens actuel', 'Traces GPS', ''],
            analyzeKind: {
                reversed: 'traces dans le sens opposé',
                bothWays: 'traces dans les deux sens',
                oneWayOnly: 'traces dans un seul sens',
                unknown: 'sens inconnu',
            },
            analyzeShares: (ab, ba) => `A→B ${ab} % · B→A ${ba} %`,
            directionNames: { A_TO_B: 'sens unique A→B', B_TO_A: 'sens unique B→A', TWO_WAY: 'double sens', unknown: 'inconnu' },
            analyzeFix: 'Corriger',
            analyzeFixTitle: (dir) => `Passer le segment en ${dir}`,
            analyzeFixed: 'corrigé',
            analyzeLocked: "Segment non modifiable avec votre rang ou votre zone d'édition",
            analyzeLockedToast: (id) => `Goldfish : segment ${id} non modifiable avec votre rang ou votre zone d'édition`,
            analyzeChanged: (id) => `Goldfish : le segment ${id} a changé depuis l'analyse, relancez-la`,
            analyzeFixFailed: (id) => `Goldfish : sens du segment ${id} non modifié`,
            suggestionRejected: (n) => `Goldfish : ${n} suggestion(s) de longueur nulle rejetée(s) (« Looks like a bug »)`,
            suggestionRejectFailed: (n) => `Goldfish : ${n} suggestion(s) de longueur nulle non rejetée(s), voir la console`,
            suggestionAdded: (n) => `Goldfish : ${n} suggestion(s) ajoutée(s) à la carte`,
            suggestionNothing: (summary) => `Koifish : rien à faire sur la sélection (statuts : ${summary})`,
            suggestionAddFailed: (n) => `Goldfish : ${n} suggestion(s) non ajoutée(s) à la carte, voir la console`,
            shiftTitle: 'Décaler les segments sélectionnés',
            shiftDistance: 'Distance du décalage (m)',
            shiftArrow: { up: 'le nord (haut)', down: 'le sud (bas)', left: "l'ouest (gauche)", right: "l'est (droite)" },
            shiftButton: (m, dir) => `Décaler les segments sélectionnés de ${m} m vers ${dir}. Leurs nœuds bougent avec eux : un rond-point touché est décalé en entier, les autres segments non sélectionnés qui y sont reliés suivent. Appliqué directement, sans résumé.`,
            shiftNoSelection: 'Goldfish : sélectionnez les segments à décaler',
            rotateTitle: 'Rotation',
            rotateDegrees: 'Angle de rotation (degrés)',
            rotateDir: { left: 'la gauche', right: 'la droite' },
            rotateButton: (deg, dir) => `Tourner le rond-point sélectionné de ${deg}° vers ${dir} autour de son centre. Les segments qui y sont reliés suivent par leur extrémité. Appliqué directement, sans résumé.`,
            rotateNoSelection: 'Goldfish : sélectionnez un segment du rond-point à tourner',
            rotateNothing: 'Goldfish : rien à tourner',
            rotateRefused: (why) => `Goldfish : rotation impossible (${why})`,
            resizeTitle: 'Diamètre',
            nodeMoveTitle: 'Nœuds',
            nodeMoveButton: (node, out) => `${out ? 'Écarter' : 'Rapprocher'} le nœud ${node} du segment sélectionné : il se place sur le point de géométrie suivant ${out ? 'du segment voisin sur le rond-point' : 'du segment sélectionné'}, la géométrie du rond-point ne change pas (le segment ${out ? "s'allonge" : 'raccourcit'}, son voisin ${out ? 'raccourcit' : "s'allonge"}). Les autres segments reliés au nœud suivent. Appliqué directement, sans résumé.`,
            nodeMoveNoSelection: 'Goldfish : sélectionnez un segment du rond-point',
            nodeMoveNothing: 'Goldfish : aucun nœud à déplacer',
            nodeMoveRefused: (why) => `Goldfish : déplacement du nœud impossible (${why})`,
            resizeButton: (grow, m) => `${grow ? 'Agrandir' : 'Réduire'} le diamètre du rond-point sélectionné de ${m} m (distance du champ de décalage), autour de son centre. Les segments qui y sont reliés suivent par leur extrémité. Appliqué directement, sans résumé.`,
            resizeNoSelection: 'Goldfish : sélectionnez un segment du rond-point à redimensionner',
            resizeNothing: 'Goldfish : rien à redimensionner',
            resizeRefused: (why) => `Goldfish : changement de diamètre impossible (${why})`,
            shiftNothing: 'Goldfish : aucun segment sélectionné à décaler',
            shiftRefused: (why) => `Goldfish : décalage impossible (${why})`,
            shiftWhy: {
                distance: `la distance doit être comprise entre 0 et ${SHIFT_MAX_M} m`,
                shortSegment: (id) => `le segment ${id} serait de longueur nulle une fois décalé`,
                roundabout: (id) => `le rond-point ${id} n'est pas entièrement chargé`,
                notRoundabout: 'les segments sélectionnés doivent appartenir à un même rond-point',
                singleRoundabout: 'un seul segment de rond-point doit être sélectionné',
                roundaboutNode: (id) => `le nœud ${id} doit relier exactement deux segments du rond-point`,
                noShapePoint: (id) => `le segment ${id} n'a plus de point de géométrie entre ses nœuds`,
                angle: `l'angle doit être compris entre 0 et ${ROTATE_MAX_DEG}°`,
                tooSmall: `le diamètre ne peut pas descendre sous ${ROUNDABOUT_MIN_DIAMETER_M} m`,
                locked: (kind, id) => `${kind === 'node' ? 'le nœud' : 'le segment'} ${id} n'est pas modifiable`,
            },
            rollbackTitle: "Annuler uniquement les modifications faites par Goldfish, pas vos propres éditions (l'annulation de WME répétée tant que la dernière action vient de Goldfish ; rétablissables avec le rétablissement de WME)",
            rollbackConfirm: (n) => `Annuler les actions de Goldfish (${n}) ?`,
            rollbackNothing: 'Goldfish : aucune action de Goldfish à annuler',
            rollbackUnavailable: "Goldfish : annulation de WME introuvable",
            rollbackDone: (n) => `Goldfish : ${n} action(s) annulée(s)`,
            rollbackPartial: (n, left) => `Goldfish : ${n} action(s) annulée(s), il reste ${left} modification(s) non enregistrée(s) (hors Goldfish)`,
            rollbackFailed: (msg) => `Goldfish : annulation interrompue (${msg})`,
            reloadDataTitle: "Libérer et recharger les données\n\nVide les segments, nœuds et autres objets chargés par WME puis recharge ceux de la zone visible, quand WME devient lent. Impossible avec des modifications non enregistrées.",
            reloadDataUnsaved: (n) => `Goldfish : ${n} modification(s) non enregistrée(s), enregistrez ou annulez avant de recharger`,
            reloadDataUnavailable: 'Goldfish : rechargement de WME introuvable',
            reloadDataDone: (before, after) => `Goldfish : données rechargées (${before} → ${after} segments et nœuds)`,
            reloadDataFailed: (msg) => `Goldfish : rechargement interrompu (${msg})`,
            alignNothing: 'Goldfish : segments sélectionnés déjà droits et alignés',
            alignRefused: (why) => `Goldfish : alignement impossible (${why})`,
            alignWhy: {
                notChain: 'la sélection doit former une seule chaîne de segments, sans embranchement ni boucle',
                tooShort: 'les extrémités de la chaîne sont trop proches',
                fold: 'un nœud intermédiaire tomberait hors de la ligne ou reviendrait en arrière',
                shortSegment: `un segment serait de longueur nulle une fois aligné`,
                locked: (kind, id) => `${kind === 'node' ? 'le nœud' : 'le segment'} ${id} n'est pas visible à l'écran ou pas modifiable`,
            },
            descNote: 'Un résumé des changements est affiché avant toute modification.',
            mergeFailed: (msg) => `Goldfish : fusion impossible (${msg})`,
            appliedDone: (n) => `Goldfish : ${n} changement(s) appliqué(s) (annulables avec l'annulation de WME)`,
            appliedStopped: (n) => `Goldfish : interrompu, plafond horaire atteint (${n} changement(s) appliqué(s))`,
            close: 'Fermer',
            quotaTitle: (name, used, limit, pending) => `${name} : ${used}/${limit} éditions scriptées sur la dernière heure (+ ${pending} en attente d'enregistrement)`,
            quotaCountry: (name) => `Pays : ${name} (pas de plafond d'éditions scriptées)`,
            quotaReached: (name, limit) => `Goldfish : plafond de ${limit} éditions scriptées par heure atteint (${name}), actions interrompues`,
        },
        en: {
            grip: 'Move (double-click: reset)',
            settingsActions: 'Actions run by the fish',
            settingsToolbar: 'Toolbar',
            settingsAdvanced: 'Advanced',
            settingsButtons: 'Buttons shown in the toolbar',
            rollback: 'Undo Goldfish actions',
            reloadData: 'Free and reload the data',
            collapse: 'Collapse the bar',
            expand: 'Show all actions',
            cleanTitle: 'Clean: merges useless nodes then simplifies geometry (summary, then apply)',
            koiTitle: () => `Koifish: rejects the selected suggestions of zero length ("Looks like a bug") and adds the others to the map (Street type, "None" street and city, unpaved removed, two-way, then useless nodes merged and geometry simplified)`,
            cleanTitleCount: (n) => `Clean: merges useless nodes then simplifies geometry (summary, then apply; ${n} segment${n > 1 ? 's' : ''} of zero length)`,
            planTitle: 'Goldfish: planned changes',
            planNone: 'Nothing to change',
            planNoneToast: 'Goldfish: nothing to change',
            panelMinimize: 'Minimize',
            panelRestore: 'Restore',
            planApply: 'Apply',
            planApplying: 'Goldfish: applying…',
            planMergedNote: 'The segments created by the merges will also be simplified.',
            planVisibleLimit: (n, dropped) => `No selection and no edits in progress: limited to ${n} edit(s), nearest the map center (${dropped} other change(s) left out)`,
            tableExclude: 'Remove this segment from the summary',
            tableTitle: (n, saved) => `${n} segment(s) modified, ${saved} of them saved:`,
            tableHeaders: ['', 'Segment', 'Id', 'Length', 'Changes (before → after)'],
            tableNew: 'new',
            nodesTitle: (n) => `${n} node(s) removed (hover a line to see it on the map):`,
            nodeRow: (nodeId, a, b) => `Node ${nodeId} (between segments ${a} and ${b})`,
            pointsToggle: (n) => `${n} point(s) removed`,
            pointRow: (index) => `Point #${index}`,
            nodeExclude: 'Keep this node: do not merge these two segments',
            savedNoName: '(no name)',
            savedSelect: 'Click to center the map on this segment and select it',
            change: {
                clean: (before) => `Street and city: ${before} → None / None`,
                roadType: (before, after) => `Type: ${before} → ${after}`,
                unpaved: () => 'Unpaved: yes → no',
                twoWay: () => 'Direction: one-way → two-way',
                merge: (other, nodeId) => `Merged with segment ${other} (node ${nodeId} removed)`,
                geometry: (before, after) => `Geometry points: ${before} → ${after}`,
                straighten: (before, after) => `Straightened: ${before} → ${after} points`,
                align: (before, after) => `Straightened and aligned: ${before} → ${after} points`,
                alignNode: (nodeId, m) => `Node ${nodeId} moved ${m} m onto the line`,
                trace: (mean, max, before, after) => `Moved onto the GPS traces (mean offset ${mean} m, max ${max} m): ${before} → ${after} points`,
                traceNode: (nodeId, m) => `Node ${nodeId} moved ${m} m onto the GPS traces`,
                shift: (m, dir) => `Shifted ${m} m ${dir}`,
                followNode: (nodeId) => `End following moved node ${nodeId}`,
                rotate: (deg, dir) => `Roundabout rotated ${deg}° ${dir}`,
                resize: (before, after) => `Roundabout diameter: ${before} → ${after} m`,
                nodeMove: (node, nodeId, out) => `Node ${node} (${nodeId}) moved one geometry point ${out ? 'away' : 'closer'} along the roundabout`,
                clone: (m, dir) => `Copied ${m} m ${dir} (new segment not connected to existing segments)`,
            },
            planQuota: (n, left) => `About ${n} scripted edit(s); ${left} left this hour`,
            planQuotaOver: (n, left) => `About ${n} scripted edit(s) for ${left} left this hour: the run will stop at the cap`,
            planQuotaNone: (n) => `About ${n} scripted edit(s) (no cap in this country)`,
            planStale: 'Goldfish: the map changed, summary updated',
            versionOutdated: (latest) => `Goldfish v${SCRIPT_VERSION}: version v${latest} is available on Greasy Fork`,
            versionAhead: (latest) => `Goldfish v${SCRIPT_VERSION}: newer than the published version (v${latest})`,
            versionCurrent: () => `Goldfish v${SCRIPT_VERSION}: up to date`,
            updateButton: (latest) => `Update to v${latest} (opens the install from Greasy Fork)`,
            settingsHalo: 'Halo color of the segments to be modified',
            settingsHaloReset: 'Default color',
            settingsOrientation: 'Toolbar orientation',
            resetPosition: 'Bring the toolbar back into view',
            orientationHorizontal: 'Horizontal',
            orientationVertical: 'Vertical',
            settingsIntegration: 'Integration',
            raUtilIntegration: 'Use WME RA Util for roundabouts when installed (its window replaces my panel and sits below the bar)',
            raUtilMissing: 'WME RA Util is not installed: it moves, rotates and resizes roundabouts.',
            companionInstall: 'Install from Greasy Fork',
            ssUtilIntegration: 'Use WME Segment Shift Utility to shift segments when installed (its window replaces my panel and sits below the bar)',
            ssUtilMissing: 'WME Segment Shift Utility is not installed: it shifts segments or their nodes without disconnecting them.',
            ssUtilOnHover: 'Show Segment Shift Utility only after hovering the fish',
            raUtilOnHover: 'Show RA Util only after hovering the fish',
            settingsDebug: 'Debug mode: explain in the console why the selected segments are changed, merged or not',
            shortcutsTitle: 'Keyboard shortcuts',
            shortcut_clean: 'Run the fish (merge useless nodes then simplify, after a summary)',
            shortcut_straighten: 'Straighten the selected segments',
            shortcut_align: 'Straighten and align the selected segments',
            shortcut_trace: 'Align the selected segments on the GPS traces',
            shortcutNone: 'None',
            shortcutPress: 'Press keys…',
            shortcutHelp: 'Click, then press the key combination (Escape: cancel, Backspace: remove)',
            shortcutClear: 'Remove the shortcut',
            shortcutReset: (keys) => `Default shortcut (${keys})`,
            shortcutTaken: (keys) => `${keys} is already in use`,
            geometry: 'Simplify geometry (shape points, useless nodes)',
            geometryMergeUnsaved: 'Simplify geometry (shape points, useless nodes; merge limited to unsaved segments)',
            geometryDesc: `On the selection, otherwise on the unsaved segments, otherwise on the visible segments: merges two segments joined by a node that connects no other segment when they share type, name, direction, unpaved option, restrictions and speed limits (whatever the angle at the node; never when the merged segment would join the same nodes as another segment), then removes the shape points less than ${DP_EPSILON_M} m off the line (end points are kept; micro-doglegs, the first and last shape points within ${DOGLEG_PROTECT_M} m of their node where the line turns by at least ${DOGLEG_MIN_DEVIATION_DEG}°, are never touched). Any other shape point where the line makes an angle sharper than ${MIN_SHAPE_ANGLE_DEG}° (spike) is always removed. A purple circle flags a segment end less than ${CLOSE_SHAPE_M} m from the next shape point.`,
            straighten: 'Straighten the selected segments',
            straightenDesc: 'Removes every shape point of the selected segments: each one becomes a straight line between its two nodes, which do not move. Standalone action, applied directly without a summary: the fish never runs it. A saved segment must be visible on screen and editable with your rank and editing area.',
            straightenNoSelection: 'Goldfish: select the segments to straighten',
            straightenNothing: 'Goldfish: no selected segment to straighten (already straight, not visible or not editable)',
            align: 'Straighten and align the selected segments',
            alignDesc: 'The selected segments must form a single chain. Its two end nodes do not move; the intermediate nodes are moved perpendicularly onto the straight line joining them (unselected segments connected to them follow), then every segment loses its shape points. Standalone action, applied directly without a summary: the fish never runs it. Nothing is done if a moved node or a touched segment is not visible on screen or not editable with your rank and editing area.',
            alignNoSelection: 'Goldfish: select the segments to align',
            trace: 'Align the selected segments on the GPS traces',
            traceDesc: `Reads WME's GPS traces layer (the arrows heading the segment's way; a two-way road is centered between its two directions) and measures every ${TRACE_SAMPLE_M} m the offset between each selected segment and the traces. A segment more than ${TRACE_TOLERANCE_M} m away is redrawn onto them, curves included (measure repeated along the corrected line, geometry simplified to ${TRACE_DP_EPSILON_M} m, never an angle sharper than ${MIN_SHAPE_ANGLE_DEG}°) and its end nodes are moved (unselected segments connected to them follow); a segment without enough traces, a roundabout, tunnel or underground one, or one whose traces jump from one road to another (stacked roads) is not changed. Standalone action, applied directly without a summary: the fish never runs it. Nothing is done if a moved node or a touched segment is not visible on screen or not editable with your rank and editing area.`,
            traceNoSelection: 'Goldfish: select the segments to align on the GPS traces',
            traceNothing: 'Goldfish: no selected segment to align on the GPS traces',
            traceProgress: (i, n, pct) => `Goldfish: reading the GPS traces, segment ${i}/${n} (${pct}%)…`,
            traceAligned: (m) => `Goldfish: the selected segments are aligned on the GPS traces (max offset ${m} m)`,
            traceRefused: (why) => `Goldfish: cannot align on the GPS traces (${why})`,
            traceWhy: {
                noLayer: 'GPS traces layer not found',
                tooManyTiles: 'segment too long, select part of it',
                fetchFailed: 'cannot read the GPS traces',
                noTraces: `not enough reliable GPS traces on the selected segments (at least ${TRACE_MIN_LENGTH_M} m long, no roundabout, tunnel or underground level, no stacked or close parallel road)`,
                shortSegment: `a segment would have zero length`,
                locked: (kind, id) => `${kind === 'node' ? 'node' : 'segment'} ${id} is not visible on screen or not editable`,
            },
            clone: `Clone the selected segments ${CLONE_OFFSET_M} m away`,
            cloneDesc: `Creates a copy of each selected segment (road type, direction, street and city, elevation, flags and speed limits), shifted ${CLONE_OFFSET_M} m to the right when the selection is rather vertical, down otherwise. The copies may be connected to each other, never to existing segments: nothing is done when a copy's end lands within ${CLONE_NODE_CLEARANCE_M} m of an existing node. Needs a selection, roundabouts excluded. Standalone action, applied directly without a summary: the fish never runs it.`,
            cloneNoSelection: 'Goldfish: select the segments to clone',
            cloneNothing: 'Goldfish: no selected segment to clone',
            cloneRefused: (why) => `Goldfish: cannot clone (${why})`,
            cloneWhy: {
                roundabout: (id) => `segment ${id} belongs to a roundabout`,
                nearNode: (id, nodeId) => `the copy of segment ${id} would touch existing node ${nodeId}`,
                selfLoop: (id) => `segment ${id} starts and ends at the same node`,
                junction: (id) => `more than 4 selected segments meet at node ${id}`,
            },
            connectedSuggestions: 'Select connected suggestions',
            connectedSuggestionsDesc: `With suggested segments selected, adds to the selection the other open suggestions of the visible area that connect to them, step by step (ends within ${SUGGESTION_JOIN_M} m). Writes nothing.`,
            rejectSuggestions: 'Reject the selected suggestions',
            rejectSuggestionsDesc: 'With suggested segments selected, rejects the open suggestions ("Looks like a bug" reason). Rejected suggestions are deselected.',
            rejectSuggestionsNone: 'Goldfish: no open suggestion to reject in the selection',
            suggestionRejectedAny: (n) => `Goldfish: ${n} suggestion(s) rejected`,
            suggestionRejectFailedAny: (n) => `Goldfish: ${n} suggestion(s) not rejected, see the console`,
            connectedSuggestionsNone: 'Goldfish: no other connected suggestion in the visible area',
            connectedSuggestionsDone: (n, total) => `Goldfish: ${n} suggestion(s) added to the selection (${total} in total)`,
            analyze: 'Check the direction against the GPS traces',
            analyzeDesc: `Reads WME's GPS traces layer on the selected segments, otherwise on the visible ones (at most ${ANALYZE_MAX_SEGMENTS}, nearest the center), and counts the arrows heading each way near the road (within ${ANALYZE_BAND_M} m of their peak: the other side of a dual carriageway is not counted). Lists the segments whose direction does not match: one-way with at least ${Math.round(ANALYZE_REVERSE_SHARE * 100)}% of the traces the other way (reversed) or at least ${Math.round(ANALYZE_BOTH_SHARE * 100)}% (two-way), two-way with less than ${Math.round(ANALYZE_ONE_WAY_SHARE * 100)}% of the traces one way, unknown direction. Ignores segments shorter than ${TRACE_MIN_LENGTH_M} m, roundabout, tunnel, underground and non-routable segments and ferries. Writes nothing: each segment has its own "Fix" button; hovering a row circles the segment in red on the map.`,
            analyzeProgress: (i, n, pct) => `Goldfish: analyzing the GPS traces, segment ${i}/${n} (${pct}%)…`,
            analyzeFailed: (why) => `Goldfish: cannot analyze (${why})`,
            analyzeNoSegment: `Goldfish: no segment to analyze (at least ${TRACE_MIN_LENGTH_M} m, routable, no roundabout, tunnel or underground level, with enough GPS traces)`,
            analyzeNothing: (n) => `Goldfish: ${n} segment(s) analyzed, direction consistent with the GPS traces`,
            analyzeTitle: (n) => `Goldfish: ${n} segment(s) whose direction does not match the GPS traces`,
            analyzeStats: (n) => `${n} segment(s) analyzed with enough GPS traces. Check before fixing (signs, imagery): some traces may come from a nearby road or from isolated wrong-way drivers.`,
            analyzeLimit: (n, dropped) => `No selection: limited to the ${n} segments nearest the map center (${dropped} other(s) not analyzed)`,
            analyzeHeaders: ['Segment', 'Id', 'Length', 'Current direction', 'GPS traces', ''],
            analyzeKind: {
                reversed: 'traces the opposite way',
                bothWays: 'traces both ways',
                oneWayOnly: 'traces one way only',
                unknown: 'unknown direction',
            },
            analyzeShares: (ab, ba) => `A→B ${ab}% · B→A ${ba}%`,
            directionNames: { A_TO_B: 'one-way A→B', B_TO_A: 'one-way B→A', TWO_WAY: 'two-way', unknown: 'unknown' },
            analyzeFix: 'Fix',
            analyzeFixTitle: (dir) => `Set the segment to ${dir}`,
            analyzeFixed: 'fixed',
            analyzeLocked: 'Segment not editable with your rank or editing area',
            analyzeLockedToast: (id) => `Goldfish: segment ${id} is not editable with your rank or editing area`,
            analyzeChanged: (id) => `Goldfish: segment ${id} changed since the analysis, run it again`,
            analyzeFixFailed: (id) => `Goldfish: direction of segment ${id} not changed`,
            suggestionRejected: (n) => `Goldfish: ${n} suggestion(s) of zero length rejected ("Looks like a bug")`,
            suggestionRejectFailed: (n) => `Goldfish: ${n} suggestion(s) of zero length not rejected, see the console`,
            suggestionAdded: (n) => `Goldfish: ${n} suggestion(s) added to the map`,
            suggestionNothing: (summary) => `Koifish: nothing to do on the selection (statuses: ${summary})`,
            suggestionAddFailed: (n) => `Goldfish: ${n} suggestion(s) not added to the map, see the console`,
            shiftTitle: 'Shift the selected segments',
            shiftDistance: 'Shift distance (m)',
            shiftArrow: { up: 'north (up)', down: 'south (down)', left: 'west (left)', right: 'east (right)' },
            shiftButton: (m, dir) => `Shift the selected segments ${m} m ${dir}. Their nodes move with them: a roundabout they touch is shifted as a whole, the other unselected segments connected to them follow. Applied directly, without a summary.`,
            shiftNoSelection: 'Goldfish: select the segments to shift',
            rotateTitle: 'Rotation',
            rotateDegrees: 'Rotation angle (degrees)',
            rotateDir: { left: 'left', right: 'right' },
            rotateButton: (deg, dir) => `Rotate the selected roundabout ${deg}° ${dir} around its center. The segments connected to it follow by their end. Applied directly, without a summary.`,
            rotateNoSelection: 'Goldfish: select a segment of the roundabout to rotate',
            rotateNothing: 'Goldfish: nothing to rotate',
            rotateRefused: (why) => `Goldfish: cannot rotate (${why})`,
            resizeTitle: 'Diameter',
            nodeMoveTitle: 'Nodes',
            nodeMoveButton: (node, out) => `Move node ${node} of the selected segment ${out ? 'away' : 'closer'}: it goes to the next geometry point of ${out ? 'the neighbouring roundabout segment' : 'the selected segment'}, the roundabout geometry does not change (the segment gets ${out ? 'longer' : 'shorter'}, its neighbour ${out ? 'shorter' : 'longer'}). The other segments connected to the node follow. Applied directly, without a summary.`,
            nodeMoveNoSelection: 'Goldfish: select a segment of the roundabout',
            nodeMoveNothing: 'Goldfish: no node to move',
            nodeMoveRefused: (why) => `Goldfish: cannot move the node (${why})`,
            resizeButton: (grow, m) => `${grow ? 'Enlarge' : 'Reduce'} the diameter of the selected roundabout by ${m} m (shift distance field), around its center. The segments connected to it follow by their end. Applied directly, without a summary.`,
            resizeNoSelection: 'Goldfish: select a segment of the roundabout to resize',
            resizeNothing: 'Goldfish: nothing to resize',
            resizeRefused: (why) => `Goldfish: cannot change the diameter (${why})`,
            shiftNothing: 'Goldfish: no selected segment to shift',
            shiftRefused: (why) => `Goldfish: cannot shift (${why})`,
            shiftWhy: {
                distance: `the distance must be between 0 and ${SHIFT_MAX_M} m`,
                shortSegment: (id) => `segment ${id} would have zero length once shifted`,
                roundabout: (id) => `roundabout ${id} is not fully loaded`,
                notRoundabout: 'the selected segments must belong to a single roundabout',
                singleRoundabout: 'a single roundabout segment must be selected',
                roundaboutNode: (id) => `node ${id} must join exactly two roundabout segments`,
                noShapePoint: (id) => `segment ${id} has no geometry point left between its nodes`,
                angle: `the angle must be between 0 and ${ROTATE_MAX_DEG}°`,
                tooSmall: `the diameter cannot go below ${ROUNDABOUT_MIN_DIAMETER_M} m`,
                locked: (kind, id) => `${kind} ${id} is not editable`,
            },
            rollbackTitle: 'Undo only the changes made by Goldfish, not your own edits (WME undo repeated while the latest action comes from Goldfish; can be redone with WME redo)',
            rollbackConfirm: (n) => `Undo Goldfish's actions (${n})?`,
            rollbackNothing: 'Goldfish: no Goldfish action to undo',
            rollbackUnavailable: 'Goldfish: WME undo not found',
            rollbackDone: (n) => `Goldfish: ${n} action(s) undone`,
            rollbackPartial: (n, left) => `Goldfish: ${n} action(s) undone, ${left} unsaved change(s) left (not from Goldfish)`,
            rollbackFailed: (msg) => `Goldfish: undo interrupted (${msg})`,
            reloadDataTitle: 'Free and reload the data\n\nEmpties the segments, nodes and other objects loaded by WME, then reloads those of the visible area, when WME gets slow. Not possible with unsaved changes.',
            reloadDataUnsaved: (n) => `Goldfish: ${n} unsaved change(s), save or undo them before reloading`,
            reloadDataUnavailable: 'Goldfish: WME reload not found',
            reloadDataDone: (before, after) => `Goldfish: data reloaded (${before} → ${after} segments and nodes)`,
            reloadDataFailed: (msg) => `Goldfish: reload interrupted (${msg})`,
            alignNothing: 'Goldfish: the selected segments are already straight and aligned',
            alignRefused: (why) => `Goldfish: cannot align (${why})`,
            alignWhy: {
                notChain: 'the selection must form a single chain of segments, without branch or loop',
                tooShort: 'the ends of the chain are too close',
                fold: 'an intermediate node would fall outside the line or go backwards',
                shortSegment: `a segment would have zero length once aligned`,
                locked: (kind, id) => `${kind} ${id} is not visible on screen or not editable`,
            },
            descNote: 'A summary of the changes is shown before anything is modified.',
            mergeFailed: (msg) => `Goldfish: merge failed (${msg})`,
            appliedDone: (n) => `Goldfish: ${n} change(s) applied (can be undone with WME undo)`,
            appliedStopped: (n) => `Goldfish: stopped, hourly limit reached (${n} change(s) applied)`,
            close: 'Close',
            quotaTitle: (name, used, limit, pending) => `${name}: ${used}/${limit} scripted edits in the last hour (+ ${pending} pending save)`,
            quotaCountry: (name) => `Country: ${name} (no scripted-edit limit)`,
            quotaReached: (name, limit) => `Goldfish: hourly limit of ${limit} scripted edits reached (${name}), actions stopped`,
        },
    };
    let lang = 'en';
    /** Translated text (WME language, English by default). */
    function t(key, ...args) {
        const v = MESSAGES[lang][key] ?? MESSAGES.en[key];
        return typeof v === 'function' ? v(...args) : v;
    }
    /** Picks the language from the WME locale (fallback: browser language). */
    function detectLang() {
        let code = '';
        try { code = sdk.Settings.getLocale()?.localeCode ?? ''; } catch (e) { /* fallback below */ }
        code = (code || document.documentElement.lang || navigator.language || '').toLowerCase();
        lang = code.startsWith('fr') ? 'fr' : 'en';
    }

    // Version check started at script load, in the background: it does not wait for WME nor block startup.
    const publishedVersion = fetchPublishedVersion();

    pageWindow.SDK_INITIALIZED.then(() => {
        sdk = pageWindow.getWmeSdk({ scriptId: SCRIPT_ID, scriptName: SCRIPT_NAME, mode: 'async' });
        sdk.Events.once({ eventName: 'wme-ready' }).then(init);
    });

    async function init() {
        trackUndoStack();
        detectLang();
        await refreshUserInfo();
        // Added first so that the other highlights are drawn above it.
        await sdk.Map.addLayer({
            layerName: GOOGLE_SUGGESTION_LAYER_NAME,
            styleRules: [{
                style: {
                    strokeColor: GOOGLE_SUGGESTION_COLOR,
                    strokeOpacity: 0.6,
                    strokeWidth: 14,
                    strokeLinecap: 'round',
                    fillOpacity: 0,
                    pointRadius: 0,
                },
            }],
        });
        // Added before the circles so that the red circles are drawn above the halo.
        await addHaloLayer();
        await addHoverLayer();
        await addHoverNodeLayer();
        await sdk.Map.addLayer({
            layerName: LAYER_NAME,
            styleRules: [{
                style: {
                    strokeColor: '#ff0000',
                    strokeOpacity: 1,
                    strokeWidth: 3,
                    fillColor: '#ff0000',
                    fillOpacity: 0,
                    pointRadius: 24,
                },
            }],
        });
        await sdk.Map.addLayer({
            layerName: SHORT_SUGGESTION_LAYER_NAME,
            styleRules: [{
                style: {
                    strokeColor: '#ff0000',
                    strokeOpacity: 1,
                    strokeWidth: 3,
                    strokeDashstyle: 'dash',
                    fillColor: '#ff0000',
                    fillOpacity: 0,
                    pointRadius: 24,
                },
            }],
        });
        await sdk.Map.addLayer({
            layerName: CLOSE_SHAPE_LAYER_NAME,
            styleRules: [{
                style: {
                    strokeColor: CLOSE_SHAPE_COLOR,
                    strokeOpacity: 1,
                    strokeWidth: 2,
                    fillColor: CLOSE_SHAPE_COLOR,
                    fillOpacity: 0,
                    pointRadius: 12,
                },
            }],
        });
        await sdk.Map.addLayer({
            layerName: UNCONNECTED_LAYER_NAME,
            styleRules: [{
                style: {
                    strokeColor: '#ff0000',
                    strokeOpacity: 1,
                    strokeWidth: 2,
                    fillColor: '#ff0000',
                    fillOpacity: 0,
                    pointRadius: 16,
                },
            }],
        });
        await registerShortcuts();
        await registerScriptTab();
        createToolbar();
        updateSelectionButtons();
        // Started when the script loaded; the halo is set whenever the answer arrives (never awaited).
        publishedVersion.then(showVersionState);
        registerEvents();
        // Companion script windows (RA Util, Segment Shift Utility) follow the toolbar, frame by frame (cheap check while it is hidden).
        const followCompanions = () => {
            for (const companion of COMPANIONS) placeCompanionWindow(companion);
            requestAnimationFrame(followCompanions);
        };
        requestAnimationFrame(followCompanions);
        // Display only: old edits leave the one-hour window, or another tab saved them.
        setInterval(() => {
            publishPending(); // heartbeat: keeps this tab's reservations alive for the other tabs
            updateQuotaLabel();
        }, QUOTA_DISPLAY_MS);
        window.addEventListener('storage', (e) => (e.key === QUOTA_KEY || e.key === PENDING_KEY) && updateQuotaLabel());
        // Tab closed: its reservations will never be saved, release them for the other tabs.
        window.addEventListener('pagehide', () => {
            pendingEdits.clear();
            editKeyAliases.clear();
            publishPending();
        });
        await refresh();
        console.log(`[${SCRIPT_ID}] chargé`);
    }

    /** Halo color from the settings (#rrggbb), DEFAULT_HALO_COLOR if unset or invalid. */
    function haloColor() {
        const color = loadPrefs().haloColor;
        return typeof color === 'string' && /^#[0-9a-f]{6}$/i.test(color) ? color : DEFAULT_HALO_COLOR;
    }

    /** Layer of the halo around the segments the summary plans to modify (style fixed at creation). */
    function addHaloLayer() {
        return sdk.Map.addLayer({
            layerName: HALO_LAYER_NAME,
            styleRules: [{
                style: {
                    strokeColor: haloColor(),
                    strokeOpacity: 0.6,
                    strokeWidth: 14,
                    strokeLinecap: 'round',
                    fillOpacity: 0,
                    pointRadius: 0,
                },
            }],
        });
    }

    /** Layer of the red halo around the segment whose summary row is under the mouse (above the planned halo). */
    function addHoverLayer() {
        return sdk.Map.addLayer({
            layerName: HOVER_LAYER_NAME,
            styleRules: [{
                style: {
                    strokeColor: HOVER_HALO_COLOR,
                    strokeOpacity: 0.8,
                    strokeWidth: 18,
                    strokeLinecap: 'round',
                    fillOpacity: 0,
                    pointRadius: 0,
                },
            }],
        });
    }

    /** Layer of the red circle around the removed node whose summary line is under the mouse. */
    function addHoverNodeLayer() {
        return sdk.Map.addLayer({
            layerName: HOVER_NODE_LAYER_NAME,
            styleRules: [{
                style: {
                    strokeColor: HOVER_HALO_COLOR,
                    strokeOpacity: 1,
                    strokeWidth: 4,
                    fillColor: HOVER_HALO_COLOR,
                    fillOpacity: 0.25,
                    pointRadius: 20,
                },
            }],
        });
    }

    /** Settings of the "Scripts" tab: halo color (color picker + reset). */
    function createHaloSetting() {
        const row = document.createElement('label');
        Object.assign(row.style, { display: 'flex', alignItems: 'center', gap: '6px', margin: '6px 0' });
        const input = document.createElement('input');
        input.type = 'color';
        input.value = haloColor();
        const reset = document.createElement('button');
        reset.type = 'button';
        reset.textContent = '↺';
        reset.title = t('settingsHaloReset');
        const apply = async (color) => {
            savePrefs({ ...loadPrefs(), haloColor: color });
            input.value = haloColor();
            await updateHaloColor();
        };
        // 'change' fires once the picker is closed (not on every move of the cursor).
        input.addEventListener('change', () => apply(input.value));
        reset.addEventListener('click', (e) => {
            e.preventDefault();
            apply(DEFAULT_HALO_COLOR);
        });
        row.append(input, document.createTextNode(t('settingsHalo')), reset);
        return row;
    }

    /** True when the action is checked in the settings (run by the fish); every action by default. */
    function actionChecked(key) {
        return loadPrefs().checked?.[key] ?? true;
    }

    /** Settings of the "Scripts" tab: one checkbox per action run by the fish. */
    function createActionSetting(key) {
        const label = document.createElement('label');
        Object.assign(label.style, { display: 'flex', alignItems: 'center', gap: '6px', margin: '3px 0', cursor: 'pointer' });
        const box = document.createElement('input');
        box.type = 'checkbox';
        box.checked = actionChecked(key);
        box.addEventListener('change', () => {
            savePrefs({ ...loadPrefs(), checked: { ...loadPrefs().checked, [key]: box.checked } });
        });
        optionLabels[key] = document.createTextNode(actionLabel(key));
        label.title = actionTooltip(key);
        label.append(box, optionLabels[key]);
        optionRows[key] = label;
        return label;
    }

    /** Buttons of the bar that can be hidden in the settings, in toolbar order. */
    /** Buttons only shown while segment suggestions are selected. */
    const SUGGESTION_BUTTONS = ['connectedSuggestions', 'rejectSuggestions'];

    const toolbarButtonKeys = () => [...SUGGESTION_BUTTONS, ...STANDALONE_ACTIONS, 'analyze', ...ACTIONS, 'rollback', 'reloadData'];

    /** True unless the button was disabled in the settings (pref `hiddenButtons`). */
    function buttonEnabled(key) {
        return loadPrefs().hiddenButtons?.[key] !== true;
    }

    /** Hides the disabled buttons, and a group whose buttons are all disabled (separator included). */
    function applyButtonVisibility() {
        if (!toolbar) return;
        const buttons = { ...actionButtons, rollback: rollbackButton, reloadData: reloadButton };
        for (const key of toolbarButtonKeys()) buttons[key]?.classList.toggle('gf-disabled', !buttonEnabled(key));
        for (const group of toolbar.querySelectorAll('.gf-group')) {
            group.classList.toggle('gf-empty', !group.querySelector('.gf-btn:not(.gf-disabled):not(.gf-hidden)'));
        }
    }

    /** Settings of the "Scripts" tab: one checkbox per toolbar button (unchecked = hidden). */
    function createButtonSetting(key) {
        const label = document.createElement('label');
        Object.assign(label.style, { display: 'flex', alignItems: 'center', gap: '6px', margin: '3px 0', cursor: 'pointer' });
        const box = document.createElement('input');
        box.type = 'checkbox';
        box.checked = buttonEnabled(key);
        box.addEventListener('change', () => {
            savePrefs({ ...loadPrefs(), hiddenButtons: { ...loadPrefs().hiddenButtons, [key]: !box.checked } });
            applyButtonVisibility();
            if (floating) floatAt(toolbar.offsetLeft, toolbar.offsetTop, false);
            else positionOptions();
        });
        label.append(box, document.createTextNode(actionLabel(key)));
        return label;
    }

    const COMPANION_HIDE_DELAY_MS = 1000; // hover mode: delay before a companion window hides once the mouse left
    /**
     * Optional scripts whose own floating window replaces part of our shift panel and is kept attached to the toolbar.
     * `key` names the prefs (`<key>`: integration, on by default; `<key>OnHover`: show only after hovering the fish) and
     * the messages (`<key>Integration`, `<key>Missing`, `<key>OnHover`). `revealed`: the fish was hovered since the
     * selection changed; `shownFor`: the `selectionKind` it is shown for (hidden otherwise); `collapse`: ids of its collapsible body, caret icon and toggle link (never left collapsed);
     * `notice`/`options`: Scripts tab elements.
     */
    const COMPANIONS = [
        { key: 'raUtil', title: 'RA Util', windowId: 'RAUtilWindow', shownFor: 'roundabout', collapse: ['divWrappers', 'collapser', 'collapserLink'], url: 'https://greasyfork.org/scripts/23616-wme-ra-util', hideTimer: 0, revealed: false, notice: null, options: null },
        { key: 'ssUtil', title: 'Segment Shift Utility', windowId: 'SSUtilWindow', shownFor: 'segments', collapse: ['divWrappers1', 'collapser1', 'collapserLink1'], url: 'https://greasyfork.org/scripts/537258-wme-segment-shift-utility', hideTimer: 0, revealed: false, notice: null, options: null },
    ];
    const RA_UTIL = COMPANIONS[0];
    const SS_UTIL = COMPANIONS[1];

    /** True when the debug mode is on (pref `debug`): the summary explains its decisions for the selected segments. */
    function debugEnabled() {
        return loadPrefs().debug === true;
    }

    /** True when the toolbar is laid out vertically (pref `vertical`). */
    function isVertical() {
        return loadPrefs().vertical === true;
    }

    /** Applies the orientation to the toolbar and keeps it inside the window. */
    function applyOrientation() {
        if (!toolbar) return;
        toolbar.classList.toggle('gf-vertical', isVertical());
        if (floating) floatAt(toolbar.offsetLeft, toolbar.offsetTop, false);
        else positionOptions();
    }

    /** Settings of the "Scripts" tab: toolbar orientation (horizontal or vertical). */
    function createOrientationSetting() {
        const row = document.createElement('label');
        Object.assign(row.style, { display: 'flex', alignItems: 'center', gap: '6px', margin: '6px 0' });
        const select = document.createElement('select');
        for (const [value, key] of [['horizontal', 'orientationHorizontal'], ['vertical', 'orientationVertical']]) {
            const option = document.createElement('option');
            option.value = value;
            option.textContent = t(key);
            select.appendChild(option);
        }
        select.value = isVertical() ? 'vertical' : 'horizontal';
        select.addEventListener('change', () => {
            savePrefs({ ...loadPrefs(), vertical: select.value === 'vertical' });
            applyOrientation();
        });
        row.append(document.createTextNode(t('settingsOrientation')), select);
        return row;
    }

    /** Settings of the "Scripts" tab: button that puts the toolbar back inside the window. */
    function createResetPositionSetting() {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = t('resetPosition');
        button.style.margin = '6px 0';
        button.addEventListener('click', () => toolbar && floatAt(RESET_POSITION_PX, RESET_POSITION_PX));
        return button;
    }

    /** True when the companion script replaces part of our panel when installed (pref `<key>`, on by default). */
    function companionIntegration(companion) {
        return loadPrefs()[companion.key] !== false;
    }

    /** True when the companion window only shows after the fish was hovered (pref `<key>OnHover`, off by default). */
    function companionOnHover(companion) {
        return loadPrefs()[`${companion.key}OnHover`] === true;
    }

    /** True when the companion script is installed (it creates its window at startup). */
    function companionInstalled(companion) {
        return document.getElementById(companion.windowId) != null;
    }

    /** True when the companion script is installed and its integration is on. */
    function companionActive(companion) {
        return companionIntegration(companion) && companionInstalled(companion);
    }

    /** Settings of the "Scripts" tab: a checkbox stored in the prefs under `key`. */
    function createPrefCheckbox(key, label, def) {
        const row = document.createElement('label');
        Object.assign(row.style, { display: 'flex', alignItems: 'center', gap: '6px', margin: '6px 0' });
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.checked = def ? loadPrefs()[key] !== false : loadPrefs()[key] === true;
        input.addEventListener('change', () => savePrefs({ ...loadPrefs(), [key]: input.checked }));
        row.append(input, document.createTextNode(t(label)));
        return row;
    }

    /** Card of the "Scripts" tab: a titled block grouping related settings. */
    function settingsSection(titleKey, ...children) {
        const card = document.createElement('section');
        Object.assign(card.style, {
            border: '1px solid rgba(128, 128, 128, 0.35)', borderRadius: '8px', padding: '8px 10px', margin: '0 0 10px',
        });
        const heading = document.createElement('h5');
        heading.textContent = t(titleKey);
        Object.assign(heading.style, { margin: '0 0 6px', fontSize: '1.05em', fontWeight: '700' });
        card.append(heading, ...children);
        return card;
    }

    /** Small bold label splitting a card into groups. */
    function settingsSubtitle(text) {
        const el = document.createElement('div');
        el.textContent = text;
        Object.assign(el.style, { fontWeight: '600', opacity: '0.75', margin: '8px 0 2px' });
        return el;
    }

    /**
     * "Integration" card, one group per companion script: the options only exist while that script is installed,
     * otherwise the group suggests installing it (its window appears when that script starts, possibly after this tab:
     * `placeCompanionWindow` switches between the two).
     */
    function createIntegrationSection() {
        const groups = [];
        for (const companion of COMPANIONS) {
            companion.options = document.createElement('div');
            companion.options.append(createPrefCheckbox(companion.key, `${companion.key}Integration`, true),
                createPrefCheckbox(`${companion.key}OnHover`, `${companion.key}OnHover`, false));
            companion.notice = document.createElement('div');
            companion.notice.style.margin = '4px 0';
            const link = document.createElement('a');
            link.href = companion.url;
            link.target = '_blank';
            link.rel = 'noopener';
            link.textContent = t('companionInstall');
            companion.notice.append(document.createTextNode(`${t(`${companion.key}Missing`)} `), link);
            updateCompanionSettings(companion, companionInstalled(companion));
            groups.push(settingsSubtitle(companion.title), companion.options, companion.notice);
        }
        return settingsSection('settingsIntegration', ...groups);
    }

    function updateCompanionSettings(companion, installed) {
        if (companion.options) companion.options.style.display = installed ? 'block' : 'none';
        if (companion.notice) companion.notice.style.display = installed ? 'none' : 'block';
    }

    /** Settings of the "Scripts" tab: debug mode checkbox. */
    function createDebugSetting() {
        const row = document.createElement('label');
        Object.assign(row.style, { display: 'flex', alignItems: 'center', gap: '6px', margin: '6px 0' });
        const input = document.createElement('input');
        input.type = 'checkbox';
        input.checked = debugEnabled();
        input.addEventListener('change', () => savePrefs({ ...loadPrefs(), debug: input.checked }));
        row.append(input, document.createTextNode(t('settingsDebug')));
        return row;
    }

    /**
     * Keyboard shortcuts (WME SDK format: optional modifiers A = Alt, C = Ctrl/Cmd, S = Shift, then `+`,
     * then one alphanumeric character or a keycode, e.g. '1', 'C+3', 'AS+32'). Default keys are only
     * used when no other shortcut already takes them; the user can change them in the "Scripts" tab.
     */
    const SHORTCUTS = {
        clean: { defaultKeys: '1', run: () => runFish() },
        straighten: { defaultKeys: '2', run: () => runDirect('straighten') },
        align: { defaultKeys: '3', run: () => runDirect('align') },
        trace: { defaultKeys: '4', run: () => runDirect('trace') },
    };
    /** Keys currently registered by this script: shortcut key -> SDK keys (null if none). */
    const shortcutKeys = {};

    const shortcutId = (key) => `${SCRIPT_ID}-${key}`;

    /** Keys saved in the prefs for a shortcut: undefined if never set, null if explicitly cleared. */
    function savedShortcutKeys(key) {
        return loadPrefs().shortcuts?.[key];
    }

    /** True if the combination is taken by any shortcut (WME's or another script's). */
    async function keysInUse(keys) {
        try {
            return (await sdk.Shortcuts.areShortcutKeysInUse({ shortcutKeys: keys })) !== false;
        } catch (e) {
            return true;
        }
    }

    /**
     * Registers a shortcut with `keys` (null: no key, nothing registered). Returns false, registering
     * nothing, if the keys are already taken or the SDK refuses them.
     */
    async function registerShortcut(key, keys) {
        // SDK calls are async (async mode): await them, otherwise the Promise is truthy and a
        // rejection escapes the try/catch.
        try {
            if (await sdk.Shortcuts.isShortcutRegistered({ shortcutId: shortcutId(key) })) {
                await sdk.Shortcuts.deleteShortcut({ shortcutId: shortcutId(key) });
            }
        } catch (e) { /* not registered */ }
        shortcutKeys[key] = null;
        if (!keys) return true;
        if (await keysInUse(keys)) return false;
        try {
            await sdk.Shortcuts.createShortcut({
                shortcutId: shortcutId(key),
                description: `${SCRIPT_NAME}: ${t(`shortcut_${key}`)}`,
                shortcutKeys: keys,
                callback: () => {
                    if (!isModal()) SHORTCUTS[key].run();
                },
            });
            shortcutKeys[key] = keys;
            return true;
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] raccourci ${keys} refusé`, e);
            return false;
        }
    }

    /** Registers every shortcut: saved keys, otherwise the default keys if they are free. */
    async function registerShortcuts() {
        for (const [key, { defaultKeys }] of Object.entries(SHORTCUTS)) {
            const saved = savedShortcutKeys(key);
            await registerShortcut(key, saved === undefined ? defaultKeys : saved);
        }
    }

    /** SDK keys of a keydown event (null for a lone modifier). */
    function eventShortcutKeys(e) {
        if (['Shift', 'Control', 'Alt', 'Meta'].includes(e.key)) return null;
        const mods = `${e.altKey ? 'A' : ''}${e.ctrlKey || e.metaKey ? 'C' : ''}${e.shiftKey ? 'S' : ''}`;
        const char = /^Key[A-Z]$/.test(e.code) ? e.code.slice(3)
            : /^Digit\d$/.test(e.code) ? e.code.slice(5) : String(e.keyCode);
        return mods ? `${mods}+${char}` : char;
    }

    /** Readable form of SDK keys ('CS+K' -> 'Ctrl+Shift+K', 'A+32' -> 'Alt+Space'). */
    function formatShortcutKeys(keys) {
        if (!keys) return t('shortcutNone');
        const [mods, char] = keys.includes('+') ? keys.split('+') : ['', keys];
        const names = { A: 'Alt', C: 'Ctrl', S: 'Shift' };
        const special = { 32: 'Space', 13: 'Enter', 8: '⌫', 46: 'Del', 37: '←', 38: '↑', 39: '→', 40: '↓' };
        let label = char;
        if (/^\d{2,3}$/.test(char)) {
            const code = Number(char);
            label = special[code] ?? (code >= 112 && code <= 123 ? `F${code - 111}`
                : code >= 96 && code <= 105 ? `Num${code - 96}` : `#${code}`);
        }
        return [...mods].map((m) => names[m]).concat(label).join('+');
    }

    /** Settings of the "Scripts" tab: one row per shortcut, the field records the next key combination. */
    function createShortcutSetting(key) {
        const row = document.createElement('div');
        Object.assign(row.style, { display: 'flex', alignItems: 'center', gap: '6px', margin: '6px 0' });
        const input = document.createElement('input');
        input.type = 'text';
        input.readOnly = true;
        input.placeholder = t('shortcutPress');
        input.title = t('shortcutHelp');
        Object.assign(input.style, { width: '110px', textAlign: 'center', cursor: 'pointer' });
        const message = document.createElement('span');
        Object.assign(message.style, { color: 'var(--gf-danger, #c62828)', fontSize: '11px' });
        const show = () => {
            input.value = formatShortcutKeys(shortcutKeys[key]);
        };
        const apply = async (keys) => {
            const previous = shortcutKeys[key];
            if (keys && keys === previous) {
                message.textContent = '';
            } else if (await registerShortcut(key, keys)) {
                savePrefs({ ...loadPrefs(), shortcuts: { ...loadPrefs().shortcuts, [key]: keys } });
                message.textContent = '';
            } else {
                await registerShortcut(key, previous);
                message.textContent = t('shortcutTaken', formatShortcutKeys(keys));
            }
            show();
            input.blur();
        };
        input.addEventListener('focus', () => {
            input.value = '';
            message.textContent = '';
        });
        input.addEventListener('blur', show);
        input.addEventListener('keydown', (e) => {
            e.preventDefault();
            e.stopPropagation();
            if (e.key === 'Escape' || e.key === 'Tab') {
                input.blur();
                return;
            }
            if ((e.key === 'Backspace' || e.key === 'Delete') && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
                apply(null);
                return;
            }
            const keys = eventShortcutKeys(e);
            if (keys) apply(keys);
        });
        const clear = document.createElement('button');
        clear.type = 'button';
        clear.textContent = '✕';
        clear.title = t('shortcutClear');
        clear.addEventListener('click', () => apply(null));
        const reset = document.createElement('button');
        reset.type = 'button';
        reset.textContent = '↺';
        reset.title = t('shortcutReset', SHORTCUTS[key].defaultKeys);
        reset.addEventListener('click', () => apply(SHORTCUTS[key].defaultKeys));
        show();
        const label = document.createElement('span');
        label.textContent = t(`shortcut_${key}`);
        row.append(input, clear, reset, label, message);
        return row;
    }

    /** WME "Scripts" tab: script name, version and settings. */
    async function registerScriptTab() {
        try {
            const { tabLabel, tabPane } = await sdk.Sidebar.registerScriptTab();
            const tabIcon = document.createElement('img');
            tabIcon.src = FISH_ICON_URL;
            tabIcon.alt = '';
            Object.assign(tabIcon.style, { width: '16px', height: '16px', verticalAlign: 'middle', marginRight: '4px' });
            tabLabel.append(tabIcon, SCRIPT_NAME);
            tabLabel.title = `${SCRIPT_NAME} v${SCRIPT_VERSION}`;
            // Compact text: the sidebar is narrow (headings follow the pane size).
            tabPane.style.fontSize = '12px';
            const title = document.createElement('h4');
            title.textContent = `${SCRIPT_NAME} v${SCRIPT_VERSION}`;
            tabVersionText = document.createElement('div');
            tabVersionText.style.margin = '4px 0';
            tabUpdateButton = document.createElement('button');
            tabUpdateButton.type = 'button';
            tabUpdateButton.style.cssText = 'display:none;margin:4px 0 8px';
            tabUpdateButton.addEventListener('click', () => window.open(updateUrl, '_blank', 'noopener'));
            title.style.fontSize = '1.2em';
            title.style.margin = '0 0 4px';
            tabPane.append(
                title, tabVersionText, tabUpdateButton,
                settingsSection('settingsActions', ...ACTIONS.map(createActionSetting)),
                settingsSection('settingsToolbar',
                    createOrientationSetting(), createHaloSetting(), createResetPositionSetting(),
                    settingsSubtitle(t('settingsButtons')), ...toolbarButtonKeys().map(createButtonSetting)),
                createIntegrationSection(),
                settingsSection('shortcutsTitle', ...Object.keys(SHORTCUTS).map(createShortcutSetting)),
                settingsSection('settingsAdvanced', createDebugSetting()),
            );
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] impossible d'enregistrer l'onglet Scripts`, e);
        }
    }

    // --------------------------------------------------------- detection

    /** Haversine distance in meters between two GeoJSON positions [lon, lat]. */
    function haversine([lon1, lat1], [lon2, lat2]) {
        const rad = Math.PI / 180;
        const dLat = (lat2 - lat1) * rad;
        const dLon = (lon2 - lon1) * rad;
        const a = Math.sin(dLat / 2) ** 2
            + Math.cos(lat1 * rad) * Math.cos(lat2 * rad) * Math.sin(dLon / 2) ** 2;
        return 2 * EARTH_RADIUS_M * Math.asin(Math.sqrt(a));
    }

    /** Length in meters of a GeoJSON LineString (lon/lat WGS84). */
    function lineLength(geometry) {
        const c = geometry.coordinates;
        let total = 0;
        for (let i = 1; i < c.length; i++) total += haversine(c[i - 1], c[i]);
        return total;
    }

    /** Simplification worth applying: a segment over LONG_SEGMENT_M must lose at least LONG_SEGMENT_MIN_REMOVED shape points. */
    function simplificationWorthIt(coords, removed) {
        if (removed <= 0) return false;
        if (removed >= LONG_SEGMENT_MIN_REMOVED) return true;
        return lineLength({ coordinates: coords }) <= LONG_SEGMENT_M;
    }

    /** Unsaved segments (negative id) of zero length: never an existing segment (circled in red). */
    async function findShortSegments() {
        const segments = await sdk.DataModel.Segments.getAll();
        const result = [];
        for (const segment of segments) {
            if (segment.id >= 0) continue;
            const length = lineLength(segment.geometry);
            if (length > ZERO_LENGTH_M) continue;
            result.push({ id: segment.id, length, geometry: segment.geometry });
        }
        return result;
    }

    /** True for a GeoJSON LineString in [lon, lat] of zero length. */
    function isShortLine(geometry) {
        const c = geometry?.coordinates;
        if (!Array.isArray(c) || c.length < 2 || !c.every((p) => Math.abs(p?.[0]) <= 180 && Math.abs(p?.[1]) <= 90)) return false;
        return lineLength(geometry) <= ZERO_LENGTH_M;
    }

    /**
     * Every loaded segment suggestion: [{ id, status, geometry }], from the SDK, completed by the WME model
     * (`geoJSONGeometry`) for those the SDK does not list (an approval not saved yet leaves them ACCEPTED there).
     */
    async function readSuggestions() {
        const result = new Map();
        // Rejected by the koi: never OPEN again for Goldfish, whatever the data model still says.
        const koiRejectedStatus = (s) => (koiRejected.has(s.id) ? { ...s, status: 'REJECTED' } : s);
        try {
            const all = await sdk.DataModel.SegmentSuggestions.getAll();
            if (Array.isArray(all)) for (const s of all) result.set(s.id, { id: s.id, status: s.status, geometry: s.geometry });
        } catch (e) { /* SDK unavailable: the model below */ }
        try {
            for (const s of pageWindow.W?.model?.segmentSuggestions?.getObjectArray?.() ?? []) {
                const a = s.attributes;
                if (!a || result.has(a.id)) continue;
                result.set(a.id, { id: a.id, status: a.status, geometry: a.geoJSONGeometry });
            }
        } catch (e) { /* model unreadable: SDK only */ }
        return [...result.values()].map(koiRejectedStatus);
    }

    /** Open segment-creation suggestions (any author or road type) of zero length: approving one breaks the save. */
    async function findShortSuggestions() {
        return (await readSuggestions())
            .filter((s) => s.status === 'OPEN' && isShortLine(s.geometry))
            .map(({ id, geometry }) => ({ id, geometry }));
    }

    /**
     * Local equirectangular projection around `origin` ([lon, lat]): `kx`/`ky` are meters per degree of longitude and
     * latitude there, `toXY` gives meters east/north of the origin, `toLonLat` the reverse.
     */
    function localFrame(origin) {
        const rad = Math.PI / 180;
        const kx = rad * Math.cos(origin[1] * rad) * EARTH_RADIUS_M;
        const ky = rad * EARTH_RADIUS_M;
        return {
            kx,
            ky,
            toXY: ([lon, lat]) => [(lon - origin[0]) * kx, (lat - origin[1]) * ky],
            toLonLat: ([x, y]) => [origin[0] + x / kx, origin[1] + y / ky],
        };
    }

    /** True if a segment other than `ownIds` passes within `maxDist` meters of `point` ([lon, lat]). */
    function hasSegmentNearby(point, allSegments, ownIds, maxDist) {
        const { toXY } = localFrame(point);
        const proj = (c) => {
            const [x, y] = toXY(c);
            return { x, y };
        };
        const origin = { x: 0, y: 0 };
        for (const seg of allSegments) {
            if (ownIds.has(seg.id)) continue;
            if (maxDist === Infinity) return true;
            const c = seg.geometry.coordinates;
            for (let i = 1; i < c.length; i++) {
                if (pointToSegmentDist(origin, proj(c[i - 1]), proj(c[i])) < maxDist) return true;
            }
        }
        return false;
    }

    /**
     * Nodes of segments (new or existing) not connected to another segment, with a segment within
     * NEAR_DISTANCE_M (any distance when the segment's road type is in UNLIMITED_NEAR_ROAD_TYPES). Only routable
     * segments count: dangling non-routable ones (NON_ROUTABLE_ROAD_TYPES) are ignored, and a non-routable segment
     * nearby is not a connection target.
     */
    async function findUnconnectedNodes() {
        const nodes = new Map();
        const allSegments = (await sdk.DataModel.Segments.getAll()).filter((seg) => !NON_ROUTABLE_ROAD_TYPES.has(seg.roadType));
        for (const segment of allSegments) {
            for (const nodeId of [segment.fromNodeId, segment.toNodeId]) {
                if (nodeId == null || nodes.has(nodeId)) continue;
                const node = await sdk.DataModel.Nodes.getById({ nodeId });
                if (!node) continue;
                const others = (node.connectedSegmentIds ?? []).filter((id) => id !== segment.id);
                const maxDist = UNLIMITED_NEAR_ROAD_TYPES.has(segment.roadType) ? Infinity : NEAR_DISTANCE_M;
                if (others.length === 0 && hasSegmentNearby(node.geometry.coordinates, allSegments, new Set([segment.id]), maxDist)) {
                    nodes.set(nodeId, node);
                }
            }
        }
        console.log(`[${SCRIPT_ID}] noeuds non connectés : ${nodes.size}`);
        return [...nodes.values()];
    }

    /**
     * Ends of segments (saved or not) lying closer than CLOSE_SHAPE_M to the next shape point (read-only: the
     * simplification never removes a dogleg, the editor fixes it). A 2-point segment has no shape point (the short
     * segments have their own circle). Roundabout segments (junctionId set) are ignored.
     */
    async function findCloseShapeEnds() {
        const result = [];
        for (const segment of await sdk.DataModel.Segments.getAll()) {
            const c = segment.geometry?.coordinates;
            if (!c || c.length < 3 || segment.junctionId != null) continue;
            const last = c.length - 1;
            if (haversine(c[0], c[1]) < CLOSE_SHAPE_M) result.push({ segmentId: segment.id, end: 'from', coordinates: c[0] });
            if (haversine(c[last], c[last - 1]) < CLOSE_SHAPE_M) result.push({ segmentId: segment.id, end: 'to', coordinates: c[last] });
        }
        return result;
    }

    // ------------------------------------------------------ highlighting

    /** Midpoint (average of the end points) of a LineString: enough for a segment under one meter. */
    function lineMidpoint(geometry) {
        const c = geometry.coordinates;
        const [lon1, lat1] = c[0];
        const [lon2, lat2] = c[c.length - 1];
        return [(lon1 + lon2) / 2, (lat1 + lat2) / 2];
    }

    /**
     * Open segment-creation suggestions whose author account contains "Google" and whose road type is
     * above Street (read-only). The SDK SegmentSuggestion has neither the road type nor the author:
     * both are read from the WME model (`roadType`, `updatedBy` user id -> `userName`).
     */
    async function findGoogleSuggestions() {
        let suggestions;
        try {
            suggestions = await sdk.DataModel.SegmentSuggestions.getAll();
        } catch (e) {
            return [];
        }
        if (!Array.isArray(suggestions)) return [];
        const result = [];
        for (const suggestion of suggestions) {
            if (suggestion.status !== 'OPEN' || suggestion.segmentId != null || koiRejected.has(suggestion.id)) continue;
            let attributes;
            let userName;
            try {
                attributes = pageWindow.W.model.segmentSuggestions.getObjectById(suggestion.id)?.attributes;
                userName = pageWindow.W.model.users.getObjectById(attributes?.updatedBy ?? attributes?.createdBy)?.attributes?.userName;
            } catch (e) {
                continue;
            }
            if (!attributes || !ABOVE_STREET_ROAD_TYPES.has(attributes.roadType)) continue;
            if (!GOOGLE_ACCOUNT_PATTERN.test(userName ?? '')) continue;
            result.push({ id: suggestion.id, roadType: attributes.roadType, geometry: suggestion.geometry });
        }
        return result;
    }

    async function drawHighlights() {
        await sdk.Map.removeAllFeaturesFromLayer({ layerName: GOOGLE_SUGGESTION_LAYER_NAME });
        if (googleSuggestions.length) {
            await sdk.Map.addFeaturesToLayer({
                layerName: GOOGLE_SUGGESTION_LAYER_NAME,
                features: googleSuggestions.map(({ id, roadType, geometry }) => ({
                    type: 'Feature',
                    id: `goldfish-suggestion-${id}`,
                    geometry,
                    properties: { suggestionId: id, roadType },
                })),
            });
        }
        await sdk.Map.removeAllFeaturesFromLayer({ layerName: SHORT_SUGGESTION_LAYER_NAME });
        if (shortSuggestions.length) {
            await sdk.Map.addFeaturesToLayer({
                layerName: SHORT_SUGGESTION_LAYER_NAME,
                // Invisible suggestion: dashed red circle at its midpoint, to reject it rather than approve it.
                features: shortSuggestions.map(({ id, geometry }) => ({
                    type: 'Feature',
                    id: `goldfish-short-suggestion-${id}`,
                    geometry: { type: 'Point', coordinates: lineMidpoint(geometry) },
                    properties: { suggestionId: id },
                })),
            });
        }
        await sdk.Map.removeAllFeaturesFromLayer({ layerName: CLOSE_SHAPE_LAYER_NAME });
        if (closeShapeEnds.length) {
            await sdk.Map.addFeaturesToLayer({
                layerName: CLOSE_SHAPE_LAYER_NAME,
                features: closeShapeEnds.map(({ segmentId, end, coordinates }) => ({
                    type: 'Feature',
                    id: `goldfish-close-${segmentId}-${end}`,
                    geometry: { type: 'Point', coordinates },
                    properties: { segmentId, end },
                })),
            });
        }
        await sdk.Map.removeAllFeaturesFromLayer({ layerName: UNCONNECTED_LAYER_NAME });
        for (const { id, geometry } of unconnectedNodes) {
            await sdk.Map.addFeatureToLayer({
                layerName: UNCONNECTED_LAYER_NAME,
                feature: {
                    type: 'Feature',
                    id: `goldfish-node-${id}`,
                    geometry,
                    properties: { nodeId: id },
                },
            });
        }
        await sdk.Map.removeAllFeaturesFromLayer({ layerName: LAYER_NAME });
        for (const { id, geometry } of shortSegments) {
            await sdk.Map.addFeatureToLayer({
                layerName: LAYER_NAME,
                // A zero-length segment is invisible: circle it in red, centered on its midpoint.
                feature: { type: 'Feature', id: `goldfish-${id}`, geometry: { type: 'Point', coordinates: lineMidpoint(geometry) }, properties: { segmentId: id } },
            });
        }
    }

    // ------------------------------------------------------------ quota

    /** Log of saved edits: { [country]: [[timestamp, count], ...] }, re-read on each access (shared between tabs). */
    function loadQuota() {
        let data = {};
        try {
            data = JSON.parse(localStorage.getItem(QUOTA_KEY)) ?? {};
        } catch (e) { /* unreadable log: start from scratch */ }
        const since = Date.now() - QUOTA_WINDOW_MS;
        const clean = {};
        for (const [key, entries] of Object.entries(data)) {
            if (!Array.isArray(entries)) continue;
            const recent = entries.filter((e) => Array.isArray(e) && e[0] > since && e[1] > 0);
            if (recent.length) clean[key] = recent;
        }
        return clean;
    }

    function saveQuota(data) {
        try {
            localStorage.setItem(QUOTA_KEY, JSON.stringify(data));
        } catch (e) {
            // storage unavailable: the counter will not survive a reload
        }
    }

    /** Edits saved in the last hour for this country. */
    function committedCount(key) {
        return (loadQuota()[key] ?? []).reduce((sum, [, n]) => sum + n, 0);
    }

    /**
     * Pending reservations of the other tabs: { [tabId]: { ts, edits: { [country]: count } } }, re-read on each
     * access. Entries not renewed for PENDING_STALE_MS are dropped.
     */
    function loadSharedPending() {
        let data = {};
        try {
            data = JSON.parse(localStorage.getItem(PENDING_KEY)) ?? {};
        } catch (e) { /* unreadable: start from scratch */ }
        const since = Date.now() - PENDING_STALE_MS;
        const clean = {};
        for (const [tab, entry] of Object.entries(data)) {
            if (entry && typeof entry === 'object' && entry.ts > since && entry.edits && typeof entry.edits === 'object') {
                clean[tab] = entry;
            }
        }
        return clean;
    }

    /** Writes this tab's pending reservations (count per country) into the shared entry, or removes it if empty. */
    function publishPending() {
        const data = loadSharedPending();
        const edits = {};
        for (const [key, keys] of pendingEdits) if (keys.size) edits[key] = keys.size;
        if (Object.keys(edits).length) data[TAB_ID] = { ts: Date.now(), edits };
        else delete data[TAB_ID];
        try {
            localStorage.setItem(PENDING_KEY, JSON.stringify(data));
        } catch (e) {
            // storage unavailable: the other tabs will not see these reservations
        }
    }

    /** Reservations awaiting save in the other open tabs, for this country. */
    function otherTabsPendingCount(key) {
        let total = 0;
        for (const [tab, { edits }] of Object.entries(loadSharedPending())) {
            if (tab !== TAB_ID) total += Number(edits[key]) || 0;
        }
        return total;
    }

    /** Edits awaiting save for this country, in this tab and in the other open tabs. */
    function pendingCount(key) {
        return (pendingEdits.get(key)?.size ?? 0) + otherTabsPendingCount(key);
    }

    /** True if the country follows the permissive rules (PERMISSIVE_COUNTRIES list); otherwise: French charter rules. */
    function isPermissive(country) {
        return PERMISSIVE_COUNTRIES.has(country.key) || PERMISSIVE_COUNTRIES.has(country.name);
    }

    /** Hourly cap of the country (Infinity: no cap; DEFAULT_HOURLY_LIMIT if not configured). */
    function limitFor(country) {
        const limit = COUNTRY_HOURLY_LIMITS[country.key] ?? COUNTRY_HOURLY_LIMITS[country.name];
        return limit ?? DEFAULT_HOURLY_LIMIT;
    }

    /** True if merging must only touch unsaved segments in the current country. */
    function mergeUnsavedOnly() {
        return !isPermissive(currentCountry);
    }

    /** Editor info, read once (getUserInfo may be asynchronous) and kept for the synchronous rank checks. */
    let userInfo = null;

    async function refreshUserInfo() {
        try {
            userInfo = await sdk.State.getUserInfo();
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] getUserInfo en erreur`, e);
        }
        console.log(`[${SCRIPT_ID}] user info`, userInfo, 'rank used:', editorRank());
    }

    /** Readable dump of userInfo for diagnostics (own and inherited keys, since Object.keys may see nothing). */
    function describeUserInfo() {
        if (userInfo == null) return String(userInfo);
        const keys = new Set();
        for (let o = userInfo; o && o !== Object.prototype; o = Object.getPrototypeOf(o)) Object.getOwnPropertyNames(o).forEach((k) => keys.add(k));
        let json;
        try { json = JSON.stringify(userInfo); } catch { json = '?'; }
        return `${typeof userInfo} keys=[${[...keys].join(',')}] json=${json}`;
    }

    /** Editor rank, 0-based like segment.lockRank (a Country Manager is 5), or null if unknown. */
    function editorRank() {
        const rank = userInfo?.rank;
        return Number.isFinite(rank) ? rank : null;
    }

    /** True if the editor's rank allows editing the segment (its lock level is at most the editor's level). */
    function canEditRank(segment) {
        const userRank = editorRank();
        if (userRank == null) return false;
        return Math.max(segment.lockRank ?? 0, segment.rank ?? 0) <= userRank;
    }

    /** SDK permissions (SegmentPermission) required to simplify the geometry of a segment. */
    const GEOMETRY_PERMISSIONS = ['EDIT_GEOMETRY'];
    /** SDK permissions required to merge a segment (its geometry changes and the original segment disappears). */
    const MERGE_PERMISSIONS = ['EDIT_GEOMETRY', 'DELETE'];
    const DIRECTION_PERMISSIONS = ['EDIT_DIRECTIONS'];
    /** SDK permissions required to put a saved unnamed segment on "None" street and "None" city. */
    const ADDRESS_PERMISSIONS = ['EDIT_PROPERTIES', 'EDIT_EMPTY_STREET'];

    /** Reason of the last refusal by canModify (for logs). */
    let lastRefusal = '';

    /**
     * True if the editor may make this change to the segment: always for an unsaved segment (negative id);
     * for a saved one, the lock level (canEditRank) and the SDK permissions (editing zone included) must allow it.
     * Any doubt (error, unknown answer) refuses the change.
     */
    async function canModify(segment, permissions) {
        lastRefusal = '';
        const refuse = (why) => {
            lastRefusal = why;
            console.debug(`[${SCRIPT_ID}] segment ${segment.id} refusé : ${why}`);
            return false;
        };
        if (!segment) return false;
        if (segment.id < 0) return true;
        if (!canEditRank(segment)) {
            return refuse(`niveau (lockRank ${segment.lockRank}, rank ${segment.rank}, éditeur ${editorRank()}, userInfo ${describeUserInfo()})`);
        }
        try {
            for (const permission of permissions) {
                const answer = await sdk.DataModel.Segments.hasPermissions({ segmentId: segment.id, permission });
                if (answer !== true) {
                    return refuse(`permission ${permission} = ${String(answer)}`);
                }
            }
            return true;
        } catch (e) {
            return refuse(`hasPermissions en erreur (${e?.message ?? e})`);
        }
    }

    // Eligibility rules, written once and shared by the plan (buildPlan, plan* functions), the debug explanation
    // (explainSelection) and the re-checks at write time. Each one returns why the change is refused (English,
    // for the console), or null when it is allowed.

    /** Segments visible in the map extent, read only when one of `ids` is a saved segment (empty Map otherwise). */
    async function visibleIfSaved(ids) {
        return [...ids].some((id) => id >= 0) ? getVisibleSegments() : new Map();
    }

    /**
     * Rights to change the segment's geometry: known segment, saved segment visible in the map extent (`visible`;
     * null skips that check, at write time) and canModify(`permissions`).
     */
    async function geometryRefusal(seg, visible, permissions = GEOMETRY_PERMISSIONS) {
        if (!seg) return 'unknown segment';
        if (seg.id >= 0 && visible && !visible.has(seg.id)) return 'saved segment not visible in the map extent';
        if (!(await canModify(seg, permissions))) return `refused: ${lastRefusal}`;
        return null;
    }

    /** Simplification (shape points and merges): never on a roundabout segment, and geometryRefusal allows it. */
    async function simplifyRefusal(seg, visible) {
        if (seg && seg.junctionId != null) return 'roundabout segment';
        return geometryRefusal(seg, visible);
    }

    /** Straighten: the segment has shape points to remove, and geometryRefusal allows it. */
    async function straightenRefusal(seg, visible) {
        if (seg && seg.geometry.coordinates.length <= 2) return 'already straight (2 points)';
        return geometryRefusal(seg, visible);
    }

    /**
     * Merge: never a roundabout segment; unsaved segment, or saved one where merging is free (PERMISSIVE_COUNTRIES),
     * with MERGE_PERMISSIONS.
     */
    async function mergeEligibilityRefusal(seg) {
        if (seg.junctionId != null) return 'roundabout segment';
        if (seg.id >= 0 && mergeUnsavedOnly()) return `saved segment, and merging is limited to unsaved segments in ${currentCountry.label}`;
        if (!(await canModify(seg, MERGE_PERMISSIONS))) return `refused: ${lastRefusal}`;
        return null;
    }

    /**
     * Rights of a plan that moves nodes (align, GPS traces, shift, roundabout changes): every moved node (canMoveNode)
     * and every touched segment (geometryRefusal) must be allowed; saved segments must also be visible in the map
     * extent unless `requireVisible` is false (move actions). Returns the first blocker
     * `{ kind: 'node' | 'segment', id }`, or null.
     */
    async function nodeMoveBlocker(sim, touched, moves, requireVisible = true) {
        const visible = requireVisible ? await visibleIfSaved(touched) : null;
        for (const { nodeId } of moves) {
            if (!(await canMoveNode(nodeId))) return { kind: 'node', id: nodeId };
        }
        for (const id of touched) {
            if (await geometryRefusal(sim.get(id) ?? await segmentById(id), visible)) return { kind: 'segment', id };
        }
        return null;
    }

    function toCountryInfo(country) {
        const name = country.name ?? String(country.id);
        const key = country.abbr ?? name;
        return { key, label: key, name };
    }

    async function refreshCountry() {
        try {
            const country = await sdk.DataModel.Countries.getTopCountry();
            currentCountry = country ? toCountryInfo(country) : UNKNOWN_COUNTRY;
        } catch (e) {
            currentCountry = UNKNOWN_COUNTRY;
        }
    }

    /**
     * Reserves edits (object keys) before writing. Returns false, reserving nothing, if the country's
     * hourly cap would be exceeded. An object already modified and awaiting save counts only once.
     */
    /**
     * Edit key of a segment for reserveEdits: that of the object it was created from, `j<junction id>` for a
     * roundabout segment (a whole roundabout counts as one object), otherwise its own (s<id>).
     */
    function editKey(id) {
        const junctionId = segmentJunctions.get(id);
        return editKeyAliases.get(id) ?? (junctionId != null ? `j${junctionId}` : `s${id}`);
    }

    /** Reads which loaded segments belong to a roundabout, so that editKey can group them. */
    async function primeJunctionKeys() {
        try {
            const all = await sdk.DataModel.Segments.getAll();
            segmentJunctions.clear();
            for (const s of all) if (s.junctionId != null) segmentJunctions.set(s.id, s.junctionId);
        } catch (e) {
            // keep the previous map
        }
    }

    /** Reservations made since the last WME undo-stack action; attached to the next one (see trackUndoStack). */
    let reservedSinceAdd = [];

    /** Releases (undo) or takes back (redo) the reservations of one undone/redone script action. */
    function setReserved(entries, on) {
        if (!entries?.length) return;
        for (const [country, key] of entries) {
            let set = pendingEdits.get(country);
            if (on) {
                if (!set) pendingEdits.set(country, set = new Set());
                set.add(key);
            } else set?.delete(key);
        }
        publishPending();
        updateQuotaLabel();
    }

    function reserveEdits(keys) {
        if (quotaBlocked) return false;
        const pending = pendingEdits.get(currentCountry.key) ?? new Set();
        const fresh = keys.filter((k) => !pending.has(k));
        const limit = limitFor(currentCountry);
        const used = committedCount(currentCountry.key) + otherTabsPendingCount(currentCountry.key) + pending.size;
        if (Number.isFinite(limit) && used + fresh.length > limit) {
            quotaBlocked = true;
            showToast(t('quotaReached', currentCountry.name, limit), 6000);
            updateQuotaLabel();
            return false;
        }
        for (const k of fresh) {
            pending.add(k);
            reservedSinceAdd.push([currentCountry.key, k]);
        }
        pendingEdits.set(currentCountry.key, pending);
        publishPending();
        updateQuotaLabel();
        return true;
    }

    /** Drops the pending reservations (all changes undone without saving). */
    function discardPendingEdits() {
        editKeyAliases.clear();
        if (pendingEdits.size === 0) return;
        pendingEdits.clear();
        publishPending();
        updateQuotaLabel();
    }

    /** Pending edits go into the log only on save (the charter counts them at that point). */
    function commitPendingEdits() {
        editKeyAliases.clear();
        if (pendingEdits.size === 0) return;
        const data = loadQuota();
        const now = Date.now();
        for (const [key, keys] of pendingEdits) {
            if (keys.size === 0) continue;
            (data[key] ??= []).push([now, keys.size]);
        }
        pendingEdits.clear();
        saveQuota(data);
        publishPending();
        updateQuotaLabel();
    }

    /** Current country and last-hour counter in the toolbar (counter only if the country has a cap). */
    function updateQuotaLabel() {
        if (!quotaLabel) return;
        const limit = limitFor(currentCountry);
        if (!Number.isFinite(limit)) {
            quotaLabel.textContent = `${currentCountry.label} ∞`;
            quotaLabel.style.color = 'var(--gf-muted)';
            quotaLabel.title = t('quotaCountry', currentCountry.name);
            return;
        }
        const pending = pendingCount(currentCountry.key);
        // The displayed counter only includes saved edits; pending reservations still
        // count toward the cap (reserveEdits) and are shown in the tooltip.
        const used = committedCount(currentCountry.key);
        quotaLabel.textContent = `${currentCountry.label} ${used}/${limit}`;
        const total = used + pending;
        quotaLabel.style.color = total >= limit ? 'var(--gf-danger)' : total >= limit * 0.8 ? 'var(--gf-warn)' : 'var(--gf-note)';
        quotaLabel.title = t('quotaTitle', currentCountry.name, used, limit, pending);
    }

    // ----------------------------------------------------------- toolbar

    const BTN_STYLE = {
        height: '32px',
        border: 'none',
        background: 'transparent',
        cursor: 'pointer',
        font: '13px sans-serif',
        color: 'inherit',
    };

    /** Actions, in the order they are applied (checkboxes and toolbar buttons). */
    const ACTIONS = ['geometry'];
    /** Standalone actions: a toolbar button each, no checkbox, never run by the fish (Clean). */
    const STANDALONE_ACTIONS = ['straighten', 'align', 'trace', 'clone'];
    /** Actions applied by runDirect (no summary): the standalone buttons and the shift panel below the fish. */
    const DIRECT_ACTIONS = [...STANDALONE_ACTIONS, 'shift', 'rotate', 'resize', 'nodeMove'];
    /** Direct actions that move nodes and rewrite segments (planned by planMove, written by moveSegments). */
    const MOVE_ACTIONS = ['shift', 'rotate', 'resize', 'nodeMove'];
    /** Shift arrows: direction -> [east, north] unit vector (the WME map is always north up). */
    const SHIFT_DIRECTIONS = { up: [0, 1], left: [-1, 0], right: [1, 0], down: [0, -1] };
    /**
     * Toolbar icons: 24x24 line drawings (stroke = currentColor), built with createElementNS (no innerHTML).
     * `d` is stroked, `dots` are filled circles [cx, cy, r].
     */
    const ICONS = {
        geometry: { d: 'M3.5 17.5L9 10l5 5 6.5-9', dots: [[3.5, 17.5, 1.8], [9, 10, 1.8], [14, 15, 1.8], [20.5, 6, 1.8]] },
        straighten: { d: 'M4 18L20 6', dots: [[4, 18, 1.8], [20, 6, 1.8]] },
        align: { d: 'M3.5 18.5L20.5 5.5M5.5 5.5l3.5 3.5M9 6v3H6', dots: [[3.5, 18.5, 1.8], [12, 12, 1.8], [20.5, 5.5, 1.8]] },
        clone: { d: 'M3 14L14 3M10 21L21 10M15.5 15.5l3 3M18.5 15.5v3h-3' },
        analyze: { d: 'M10.5 3.5a7 7 0 1 0 0 14 7 7 0 0 0 0-14M15.5 15.5L21 21M7 10.5h6.5M11.5 8l2.5 2.5-2.5 2.5' },
        rejectSuggestions: { d: 'M5 5l14 14M19 5L5 19' },
        connectedSuggestions: { d: 'M4 18L10 9l5 5 5-8', dots: [[4, 18, 1.8], [10, 9, 1.8], [15, 14, 1.8], [20, 6, 1.8]] },
        trace: { d: 'M3 19L21 5', dots: [[4.5, 13.5, 1.1], [8, 15.5, 1.1], [9.5, 9.5, 1.1], [13.5, 12.5, 1.1], [15, 6.5, 1.1], [19, 9.5, 1.1]] },
        rollback: { d: 'M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11' },
        reloadData: { d: 'M20 11a8 8 0 0 0-14.5-4.5M4 4v3h3M4 13a8 8 0 0 0 14.5 4.5M20 20v-3h-3' },
        collapse: { d: 'M11 7l-5 5 5 5M18 7l-5 5 5 5' },
        expand: { d: 'M13 7l5 5-5 5M6 7l5 5-5 5' },
        update: { d: 'M12 4v11M7.5 10.5L12 15l4.5-4.5M5 19.5h14' },
        up: { d: 'M12 19V5M6 11l6-6 6 6' },
        down: { d: 'M12 5v14M6 13l6 6 6-6' },
        left: { d: 'M19 12H5M11 6l-6 6 6 6' },
        right: { d: 'M5 12h14M13 6l6 6-6 6' },
        nodeIn: { d: 'M3 12h7M7 8.5l3.5 3.5L7 15.5M21 12h-7M17 8.5L13.5 12l3.5 3.5' },
        nodeOut: { d: 'M10 12H3M6.5 8.5L3 12l3.5 3.5M14 12h7M17.5 8.5L21 12l-3.5 3.5' },
        rotateLeft: { d: 'M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5' },
        rotateRight: { d: 'M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5' },
        shrink: { d: 'M15 15l6 6M15 15v4.8M15 15h4.8M9 19.8V15M9 15H4.2M9 15l-6 6M15 4.2V9M15 9h4.8M15 9l6-6M9 4.2V9M9 9H4.2M9 9L3 3' },
        grow: { d: 'M21 21l-6-6M21 21v-4.8M21 21h-4.8M3 16.2V21M3 21h4.8M3 21l6-6M21 7.8V3M21 3h-4.8M21 3l-6 6M3 7.8V3M3 3h4.8M3 3l6 6' },
        grip: { dots: [[9, 6, 1.6], [15, 6, 1.6], [9, 12, 1.6], [15, 12, 1.6], [9, 18, 1.6], [15, 18, 1.6]] },
    };

    function svgIcon(name, size = 18) {
        const NS = 'http://www.w3.org/2000/svg';
        const { d, dots = [] } = ICONS[name];
        const svg = document.createElementNS(NS, 'svg');
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('width', size);
        svg.setAttribute('height', size);
        svg.setAttribute('aria-hidden', 'true');
        if (d) {
            const path = document.createElementNS(NS, 'path');
            path.setAttribute('d', d);
            Object.entries({ fill: 'none', stroke: 'currentColor', 'stroke-width': '1.8', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })
                .forEach(([k, v]) => path.setAttribute(k, v));
            svg.appendChild(path);
        }
        for (const [cx, cy, r] of dots) {
            const c = document.createElementNS(NS, 'circle');
            c.setAttribute('cx', cx);
            c.setAttribute('cy', cy);
            c.setAttribute('r', r);
            const hollow = name === 'geometry' || name === 'straighten' || name === 'align';
            c.setAttribute('fill', hollow ? 'var(--gf-bg)' : 'currentColor');
            if (hollow) {
                c.setAttribute('stroke', 'currentColor');
                c.setAttribute('stroke-width', '1.6');
            }
            svg.appendChild(c);
        }
        return svg;
    }

    /** Toolbar stylesheet (hover, press, disabled states live in CSS rather than inline styles). */
    const TOOLBAR_CSS = `
:root {
    --gf-bg: #fff; --gf-fg: #3c4043; --gf-border: #d5d9de; --gf-border-strong: #c0c0c0;
    --gf-hover-bg: #eef3fb; --gf-hover-fg: #1a73e8; --gf-active-bg: #d6e4f7; --gf-accent: #1a73e8;
    --gf-danger: #c62828; --gf-warn: #e65100;
    --gf-chip-bg: #f1f3f4; --gf-sep: #e0e3e7; --gf-muted: #888; --gf-note: #555;
    --gf-grip: #9aa0a6; --gf-grip-hover: #5f6368; --gf-th-bg: #f5f5f5; --gf-row-border: #eee;
    --gf-table-border: #e0e0e0; --gf-row-hover: #eef4fd; --gf-shadow: rgba(60,64,67,0.25);
    --gf-backdrop: rgba(0,0,0,0.15);
    --gf-version-current: rgba(46,160,67,0.7); --gf-version-outdated: rgba(211,47,47,0.8); --gf-version-ahead: rgba(245,124,0,0.8);
}
:root.gf-dark {
    --gf-bg: #2b2f33; --gf-fg: #e8eaed; --gf-border: #4a4f55; --gf-border-strong: #5f6368;
    --gf-hover-bg: #394150; --gf-hover-fg: #8ab4f8; --gf-active-bg: #475569; --gf-accent: #8ab4f8;
    --gf-danger: #ff8a80; --gf-warn: #ffab40;
    --gf-chip-bg: #3c4043; --gf-sep: #4a4f55; --gf-muted: #9aa0a6; --gf-note: #bdc1c6;
    --gf-grip: #9aa0a6; --gf-grip-hover: #bdc1c6; --gf-th-bg: #3a3f44; --gf-row-border: #3c4043;
    --gf-table-border: #4a4f55; --gf-row-hover: #38445a; --gf-shadow: rgba(0,0,0,0.6);
    --gf-backdrop: rgba(0,0,0,0.4);
}
#${SCRIPT_ID}-toolbar {
    display: inline-flex; align-items: center; height: 32px; margin: 0 4px; padding: 0 2px;
    border: 1px solid var(--gf-border); border-radius: 8px; background: var(--gf-bg); color: var(--gf-fg);
    font: 13px sans-serif; user-select: none; vertical-align: middle;
    box-shadow: 0 1px 2px var(--gf-shadow);
}
#${SCRIPT_ID}-toolbar .gf-btn {
    display: inline-flex; align-items: center; justify-content: center; gap: 5px;
    height: 26px; min-width: 26px; margin: 0 1px; padding: 0 4px;
    border: none; border-radius: 6px; background: transparent; color: inherit;
    font: 13px sans-serif; cursor: pointer; transition: background 0.12s, color 0.12s, transform 0.08s;
}
#${SCRIPT_ID}-toolbar .gf-btn:hover:not(:disabled) { background: var(--gf-hover-bg); color: var(--gf-hover-fg); }
#${SCRIPT_ID}-toolbar .gf-btn:active:not(:disabled) { background: var(--gf-active-bg); transform: scale(0.92); }
#${SCRIPT_ID}-toolbar .gf-btn:disabled { opacity: 0.45; cursor: default; }
#${SCRIPT_ID}-toolbar .gf-btn:focus-visible { outline: 2px solid var(--gf-accent); outline-offset: -2px; }
#${SCRIPT_ID}-toolbar .gf-clean { padding: 0 6px 0 4px; }
#${SCRIPT_ID}-toolbar .gf-clean img { width: 22px; height: 22px; transition: transform 0.15s; }
#${SCRIPT_ID}-toolbar .gf-clean:hover:not(:disabled) img { transform: rotate(-8deg) scale(1.08); }
#${SCRIPT_ID}-toolbar .gf-count {
    min-width: 18px; height: 18px; padding: 0 5px; box-sizing: border-box; border-radius: 9px;
    background: #c2185b; color: #fff; font: bold 11px/18px sans-serif; text-align: center;
}
#${SCRIPT_ID}-toolbar .gf-count:empty { display: none; }
#${SCRIPT_ID}-toolbar .gf-quota {
    padding: 1px 6px; border-radius: 9px; background: var(--gf-chip-bg); font: 11px sans-serif; white-space: nowrap;
}
#${SCRIPT_ID}-toolbar .gf-sep { width: 1px; height: 18px; margin: 0 3px; background: var(--gf-sep); }
#${SCRIPT_ID}-toolbar .gf-actions { display: inline-flex; align-items: center; }
#${SCRIPT_ID}-toolbar.gf-collapsed .gf-actions { display: none; }
#${SCRIPT_ID}-toolbar .gf-group { display: inline-flex; align-items: center; }
#${SCRIPT_ID}-toolbar .gf-group.gf-empty, #${SCRIPT_ID}-toolbar .gf-btn.gf-disabled, #${SCRIPT_ID}-toolbar .gf-btn.gf-hidden { display: none; }
#${SCRIPT_ID}-toolbar.gf-vertical .gf-group { flex-direction: column; }
#${SCRIPT_ID}-toolbar .gf-grip {
    display: inline-flex; align-items: center; height: 26px; padding: 0 1px; border-radius: 6px;
    color: var(--gf-grip); cursor: move; touch-action: none;
}
#${SCRIPT_ID}-toolbar.gf-version-current { border: 2px solid var(--gf-version-current); box-shadow: inset 0 0 6px var(--gf-version-current); }
#${SCRIPT_ID}-toolbar.gf-version-outdated { border: 2px solid var(--gf-version-outdated); box-shadow: inset 0 0 6px var(--gf-version-outdated); }
#${SCRIPT_ID}-toolbar.gf-version-ahead { border: 2px solid var(--gf-version-ahead); box-shadow: inset 0 0 6px var(--gf-version-ahead); }
#${SCRIPT_ID}-toolbar .gf-update { display: none; color: var(--gf-version-outdated); }
#${SCRIPT_ID}-toolbar.gf-version-outdated .gf-update { display: inline-flex; }
#${SCRIPT_ID}-toolbar.gf-vertical { flex-direction: column; height: auto; margin: 4px 0; padding: 2px 0; }
#${SCRIPT_ID}-toolbar.gf-vertical .gf-actions { flex-direction: column; }
#${SCRIPT_ID}-toolbar.gf-vertical .gf-btn { margin: 1px 0; }
#${SCRIPT_ID}-toolbar.gf-vertical .gf-clean { flex-direction: column; height: auto; padding: 2px 4px; gap: 2px; }
#${SCRIPT_ID}-toolbar.gf-vertical .gf-sep { width: 18px; height: 1px; margin: 3px 0; }
#${SCRIPT_ID}-toolbar .gf-grip:hover { color: var(--gf-grip-hover); background: var(--gf-chip-bg); }
#${SCRIPT_ID}-shift {
    display: none; position: fixed; z-index: 10002; padding: 4px; gap: 4px; align-items: stretch;
    background: var(--gf-bg); color: var(--gf-fg); border: 1px solid var(--gf-border-strong); border-radius: 8px;
    box-shadow: 0 2px 8px var(--gf-shadow); font: 13px sans-serif; user-select: none;
}
#${SCRIPT_ID}-shift.gf-open { display: flex; }
#${SCRIPT_ID}-shift .gf-shift-cross {
    display: grid; grid-template-columns: repeat(3, auto); grid-template-rows: repeat(3, auto); gap: 2px;
    align-items: center; justify-items: center;
}
#${SCRIPT_ID}-shift .gf-ra, #${SCRIPT_ID}-shift .gf-ra-node { display: none; }
#${SCRIPT_ID}-shift.gf-roundabout .gf-ra, #${SCRIPT_ID}-shift.gf-roundabout.gf-ra-single .gf-ra-node {
    display: flex; flex-direction: column; align-items: center; justify-content: space-between; gap: 4px;
    padding: 2px 4px 0 8px; border-left: 1px solid var(--gf-sep);
}
#${SCRIPT_ID}-shift .gf-ra-title { font: bold 12px sans-serif; white-space: nowrap; }
#${SCRIPT_ID}-shift .gf-ra-row { display: flex; align-items: center; gap: 4px; }
#${SCRIPT_ID}-shift .gf-ra-label { min-width: 12px; font: bold 12px sans-serif; text-align: center; }
#${SCRIPT_ID}-shift .gf-btn {
    display: inline-flex; align-items: center; justify-content: center; width: 28px; height: 28px; padding: 0;
    border: none; border-radius: 6px; background: transparent; color: inherit; cursor: pointer;
    transition: background 0.12s, color 0.12s, transform 0.08s;
}
#${SCRIPT_ID}-shift .gf-btn:hover:not(:disabled) { background: var(--gf-hover-bg); color: var(--gf-hover-fg); }
#${SCRIPT_ID}-shift .gf-btn:active:not(:disabled) { background: var(--gf-active-bg); transform: scale(0.92); }
#${SCRIPT_ID}-shift .gf-btn:disabled { opacity: 0.45; cursor: default; }
#${SCRIPT_ID}-shift .gf-btn[data-dir="up"] { grid-area: 1 / 2; }
#${SCRIPT_ID}-shift .gf-btn[data-dir="left"] { grid-area: 2 / 1; }
#${SCRIPT_ID}-shift .gf-btn[data-dir="right"] { grid-area: 2 / 3; }
#${SCRIPT_ID}-shift .gf-btn[data-dir="down"] { grid-area: 3 / 2; }
#${SCRIPT_ID}-shift .gf-shift-distance { grid-area: 2 / 2; }
#${SCRIPT_ID}-shift .gf-shift-distance, #${SCRIPT_ID}-shift .gf-rotate-degrees { display: inline-flex; align-items: center; gap: 2px; font-size: 12px; }
#${SCRIPT_ID}-shift input {
    width: 44px; padding: 2px 3px; box-sizing: border-box; text-align: right;
    border: 1px solid var(--gf-border); border-radius: 4px; background: var(--gf-bg); color: var(--gf-fg); font: 12px sans-serif;
}
`;

    /** True when WME (or the OS, if WME's background cannot be read) uses a dark theme. */
    function isDarkTheme() {
        const parse = (c) => c?.match(/[\d.]+/g)?.map(Number);
        for (let el = document.querySelector('#edit-buttons') ?? document.body; el; el = el.parentElement) {
            const rgb = parse(getComputedStyle(el).backgroundColor);
            if (rgb && rgb.length >= 3 && (rgb.length < 4 || rgb[3] > 0.5)) {
                return (0.299 * rgb[0] + 0.587 * rgb[1] + 0.114 * rgb[2]) < 128;
            }
        }
        return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    }

    function applyTheme() {
        document.documentElement.classList.toggle('gf-dark', isDarkTheme());
    }

    function watchTheme() {
        applyTheme();
        window.matchMedia?.('(prefers-color-scheme: dark)').addEventListener?.('change', applyTheme);
        const observer = new MutationObserver(applyTheme);
        for (const el of [document.documentElement, document.body]) {
            observer.observe(el, { attributes: true, attributeFilter: ['class', 'style', 'data-theme'] });
        }
    }

    function injectStyles() {
        if (document.getElementById(`${SCRIPT_ID}-style`)) return;
        const style = document.createElement('style');
        style.id = `${SCRIPT_ID}-style`;
        style.textContent = TOOLBAR_CSS;
        document.head.appendChild(style);
    }

    /** Toolbar button with an icon (CSS class gf-btn). */
    function toolbarButton(icon, extraClass = '') {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = `gf-btn ${extraClass}`.trim();
        if (icon) button.appendChild(svgIcon(icon));
        return button;
    }

    function separator() {
        const sep = document.createElement('span');
        sep.className = 'gf-sep';
        return sep;
    }

    /** Short label of an action (the geometry one depends on the country). */
    function actionLabel(key) {
        return key === 'geometry' && mergeUnsavedOnly() ? t('geometryMergeUnsaved') : t(key);
    }

    /** Tooltip of an action: label, description, then the summary reminder. */
    function actionTooltip(key) {
        const note = ACTIONS.includes(key) ? `\n\n${t('descNote')}` : '';
        return `${actionLabel(key)}\n\n${t(`${key}Desc`)}${note}`;
    }

    /** Visual feedback on a button: hover and press (the button "moves" on click). */
    function addPressFeedback(button) {
        const set = (background, transform) => {
            if (button.disabled) return;
            button.style.background = background;
            button.style.transform = transform;
        };
        button.style.transition = 'background 0.1s, transform 0.1s';
        button.addEventListener('mouseenter', () => set('var(--gf-hover-bg)', 'none'));
        button.addEventListener('mouseleave', () => set('transparent', 'none'));
        button.addEventListener('pointerdown', () => set('var(--gf-active-bg)', 'scale(0.9) translateY(1px)'));
        button.addEventListener('pointerup', () => set('var(--gf-hover-bg)', 'none'));
        button.addEventListener('pointercancel', () => set('transparent', 'none'));
    }

    /** Fish icon (inline SVG, served as a data URI to avoid HTML injection). */
    const FISH_ICON_URL = `data:image/svg+xml;charset=utf-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><g fill="#F37934"><path d="M240.835,288.625c-19.528,25.107-64.51,122.453-145.4,116.873c-80.901-5.579-89.27-58.583-89.27-58.583c13.948,0,69.015,22.068,75.603-22.828c8.684-59.159,90.377-62.252,90.377-62.252c-71.131-2.79-59.039-53.905-84.949-72.347C58.974,169.408,0,199.074,0,199.074c61.503-209.497,234.181,16.781,234.181,16.781c-13.21,10.377-21.59,21.862-21.59,33.954C212.591,263.822,223.847,277.022,240.835,288.625z"/><path d="M428.437,179.378c-14.969-6.111-31.88-9.997-50.67-9.997c-23.305,0-66.008,9.52-102.632,24.89c-41.444-46.708,4.982-63.815,13.981-63.945c17.596-0.25,43.321,0,97.02-20.928C439.834,88.48,428.437,179.378,428.437,179.378z"/><path d="M429.368,367.453c-24.999,18.138-117.351,11.875-116.58-2.725c1.042-19.81,9.965-31.783,19.549-40.586c17.161,3.929,32.673,6.09,43.777,6.09c23.023,0,43.224-5.84,60.483-14.437C442.437,324.305,453.422,346.091,429.368,367.453z"/></g><path fill="#FBA026" d="M512,249.803c0,0-25.313,45.308-73.4,69.243c-17.27,8.608-37.471,14.448-60.494,14.448c-46.22,0-168.77-37.471-168.77-83.69c0-22.914,30.133-43.68,66.138-58.789c36.624-15.37,79.327-24.89,102.632-24.89c18.79,0,35.701,3.886,50.67,9.997C483.235,198.319,512,249.803,512,249.803z"/><g fill="#F37934"><path d="M512,249.803c0,0-25.313,45.308-73.4,69.243h-0.011c-12.841-7.077-36.602-28.515-36.602-69.243s16.89-63.023,26.79-73.682C483.235,198.319,512,249.803,512,249.803z"/><path d="M363.809,226.055c-11.89,0-21.528-9.639-21.528-21.528c0-11.89,9.639-21.528,21.528-21.528V226.055z"/><path d="M363.809,269.113c-11.89,0-21.528-9.639-21.528-21.528c0-11.89,9.639-21.528,21.528-21.528V269.113z"/><path d="M363.809,312.169c-11.89,0-21.528-9.639-21.528-21.528c0-11.89,9.639-21.528,21.528-21.528V312.169z"/><path d="M304.107,233.808c-7.608,0-13.777-6.168-13.777-13.777c0-7.609,6.168-13.777,13.777-13.777V233.808z"/><path d="M304.107,261.361c-7.608,0-13.777-6.168-13.777-13.777c0-7.608,6.168-13.777,13.777-13.777V261.361z"/><path d="M304.107,288.913c-7.608,0-13.777-6.168-13.777-13.777c0-7.608,6.168-13.777,13.777-13.777V288.913z"/></g><circle fill="#CA463D" cx="446.229" cy="238.903" r="8.684"/></svg>')}`;
    /** Two koi forming a circle: replaces the fish while segment suggestions are selected (`updateFishIcon`). */
    const KOI_ICON_URL = `data:image/svg+xml;charset=utf-8,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><defs><clipPath id="a"><path d="M112.4,291.8C104.2,293.3 92.5,289.6 86.4,287.3C80.4,284.9 78.9,281.2 76.0,277.8C73.1,274.4 71.0,270.7 69.1,266.9C67.1,263.2 65.6,259.3 64.4,255.3C63.1,251.4 62.2,247.3 61.6,243.3C60.9,239.2 60.5,235.1 60.4,230.9C60.3,226.8 60.4,222.7 60.8,218.6C61.1,214.5 61.8,210.4 62.6,206.3C63.4,202.3 64.5,198.3 65.7,194.4C67.0,190.4 68.5,186.6 70.2,182.8C71.8,179.0 73.6,175.3 75.5,171.7C77.5,168.0 79.5,164.5 81.8,161.0C84.0,157.5 86.3,154.2 88.8,150.9C91.2,147.6 93.8,144.5 96.5,141.4C99.2,138.4 102.0,135.4 104.9,132.6C107.9,129.8 110.9,127.1 114.0,124.5C117.1,121.9 120.3,119.4 123.5,117.1C126.8,114.8 130.1,112.6 133.5,110.5C136.9,108.5 140.4,106.6 143.9,104.8C147.4,103.0 151.0,101.3 154.6,99.8C158.1,98.3 161.8,96.9 165.4,95.6C169.1,94.3 172.8,93.2 176.5,92.2C180.2,91.2 183.9,90.4 187.6,89.6C191.3,88.9 195.0,88.2 198.7,87.7C202.4,87.2 206.1,86.9 209.8,86.6C213.5,86.3 217.2,86.2 220.8,86.1C224.5,86.1 228.1,86.1 231.7,86.3C235.3,86.5 238.9,86.7 242.4,87.1C245.9,87.4 249.5,87.9 252.9,88.4C256.4,88.9 259.8,89.6 263.2,90.3C266.6,91.0 270.0,91.7 273.3,92.6C276.6,93.5 279.9,94.4 283.2,95.4C286.4,96.4 289.6,97.4 292.8,98.6C295.9,99.7 299.1,100.9 302.2,102.1C305.3,103.4 308.3,104.7 311.3,106.1C314.3,107.4 317.3,108.8 320.3,110.3C323.2,111.8 326.1,113.3 329.0,114.9C331.9,116.5 334.7,118.1 337.5,119.8C340.3,121.5 343.1,123.2 345.9,125.0C348.6,126.8 355.0,126.7 354.0,130.5C353.1,134.4 343.7,146.0 340.2,148.2C336.7,150.4 335.5,145.1 333.1,143.7C330.6,142.3 328.1,141.0 325.5,139.8C323.0,138.7 320.4,137.6 317.7,136.7C315.1,135.8 312.4,134.9 309.7,134.3C307.0,133.6 304.3,133.0 301.5,132.6C298.8,132.1 296.1,131.8 293.3,131.6C290.6,131.4 287.9,131.3 285.1,131.3C282.4,131.3 279.7,131.5 277.0,131.7C274.3,132.0 271.7,132.3 269.1,132.8C266.4,133.3 263.8,133.8 261.3,134.5C258.8,135.2 256.3,135.9 253.8,136.8C251.4,137.6 249.0,138.5 246.6,139.6C244.3,140.6 242.0,141.7 239.8,142.8C237.6,144.0 235.4,145.2 233.3,146.5C231.2,147.8 229.2,149.1 227.2,150.5C225.3,151.9 223.4,153.4 221.6,154.9C219.7,156.3 218.0,157.9 216.3,159.4C214.6,161.0 213.0,162.6 211.4,164.2C209.8,165.8 208.3,167.4 206.9,169.1C205.5,170.7 204.1,172.4 202.8,174.0C201.4,175.7 200.2,177.4 199.0,179.1C197.7,180.7 196.6,182.4 195.5,184.1C194.3,185.8 193.3,187.5 192.2,189.1C191.2,190.8 190.2,192.5 189.2,194.2C188.3,195.8 187.3,197.5 186.4,199.1C185.5,200.8 184.6,202.5 183.8,204.1C182.9,205.8 182.1,207.4 181.3,209.0C180.5,210.7 179.7,212.3 178.9,214.0C178.1,215.6 177.3,217.2 176.6,218.9C175.8,220.5 175.1,222.2 174.3,223.8C173.6,225.5 172.9,227.2 172.1,228.8C171.3,230.5 170.4,232.1 169.5,233.8C168.6,235.5 167.7,237.2 166.7,238.9C165.6,240.6 164.6,242.3 163.4,244.1C162.2,245.9 161.0,247.8 159.7,249.7C158.3,251.6 156.9,253.6 155.3,255.6C153.8,257.7 152.1,259.9 150.2,262.2C148.4,264.5 146.4,266.9 144.0,269.6C141.5,272.2 140.7,274.5 135.4,278.2C130.1,282.0 120.6,290.3 112.4,291.8Z"/></clipPath><clipPath id="b"><path d="M112.4,291.8C104.2,293.3 92.5,289.6 86.4,287.3C80.4,284.9 78.9,281.2 76.0,277.8C73.1,274.4 71.0,270.7 69.1,266.9C67.1,263.2 65.6,259.3 64.4,255.3C63.1,251.4 62.2,247.3 61.6,243.3C60.9,239.2 60.5,235.1 60.4,230.9C60.3,226.8 60.4,222.7 60.8,218.6C61.1,214.5 61.8,210.4 62.6,206.3C63.4,202.3 64.5,198.3 65.7,194.4C67.0,190.4 68.5,186.6 70.2,182.8C71.8,179.0 73.6,175.3 75.5,171.7C77.5,168.0 79.5,164.5 81.8,161.0C84.0,157.5 86.3,154.2 88.8,150.9C91.2,147.6 93.8,144.5 96.5,141.4C99.2,138.4 102.0,135.4 104.9,132.6C107.9,129.8 110.9,127.1 114.0,124.5C117.1,121.9 120.3,119.4 123.5,117.1C126.8,114.8 130.1,112.6 133.5,110.5C136.9,108.5 140.4,106.6 143.9,104.8C147.4,103.0 151.0,101.3 154.6,99.8C158.1,98.3 161.8,96.9 165.4,95.6C169.1,94.3 172.8,93.2 176.5,92.2C180.2,91.2 183.9,90.4 187.6,89.6C191.3,88.9 195.0,88.2 198.7,87.7C202.4,87.2 206.1,86.9 209.8,86.6C213.5,86.3 217.2,86.2 220.8,86.1C224.5,86.1 228.1,86.1 231.7,86.3C235.3,86.5 238.9,86.7 242.4,87.1C245.9,87.4 249.5,87.9 252.9,88.4C256.4,88.9 259.8,89.6 263.2,90.3C266.6,91.0 270.0,91.7 273.3,92.6C276.6,93.5 279.9,94.4 283.2,95.4C286.4,96.4 289.6,97.4 292.8,98.6C295.9,99.7 299.1,100.9 302.2,102.1C305.3,103.4 308.3,104.7 311.3,106.1C314.3,107.4 317.3,108.8 320.3,110.3C323.2,111.8 326.1,113.3 329.0,114.9C331.9,116.5 334.7,118.1 337.5,119.8C340.3,121.5 343.1,123.2 345.9,125.0C348.6,126.8 355.0,126.7 354.0,130.5C353.1,134.4 343.7,146.0 340.2,148.2C336.7,150.4 335.5,145.1 333.1,143.7C330.6,142.3 328.1,141.0 325.5,139.8C323.0,138.7 320.4,137.6 317.7,136.7C315.1,135.8 312.4,134.9 309.7,134.3C307.0,133.6 304.3,133.0 301.5,132.6C298.8,132.1 296.1,131.8 293.3,131.6C290.6,131.4 287.9,131.3 285.1,131.3C282.4,131.3 279.7,131.5 277.0,131.7C274.3,132.0 271.7,132.3 269.1,132.8C266.4,133.3 263.8,133.8 261.3,134.5C258.8,135.2 256.3,135.9 253.8,136.8C251.4,137.6 249.0,138.5 246.6,139.6C244.3,140.6 242.0,141.7 239.8,142.8C237.6,144.0 235.4,145.2 233.3,146.5C231.2,147.8 229.2,149.1 227.2,150.5C225.3,151.9 223.4,153.4 221.6,154.9C219.7,156.3 218.0,157.9 216.3,159.4C214.6,161.0 213.0,162.6 211.4,164.2C209.8,165.8 208.3,167.4 206.9,169.1C205.5,170.7 204.1,172.4 202.8,174.0C201.4,175.7 200.2,177.4 199.0,179.1C197.7,180.7 196.6,182.4 195.5,184.1C194.3,185.8 193.3,187.5 192.2,189.1C191.2,190.8 190.2,192.5 189.2,194.2C188.3,195.8 187.3,197.5 186.4,199.1C185.5,200.8 184.6,202.5 183.8,204.1C182.9,205.8 182.1,207.4 181.3,209.0C180.5,210.7 179.7,212.3 178.9,214.0C178.1,215.6 177.3,217.2 176.6,218.9C175.8,220.5 175.1,222.2 174.3,223.8C173.6,225.5 172.9,227.2 172.1,228.8C171.3,230.5 170.4,232.1 169.5,233.8C168.6,235.5 167.7,237.2 166.7,238.9C165.6,240.6 164.6,242.3 163.4,244.1C162.2,245.9 161.0,247.8 159.7,249.7C158.3,251.6 156.9,253.6 155.3,255.6C153.8,257.7 152.1,259.9 150.2,262.2C148.4,264.5 146.4,266.9 144.0,269.6C141.5,272.2 140.7,274.5 135.4,278.2C130.1,282.0 120.6,290.3 112.4,291.8Z"/></clipPath></defs><g stroke="#B5402F" stroke-width="9" stroke-linejoin="round"><g><path fill="#FBA026" d="M349.2,127.0C357.2,125.4 370.0,132.9 383.6,134.9C397.3,136.9 424.0,135.2 431.1,139.0C438.3,142.9 433.8,153.0 426.4,158.1C418.9,163.3 393.5,161.2 386.5,170.2C379.5,179.1 387.7,203.3 384.5,211.7C381.3,220.2 372.6,227.0 367.1,221.0C361.6,215.0 356.8,188.6 351.6,175.9C346.3,163.1 336.0,152.5 335.6,144.3C335.2,136.2 341.2,128.6 349.2,127.0Z"/><path fill="#FBA026" d="M74.0,217.5C67.7,218.0 47.9,204.3 42.3,197.0C36.6,189.7 37.6,177.6 40.0,173.7C42.4,169.8 49.8,170.4 56.5,173.8C63.1,177.2 77.0,187.0 79.9,194.3C82.8,201.6 80.2,217.1 74.0,217.5Z"/><path fill="#FBA026" d="M154.2,238.1C159.5,241.5 183.4,239.1 191.9,235.4C200.3,231.7 205.3,220.6 205.1,216.1C204.9,211.6 198.1,208.4 190.6,208.2C183.1,208.0 166.2,209.9 160.2,214.9C154.1,219.9 148.9,234.7 154.2,238.1Z"/><path fill="#F37934" d="M112.4,291.8C104.2,293.3 92.5,289.6 86.4,287.3C80.4,284.9 78.9,281.2 76.0,277.8C73.1,274.4 71.0,270.7 69.1,266.9C67.1,263.2 65.6,259.3 64.4,255.3C63.1,251.4 62.2,247.3 61.6,243.3C60.9,239.2 60.5,235.1 60.4,230.9C60.3,226.8 60.4,222.7 60.8,218.6C61.1,214.5 61.8,210.4 62.6,206.3C63.4,202.3 64.5,198.3 65.7,194.4C67.0,190.4 68.5,186.6 70.2,182.8C71.8,179.0 73.6,175.3 75.5,171.7C77.5,168.0 79.5,164.5 81.8,161.0C84.0,157.5 86.3,154.2 88.8,150.9C91.2,147.6 93.8,144.5 96.5,141.4C99.2,138.4 102.0,135.4 104.9,132.6C107.9,129.8 110.9,127.1 114.0,124.5C117.1,121.9 120.3,119.4 123.5,117.1C126.8,114.8 130.1,112.6 133.5,110.5C136.9,108.5 140.4,106.6 143.9,104.8C147.4,103.0 151.0,101.3 154.6,99.8C158.1,98.3 161.8,96.9 165.4,95.6C169.1,94.3 172.8,93.2 176.5,92.2C180.2,91.2 183.9,90.4 187.6,89.6C191.3,88.9 195.0,88.2 198.7,87.7C202.4,87.2 206.1,86.9 209.8,86.6C213.5,86.3 217.2,86.2 220.8,86.1C224.5,86.1 228.1,86.1 231.7,86.3C235.3,86.5 238.9,86.7 242.4,87.1C245.9,87.4 249.5,87.9 252.9,88.4C256.4,88.9 259.8,89.6 263.2,90.3C266.6,91.0 270.0,91.7 273.3,92.6C276.6,93.5 279.9,94.4 283.2,95.4C286.4,96.4 289.6,97.4 292.8,98.6C295.9,99.7 299.1,100.9 302.2,102.1C305.3,103.4 308.3,104.7 311.3,106.1C314.3,107.4 317.3,108.8 320.3,110.3C323.2,111.8 326.1,113.3 329.0,114.9C331.9,116.5 334.7,118.1 337.5,119.8C340.3,121.5 343.1,123.2 345.9,125.0C348.6,126.8 355.0,126.7 354.0,130.5C353.1,134.4 343.7,146.0 340.2,148.2C336.7,150.4 335.5,145.1 333.1,143.7C330.6,142.3 328.1,141.0 325.5,139.8C323.0,138.7 320.4,137.6 317.7,136.7C315.1,135.8 312.4,134.9 309.7,134.3C307.0,133.6 304.3,133.0 301.5,132.6C298.8,132.1 296.1,131.8 293.3,131.6C290.6,131.4 287.9,131.3 285.1,131.3C282.4,131.3 279.7,131.5 277.0,131.7C274.3,132.0 271.7,132.3 269.1,132.8C266.4,133.3 263.8,133.8 261.3,134.5C258.8,135.2 256.3,135.9 253.8,136.8C251.4,137.6 249.0,138.5 246.6,139.6C244.3,140.6 242.0,141.7 239.8,142.8C237.6,144.0 235.4,145.2 233.3,146.5C231.2,147.8 229.2,149.1 227.2,150.5C225.3,151.9 223.4,153.4 221.6,154.9C219.7,156.3 218.0,157.9 216.3,159.4C214.6,161.0 213.0,162.6 211.4,164.2C209.8,165.8 208.3,167.4 206.9,169.1C205.5,170.7 204.1,172.4 202.8,174.0C201.4,175.7 200.2,177.4 199.0,179.1C197.7,180.7 196.6,182.4 195.5,184.1C194.3,185.8 193.3,187.5 192.2,189.1C191.2,190.8 190.2,192.5 189.2,194.2C188.3,195.8 187.3,197.5 186.4,199.1C185.5,200.8 184.6,202.5 183.8,204.1C182.9,205.8 182.1,207.4 181.3,209.0C180.5,210.7 179.7,212.3 178.9,214.0C178.1,215.6 177.3,217.2 176.6,218.9C175.8,220.5 175.1,222.2 174.3,223.8C173.6,225.5 172.9,227.2 172.1,228.8C171.3,230.5 170.4,232.1 169.5,233.8C168.6,235.5 167.7,237.2 166.7,238.9C165.6,240.6 164.6,242.3 163.4,244.1C162.2,245.9 161.0,247.8 159.7,249.7C158.3,251.6 156.9,253.6 155.3,255.6C153.8,257.7 152.1,259.9 150.2,262.2C148.4,264.5 146.4,266.9 144.0,269.6C141.5,272.2 140.7,274.5 135.4,278.2C130.1,282.0 120.6,290.3 112.4,291.8Z"/><g stroke="none" clip-path="url(#a)"><ellipse fill="#FFF6EC" cx="154.2" cy="135.1" rx="36" ry="24" transform="rotate(335 154.2 135.1)"/><ellipse fill="#FFF6EC" cx="258.5" cy="124.4" rx="26" ry="17" transform="rotate(351 258.5 124.4)"/></g><path fill="none" d="M112.4,291.8C104.2,293.3 92.5,289.6 86.4,287.3C80.4,284.9 78.9,281.2 76.0,277.8C73.1,274.4 71.0,270.7 69.1,266.9C67.1,263.2 65.6,259.3 64.4,255.3C63.1,251.4 62.2,247.3 61.6,243.3C60.9,239.2 60.5,235.1 60.4,230.9C60.3,226.8 60.4,222.7 60.8,218.6C61.1,214.5 61.8,210.4 62.6,206.3C63.4,202.3 64.5,198.3 65.7,194.4C67.0,190.4 68.5,186.6 70.2,182.8C71.8,179.0 73.6,175.3 75.5,171.7C77.5,168.0 79.5,164.5 81.8,161.0C84.0,157.5 86.3,154.2 88.8,150.9C91.2,147.6 93.8,144.5 96.5,141.4C99.2,138.4 102.0,135.4 104.9,132.6C107.9,129.8 110.9,127.1 114.0,124.5C117.1,121.9 120.3,119.4 123.5,117.1C126.8,114.8 130.1,112.6 133.5,110.5C136.9,108.5 140.4,106.6 143.9,104.8C147.4,103.0 151.0,101.3 154.6,99.8C158.1,98.3 161.8,96.9 165.4,95.6C169.1,94.3 172.8,93.2 176.5,92.2C180.2,91.2 183.9,90.4 187.6,89.6C191.3,88.9 195.0,88.2 198.7,87.7C202.4,87.2 206.1,86.9 209.8,86.6C213.5,86.3 217.2,86.2 220.8,86.1C224.5,86.1 228.1,86.1 231.7,86.3C235.3,86.5 238.9,86.7 242.4,87.1C245.9,87.4 249.5,87.9 252.9,88.4C256.4,88.9 259.8,89.6 263.2,90.3C266.6,91.0 270.0,91.7 273.3,92.6C276.6,93.5 279.9,94.4 283.2,95.4C286.4,96.4 289.6,97.4 292.8,98.6C295.9,99.7 299.1,100.9 302.2,102.1C305.3,103.4 308.3,104.7 311.3,106.1C314.3,107.4 317.3,108.8 320.3,110.3C323.2,111.8 326.1,113.3 329.0,114.9C331.9,116.5 334.7,118.1 337.5,119.8C340.3,121.5 343.1,123.2 345.9,125.0C348.6,126.8 355.0,126.7 354.0,130.5C353.1,134.4 343.7,146.0 340.2,148.2C336.7,150.4 335.5,145.1 333.1,143.7C330.6,142.3 328.1,141.0 325.5,139.8C323.0,138.7 320.4,137.6 317.7,136.7C315.1,135.8 312.4,134.9 309.7,134.3C307.0,133.6 304.3,133.0 301.5,132.6C298.8,132.1 296.1,131.8 293.3,131.6C290.6,131.4 287.9,131.3 285.1,131.3C282.4,131.3 279.7,131.5 277.0,131.7C274.3,132.0 271.7,132.3 269.1,132.8C266.4,133.3 263.8,133.8 261.3,134.5C258.8,135.2 256.3,135.9 253.8,136.8C251.4,137.6 249.0,138.5 246.6,139.6C244.3,140.6 242.0,141.7 239.8,142.8C237.6,144.0 235.4,145.2 233.3,146.5C231.2,147.8 229.2,149.1 227.2,150.5C225.3,151.9 223.4,153.4 221.6,154.9C219.7,156.3 218.0,157.9 216.3,159.4C214.6,161.0 213.0,162.6 211.4,164.2C209.8,165.8 208.3,167.4 206.9,169.1C205.5,170.7 204.1,172.4 202.8,174.0C201.4,175.7 200.2,177.4 199.0,179.1C197.7,180.7 196.6,182.4 195.5,184.1C194.3,185.8 193.3,187.5 192.2,189.1C191.2,190.8 190.2,192.5 189.2,194.2C188.3,195.8 187.3,197.5 186.4,199.1C185.5,200.8 184.6,202.5 183.8,204.1C182.9,205.8 182.1,207.4 181.3,209.0C180.5,210.7 179.7,212.3 178.9,214.0C178.1,215.6 177.3,217.2 176.6,218.9C175.8,220.5 175.1,222.2 174.3,223.8C173.6,225.5 172.9,227.2 172.1,228.8C171.3,230.5 170.4,232.1 169.5,233.8C168.6,235.5 167.7,237.2 166.7,238.9C165.6,240.6 164.6,242.3 163.4,244.1C162.2,245.9 161.0,247.8 159.7,249.7C158.3,251.6 156.9,253.6 155.3,255.6C153.8,257.7 152.1,259.9 150.2,262.2C148.4,264.5 146.4,266.9 144.0,269.6C141.5,272.2 140.7,274.5 135.4,278.2C130.1,282.0 120.6,290.3 112.4,291.8Z"/><circle fill="#2b1608" stroke="none" cx="84.5" cy="266.0" r="8.5"/><circle fill="#2b1608" stroke="none" cx="134.8" cy="263.1" r="8.5"/></g><g transform="rotate(180 256 256)"><path fill="#F8C9A8" d="M349.2,127.0C357.2,125.4 370.0,132.9 383.6,134.9C397.3,136.9 424.0,135.2 431.1,139.0C438.3,142.9 433.8,153.0 426.4,158.1C418.9,163.3 393.5,161.2 386.5,170.2C379.5,179.1 387.7,203.3 384.5,211.7C381.3,220.2 372.6,227.0 367.1,221.0C361.6,215.0 356.8,188.6 351.6,175.9C346.3,163.1 336.0,152.5 335.6,144.3C335.2,136.2 341.2,128.6 349.2,127.0Z"/><path fill="#F8C9A8" d="M74.0,217.5C67.7,218.0 47.9,204.3 42.3,197.0C36.6,189.7 37.6,177.6 40.0,173.7C42.4,169.8 49.8,170.4 56.5,173.8C63.1,177.2 77.0,187.0 79.9,194.3C82.8,201.6 80.2,217.1 74.0,217.5Z"/><path fill="#F8C9A8" d="M154.2,238.1C159.5,241.5 183.4,239.1 191.9,235.4C200.3,231.7 205.3,220.6 205.1,216.1C204.9,211.6 198.1,208.4 190.6,208.2C183.1,208.0 166.2,209.9 160.2,214.9C154.1,219.9 148.9,234.7 154.2,238.1Z"/><path fill="#FFF6EC" d="M112.4,291.8C104.2,293.3 92.5,289.6 86.4,287.3C80.4,284.9 78.9,281.2 76.0,277.8C73.1,274.4 71.0,270.7 69.1,266.9C67.1,263.2 65.6,259.3 64.4,255.3C63.1,251.4 62.2,247.3 61.6,243.3C60.9,239.2 60.5,235.1 60.4,230.9C60.3,226.8 60.4,222.7 60.8,218.6C61.1,214.5 61.8,210.4 62.6,206.3C63.4,202.3 64.5,198.3 65.7,194.4C67.0,190.4 68.5,186.6 70.2,182.8C71.8,179.0 73.6,175.3 75.5,171.7C77.5,168.0 79.5,164.5 81.8,161.0C84.0,157.5 86.3,154.2 88.8,150.9C91.2,147.6 93.8,144.5 96.5,141.4C99.2,138.4 102.0,135.4 104.9,132.6C107.9,129.8 110.9,127.1 114.0,124.5C117.1,121.9 120.3,119.4 123.5,117.1C126.8,114.8 130.1,112.6 133.5,110.5C136.9,108.5 140.4,106.6 143.9,104.8C147.4,103.0 151.0,101.3 154.6,99.8C158.1,98.3 161.8,96.9 165.4,95.6C169.1,94.3 172.8,93.2 176.5,92.2C180.2,91.2 183.9,90.4 187.6,89.6C191.3,88.9 195.0,88.2 198.7,87.7C202.4,87.2 206.1,86.9 209.8,86.6C213.5,86.3 217.2,86.2 220.8,86.1C224.5,86.1 228.1,86.1 231.7,86.3C235.3,86.5 238.9,86.7 242.4,87.1C245.9,87.4 249.5,87.9 252.9,88.4C256.4,88.9 259.8,89.6 263.2,90.3C266.6,91.0 270.0,91.7 273.3,92.6C276.6,93.5 279.9,94.4 283.2,95.4C286.4,96.4 289.6,97.4 292.8,98.6C295.9,99.7 299.1,100.9 302.2,102.1C305.3,103.4 308.3,104.7 311.3,106.1C314.3,107.4 317.3,108.8 320.3,110.3C323.2,111.8 326.1,113.3 329.0,114.9C331.9,116.5 334.7,118.1 337.5,119.8C340.3,121.5 343.1,123.2 345.9,125.0C348.6,126.8 355.0,126.7 354.0,130.5C353.1,134.4 343.7,146.0 340.2,148.2C336.7,150.4 335.5,145.1 333.1,143.7C330.6,142.3 328.1,141.0 325.5,139.8C323.0,138.7 320.4,137.6 317.7,136.7C315.1,135.8 312.4,134.9 309.7,134.3C307.0,133.6 304.3,133.0 301.5,132.6C298.8,132.1 296.1,131.8 293.3,131.6C290.6,131.4 287.9,131.3 285.1,131.3C282.4,131.3 279.7,131.5 277.0,131.7C274.3,132.0 271.7,132.3 269.1,132.8C266.4,133.3 263.8,133.8 261.3,134.5C258.8,135.2 256.3,135.9 253.8,136.8C251.4,137.6 249.0,138.5 246.6,139.6C244.3,140.6 242.0,141.7 239.8,142.8C237.6,144.0 235.4,145.2 233.3,146.5C231.2,147.8 229.2,149.1 227.2,150.5C225.3,151.9 223.4,153.4 221.6,154.9C219.7,156.3 218.0,157.9 216.3,159.4C214.6,161.0 213.0,162.6 211.4,164.2C209.8,165.8 208.3,167.4 206.9,169.1C205.5,170.7 204.1,172.4 202.8,174.0C201.4,175.7 200.2,177.4 199.0,179.1C197.7,180.7 196.6,182.4 195.5,184.1C194.3,185.8 193.3,187.5 192.2,189.1C191.2,190.8 190.2,192.5 189.2,194.2C188.3,195.8 187.3,197.5 186.4,199.1C185.5,200.8 184.6,202.5 183.8,204.1C182.9,205.8 182.1,207.4 181.3,209.0C180.5,210.7 179.7,212.3 178.9,214.0C178.1,215.6 177.3,217.2 176.6,218.9C175.8,220.5 175.1,222.2 174.3,223.8C173.6,225.5 172.9,227.2 172.1,228.8C171.3,230.5 170.4,232.1 169.5,233.8C168.6,235.5 167.7,237.2 166.7,238.9C165.6,240.6 164.6,242.3 163.4,244.1C162.2,245.9 161.0,247.8 159.7,249.7C158.3,251.6 156.9,253.6 155.3,255.6C153.8,257.7 152.1,259.9 150.2,262.2C148.4,264.5 146.4,266.9 144.0,269.6C141.5,272.2 140.7,274.5 135.4,278.2C130.1,282.0 120.6,290.3 112.4,291.8Z"/><g stroke="none" clip-path="url(#b)"><ellipse fill="#E8452C" cx="110.8" cy="244.7" rx="24" ry="20" transform="rotate(274 110.8 244.7)"/><ellipse fill="#E8452C" cx="188.7" cy="117.4" rx="32" ry="20" transform="rotate(354 188.7 117.4)"/></g><path fill="none" d="M112.4,291.8C104.2,293.3 92.5,289.6 86.4,287.3C80.4,284.9 78.9,281.2 76.0,277.8C73.1,274.4 71.0,270.7 69.1,266.9C67.1,263.2 65.6,259.3 64.4,255.3C63.1,251.4 62.2,247.3 61.6,243.3C60.9,239.2 60.5,235.1 60.4,230.9C60.3,226.8 60.4,222.7 60.8,218.6C61.1,214.5 61.8,210.4 62.6,206.3C63.4,202.3 64.5,198.3 65.7,194.4C67.0,190.4 68.5,186.6 70.2,182.8C71.8,179.0 73.6,175.3 75.5,171.7C77.5,168.0 79.5,164.5 81.8,161.0C84.0,157.5 86.3,154.2 88.8,150.9C91.2,147.6 93.8,144.5 96.5,141.4C99.2,138.4 102.0,135.4 104.9,132.6C107.9,129.8 110.9,127.1 114.0,124.5C117.1,121.9 120.3,119.4 123.5,117.1C126.8,114.8 130.1,112.6 133.5,110.5C136.9,108.5 140.4,106.6 143.9,104.8C147.4,103.0 151.0,101.3 154.6,99.8C158.1,98.3 161.8,96.9 165.4,95.6C169.1,94.3 172.8,93.2 176.5,92.2C180.2,91.2 183.9,90.4 187.6,89.6C191.3,88.9 195.0,88.2 198.7,87.7C202.4,87.2 206.1,86.9 209.8,86.6C213.5,86.3 217.2,86.2 220.8,86.1C224.5,86.1 228.1,86.1 231.7,86.3C235.3,86.5 238.9,86.7 242.4,87.1C245.9,87.4 249.5,87.9 252.9,88.4C256.4,88.9 259.8,89.6 263.2,90.3C266.6,91.0 270.0,91.7 273.3,92.6C276.6,93.5 279.9,94.4 283.2,95.4C286.4,96.4 289.6,97.4 292.8,98.6C295.9,99.7 299.1,100.9 302.2,102.1C305.3,103.4 308.3,104.7 311.3,106.1C314.3,107.4 317.3,108.8 320.3,110.3C323.2,111.8 326.1,113.3 329.0,114.9C331.9,116.5 334.7,118.1 337.5,119.8C340.3,121.5 343.1,123.2 345.9,125.0C348.6,126.8 355.0,126.7 354.0,130.5C353.1,134.4 343.7,146.0 340.2,148.2C336.7,150.4 335.5,145.1 333.1,143.7C330.6,142.3 328.1,141.0 325.5,139.8C323.0,138.7 320.4,137.6 317.7,136.7C315.1,135.8 312.4,134.9 309.7,134.3C307.0,133.6 304.3,133.0 301.5,132.6C298.8,132.1 296.1,131.8 293.3,131.6C290.6,131.4 287.9,131.3 285.1,131.3C282.4,131.3 279.7,131.5 277.0,131.7C274.3,132.0 271.7,132.3 269.1,132.8C266.4,133.3 263.8,133.8 261.3,134.5C258.8,135.2 256.3,135.9 253.8,136.8C251.4,137.6 249.0,138.5 246.6,139.6C244.3,140.6 242.0,141.7 239.8,142.8C237.6,144.0 235.4,145.2 233.3,146.5C231.2,147.8 229.2,149.1 227.2,150.5C225.3,151.9 223.4,153.4 221.6,154.9C219.7,156.3 218.0,157.9 216.3,159.4C214.6,161.0 213.0,162.6 211.4,164.2C209.8,165.8 208.3,167.4 206.9,169.1C205.5,170.7 204.1,172.4 202.8,174.0C201.4,175.7 200.2,177.4 199.0,179.1C197.7,180.7 196.6,182.4 195.5,184.1C194.3,185.8 193.3,187.5 192.2,189.1C191.2,190.8 190.2,192.5 189.2,194.2C188.3,195.8 187.3,197.5 186.4,199.1C185.5,200.8 184.6,202.5 183.8,204.1C182.9,205.8 182.1,207.4 181.3,209.0C180.5,210.7 179.7,212.3 178.9,214.0C178.1,215.6 177.3,217.2 176.6,218.9C175.8,220.5 175.1,222.2 174.3,223.8C173.6,225.5 172.9,227.2 172.1,228.8C171.3,230.5 170.4,232.1 169.5,233.8C168.6,235.5 167.7,237.2 166.7,238.9C165.6,240.6 164.6,242.3 163.4,244.1C162.2,245.9 161.0,247.8 159.7,249.7C158.3,251.6 156.9,253.6 155.3,255.6C153.8,257.7 152.1,259.9 150.2,262.2C148.4,264.5 146.4,266.9 144.0,269.6C141.5,272.2 140.7,274.5 135.4,278.2C130.1,282.0 120.6,290.3 112.4,291.8Z"/><circle fill="#2b1608" stroke="none" cx="84.5" cy="266.0" r="8.5"/><circle fill="#2b1608" stroke="none" cx="134.8" cy="263.1" r="8.5"/></g></g></svg>')}`;

    let updateButton = null;
    // "Scripts" tab: version status line and update button (set by registerScriptTab, filled by showVersionState).
    let tabVersionText = null;
    let tabUpdateButton = null;
    /** Rollback button: undoes every unsaved change (WME undo manager). */
    let rollbackButton = null;
    let reloadButton = null;
    /** Install URL of the published version (the manager offers the update when it is opened). */
    let updateUrl = GREASYFORK_PAGE_URL;

    /** Compares two dotted versions numerically: < 0 when a is older than b. */
    function compareVersions(a, b) {
        const pa = String(a).split('.').map((x) => parseInt(x, 10) || 0);
        const pb = String(b).split('.').map((x) => parseInt(x, 10) || 0);
        for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
            const d = (pa[i] ?? 0) - (pb[i] ?? 0);
            if (d) return d;
        }
        return 0;
    }

    /** GET of a JSON document through the userscript manager (not subject to WME's CSP). */
    function fetchJson(url) {
        return new Promise((resolve, reject) => {
            const request = typeof GM_xmlhttpRequest === 'function' ? GM_xmlhttpRequest
                : (typeof GM !== 'undefined' && typeof GM.xmlHttpRequest === 'function' ? GM.xmlHttpRequest : null);
            if (!request) {
                reject(new Error('no GM_xmlhttpRequest'));
                return;
            }
            request({
                method: 'GET',
                url,
                headers: { Accept: 'application/json' },
                timeout: 15000,
                onload: (r) => {
                    try {
                        if (r.status !== 200) throw new Error(`HTTP ${r.status}`);
                        resolve(JSON.parse(r.responseText));
                    } catch (e) {
                        reject(e);
                    }
                },
                onerror: () => reject(new Error('network error')),
                ontimeout: () => reject(new Error('timeout')),
            });
        });
    }

    /** Reads the version published on Greasy Fork: { version, code_url }, or null on failure (never rejects). */
    async function fetchPublishedVersion() {
        if (SCRIPT_VERSION === '?') return null;
        try {
            return await fetchJson(GREASYFORK_API_URL);
        } catch (e) {
            console.warn('[goldfish] version check failed', e);
            return null;
        }
    }

    /** Sets the toolbar halo from the published version: green = up to date, red = older (update button), orange = newer. */
    function showVersionState(info) {
        const latest = info?.version;
        console.info(`[goldfish] version: installed ${SCRIPT_VERSION}, published ${latest ?? '?'}`);
        if (!latest) return;
        if (info.code_url) updateUrl = info.code_url;
        const cmp = compareVersions(SCRIPT_VERSION, latest);
        const state = cmp < 0 ? 'outdated' : cmp > 0 ? 'ahead' : 'current';
        const message = t(`version${state[0].toUpperCase()}${state.slice(1)}`, latest);
        if (tabVersionText) tabVersionText.textContent = message;
        if (tabUpdateButton) {
            tabUpdateButton.textContent = t('updateButton', latest);
            tabUpdateButton.style.display = state === 'outdated' ? 'inline-block' : 'none';
        }
        if (!toolbar) return;
        toolbar.classList.remove('gf-version-current', 'gf-version-outdated', 'gf-version-ahead');
        toolbar.classList.add(`gf-version-${state}`);
        toolbar.title = message;
        updateButton.title = t('updateButton', latest);
    }

    /** Split button in the WME toolbar: fish (runs Clean), one button per action, options, collapse. */
    function createToolbar() {
        injectStyles();
        watchTheme();
        toolbar = document.createElement('div');
        toolbar.id = `${SCRIPT_ID}-toolbar`;

        cleanButton = toolbarButton(null, 'gf-clean');
        cleanButton.addEventListener('click', () => runFish());

        fishIcon = document.createElement('img');
        fishIcon.src = FISH_ICON_URL;
        fishIcon.alt = 'Goldfish';
        countLabel = document.createElement('span');
        countLabel.className = 'gf-count';
        quotaLabel = document.createElement('span');
        quotaLabel.className = 'gf-quota';
        cleanButton.append(fishIcon, countLabel, quotaLabel);

        // Shown only when Greasy Fork has a newer version (class gf-version-outdated).
        updateButton = toolbarButton('update', 'gf-update');
        updateButton.addEventListener('click', (e) => {
            e.stopPropagation();
            window.open(updateUrl, '_blank', 'noopener');
        });

        // One button per action: summary of that action alone, then apply.
        for (const key of [...ACTIONS, ...STANDALONE_ACTIONS]) {
            const button = toolbarButton(key);
            button.title = actionTooltip(key);
            button.addEventListener('click', () => (STANDALONE_ACTIONS.includes(key) ? runDirect(key) : runClean(new Set([key]))));
            actionButtons[key] = button;
        }
        // Direction analysis (read-only): lists the segments whose direction does not match the GPS traces.
        const analyzeButton = toolbarButton('analyze');
        analyzeButton.title = actionTooltip('analyze');
        analyzeButton.addEventListener('click', () => runAnalyze());
        actionButtons.analyze = analyzeButton;
        // Selects the open suggestions connected to the selected ones (enabled while suggestions are selected).
        const connectedButton = toolbarButton('connectedSuggestions');
        connectedButton.title = actionTooltip('connectedSuggestions');
        connectedButton.disabled = true;
        connectedButton.addEventListener('click', () => selectConnectedSuggestions());
        connectedButton.classList.add('gf-hidden');
        actionButtons.connectedSuggestions = connectedButton;
        // Rejects the selected open suggestions (shown while suggestions are selected).
        const rejectButton = toolbarButton('rejectSuggestions');
        rejectButton.title = actionTooltip('rejectSuggestions');
        rejectButton.classList.add('gf-hidden');
        rejectButton.addEventListener('click', () => rejectSelectedSuggestions());
        actionButtons.rejectSuggestions = rejectButton;

        rollbackButton = toolbarButton('rollback');
        rollbackButton.title = t('rollbackTitle');
        rollbackButton.addEventListener('click', (e) => {
            e.stopPropagation();
            runRollback();
        });

        // Frees the data loaded by WME and reloads the visible area (when WME gets slow).
        reloadButton = toolbarButton('reloadData');
        reloadButton.title = t('reloadDataTitle');
        reloadButton.addEventListener('click', (e) => {
            e.stopPropagation();
            runReloadData();
        });

        // Collapse: only the fish and the counters stay visible.
        collapseButton = toolbarButton(null);
        collapseButton.addEventListener('click', (e) => {
            e.stopPropagation();
            setCollapsed(!collapsed);
        });

        // Drag handle (double-click: puts the bar back in the WME toolbar).
        grip = document.createElement('span');
        grip.className = 'gf-grip';
        grip.title = t('grip');
        grip.appendChild(svgIcon('grip', 16));
        enableDrag(grip);
        grip.addEventListener('dblclick', dock);

        const actionsGroup = document.createElement('span');
        actionsGroup.className = 'gf-actions';
        // The standalone actions come right after the fish, then the fish's own actions. Each group
        // (with its separator) disappears when all its buttons are disabled in the settings.
        const group = (...children) => {
            const span = document.createElement('span');
            span.className = 'gf-group';
            span.append(separator(), ...children);
            return span;
        };
        actionsGroup.append(group(...SUGGESTION_BUTTONS.map((key) => actionButtons[key])),
            group(...[...STANDALONE_ACTIONS, 'analyze'].map((key) => actionButtons[key])),
            group(...ACTIONS.map((key) => actionButtons[key])), group(rollbackButton, reloadButton));

        toolbar.append(grip, cleanButton, updateButton, actionsGroup, collapseButton);

        // Shift panel: opened when the mouse is over the fish and segments are selected.
        createShiftPanel();
        cleanButton.addEventListener('mouseenter', openShiftPanel);
        cleanButton.addEventListener('mouseenter', () => {
            for (const companion of COMPANIONS) {
                companion.revealed = true;
                clearTimeout(companion.hideTimer);
            }
        });
        cleanButton.addEventListener('mouseleave', () => COMPANIONS.forEach(scheduleHideCompanion));
        cleanButton.addEventListener('mouseleave', scheduleHideShift);

        window.addEventListener('resize', positionOptions);

        // Modal backdrop below the panel: blocks clicks on the map, the toolbar and WME's Save button.
        reportBackdrop = document.createElement('div');
        reportBackdrop.id = `${SCRIPT_ID}-backdrop`;
        Object.assign(reportBackdrop.style, {
            display: 'none',
            position: 'fixed',
            inset: '0',
            zIndex: 10001,
            background: 'var(--gf-backdrop)',
        });
        for (const type of ['mouseup', 'click', 'dblclick', 'contextmenu']) {
            reportBackdrop.addEventListener(type, (e) => { e.preventDefault(); e.stopPropagation(); }, { passive: false });
        }
        // The map stays navigable (drag to pan, wheel to zoom) without letting clicks edit anything.
        reportBackdrop.addEventListener('mousedown', startBackdropPan, { passive: false });
        reportBackdrop.addEventListener('wheel', zoomFromBackdrop, { passive: false });
        // A click outside the summary closes it and cancels everything (same as Escape; not during a run).
        reportBackdrop.addEventListener('click', () => {
            if (!busyNow && !backdropDragged && reportPanel?.style.display === 'block') hideReport();
        });
        document.body.appendChild(reportBackdrop);

        // Summary panel (planned changes, Apply).
        reportPanel = document.createElement('div');
        reportPanel.id = `${SCRIPT_ID}-report`;
        Object.assign(reportPanel.style, {
            display: 'none',
            position: 'fixed',
            zIndex: 10002,
            minWidth: '220px',
            maxWidth: '420px',
            padding: '6px 10px',
            background: 'var(--gf-bg)',
            border: '1px solid var(--gf-border-strong)',
            borderRadius: '6px',
            boxShadow: '0 2px 8px var(--gf-shadow)',
            font: '13px sans-serif',
            color: 'var(--gf-fg)',
        });
        reportPanel.addEventListener('click', (e) => e.stopPropagation());
        // Keys allowed inside the panel (button activation) must not reach WME's shortcuts.
        for (const type of ['keydown', 'keypress', 'keyup']) {
            reportPanel.addEventListener(type, (e) => e.stopPropagation());
        }
        document.body.appendChild(reportPanel);
        // Modal: every keyboard shortcut (Save included, Ctrl/Cmd+S) is blocked while the panel is open.
        for (const type of ['keydown', 'keypress', 'keyup']) {
            window.addEventListener(type, blockKeysWhileModal, true);
        }

        // Gives focus back to the map after a click: a button or checkbox that keeps focus blocks WME shortcuts.
        const releaseFocus = () => {
            const active = document.activeElement;
            if (active && active !== document.body && toolbar.contains(active)) active.blur();
        };
        toolbar.addEventListener('click', () => setTimeout(releaseFocus, 0));
        toolbar.addEventListener('change', releaseFocus);

        const { left, top } = loadPrefs();
        if (left != null && top != null) {
            floatAt(left, top, false);
        } else {
            mountToolbar();
        }
        toolbar.classList.toggle('gf-vertical', isVertical());
        applyButtonVisibility();
        setCollapsed(!!loadPrefs().collapsed, false);
        window.addEventListener('resize', () => floating && floatAt(toolbar.offsetLeft, toolbar.offsetTop, false));
    }

    /** Number from the prefs, `def` if unset or outside ]0, max]. */
    function numberPref(key, def, max) {
        const v = Number(loadPrefs()[key]);
        return v > 0 && v <= max ? v : def;
    }

    /** Shift distance from the prefs (meters), SHIFT_DEFAULT_M if unset or invalid. */
    function shiftDistance() {
        return numberPref('shiftDistance', SHIFT_DEFAULT_M, SHIFT_MAX_M);
    }

    /** Roundabout rotation angle from the prefs (degrees), ROTATE_DEFAULT_DEG if unset or invalid. */
    function rotateDegrees() {
        return numberPref('rotateDegrees', ROTATE_DEFAULT_DEG, ROTATE_MAX_DEG);
    }

    /** Value typed in a panel field if valid (then remembered under `key`), otherwise the saved one (field reset). */
    function readNumberInput(input, key, def, max) {
        const v = Number(input.value);
        if (v > 0 && v <= max) {
            if (v !== numberPref(key, def, max)) savePrefs({ ...loadPrefs(), [key]: v });
        } else {
            input.value = String(numberPref(key, def, max));
        }
        updateShiftTitles();
        return numberPref(key, def, max);
    }

    function readShiftInput() {
        return readNumberInput(shiftInput, 'shiftDistance', SHIFT_DEFAULT_M, SHIFT_MAX_M);
    }

    function readRotateInput() {
        return readNumberInput(rotateInput, 'rotateDegrees', ROTATE_DEFAULT_DEG, ROTATE_MAX_DEG);
    }

    function updateShiftTitles() {
        const m = shiftDistance();
        const deg = rotateDegrees();
        for (const [dir, button] of Object.entries(shiftButtons)) button.title = t('shiftButton', m, t('shiftArrow')[dir]);
        if (!roundaboutButtons.grow) return;
        roundaboutButtons.rotateLeft.title = t('rotateButton', deg, t('rotateDir').left);
        roundaboutButtons.rotateRight.title = t('rotateButton', deg, t('rotateDir').right);
        roundaboutButtons.shrink.title = t('resizeButton', false, m);
        roundaboutButtons.grow.title = t('resizeButton', true, m);
        for (const node of ['A', 'B']) {
            for (const dir of ['in', 'out']) roundaboutButtons[`node${node}${dir}`].title = t('nodeMoveButton', node, dir === 'out');
        }
    }

    /** Number field of the panel (Enter or Escape gives the focus back, the value is read on change). */
    function panelNumberInput(value, min, max, step, onChange) {
        const input = document.createElement('input');
        input.type = 'number';
        input.min = String(min);
        input.max = String(max);
        input.step = String(step);
        input.value = String(value);
        input.addEventListener('change', onChange);
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === 'Escape') input.blur();
        });
        return input;
    }

    /**
     * Panel below the fish: 4 arrows in a cross around the distance field, then, when the selection belongs to a
     * single roundabout (class gf-roundabout), its rotation (angle field, 2 buttons) and diameter (2 buttons)
     * sections. Looks in TOOLBAR_CSS.
     */
    function createShiftPanel() {
        shiftPanel = document.createElement('div');
        shiftPanel.id = `${SCRIPT_ID}-shift`;
        shiftPanel.setAttribute('aria-label', t('shiftTitle'));

        const cross = document.createElement('div');
        cross.className = 'gf-shift-cross';
        for (const dir of Object.keys(SHIFT_DIRECTIONS)) {
            const button = toolbarButton(dir);
            button.dataset.dir = dir;
            button.addEventListener('click', () => runShift(dir));
            shiftButtons[dir] = button;
            cross.appendChild(button);
        }
        const field = document.createElement('label');
        field.className = 'gf-shift-distance';
        field.title = t('shiftDistance');
        shiftInput = panelNumberInput(shiftDistance(), 0.1, SHIFT_MAX_M, 0.1, readShiftInput);
        field.append(shiftInput, document.createTextNode('m'));
        cross.appendChild(field);

        const section = (titleKey, ...content) => {
            const div = document.createElement('div');
            div.className = titleKey === 'nodeMoveTitle' ? 'gf-ra-node' : 'gf-ra';
            const title = document.createElement('span');
            title.className = 'gf-ra-title';
            title.textContent = t(titleKey);
            div.append(title, ...content);
            return div;
        };
        const row = (...keys) => {
            const div = document.createElement('div');
            div.className = 'gf-ra-row';
            for (const [icon, run, name = icon] of keys) {
                const button = toolbarButton(icon);
                button.addEventListener('click', run);
                roundaboutButtons[name] = button;
                div.appendChild(button);
            }
            return div;
        };
        const nodeRow = (node) => {
            const div = row(['nodeIn', () => runNodeMove(node, 'in'), `node${node}in`],
                ['nodeOut', () => runNodeMove(node, 'out'), `node${node}out`]);
            const label = document.createElement('span');
            label.className = 'gf-ra-label';
            label.textContent = node;
            div.prepend(label);
            return div;
        };
        const degrees = document.createElement('label');
        degrees.className = 'gf-rotate-degrees';
        degrees.title = t('rotateDegrees');
        rotateInput = panelNumberInput(rotateDegrees(), 0.1, ROTATE_MAX_DEG, 1, readRotateInput);
        degrees.append(rotateInput, document.createTextNode('°'));
        const rotation = section('rotateTitle', degrees,
            row(['rotateLeft', () => runRoundabout('rotate', 'left')], ['rotateRight', () => runRoundabout('rotate', 'right')]));
        const diameter = section('resizeTitle',
            row(['shrink', () => runRoundabout('resize', 'shrink')], ['grow', () => runRoundabout('resize', 'grow')]));

        const nodeMoves = section('nodeMoveTitle', nodeRow('A'), nodeRow('B'));

        shiftPanel.append(cross, rotation, diameter, nodeMoves);
        // Typing a value must not trigger WME shortcuts; clicks must not close the options or reach the map.
        for (const type of ['keydown', 'keypress', 'keyup', 'click']) {
            shiftPanel.addEventListener(type, (e) => e.stopPropagation());
        }
        shiftPanel.addEventListener('mouseenter', () => clearTimeout(shiftHideTimer));
        shiftPanel.addEventListener('mouseleave', scheduleHideShift);
        shiftPanel.addEventListener('focusout', scheduleHideShift);
        document.body.appendChild(shiftPanel);
        updateShiftTitles();
    }

    /** Junction id of the roundabout every selected segment belongs to, or null (none, several, or not only roundabout segments). */
    async function selectedRoundabout(ids) {
        const junctions = new Set();
        for (const id of ids) junctions.add((await segmentById(id))?.junctionId ?? null);
        const [junctionId] = junctions;
        return junctions.size === 1 && junctionId != null ? junctionId : null;
    }

    /** Hover mode: hides the companion window again `COMPANION_HIDE_DELAY_MS` after the mouse left both the fish and the window. */
    function scheduleHideCompanion(companion) {
        clearTimeout(companion.hideTimer);
        if (!companionOnHover(companion)) return;
        companion.hideTimer = setTimeout(() => {
            const win = document.getElementById(companion.windowId);
            if (cleanButton.matches(':hover') || win?.matches(':hover') || win?.contains(document.activeElement)) return;
            companion.revealed = false;
        }, COMPANION_HIDE_DELAY_MS);
    }

    /**
     * Keeps a companion window expanded while integrated: its body is forced open (`!important` beats the slide
     * animation of its own toggle), the caret shows the open state (it is what the script saves) and the toggle link
     * is hidden. `on` false gives the script its own behavior back.
     */
    function forceCompanionExpanded(companion, win, on) {
        const [bodyId, caretId, linkId] = companion.collapse;
        const body = win.querySelector(`#${bodyId}`);
        const link = win.querySelector(`#${linkId}`);
        if (body) {
            if (on) {
                if (body.style.getPropertyValue('display') !== 'block' || body.style.getPropertyPriority('display') !== 'important') {
                    body.style.setProperty('display', 'block', 'important');
                }
            } else if (body.style.getPropertyPriority('display') === 'important') {
                body.style.removeProperty('display');
            }
        }
        if (link) link.style.display = on ? 'none' : '';
        const caret = win.querySelector(`#${caretId}`);
        if (on && caret?.classList.contains('fa-caret-square-o-down')) {
            caret.classList.remove('fa-caret-square-o-down');
            caret.classList.add('fa-caret-square-o-up');
        }
    }

    /** Keeps a companion script's window attached to the toolbar: below it (above or beside it like the shift panel), following its moves.
     * The position is forced with !important so that the window's own dragging cannot override it. */
    function placeCompanionWindow(companion) {
        const win = document.getElementById(companion.windowId);
        updateCompanionSettings(companion, !!win);
        if (!win || !toolbar) return;
        if (!companionIntegration(companion)) {
            if (win.dataset.gfHid) {
                win.style.removeProperty('visibility');
                delete win.dataset.gfHid;
            }
            forceCompanionExpanded(companion, win, false);
            return;
        }
        forceCompanionExpanded(companion, win, true);
        if (!win.dataset.gfFixed) {
            // Its own dragging (jQuery UI, bound on mousedown/touchstart) is cut off: the window only follows the toolbar.
            // Capture phase, default actions kept (fields still take the focus); its buttons only use click.
            win.dataset.gfFixed = '1';
            win.addEventListener('mouseenter', () => clearTimeout(companion.hideTimer));
            win.addEventListener('mouseleave', () => scheduleHideCompanion(companion));
            for (const type of ['mousedown', 'touchstart']) {
                win.addEventListener(type, (e) => companionIntegration(companion) && e.stopPropagation(), true);
            }
        }
        // The window the script wants visible stays hidden (forced) when the selection is not its kind (RA Util: roundabout,
        // Segment Shift Utility: other segments), and in hover mode until the fish is hovered.
        const wanted = win.style.visibility === 'visible' || !!win.dataset.gfHid && win.style.visibility === 'hidden'
            && win.style.getPropertyPriority('visibility') === 'important';
        if (!wanted) delete win.dataset.gfHid;
        if (wanted && (companionOnHover(companion) && !companion.revealed || selectionKind !== companion.shownFor)) {
            win.dataset.gfHid = '1';
            win.style.setProperty('visibility', 'hidden', 'important');
            return;
        }
        if (win.dataset.gfHid) {
            delete win.dataset.gfHid;
            win.style.setProperty('visibility', 'visible');
        }
        if (win.style.visibility !== 'visible') return;
        const bar = toolbar.getBoundingClientRect();
        const width = win.offsetWidth;
        const height = win.offsetHeight;
        let x;
        let y;
        if (isVertical()) {
            const leftSide = bar.left + bar.width / 2 > window.innerWidth / 2 && bar.left - width - 4 >= 0;
            x = leftSide ? bar.left - width - 4 : bar.right + 4;
            y = bar.top;
        } else {
            const above = bar.top + bar.height / 2 > window.innerHeight / 2 && bar.top - height - 4 >= 0;
            x = bar.left;
            y = above ? bar.top - height - 4 : bar.bottom + 4;
        }
        x = Math.round(Math.max(4, Math.min(x, window.innerWidth - width - 4)));
        y = Math.round(Math.max(4, Math.min(y, window.innerHeight - height - 4)));
        if (win.style.getPropertyValue('left') !== `${x}px` || win.style.getPropertyPriority('left') !== 'important') {
            win.style.setProperty('left', `${x}px`, 'important');
        }
        if (win.style.getPropertyValue('top') !== `${y}px` || win.style.getPropertyPriority('top') !== 'important') {
            win.style.setProperty('top', `${y}px`, 'important');
        }
    }

    /** Shows the roundabout sections when the selection is a single roundabout (the panel width changes: recentered).
     * With WME RA Util installed, that script's own widget replaces ours for a roundabout: the panel closes. */
    async function updateRoundaboutSections(ids) {
        let junctionId = null;
        try {
            junctionId = await selectedRoundabout(ids);
        } catch (e) { /* unreadable: no roundabout controls */ }
        // RA Util replaces the roundabout panel; Segment Shift Utility the plain shift one (it knows no roundabout section).
        if (junctionId != null ? companionActive(RA_UTIL) : companionActive(SS_UTIL)) {
            hideShiftPanel();
            return;
        }
        shiftPanel.classList.toggle('gf-roundabout', junctionId != null);
        shiftPanel.classList.toggle('gf-ra-single', ids.length === 1);
        positionShiftPanel();
    }

    function shiftPanelOpen() {
        return shiftPanel?.classList.contains('gf-open') ?? false;
    }

    /** Opens the shift panel below the fish, only when segments are selected and no summary or run is in progress. */
    async function openShiftPanel() {
        clearTimeout(shiftHideTimer);
        if (isModal()) return;
        const token = ++shiftOpenToken;
        let ids = [];
        try {
            ids = await selectedSegmentIds();
        } catch (e) { /* no selection readable: no panel */ }
        if (token !== shiftOpenToken || isModal()) return;
        if (!ids.length) {
            hideShiftPanel();
            return;
        }
        if (!cleanButton.matches(':hover') && !shiftPanel.matches(':hover')) return;
        shiftInput.value = String(shiftDistance());
        rotateInput.value = String(rotateDegrees());
        shiftPanel.classList.add('gf-open');
        await updateRoundaboutSections(ids);
    }

    /** Centers the shift panel below the fish, inside the window. */
    function positionShiftPanel() {
        if (!shiftPanelOpen()) return;
        const bar = toolbar.getBoundingClientRect();
        const fish = cleanButton.getBoundingClientRect();
        const height = shiftPanel.offsetHeight;
        if (isVertical()) {
            // Vertical bar: open the panel beside it (left of it when the bar is in the right half).
            const width = shiftPanel.offsetWidth;
            const leftSide = bar.left + bar.width / 2 > window.innerWidth / 2 && bar.left - width - 4 >= 0;
            const x = leftSide ? bar.left - width - 4 : bar.right + 4;
            const y = fish.top + fish.height / 2 - height / 2;
            shiftPanel.style.left = `${Math.round(Math.max(4, Math.min(x, window.innerWidth - width - 4)))}px`;
            shiftPanel.style.top = `${Math.round(Math.max(4, Math.min(y, window.innerHeight - height - 4)))}px`;
            return;
        }
        const left = fish.left + fish.width / 2 - shiftPanel.offsetWidth / 2;
        // Toolbar in the lower half of the window (or no room below): open the panel above it.
        const above = bar.top + bar.height / 2 > window.innerHeight / 2 && bar.top - height - 4 >= 0;
        const top = above ? bar.top - height - 4 : bar.bottom + 4;
        shiftPanel.style.top = `${Math.round(Math.max(4, top))}px`;
        shiftPanel.style.left = `${Math.round(Math.max(4, Math.min(left, window.innerWidth - shiftPanel.offsetWidth - 4)))}px`;
    }

    /** Hides the shift panel a little later, unless the mouse came back, the field has the focus or a shift runs. */
    function scheduleHideShift() {
        clearTimeout(shiftHideTimer);
        shiftHideTimer = setTimeout(() => {
            if (busyNow || cleanButton.matches(':hover') || shiftPanel.matches(':hover')) return;
            if (document.activeElement === shiftInput || document.activeElement === rotateInput) return;
            hideShiftPanel();
        }, SHIFT_HIDE_DELAY_MS);
    }

    function hideShiftPanel() {
        clearTimeout(shiftHideTimer);
        shiftOpenToken++;
        shiftPanel?.classList.remove('gf-open');
    }

    /** Selection changed: the panel only makes sense with selected segments; the roundabout sections follow it. */
    async function onSelectionChanged() {
        for (const companion of COMPANIONS) companion.revealed = false;
        updateSelectionButtons();
        updateFishIcon();
        if (!shiftPanelOpen() || busyNow) return;
        let ids = [];
        try {
            ids = await selectedSegmentIds();
        } catch (e) { /* unreadable selection: hide */ }
        if (ids.length) await updateRoundaboutSections(ids);
        else hideShiftPanel();
    }

    /** The fish button shows the koi while segment suggestions are selected, the fish otherwise. */
    async function updateFishIcon() {
        if (!fishIcon) return;
        let suggestions = false;
        try {
            const selection = await sdk.Editing.getSelection();
            suggestions = selection?.objectType === 'segmentSuggestion' && selection.ids?.length > 0;
        } catch (e) { /* unreadable selection: the fish */ }
        koiMode = suggestions;
        for (const key of SUGGESTION_BUTTONS) {
            const button = actionButtons[key];
            if (!button) continue;
            button.classList.toggle('gf-hidden', !suggestions);
            button.disabled = busyNow;
        }
        applyButtonVisibility();
        const src = suggestions ? KOI_ICON_URL : FISH_ICON_URL;
        if (fishIcon.src !== src) fishIcon.src = src;
        fishIcon.alt = suggestions ? 'Koifish' : 'Goldfish';
        updateFishTitle();
    }

    /** Tooltip of the fish button: the koi's action while suggestions are selected, the cleanup otherwise. */
    function updateFishTitle() {
        if (!cleanButton) return;
        const n = shortSegments.length;
        cleanButton.title = koiMode ? t('koiTitle') : n === 0 ? t('cleanTitle') : t('cleanTitleCount', n);
    }

    /** True while handleSelectedSuggestions is running. */
    let rejectingSuggestions = false;

    /** The fish (button or shortcut): handles the selected segment suggestions when there are some, else runClean. */
    async function runFish() {
        if (await handleSelectedSuggestions()) return;
        runClean();
    }

    /**
     * Selected segment suggestions still open: those of zero length are rejected ("Looks like a bug",
     * `rejectShortSuggestions`), the others are added to the map (`addSuggestionsToMap`, not a scripted edit).
     * Returns false when no segment suggestion is selected (the fish then runs its cleanup).
     */
    async function handleSelectedSuggestions() {
        let selection;
        try {
            selection = await sdk.Editing.getSelection();
        } catch (e) {
            return false;
        }
        if (selection?.objectType !== 'segmentSuggestion' || !selection.ids?.length) return false;
        if (rejectingSuggestions || busyNow || cleanRunning || isModal()) return true;
        let picked = [];
        try {
            const selected = new Set(selection.ids);
            picked = (await readSuggestions()).filter((s) => selected.has(s.id));
        } catch (e) { /* unreadable suggestions: nothing to do */ }
        // A short suggestion already added to the map (ACCEPTED, approval not saved yet) is rejected too: saving it
        // fails ("Segment is too short").
        const short = picked.filter((s) => (s.status === 'OPEN' || s.status === 'ACCEPTED') && isShortLine(s.geometry)).map((s) => s.id);
        const others = picked.filter((s) => s.status === 'OPEN' && !isShortLine(s.geometry)).map((s) => s.id);
        if (!short.length && !others.length) {
            const found = new Map();
            for (const s of picked) {
                const key = koiRejected.has(s.id) ? 'REJECTED (Koifish)' : String(s.status);
                found.set(key, (found.get(key) ?? 0) + 1);
            }
            const missing = selection.ids.length - picked.length;
            if (missing) found.set('?', missing);
            const summary = [...found].map(([k, n]) => `${k}: ${n}`).join(', ');
            console.log(`[${SCRIPT_ID}] koifish: nothing to do on [${selection.ids.join(', ')}] (${summary})`,
                picked.map((s) => ({ id: s.id, status: s.status, length: isShortLine(s.geometry) ? 'zero length' : 'not zero length or no geometry' })));
            showToast(t('suggestionNothing', summary), 5000);
            return true;
        }
        rejectingSuggestions = true;
        try {
            const rejected = short.length ? await rejectShortSuggestions(short) : [];
            for (const id of rejected) koiRejected.add(id);
            if (others.length) await addSuggestionsToMap(others);
            if (rejected.length) await deselectSuggestions(rejected);
        } finally {
            rejectingSuggestions = false;
        }
        scheduleRefresh();
        return true;
    }

    /**
     * Rejects the suggestions `ids` (open, of zero length) with the "Looks like a bug" reason
     * (SHORT_SUGGESTION_REJECT_REASON): approving one breaks the save ("Segment is too short"). Each one counts as an
     * edit (key `g<id>`); the rejection is verified by re-reading its status.
     */
    async function rejectShortSuggestions(ids, generic = false) {
        await refreshCountry();
        quotaBlocked = false;
        cleanRunning = true;
        runLog = new Map();
        let rejected = [];
        try {
            if (!reserveEdits(ids.map((id) => `g${id}`))) return [];
            await sdk.DataModel.SegmentSuggestions.reject({ segmentSuggestionIds: ids, reason: generic ? BUTTON_REJECT_REASON : SHORT_SUGGESTION_REJECT_REASON });
            // Never count a success without checking it.
            const status = new Map((await readSuggestions()).map((s) => [s.id, s.status]));
            rejected = ids.filter((id) => status.has(id) && status.get(id) !== 'OPEN' && status.get(id) !== 'ACCEPTED');
            if (rejected.length) logChange('rejectSuggestion', rejected);
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] suggestions [${ids.join(', ')}] non rejetées`, e);
        } finally {
            runLog = null;
            cleanRunning = false;
            updateQuotaLabel();
        }
        const failed = ids.filter((id) => !rejected.includes(id));
        if (failed.length) console.warn(`[${SCRIPT_ID}] suggestions toujours ouvertes après le rejet : [${failed.join(', ')}]`);
        if (rejected.length) showToast(t(generic ? 'suggestionRejectedAny' : 'suggestionRejected', rejected.length), 4000);
        if (failed.length) showToast(t(generic ? 'suggestionRejectFailedAny' : 'suggestionRejectFailed', failed.length), 4000);
        return rejected;
    }

    /** Toolbar "reject": rejects every open (or added but unsaved) selected suggestion, then deselects them. */
    async function rejectSelectedSuggestions() {
        if (rejectingSuggestions || busyNow || cleanRunning || isModal()) return;
        rejectingSuggestions = true;
        try {
            const selection = await sdk.Editing.getSelection();
            if (selection?.objectType !== 'segmentSuggestion' || !selection.ids?.length) return;
            const selected = new Set(selection.ids);
            const ids = (await readSuggestions()).filter((s) => selected.has(s.id) && (s.status === 'OPEN' || s.status === 'ACCEPTED')).map((s) => s.id);
            if (!ids.length) {
                showToast(t('rejectSuggestionsNone'), 4000);
                return;
            }
            const rejected = await rejectShortSuggestions(ids, true);
            for (const id of rejected) koiRejected.add(id);
            if (rejected.length) await deselectSuggestions(rejected);
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] rejet des suggestions sélectionnées impossible`, e);
        } finally {
            rejectingSuggestions = false;
        }
        scheduleRefresh();
    }

    /** True when an end of one polyline lies within SUGGESTION_JOIN_M of the other polyline (local frame). */
    function suggestionsTouch(a, b) {
        const ca = a.geometry?.coordinates;
        const cb = b.geometry?.coordinates;
        if (!Array.isArray(ca) || !Array.isArray(cb) || ca.length < 2 || cb.length < 2) return false;
        const frame = localFrame(ca[0]);
        const toPts = (c) => c.map((p) => { const [x, y] = frame.toXY(p); return { x, y }; });
        const pa = toPts(ca);
        const pb = toPts(cb);
        const near = (p, line) => {
            for (let i = 0; i < line.length - 1; i++) if (pointToSegmentDist(p, line[i], line[i + 1]) <= SUGGESTION_JOIN_M) return true;
            return false;
        };
        return near(pa[0], pb) || near(pa[pa.length - 1], pb) || near(pb[0], pa) || near(pb[pb.length - 1], pa);
    }

    /**
     * Adds to the selected segment suggestions the other open ones of the visible area that connect to them,
     * recursively (ends within SUGGESTION_JOIN_M, `suggestionsTouch`). Read-only: only the selection changes.
     */
    async function selectConnectedSuggestions() {
        if (busyNow || cleanRunning || isModal()) return;
        try {
            const selection = await sdk.Editing.getSelection();
            if (selection?.objectType !== 'segmentSuggestion' || !selection.ids?.length) return;
            let extent = null;
            try {
                extent = await sdk.Map.getMapExtent();
            } catch (e) { /* no extent: every loaded suggestion */ }
            const inView = (s) => !extent || (s.geometry?.coordinates ?? []).some(([lon, lat]) =>
                lon >= extent[0] && lon <= extent[2] && lat >= extent[1] && lat <= extent[3]);
            const all = await readSuggestions();
            const byId = new Map(all.map((s) => [s.id, s]));
            const chosen = new Set(selection.ids);
            const candidates = all.filter((s) => s.status === 'OPEN' && !chosen.has(s.id) && inView(s));
            const queue = selection.ids.map((id) => byId.get(id)).filter(Boolean);
            while (queue.length) {
                const current = queue.pop();
                for (let i = candidates.length - 1; i >= 0; i--) {
                    if (!suggestionsTouch(current, candidates[i])) continue;
                    const [found] = candidates.splice(i, 1);
                    chosen.add(found.id);
                    queue.push(found);
                }
            }
            const added = chosen.size - selection.ids.length;
            if (!added) {
                showToast(t('connectedSuggestionsNone'), 4000);
                return;
            }
            await sdk.Editing.setSelection({ selection: { ids: [...chosen], objectType: 'segmentSuggestion' } });
            showToast(t('connectedSuggestionsDone', added, chosen.size), 4000);
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] sélection des suggestions connectées impossible`, e);
        }
    }

    /** Removes the suggestions `ids` from the current suggestion selection (cleared when nothing is left). */
    async function deselectSuggestions(ids) {
        try {
            const selection = await sdk.Editing.getSelection();
            if (selection?.objectType !== 'segmentSuggestion') return;
            const drop = new Set(ids);
            const kept = (selection.ids ?? []).filter((id) => !drop.has(id));
            if (kept.length === selection.ids.length) return;
            if (kept.length) await sdk.Editing.setSelection({ selection: { ids: kept, objectType: 'segmentSuggestion' } });
            else await sdk.Editing.clearSelection();
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] suggestions rejetées [${ids.join(', ')}] non désélectionnées`, e);
        }
    }

    /**
     * Adds the suggestions `ids` to the map. The SDK cannot approve a segment suggestion, so the suggestions are
     * selected alone and WME's own "Add to map" button (`edit.segment_suggestion.add_to_map`, primary button of the
     * feature panel's primary actions) is clicked. Not a scripted edit: no reservation, no logChange. Verified by
     * re-reading the statuses (no longer OPEN).
     */
    async function addSuggestionsToMap(ids) {
        let added = [];
        let created = [];
        let before = new Set();
        let pieces = new Set();
        try {
            alignSuggestionEnds(ids);
            await sdk.Editing.setSelection({ selection: { ids, objectType: 'segmentSuggestion' } });
            const label = String(pageWindow.I18n?.t?.('edit.segment_suggestion.add_to_map') ?? '').trim();
            let button = null;
            for (let i = 0; i < 30 && !button; i++) {
                await new Promise((resolve) => setTimeout(resolve, 100));
                const candidates = [...document.querySelectorAll('[class*="primaryActions"] wz-button')].filter((b) => b.offsetParent);
                button = candidates.find((b) => label && b.textContent.trim() === label)
                    ?? candidates.find((b) => b.getAttribute('color') === 'primary') ?? null;
            }
            if (!button) throw new Error('"Add to map" button not found');
            const beforeSegments = new Map((await sdk.DataModel.Segments.getAll()).map((s) => [s.id, s]));
            before = new Set(beforeSegments.keys());
            button.click();
            for (let i = 0; i < 30; i++) {
                await new Promise((resolve) => setTimeout(resolve, 100));
                const status = new Map((await readSuggestions()).map((s) => [s.id, s.status]));
                added = ids.filter((id) => status.has(id) && status.get(id) !== 'OPEN');
                if (added.length === ids.length) break;
            }
            // The segments created by the approval (one per suggestion, unsaved) may appear after the status change.
            let after = [];
            for (let i = 0; i < 30 && added.length; i++) {
                after = await sdk.DataModel.Segments.getAll();
                created = after.map((s) => s.id).filter((id) => id < 0 && !before.has(id));
                if (created.length >= added.length) break;
                await new Promise((resolve) => setTimeout(resolve, 100));
            }
            const kept = suggestionSegments(created, after, beforeSegments);
            pieces = new Set(created.filter((id) => !kept.includes(id)));
            created = kept;
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] suggestions [${ids.join(', ')}] non ajoutées à la carte`, e);
        }
        const failed = ids.filter((id) => !added.includes(id));
        if (failed.length) console.warn(`[${SCRIPT_ID}] suggestions toujours ouvertes après l'ajout à la carte : [${failed.join(', ')}]`);
        if (added.length) showToast(t('suggestionAdded', added.length), 4000);
        if (failed.length) showToast(t('suggestionAddFailed', failed.length), 4000);
        if (added.length && !created.length) console.warn(`[${SCRIPT_ID}] suggestions [${added.join(', ')}] ajoutées mais aucun nouveau segment trouvé : segments non nettoyés`);
        if (created.length) await cleanSuggestionSegments(created);
        // The segments of the suggestions stay selected at the end (merges and simplification may have replaced some).
        if (created.length) {
            try {
                const final = (await sdk.DataModel.Segments.getAll()).map((s) => s.id).filter((id) => id < 0 && !before.has(id) && !pieces.has(id));
                await selectSegments(final);
            } catch (e) {
                console.warn(`[${SCRIPT_ID}] segments des suggestions non sélectionnés`, e);
            }
        }
    }

    /**
     * Before "Add to map": gives the same coordinates to the ends of the suggestions `ids` that share a source node.
     * The suggestions carry their source's node ids (`externalFromNodeId`/`externalToNodeId`, legacy model only); WME's
     * approval connects the suggestions approved together that share one (`ApproveSegmentSuggestions.
     * connectAdjacentSegments`) by comparing their end coordinates, and throws "Could not find connecting node between
     * segment ..." when they differ: the whole approval is then cancelled. Seen on Koifish suggestions (2129934 and
     * 48794244, Algeria): ends ~0.2 m apart, one with 7-decimal coordinates, the other rounded to float32.
     * The suggestions' geometry is changed in the legacy model only (`geoJSONGeometry`, and the end vertex of the
     * OpenLayers `geometry`, Web Mercator or degrees), never on the server: the segments created by the approval take
     * it. The common end is the most frequent one, then the one written with the fewest decimals (not a float32
     * rounding). Not a scripted edit (nothing is written until the approval, which is WME's own).
     */
    function alignSuggestionEnds(ids) {
        const wanted = new Set(ids);
        /** external node id -> [{ id, model, end }] */
        const groups = new Map();
        let models;
        try {
            models = pageWindow.W?.model?.segmentSuggestions?.getObjectArray?.() ?? [];
        } catch (e) {
            return;
        }
        for (const model of models) {
            const a = model.attributes;
            if (!a || !wanted.has(a.id) || !a.geoJSONGeometry?.coordinates?.length) continue;
            for (const [nodeId, end] of [[a.externalFromNodeId, 'first'], [a.externalToNodeId, 'last']]) {
                if (nodeId == null) continue;
                const key = String(nodeId);
                if (!groups.has(key)) groups.set(key, []);
                groups.get(key).push({ id: a.id, model, end });
            }
        }
        const endOf = ({ model, end }) => {
            const c = model.attributes.geoJSONGeometry.coordinates;
            return end === 'first' ? c[0] : c[c.length - 1];
        };
        const decimals = (v) => (String(v).split('.')[1] ?? '').length;
        let aligned = 0;
        for (const [nodeId, list] of groups) {
            if (list.length < 2) continue;
            const ends = list.map(endOf);
            if (!ends.some((p) => haversine(p, ends[0]) > SUGGESTION_END_MISMATCH_M)) continue;
            const count = (p) => ends.filter((q) => q[0] === p[0] && q[1] === p[1]).length;
            const target = [...ends].sort((p, q) => count(q) - count(p) || (decimals(p[0]) + decimals(p[1])) - (decimals(q[0]) + decimals(q[1])))[0];
            for (const entry of list) {
                const p = endOf(entry);
                const gap = haversine(p, target);
                if (gap <= SUGGESTION_END_MISMATCH_M) continue;
                if (setSuggestionEnd(entry, target)) {
                    aligned++;
                    console.log(`[${SCRIPT_ID}] koifish: suggestion ${entry.id} ${entry.end} end moved ${gap.toFixed(3)} m onto [${target}] (source node ${nodeId} shared with ${list.filter((e) => e.id !== entry.id).map((e) => e.id).join(', ')})`);
                } else {
                    console.warn(`[${SCRIPT_ID}] koifish: suggestion ${entry.id} ${entry.end} end could not be moved (${gap.toFixed(3)} m off source node ${nodeId}): the approval may fail`);
                }
            }
        }
        if (aligned) console.log(`[${SCRIPT_ID}] koifish: ${aligned} suggestion end(s) aligned before the approval`);
    }

    /**
     * Moves one end of a suggestion in the legacy model to `target` ([lon, lat]): `geoJSONGeometry` (new object) and
     * the matching vertex of the OpenLayers `geometry` when it has one (Web Mercator or degrees, recognized by
     * comparing it with the GeoJSON end). True when the GeoJSON end now sits on `target`.
     */
    function setSuggestionEnd({ model, end }, target) {
        const a = model.attributes;
        const c = a.geoJSONGeometry.coordinates;
        const index = end === 'first' ? 0 : c.length - 1;
        const old = c[index];
        try {
            const vertices = a.geometry?.components ?? a.geometry?.getVertices?.();
            const vertex = vertices?.[end === 'first' ? 0 : vertices.length - 1];
            if (vertex && typeof vertex.x === 'number') {
                const R = 6378137;
                const merc = ([lon, lat]) => [lon * Math.PI / 180 * R, R * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360))];
                const [mx, my] = merc(old);
                if (Math.abs(vertex.x - mx) < 5 && Math.abs(vertex.y - my) < 5) [vertex.x, vertex.y] = merc(target);
                else if (Math.abs(vertex.x - old[0]) < 1e-4 && Math.abs(vertex.y - old[1]) < 1e-4) [vertex.x, vertex.y] = target;
                a.geometry.clearBounds?.();
            }
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] koifish: OpenLayers geometry of suggestion ${a.id} not updated`, e);
        }
        const coords = c.map((p) => [...p]);
        coords[index] = [...target];
        a.geoJSONGeometry = { ...a.geoJSONGeometry, coordinates: coords };
        const now = a.geoJSONGeometry.coordinates[index];
        return now[0] === target[0] && now[1] === target[1];
    }

    /**
     * Among the segments `created` by "Add to map", those of the suggestions themselves. The approval may cut an
     * existing segment where the suggestion joins it (intersection): its pieces are new segments too, but they keep
     * the old segment's name and road type, which must never be reset. A piece is a created segment that carries a
     * street (a suggestion's segment has none), or whose points all lie within PIECE_TOLERANCE_M of a segment that
     * disappeared during the approval (`beforeSegments`: id -> segment before the click, `after`: segments after).
     */
    function suggestionSegments(created, after, beforeSegments) {
        const PIECE_TOLERANCE_M = 0.5;
        const now = new Map(after.map((s) => [s.id, s]));
        const removed = [...beforeSegments.values()].filter((s) => !now.has(s.id) && s.geometry?.coordinates?.length >= 2);
        const kept = [];
        for (const id of created) {
            const seg = now.get(id);
            const coords = seg?.geometry?.coordinates ?? [];
            const source = removed.find((old) => coords.length && coords.every((p) => distanceToLine(p, old.geometry.coordinates) <= PIECE_TOLERANCE_M));
            if (seg?.primaryStreetId != null || source) {
                console.log(`[${SCRIPT_ID}] koifish: segment ${id} left as is (${source ? `piece of segment ${source.id}` : 'has a street'}, cut by the approval)`);
                continue;
            }
            kept.push(id);
        }
        return kept;
    }

    /**
     * Cleans the segments `ids` (unsaved, created by "Add to map" from the suggestions, never the pieces of a cut
     * existing segment): "None" street and "None" city (`cleanNewSegments`, the approval leaves them unnamed), road
     * type Street, no "unpaved" flag and two-way (`applyAttributeAction`), each write reserved and logged. Then the
     * geometry step on them only (`buildPlan` with `targets`, `simplifyGeometry`): merges of the useless nodes joining
     * two of them, then simplification of those segments and of the merge results. No summary, like the rest of the koi.
     */
    async function cleanSuggestionSegments(ids) {
        await refreshCountry();
        quotaBlocked = false;
        cleanRunning = true;
        runLog = new Map();
        try {
            await cleanNewSegments({ ids });
            for (const key of ['roadType', 'unpaved', 'twoWay']) {
                if (quotaBlocked) break;
                await applyAttributeAction(key, { ids });
            }
            if (!quotaBlocked) {
                const plan = await buildPlan(new Set(['geometry']), { targets: ids });
                if (plan.steps.has('merge') || plan.steps.has('geometry')) await simplifyGeometry(plan);
            }
        } finally {
            runLog = null;
            cleanRunning = false;
            updateQuotaLabel();
        }
    }

    /** Actions that only work on the selection: their button is disabled while no segment is selected. */
    const SELECTION_ACTIONS = STANDALONE_ACTIONS;
    /** True while segments are selected (read by updateSelectionButtons, also used by setBusy). */
    let hasSelection = false;
    /** Incremented on each update: an older one still reading the selection gives up. */
    let selectionButtonsToken = 0;

    /** Disables the buttons of the actions that need a selection while no segment is selected (always shown). */
    let selectionKind = 'none'; // 'none' | 'segments' | 'roundabout' (read by placeCompanionWindow)

    async function updateSelectionButtons() {
        const token = ++selectionButtonsToken;
        let selected = false;
        let kind = 'none';
        try {
            const ids = await selectedSegmentIds();
            selected = ids.length > 0;
            if (selected) kind = (await selectedRoundabout(ids)) != null ? 'roundabout' : 'segments';
        } catch (e) { /* unreadable selection: no selection */ }
        if (token !== selectionButtonsToken) return;
        selectionKind = kind;
        hasSelection = selected;
        for (const key of SELECTION_ACTIONS) {
            const button = actionButtons[key];
            if (button) button.disabled = busyNow || !selected;
        }
    }

    /** Shift arrow: moves the selection by the panel's distance in that direction (applied at once, no summary). */
    async function runShift(dir) {
        const distance = readShiftInput();
        const [east, north] = SHIFT_DIRECTIONS[dir];
        await runDirect('shift', { shift: { dir, distance, east: east * distance, north: north * distance } });
        if (!cleanButton.matches(':hover') && !shiftPanel.matches(':hover')) scheduleHideShift();
    }

    /**
     * Roundabout button: rotation by the angle field (left = counterclockwise) or diameter change by the distance
     * field, around the roundabout's center (applied at once, no summary).
     */
    async function runNodeMove(node, dir) {
        await runDirect('nodeMove', { nodeMove: { node, dir } });
        if (!cleanButton.matches(':hover') && !shiftPanel.matches(':hover')) scheduleHideShift();
    }

    async function runRoundabout(key, dir) {
        const options = key === 'rotate'
            ? { rotate: { dir, degrees: readRotateInput() } }
            : { resize: { dir, meters: readShiftInput() } };
        await runDirect(key, options);
        if (!cleanButton.matches(':hover') && !shiftPanel.matches(':hover')) scheduleHideShift();
    }

    function loadPrefs() {
        try {
            return JSON.parse(localStorage.getItem(PREFS_KEY)) ?? {};
        } catch (e) {
            return {};
        }
    }

    function savePrefs(prefs) {
        try {
            localStorage.setItem(PREFS_KEY, JSON.stringify(prefs));
        } catch (e) {
            // storage unavailable: ignore
        }
    }

    /** Inserts the button in the WME toolbar; falls back to floating at the top left of the map if it is not found. */
    function mountToolbar() {
        const host = document.querySelector('#edit-buttons');
        if (host) {
            host.appendChild(toolbar);
            return;
        }
        console.warn(`[${SCRIPT_ID}] toolbar WME introuvable, affichage flottant`);
        floatAt(60, 60, false);
    }

    /** Detaches the bar from the WME toolbar and positions it (fixed), keeping it visible. */
    function floatAt(left, top, persist = true) {
        if (!floating) {
            floating = true;
            Object.assign(toolbar.style, { position: 'fixed', zIndex: 10000, margin: '0', boxShadow: '0 2px 8px var(--gf-shadow)' });
            document.body.appendChild(toolbar);
        }
        const x = Math.min(Math.max(0, left), Math.max(0, window.innerWidth - toolbar.offsetWidth));
        const y = Math.min(Math.max(0, top), Math.max(0, window.innerHeight - toolbar.offsetHeight));
        toolbar.style.left = `${x}px`;
        toolbar.style.top = `${y}px`;
        if (persist) savePrefs({ ...loadPrefs(), left: x, top: y });
        positionOptions();
    }

    /** Puts the bar back in the WME toolbar and forgets the position. */
    function dock() {
        floating = false;
        Object.assign(toolbar.style, { position: '', zIndex: '', top: '', left: '', margin: '0 4px', boxShadow: '' });
        const { left, top, ...rest } = loadPrefs();
        savePrefs(rest);
        mountToolbar();
        positionOptions();
    }

    function enableDrag(handle) {
        handle.addEventListener('pointerdown', (e) => {
            if (e.button !== 0) return;
            e.preventDefault();
            const r = toolbar.getBoundingClientRect();
            const offsetX = e.clientX - r.left;
            const offsetY = e.clientY - r.top;
            handle.setPointerCapture(e.pointerId);
            const onMove = (ev) => floatAt(ev.clientX - offsetX, ev.clientY - offsetY, false);
            const onUp = (ev) => {
                handle.releasePointerCapture(ev.pointerId);
                handle.removeEventListener('pointermove', onMove);
                handle.removeEventListener('pointerup', onUp);
                handle.removeEventListener('pointercancel', onUp);
                if (floating) floatAt(toolbar.offsetLeft, toolbar.offsetTop); // save
            };
            // First grab: freeze the current position before following the mouse.
            floatAt(r.left, r.top, false);
            handle.addEventListener('pointermove', onMove);
            handle.addEventListener('pointerup', onUp);
            handle.addEventListener('pointercancel', onUp);
        });
    }

    /** Summary panel: centered in the window (moved up as needed), never taller than the window (the table scrolls, buttons stay reachable). */
    function positionReportPanel() {
        Object.assign(reportPanel.style, {
            maxHeight: 'calc(100vh - 16px)',
            overflowY: 'auto',
            boxSizing: 'border-box',
        });
        if (reportPos) {
            const left = Math.min(reportPos.left, window.innerWidth - reportPanel.offsetWidth - 4);
            const top = Math.min(reportPos.top, window.innerHeight - 30);
            Object.assign(reportPanel.style, { transform: 'none', left: `${Math.max(4, left)}px`, top: `${Math.max(4, top)}px` });
        } else {
            Object.assign(reportPanel.style, { top: '50%', left: '50%', transform: 'translate(-50%, -50%)' });
        }
    }

    /** Title bar of the summary: drag handle plus a button reducing the window to that bar. */
    function reportHeader(titleText) {
        const bar = document.createElement('div');
        Object.assign(bar.style, { display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px', cursor: 'move', userSelect: 'none', touchAction: 'none' });
        reportTitle = document.createElement('span');
        reportTitle.textContent = titleText;
        Object.assign(reportTitle.style, { fontWeight: 'bold', flex: '1' });
        const toggle = document.createElement('button');
        Object.assign(toggle.style, BTN_STYLE, { height: '20px', width: '22px', padding: '0', border: '1px solid var(--gf-border-strong)', borderRadius: '4px', cursor: 'pointer' });
        toggle.dataset.gfKeep = '1';
        const sync = () => {
            toggle.textContent = reportMinimized ? '▢' : '–';
            toggle.title = reportMinimized ? t('panelRestore') : t('panelMinimize');
            for (const child of reportPanel.children) if (child !== bar) child.style.display = reportMinimized ? 'none' : '';
            bar.style.marginBottom = reportMinimized ? '0' : '4px';
        };
        toggle.addEventListener('click', () => {
            reportMinimized = !reportMinimized;
            sync();
            positionReportPanel();
        });
        bar.append(reportTitle, toggle);
        bar.syncMinimized = sync;
        bar.addEventListener('pointerdown', (e) => {
            if (e.button !== 0 || e.target === toggle) return;
            const r = reportPanel.getBoundingClientRect();
            const dx = e.clientX - r.left;
            const dy = e.clientY - r.top;
            reportPos = { left: r.left, top: r.top };
            positionReportPanel();
            bar.setPointerCapture(e.pointerId);
            const onMove = (ev) => {
                reportPos = { left: ev.clientX - dx, top: ev.clientY - dy };
                positionReportPanel();
            };
            const onUp = () => {
                bar.removeEventListener('pointermove', onMove);
                bar.removeEventListener('pointerup', onUp);
                bar.removeEventListener('pointercancel', onUp);
            };
            bar.addEventListener('pointermove', onMove);
            bar.addEventListener('pointerup', onUp);
            bar.addEventListener('pointercancel', onUp);
        });
        return bar;
    }

    function positionOptions() {
        positionShiftPanel();
        if (reportPanel?.style.display === 'block') positionReportPanel();
    }

    /** Collapses the bar to the fish and the counters (state kept in the prefs). */
    function setCollapsed(value, persist = true) {
        collapsed = value;
        toolbar.classList.toggle('gf-collapsed', collapsed);
        collapseButton.replaceChildren(svgIcon(collapsed ? 'expand' : 'collapse', 16));
        collapseButton.title = collapsed ? t('expand') : t('collapse');
        if (persist) savePrefs({ ...loadPrefs(), collapsed });
        // The width changed: keep a floating bar inside the window.
        if (floating) floatAt(toolbar.offsetLeft, toolbar.offsetTop, false);
        else positionOptions();
    }

    function updateToolbar() {
        const n = shortSegments.length;
        countLabel.textContent = n === 0 ? '' : String(n);
        updateFishTitle();
        // Segment merging depends on the country: the label follows the current country.
        if (optionLabels.geometry) optionLabels.geometry.textContent = actionLabel('geometry');
        if (optionRows.geometry) optionRows.geometry.title = actionTooltip('geometry');
        if (actionButtons.geometry) actionButtons.geometry.title = actionTooltip('geometry');
        updateQuotaLabel();
    }

    // ------------------------------------------------- panel

    /** Records a successful change of the current run (one SDK write = one action). */
    function logChange(kind, ids, extra = 0) {
        if (!runLog) return;
        const entry = runLog.get(kind) ?? { ids: [], extra: 0, actions: 0 };
        entry.ids.push(...ids);
        entry.extra += extra;
        entry.actions++;
        runLog.set(kind, entry);
    }

    /** Dragged position of the summary window ({ left, top } in px, null = centered) and its reduced state. */
    let reportPos = null;
    let reportMinimized = false;
    let reportTitle = null;
    /** False while the panel shows the direction analysis: no backdrop, the map stays fully usable. */
    let reportModal = true;
    /** Direction analysis shown in the panel ({ findings, measured, dropped }), null otherwise. */
    let analysisShown = null;

    function hideReport() {
        analysisShown = null;
        reportPos = null;
        reportMinimized = false;
        if (reportPanel) reportPanel.style.display = 'none';
        clearHalo();
        updateModal();
    }

    /** True while a pan drag is ending: the click that follows must not close the panel. */
    let backdropDragged = false;
    const mercatorY = (lat) => Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360));
    const inverseMercatorY = (y) => (2 * Math.atan(Math.exp(y)) - Math.PI / 2) * 180 / Math.PI;

    /** Drag on the backdrop pans the map (the backdrop blocks the map's own handlers). Not during a run. */
    async function startBackdropPan(e) {
        e.preventDefault();
        e.stopPropagation();
        if (e.button !== 0 || busyNow) return;
        const startX = e.clientX;
        const startY = e.clientY;
        let target = null;
        let center = null;
        let lonPerPx = 0;
        let yPerPx = 0;
        let pending = false;
        let released = false;
        const apply = async () => {
            if (pending || !target || !center) return;
            pending = true;
            const { dx, dy } = target;
            target = null;
            try {
                const lat = inverseMercatorY(mercatorY(center.lat) + dy * yPerPx);
                await sdk.Map.setMapCenter({ lonLat: { lon: center.lon - dx * lonPerPx, lat } });
            } catch (err) {
                // ignored: the next move retries
            }
            pending = false;
            if (target) apply();
        };
        // Listeners are registered before any await, so a quick release can never leave them attached.
        const onMove = (ev) => {
            if (Math.abs(ev.clientX - startX) + Math.abs(ev.clientY - startY) > 3) backdropDragged = true;
            target = { dx: ev.clientX - startX, dy: ev.clientY - startY };
            apply();
        };
        const onUp = () => {
            released = true;
            // The click that follows a drag arrives after the mouseup, possibly after a 0 ms timer: keep the flag a bit longer.
            if (backdropDragged) setTimeout(() => { backdropDragged = false; }, 300);
            window.removeEventListener('mousemove', onMove, true);
            window.removeEventListener('mouseup', onUp, true);
        };
        window.addEventListener('mousemove', onMove, true);
        window.addEventListener('mouseup', onUp, true);
        try {
            const [extent, c] = await Promise.all([sdk.Map.getMapExtent(), sdk.Map.getMapCenter()]);
            const el = document.getElementById('map') || document.documentElement;
            const rect = el.getBoundingClientRect();
            if (!rect.width || !rect.height) return;
            lonPerPx = (extent[2] - extent[0]) / rect.width;
            const yMin = mercatorY(extent[1]);
            yPerPx = (mercatorY(extent[3]) - yMin) / rect.height;
            center = c;
            if (!released) apply();
        } catch (err) {
            // ignored: no pan
        }
    }

    /** Wheel on the backdrop zooms the map around the cursor, one level per step (a trackpad sends many events). */
    let lastBackdropZoom = 0;
    let zoomingBackdrop = false;
    async function zoomFromBackdrop(e) {
        e.preventDefault();
        e.stopPropagation();
        if (busyNow || zoomingBackdrop || Math.abs(e.deltaY) < 1) return;
        const now = Date.now();
        if (now - lastBackdropZoom < 120) return;
        lastBackdropZoom = now;
        zoomingBackdrop = true;
        try {
            const step = e.deltaY < 0 ? 1 : -1;
            const zoom = await sdk.Map.getZoomLevel();
            const [extent, center] = await Promise.all([sdk.Map.getMapExtent(), sdk.Map.getMapCenter()]);
            const el = document.getElementById('map') || document.documentElement;
            const rect = el.getBoundingClientRect();
            if (rect.width && rect.height) {
                // The point under the cursor stays under it: the center moves toward (zoom in) or away from (zoom out) it.
                const fx = (e.clientX - rect.left) / rect.width;
                const fy = (e.clientY - rect.top) / rect.height;
                const lon = extent[0] + (extent[2] - extent[0]) * fx;
                const yMax = mercatorY(extent[3]);
                const lat = inverseMercatorY(yMax - (yMax - mercatorY(extent[1])) * fy);
                const k = step > 0 ? 0.5 : 2;
                await sdk.Map.setMapCenter({ lonLat: {
                    lon: lon + (center.lon - lon) * k,
                    lat: inverseMercatorY(mercatorY(lat) + (mercatorY(center.lat) - mercatorY(lat)) * k),
                } });
            }
            await sdk.Map.setZoomLevel({ zoomLevel: zoom + step });
        } catch (err) {
            // ignored: zoom is a convenience
        }
        zoomingBackdrop = false;
    }

    /** Modal while the panel is shown or a summary/run is in progress. */
    function isModal() {
        return busyNow || (reportModal && reportPanel?.style.display === 'block');
    }

    function updateModal() {
        if (reportBackdrop) reportBackdrop.style.display = isModal() ? 'block' : 'none';
    }

    /** Keys that stay usable on the panel buttons (without modifier). */
    const PANEL_KEYS = new Set(['Enter', ' ', 'Tab']);

    /**
     * Capture listener on window: while modal, blocks every key before WME sees it (Save shortcut included).
     * Escape closes the panel (not during a run); Enter, Space and Tab still work on the panel buttons.
     */
    function blockKeysWhileModal(e) {
        if (!isModal()) return;
        if (e.key === 'Escape') {
            if (e.type === 'keydown' && !busyNow) hideReport();
        } else if (reportPanel.contains(e.target) && PANEL_KEYS.has(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) {
            return;
        }
        e.preventDefault();
        e.stopImmediatePropagation();
    }

    /** Segments currently surrounded by the halo (those of the displayed summary). */
    let haloIds = [];
    /** Incremented on each draw or clear: a draw still running stops when a newer one (or a clear) starts. */
    let haloGeneration = 0;

    /** Draws the halo around the given segments (those that still exist). */
    async function drawHalo(ids) {
        haloIds = [...new Set(ids)];
        const generation = ++haloGeneration;
        try {
            await sdk.Map.removeAllFeaturesFromLayer({ layerName: HALO_LAYER_NAME });
            for (const id of haloIds) {
                const segment = await sdk.DataModel.Segments.getById({ segmentId: id });
                if (generation !== haloGeneration) return;
                if (!segment) continue;
                await sdk.Map.addFeatureToLayer({
                    layerName: HALO_LAYER_NAME,
                    feature: { type: 'Feature', id: `goldfish-halo-${id}`, geometry: segment.geometry, properties: { segmentId: id } },
                });
            }
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] halo impossible`, e);
        }
    }

    /** Segment under the mouse in the summary table (null when none); incremented generation as for the halo. */
    let hoverId = null;
    let hoverGeneration = 0;
    let hoverNodeGeneration = 0;

    /** Red halo around one segment of the summary (the row under the mouse); null clears it. */
    async function showHoverHalo(id) {
        if (id === hoverId) return;
        hoverId = id;
        const generation = ++hoverGeneration;
        try {
            await sdk.Map.removeAllFeaturesFromLayer({ layerName: HOVER_LAYER_NAME });
            if (id == null) return;
            const segment = await sdk.DataModel.Segments.getById({ segmentId: id });
            if (!segment || generation !== hoverGeneration) return;
            await sdk.Map.addFeatureToLayer({
                layerName: HOVER_LAYER_NAME,
                feature: { type: 'Feature', id: `goldfish-hover-${id}`, geometry: segment.geometry, properties: { segmentId: id } },
            });
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] halo de survol impossible`, e);
        }
    }

    /** Red circle at the place of a node the plan removes (the summary line under the mouse); null clears it. */
    async function showHoverNode(coords) {
        const generation = ++hoverNodeGeneration;
        try {
            await sdk.Map.removeAllFeaturesFromLayer({ layerName: HOVER_NODE_LAYER_NAME });
            if (!coords || generation !== hoverNodeGeneration) return;
            await sdk.Map.addFeatureToLayer({
                layerName: HOVER_NODE_LAYER_NAME,
                feature: { type: 'Feature', id: 'goldfish-hover-node', geometry: { type: 'Point', coordinates: coords }, properties: {} },
            });
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] node hover halo impossible`, e);
        }
    }

    /**
     * Centers the map on a segment (middle of its bounding box) at zoom CENTER_ZOOM, or at the highest zoom
     * that shows all of it when it does not fit in the map at that level.
     */
    async function centerOnSegment(id) {
        try {
            const segment = await sdk.DataModel.Segments.getById({ segmentId: id });
            if (!segment) return;
            const coords = segment.geometry.coordinates;
            const lons = coords.map((c) => c[0]);
            const lats = coords.map((c) => c[1]);
            const minLon = Math.min(...lons), maxLon = Math.max(...lons);
            const ys = lats.map(mercatorY);
            const minY = Math.min(...ys), maxY = Math.max(...ys);
            await sdk.Map.setMapCenter({
                lonLat: { lon: (minLon + maxLon) / 2, lat: inverseMercatorY((minY + maxY) / 2) },
            });
            await sdk.Map.setZoomLevel({ zoomLevel: CENTER_ZOOM });
            // Extent at CENTER_ZOOM: each level further out doubles it.
            const extent = await sdk.Map.getMapExtent();
            const fitW = (maxLon - minLon) / ((extent[2] - extent[0]) * CENTER_FIT);
            const fitH = (maxY - minY) / ((mercatorY(extent[3]) - mercatorY(extent[1])) * CENTER_FIT);
            const fit = Math.max(fitW, fitH);
            if (fit > 1) {
                const zoom = Math.max(CENTER_MIN_ZOOM, CENTER_ZOOM - Math.ceil(Math.log2(fit)));
                await sdk.Map.setZoomLevel({ zoomLevel: zoom });
            }
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] centrage impossible sur le segment ${id}`, e);
        }
    }

    function clearHalo() {
        showHoverHalo(null);
        showHoverNode(null);
        if (haloIds.length === 0) return;
        haloIds = [];
        haloGeneration++;
        sdk.Map.removeAllFeaturesFromLayer({ layerName: HALO_LAYER_NAME })
            ?.catch?.((e) => console.warn(`[${SCRIPT_ID}] halo impossible`, e));
    }

    /** New halo color: the layer style is fixed at creation, so recreate the layer and redraw the halo. */
    async function updateHaloColor() {
        try {
            await sdk.Map.removeLayer({ layerName: HALO_LAYER_NAME });
            await addHaloLayer();
            // Recreated after it so that the hover halo stays above the planned one.
            await sdk.Map.removeLayer({ layerName: HOVER_LAYER_NAME });
            await addHoverLayer();
            await sdk.Map.removeLayer({ layerName: HOVER_NODE_LAYER_NAME });
            await addHoverNodeLayer();
            if (haloIds.length) await drawHalo(haloIds);
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] changement de couleur du halo impossible`, e);
        }
    }

    /** Selects those segments that still exist (deleted or merged ones are ignored). */
    async function selectSegments(ids) {
        const existing = [];
        for (const id of new Set(ids)) {
            if (await sdk.DataModel.Segments.getById({ segmentId: id })) existing.push(id);
        }
        if (existing.length === 0) return;
        try {
            await sdk.Editing.setSelection({ selection: { ids: existing, objectType: 'segment' } });
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] sélection impossible`, e);
        }
    }

    /**
     * Fills the panel below the bar: a title, the per-segment table (a click on a row selects the segment),
     * notes ({ text, color }) and buttons ({ label, onClick, primary }). `header` (optional element) goes
     * between the title and the table.
     */
    function showPanel(titleText, rows, emptyText, notes, buttons, header = null, onExclude = null, removedNodes = [], onExcludeNode = null) {
        reportPanel.replaceChildren();
        reportModal = true;
        analysisShown = null;
        showHoverHalo(null); // the hovered row is gone (no mouseleave)
        showHoverNode(null);
        const title = reportHeader(titleText);
        reportPanel.appendChild(title);
        if (header) reportPanel.appendChild(header);

        if (rows.length) {
            reportPanel.appendChild(segmentsTable(rows, onExclude));
            if (removedNodes.length) reportPanel.appendChild(removedNodesList(removedNodes, onExcludeNode));
        } else if (emptyText) {
            const none = document.createElement('div');
            none.textContent = emptyText;
            none.style.color = 'var(--gf-muted)';
            reportPanel.appendChild(none);
        }
        reportPanel.style.maxWidth = rows.length || header ? 'min(720px, calc(100vw - 8px))' : '420px';
        for (const { text, color } of notes) {
            const note = document.createElement('div');
            note.textContent = text;
            Object.assign(note.style, { color: color ?? 'var(--gf-note)', marginTop: '4px' });
            reportPanel.appendChild(note);
        }

        const row = document.createElement('div');
        Object.assign(row.style, { display: 'flex', justifyContent: 'flex-end', gap: '6px', marginTop: '6px' });
        for (const { label, onClick, primary } of buttons) {
            const b = document.createElement('button');
            b.textContent = label;
            Object.assign(b.style, BTN_STYLE, { height: '26px', padding: '0 10px', border: '1px solid var(--gf-border-strong)', borderRadius: '4px' });
            if (primary) Object.assign(b.style, { fontWeight: 'bold', borderColor: 'var(--gf-accent)', color: 'var(--gf-accent)' });
            addPressFeedback(b);
            b.addEventListener('click', onClick);
            row.appendChild(b);
        }
        reportPanel.appendChild(row);

        title.syncMinimized();
        reportPanel.style.display = 'block';
        positionReportPanel();
        updateModal();
        // Focus in the panel (primary button, otherwise the last one): leaves the map, keyboard usable.
        const buttonsEls = [...row.querySelectorAll('button')];
        (buttonsEls.find((b) => b.style.fontWeight === 'bold') ?? buttonsEls[buttonsEls.length - 1])?.focus();
    }

    /**
     * Table of every segment the plan modifies, one row per segment: name, id, length and each change
     * (before → after) on its own line. A click on a row selects the segment.
     */
    function segmentsTable(rows, onExclude) {
        const section = document.createElement('div');
        section.style.marginTop = '2px';
        const heading = document.createElement('div');
        heading.textContent = t('tableTitle', rows.length, rows.filter((r) => r.id >= 0).length);
        const scroller = document.createElement('div');
        Object.assign(scroller.style, { maxHeight: 'max(120px, calc(100vh - 190px))', overflowY: 'auto', marginTop: '2px', border: '1px solid var(--gf-table-border)' });
        const table = document.createElement('table');
        Object.assign(table.style, { width: '100%', borderCollapse: 'collapse', font: '12px sans-serif' });
        const cellStyle = { padding: '2px 6px', borderBottom: '1px solid var(--gf-row-border)', textAlign: 'left', verticalAlign: 'top' };
        const head = table.createTHead().insertRow();
        for (const text of t('tableHeaders')) {
            const th = document.createElement('th');
            th.textContent = text;
            Object.assign(th.style, cellStyle, { position: 'sticky', top: '0', background: 'var(--gf-th-bg)' });
            head.appendChild(th);
        }
        const tbody = table.createTBody();
        for (const { id, name, length, changes, removedPoints } of rows) {
            const row = tbody.insertRow();
            row.title = `${t('savedSelect')} (${id})`;
            row.style.cursor = 'pointer';
            row.addEventListener('click', () => {
                centerOnSegment(id);
                selectSegments([id]);
            });
            row.addEventListener('mouseenter', () => {
                row.style.background = 'var(--gf-row-hover)';
                showHoverHalo(id);
            });
            row.addEventListener('mouseleave', () => {
                row.style.background = '';
                showHoverHalo(null);
            });
            const cross = row.insertCell();
            Object.assign(cross.style, cellStyle, { padding: '2px 4px', textAlign: 'center' });
            if (onExclude) {
                const x = document.createElement('button');
                x.textContent = '\u00d7';
                x.title = t('tableExclude');
                Object.assign(x.style, { border: 'none', background: 'none', cursor: 'pointer', font: 'bold 12px sans-serif', lineHeight: 'normal', margin: '0', padding: '0 2px', display: 'block', color: 'var(--gf-danger)' });
                x.addEventListener('click', (e) => {
                    e.stopPropagation();
                    showHoverHalo(null);
                    onExclude(id);
                });
                cross.appendChild(x);
            }
            const values = [name, id >= 0 ? String(id) : t('tableNew'), formatLength(length)];
            values.forEach((text, i) => {
                const cell = row.insertCell();
                cell.textContent = text;
                Object.assign(cell.style, cellStyle);
                if (i > 0) Object.assign(cell.style, { whiteSpace: 'nowrap', textAlign: 'right' });
                if (i === 1 && id < 0) cell.style.color = 'var(--gf-muted)';
            });
            const cell = row.insertCell();
            Object.assign(cell.style, cellStyle);
            for (const text of changes) {
                const line = document.createElement('div');
                line.textContent = text;
                cell.appendChild(line);
            }
            if (removedPoints?.length) cell.appendChild(removedPointsToggle(removedPoints));
        }
        scroller.appendChild(table);
        section.append(heading, scroller);
        return section;
    }

    /**
     * Collapsible list of the shape points the simplification removes from a segment: hovering a line circles the
     * point on the map, a click centers on it (without selecting the segment).
     */
    function removedPointsToggle(points) {
        const box = document.createElement('div');
        const toggle = document.createElement('button');
        Object.assign(toggle.style, { border: 'none', background: 'none', cursor: 'pointer', font: '12px sans-serif', padding: '0', color: 'var(--gf-muted)' });
        const list = document.createElement('div');
        Object.assign(list.style, { display: 'none', marginLeft: '10px', maxHeight: '90px', overflowY: 'auto' });
        const refresh = () => {
            toggle.textContent = `${list.style.display === 'none' ? '\u25b8' : '\u25be'} ${t('pointsToggle', points.length)}`;
        };
        toggle.addEventListener('click', (e) => {
            e.stopPropagation();
            list.style.display = list.style.display === 'none' ? 'block' : 'none';
            if (list.style.display === 'none') showHoverNode(null);
            refresh();
        });
        for (const { index, coords } of points) {
            const line = document.createElement('div');
            line.textContent = t('pointRow', index);
            Object.assign(line.style, { cursor: 'pointer', padding: '0 2px' });
            line.addEventListener('mouseenter', () => {
                line.style.background = 'var(--gf-row-hover)';
                showHoverNode(coords);
            });
            line.addEventListener('mouseleave', () => {
                line.style.background = '';
                showHoverNode(null);
            });
            line.addEventListener('click', (e) => {
                e.stopPropagation();
                try { sdk.Map.setMapCenter({ lonLat: { lon: coords[0], lat: coords[1] } }); } catch (err) { /* ignored */ }
            });
            list.appendChild(line);
        }
        refresh();
        box.append(toggle, list);
        return box;
    }

    /**
     * Lines of the nodes the plan removes: hovering one circles the node on the map, a click centers on it.
     * The cross before a line (`onExcludeNode`) keeps that node: the merge is dropped from the plan.
     */
    function removedNodesList(nodes, onExcludeNode) {
        const section = document.createElement('div');
        section.style.marginTop = '6px';
        const heading = document.createElement('div');
        heading.textContent = t('nodesTitle', nodes.length);
        section.appendChild(heading);
        const list = document.createElement('div');
        Object.assign(list.style, { maxHeight: '110px', overflowY: 'auto', marginTop: '2px', border: '1px solid var(--gf-table-border)', font: '12px sans-serif' });
        for (const { nodeId, ids: [a, b], coords } of nodes) {
            const line = document.createElement('div');
            Object.assign(line.style, { display: 'flex', alignItems: 'baseline', gap: '4px', padding: '2px 6px', borderBottom: '1px solid var(--gf-row-border)', cursor: coords ? 'pointer' : 'default' });
            if (onExcludeNode) {
                const x = document.createElement('button');
                x.textContent = '\u00d7';
                x.title = t('nodeExclude');
                Object.assign(x.style, { border: 'none', background: 'none', cursor: 'pointer', font: 'bold 12px sans-serif', lineHeight: 'normal', margin: '0', padding: '0 2px', color: 'var(--gf-danger)' });
                x.addEventListener('click', (e) => {
                    e.stopPropagation();
                    showHoverNode(null);
                    onExcludeNode(nodeId);
                });
                line.appendChild(x);
            }
            const text = document.createElement('span');
            text.textContent = t('nodeRow', nodeId, a >= 0 ? a : t('tableNew'), b >= 0 ? b : t('tableNew'));
            line.appendChild(text);
            if (coords) {
                line.addEventListener('mouseenter', () => {
                    line.style.background = 'var(--gf-row-hover)';
                    showHoverNode(coords);
                });
                line.addEventListener('mouseleave', () => {
                    line.style.background = '';
                    showHoverNode(null);
                });
                line.addEventListener('click', () => {
                    try { sdk.Map.setMapCenter({ lonLat: { lon: coords[0], lat: coords[1] } }); } catch (e) { /* ignored */ }
                });
            }
            list.appendChild(line);
        }
        section.appendChild(list);
        return section;
    }

    /** Keeps the panel open while the plan is applied: same window, title changed, buttons disabled. */
    function markPanelApplying() {
        if (reportPanel?.style.display !== 'block') return;
        if (reportTitle) reportTitle.textContent = t('planApplying');
        for (const b of reportPanel.querySelectorAll('button:not([data-gf-keep])')) {
            b.disabled = true;
            b.style.opacity = '0.5';
        }
    }

    /** Summary before applying (charter §3.3): changes segment by segment, estimated edits against the hourly cap. */
    function showPlan(plan) {
        const rows = plan.rows ?? [];
        const notes = [...(plan.notes ?? [])];
        if (plan.steps.has('merge')) notes.push({ text: t('planMergedNote') });
        if (rows.length) {
            const limit = limitFor(currentCountry);
            if (!Number.isFinite(limit)) {
                notes.push({ text: t('planQuotaNone', plan.estimate) });
            } else {
                const left = Math.max(0, limit - committedCount(plan.countryKey) - pendingCount(plan.countryKey));
                notes.push(plan.estimate > left
                    ? { text: t('planQuotaOver', plan.estimate, left), color: 'var(--gf-danger)' }
                    : { text: t('planQuota', plan.estimate, left) });
            }
        }
        const buttons = [];
        if (rows.length) buttons.push({ label: t('planApply'), onClick: () => applyPlan(plan), primary: true });
        buttons.push({ label: t('close'), onClick: hideReport });
        const rerun = (excluded, excludedNodes) => {
            for (const b of reportPanel.querySelectorAll('button:not([data-gf-keep])')) b.disabled = true;
            runClean(plan.keys, true, excluded, excludedNodes);
        };
        const excludedNodes = plan.excludedNodes ?? new Set();
        const onExclude = (id) => rerun(new Set([...(plan.excluded ?? []), id]), excludedNodes);
        // Keeping a node drops its merge, and with it everything planned on the segment that merge would create.
        const onExcludeNode = (nodeId) => rerun(plan.excluded ?? new Set(), new Set([...excludedNodes, nodeId]));
        showPanel(t('planTitle'), rows, t('planNone'), notes, buttons, null, onExclude, plan.steps.get('merge')?.nodes ?? [], onExcludeNode);
        // Segments that may be modified: highlighted on the map while the summary is open.
        drawHalo(rows.map((row) => row.id));
    }

    // ------------------------------------------------------------ clean

    /**
     * True when the segment really is on "None" street and "None" city: it has a street (`primaryStreetId`) and its
     * address has an empty street and an empty city. An unnamed segment (no street at all, e.g. created by "Add to
     * map") is not, even though the SDK address of such a segment may read as empty: it must be cleaned.
     */
    function isEmptyAddress(address, segment) {
        if (segment?.primaryStreetId == null) return false;
        const street = address?.street;
        const city = address?.city;
        return Boolean(street && city && (street.isEmpty || !street.name) && (city.isEmpty || !city.name));
    }

    /**
     * True when the unsaved segment `segment` must be set to "None" street and "None" city: it is unnamed (no
     * `primaryStreetId`; its address may not even be readable), or its readable address is not empty. A named segment
     * whose address cannot be read is left alone.
     */
    function needsNoneAddress(address, segment) {
        if (!segment) return false;
        if (segment.primaryStreetId == null) return true;
        return Boolean(address) && !isEmptyAddress(address, segment);
    }

    /** Address of a segment, or null if it cannot be read. */
    async function readAddress(segmentId) {
        try {
            return await sdk.DataModel.Segments.getAddress({ segmentId });
        } catch (e) {
            return null;
        }
    }

    /**
     * Id of the "None" street (empty street of the empty city) for the country and state of the segment (top country
     * and top state otherwise), created when missing. `Segments.updateAddress` only takes street ids
     * (`primaryStreetId`, `alternateStreetIds`): names (`streetName`, `cityName`) are rejected ("Attributes to update
     * not provided", checked in WME). The empty city and street exist in WME (`isEmpty`, name '').
     */
    async function noneStreetId(address) {
        const { Cities, Countries, States, Streets } = sdk.DataModel;
        const countryId = address?.country?.id ?? (await Countries.getTopCountry())?.id;
        if (countryId == null) throw new Error('unknown country');
        let stateId = address?.state?.id ?? address?.city?.stateId;
        if (stateId == null) {
            try {
                stateId = (await States.getTopState())?.id;
            } catch (e) { /* no top state: the country's default one */ }
        }
        const find = async (fn) => {
            try {
                return (await fn()) ?? null;
            } catch (e) {
                return null;
            }
        };
        let city = null;
        if (stateId != null) city = await find(() => Cities.getCity({ cityName: '', countryId, stateId }));
        city ??= await find(() => Cities.getCity({ cityName: '', countryId }));
        city ??= (await Cities.getAll()).find((c) => c.isEmpty && c.countryId === countryId && (stateId == null || c.stateId === stateId)) ?? null;
        if (!city) {
            const data = { cityName: '', countryId };
            if (stateId != null) data.stateId = stateId;
            city = await Cities.addCity(data);
        }
        if (city?.id == null) throw new Error('"None" city not found');
        let street = await find(() => Streets.getStreet({ streetName: '', cityId: city.id }));
        street ??= (await Streets.getAll()).find((st) => st.isEmpty && st.cityId === city.id) ?? null;
        street ??= await Streets.addStreet({ streetName: '', cityId: city.id });
        if (street?.id == null) throw new Error('"None" street not found');
        return street.id;
    }

    /**
     * Why the saved segment `segment` may not be put on "None" (English, for the console), or null. Only an unnamed
     * segment (no `primaryStreetId`): the name of a saved road is never erased (charter). Rights: ADDRESS_PERMISSIONS.
     */
    async function savedCleanRefusal(segment) {
        if (!segment) return 'unknown segment';
        if (segment.primaryStreetId != null) return 'saved segment with a street (its name is never erased)';
        if (!(await canModify(segment, ADDRESS_PERMISSIONS))) return `not allowed (${lastRefusal})`;
        return null;
    }

    /** Saved unnamed segments the clean step may put on "None": the selection, otherwise the visible segments. */
    async function savedUnnamedTargets() {
        const selected = await selectedSegmentIds();
        const candidates = selected.length
            ? (await Promise.all(selected.map(segmentById))).filter(Boolean)
            : [...(await getVisibleSegments()).values()];
        const targets = [];
        for (const s of candidates) {
            if (s.id >= 0 && !(await savedCleanRefusal(s))) targets.push(s);
        }
        return targets;
    }

    async function cleanNewSegments({ ids }) {
        // Planned segments: unsaved ones, and saved unnamed ones (an existing name and city are never erased).
        const targets = ids;
        let cleaned = 0;
        for (const id of targets) {
            try {
                const address = await readAddress(id);
                const segment = await segmentById(id);
                if (id >= 0) {
                    const why = await savedCleanRefusal(segment);
                    if (why) {
                        console.log(`[${SCRIPT_ID}] segment ${id} non nettoyé : ${why}`);
                        continue;
                    }
                }
                if (!needsNoneAddress(address, segment)) continue;
                if (!reserveEdits([editKey(id)])) break;
                await sdk.DataModel.Segments.updateAddress({ segmentId: id, primaryStreetId: await noneStreetId(address) });
                // Never count a success without checking it: re-read the address.
                if (!isEmptyAddress(await readAddress(id), await segmentById(id))) {
                    console.warn(`[${SCRIPT_ID}] segment ${id} : rue ou ville toujours présente après la mise à « Aucune »`);
                    continue;
                }
                logChange('clean', [id]);
                cleaned++;
            } catch (e) {
                console.warn(`[${SCRIPT_ID}] nettoyage impossible du segment ${id}`, e);
            }
        }
        console.log(`[${SCRIPT_ID}] ${cleaned}/${targets.length} segment(s) nettoyé(s)`);
    }

    /**
     * Attribute actions, on unsaved segments only (an existing segment is never modified by them), applied in
     * this order. Each one is described once and used everywhere:
     * - `needs(seg)`: the segment must change (plan, debug explanation and re-check before writing);
     * - `simulate(seg)`: its attributes after the write, for the simulated copies read by the later steps;
     * - `write(segmentId)`: the SDK call;
     * - `describe(change, seg, typeName)`: the summary text (`change` = the translated `change` messages);
     * - `changed(seg)` / `untouched`: the debug explanation (English, console only).
     */
    const ATTRIBUTE_ACTIONS = {
        roadType: {
            needs: (s) => s.roadType !== STREET_ROAD_TYPE,
            simulate: () => ({ roadType: STREET_ROAD_TYPE }),
            write: (segmentId) => sdk.DataModel.Segments.updateSegment({ segmentId, roadType: STREET_ROAD_TYPE }),
            describe: (change, s, typeName) => change.roadType(typeName(s?.roadType), typeName(STREET_ROAD_TYPE)),
            changed: (s) => `road type ${s.roadType} -> Street (${STREET_ROAD_TYPE})`,
            untouched: 'already Street',
        },
        unpaved: {
            needs: (s) => Boolean(s.flagAttributes?.unpaved),
            simulate: (s) => ({ flagAttributes: { ...s.flagAttributes, unpaved: false } }),
            write: (segmentId) => sdk.DataModel.Segments.updateSegment({ segmentId, flagAttributes: { unpaved: false } }),
            describe: (change) => change.unpaved(),
            changed: () => '"unpaved" flag removed',
            untouched: 'not flagged unpaved',
        },
        twoWay: {
            needs: (s) => !s.isTwoWay,
            simulate: () => ({ isTwoWay: true }),
            write: (segmentId) => sdk.DataModel.Segments.updateSegment({ segmentId, direction: 'TWO_WAY' }),
            describe: (change) => change.twoWay(),
            changed: () => 'set to two-way',
            untouched: 'already two-way',
        },
    };

    /** True if `key` is one of the ATTRIBUTE_ACTIONS. */
    function isAttributeAction(key) {
        return Object.hasOwn(ATTRIBUTE_ACTIONS, key);
    }

    /** Applies the attribute action `key` to its planned unsaved segments, each one re-checked before writing. */
    async function applyAttributeAction(key, { ids }) {
        const action = ATTRIBUTE_ACTIONS[key];
        const targets = ids.filter((id) => id < 0);
        let done = 0;
        for (const id of targets) {
            if (quotaBlocked) break;
            try {
                const segment = await segmentById(id);
                // updateSegment fails (InvalidStateError) when nothing changes: avoid it.
                if (!segment || !action.needs(segment)) continue;
                if (!reserveEdits([editKey(id)])) break;
                await action.write(id);
                logChange(key, [id]);
                done++;
            } catch (e) {
                console.warn(`[${SCRIPT_ID}] ${key}: segment ${id} could not be updated`, e);
            }
        }
        console.log(`[${SCRIPT_ID}] ${key}: ${done}/${targets.length} segment(s) updated`);
    }

    /**
     * Straightens the planned segments: keeps only their two end points (the nodes do not move).
     * Re-checks each segment (still present, not straight yet, editable) before writing.
     */
    async function straightenSegments({ ids }) {
        let done = 0;
        for (const id of ids) {
            if (quotaBlocked) break;
            const segment = await segmentById(id);
            if (await straightenRefusal(segment, null)) continue;
            const coords = segment.geometry.coordinates;
            if (!reserveEdits([editKey(id)])) break;
            try {
                await sdk.DataModel.Segments.updateSegment({
                    segmentId: id,
                    geometry: { type: 'LineString', coordinates: [coords[0], coords[coords.length - 1]] },
                });
                logChange('straighten', [id], coords.length - 2);
                done++;
            } catch (e) {
                console.warn(`[${SCRIPT_ID}] redressement impossible du segment ${id}`, e);
            }
        }
        console.log(`[${SCRIPT_ID}] ${done}/${ids.length} segment(s) rendu(s) rectiligne(s)`);
    }

    /** Segment by id, or null (unknown segment, SDK error). */
    async function segmentById(segmentId) {
        try {
            return await sdk.DataModel.Segments.getById({ segmentId });
        } catch (e) {
            return null;
        }
    }

    /** Node by id, or null (unknown node, SDK error). */
    async function nodeById(nodeId) {
        try {
            return await sdk.DataModel.Nodes.getById({ nodeId });
        } catch (e) {
            return null;
        }
    }

    /** True if the node is virtual (a "phantom" node): it must never be moved nor merged away. An SDK error counts as not virtual. */
    async function isVirtualNode(nodeId) {
        try {
            return (await sdk.DataModel.Nodes.isVirtual({ nodeId })) === true;
        } catch (e) {
            return false;
        }
    }

    /** True if the editor may move this node: always for an unsaved one, `Nodes.canEdit` must say true otherwise. */
    async function canMoveNode(nodeId) {
        if (await isVirtualNode(nodeId)) return false;
        if (nodeId < 0) return true;
        try {
            return (await sdk.DataModel.Nodes.canEdit({ nodeId })) === true;
        } catch (e) {
            return false;
        }
    }

    /**
     * Plans the alignment of the selection (read-only). The selected segments must form a single chain (no branch,
     * no loop). Its two end nodes stay where they are; every intermediate node is projected perpendicularly onto
     * the straight line joining them (local equirectangular projection), and must keep its order along the line
     * with every segment of non-zero length. A node closer than ALIGN_TOLERANCE_M to the line is not moved.
     * Moving a node also moves the end of the unselected segments connected to it: every touched segment (chain
     * segment changed, or connected to a moved node) and every moved node must be editable, saved segments visible,
     * otherwise nothing is planned (a partial alignment would not be on a line).
     * Returns { ids, moves: [{ nodeId, from, to, distance, segmentIds }], perId: id -> { before, after },
     * chain, ends, log }, or { refusal (translated), why (English, for the console) }.
     */
    async function planAlign(sim, deleted) {
        const refuse = (key, ...args) => {
            const text = (messages) => {
                const v = messages.alignWhy[key];
                return typeof v === 'function' ? v(...args) : v;
            };
            return { refusal: text(MESSAGES[lang] ?? MESSAGES.en), why: text(MESSAGES.en) };
        };
        const result = { ids: [], moves: [], perId: new Map(), chain: [], ends: [], log: [] };
        const selected = (await selectedSegmentIds()).filter((id) => !deleted.has(id));
        if (!selected.length) return result;
        const segs = selected.map((id) => sim.get(id));
        if (segs.some((s) => !s || s.fromNodeId == null || s.toNodeId == null || s.fromNodeId === s.toNodeId)) return refuse('notChain');

        // Chain order: walk from one end node (a node joined to a single selected segment) to the other.
        const byNode = new Map();
        for (const s of segs) {
            for (const n of [s.fromNodeId, s.toNodeId]) {
                if (!byNode.has(n)) byNode.set(n, []);
                byNode.get(n).push(s);
            }
        }
        const ends = [...byNode].filter(([, list]) => list.length === 1).map(([n]) => n);
        if (ends.length !== 2 || [...byNode.values()].some((list) => list.length > 2)) return refuse('notChain');
        const nodes = [ends[0]];
        const chain = [];
        let node = ends[0];
        let prev = null;
        while (node !== ends[1]) {
            const next = byNode.get(node).find((s) => s.id !== prev);
            if (!next) break;
            chain.push(next.id);
            prev = next.id;
            node = next.fromNodeId === node ? next.toNodeId : next.fromNodeId;
            nodes.push(node);
        }
        if (chain.length !== segs.length) return refuse('notChain');

        // Current node positions, read from the chain segments' end points.
        const endAt = (s, n) => {
            const c = s.geometry.coordinates;
            return n === s.fromNodeId ? c[0] : c[c.length - 1];
        };
        const pos = nodes.map((n, i) => endAt(sim.get(chain[Math.min(i, chain.length - 1)]), n));
        const A = pos[0];
        const B = pos[pos.length - 1];
        const { toXY, toLonLat } = localFrame(A);
        const [bx, by] = toXY(B);
        const len2 = bx * bx + by * by;
        const len = Math.sqrt(len2);
        if (len <= ZERO_LENGTH_M) return refuse('tooShort');
        const targets = [A];
        let lastT = 0;
        for (let i = 1; i < nodes.length - 1; i++) {
            const [x, y] = toXY(pos[i]);
            const tt = (x * bx + y * by) / len2;
            if (tt <= lastT || tt >= 1) return refuse('fold');
            if ((tt - lastT) * len <= ZERO_LENGTH_M) return refuse('shortSegment');
            lastT = tt;
            targets.push(toLonLat([tt * bx, tt * by]));
        }
        if ((1 - lastT) * len <= ZERO_LENGTH_M) return refuse('shortSegment');
        targets.push(B);

        // Moves, then every segment they touch.
        const touched = new Set();
        for (let i = 1; i < nodes.length - 1; i++) {
            const distance = haversine(pos[i], targets[i]);
            if (distance <= ALIGN_TOLERANCE_M) {
                result.log.push(`node ${nodes[i]}: ${distance.toFixed(2)} m from the line, not moved (<= ${ALIGN_TOLERANCE_M} m)`);
                continue;
            }
            const segmentIds = (await nodeById(nodes[i]))?.connectedSegmentIds ?? [chain[i - 1], chain[i]];
            result.moves.push({ nodeId: nodes[i], from: pos[i], to: targets[i], distance, segmentIds: [...segmentIds] });
            for (const id of segmentIds) touched.add(id);
            result.log.push(`node ${nodes[i]}: moved ${distance.toFixed(2)} m onto the line (segments [${segmentIds.join(', ')}] follow)`);
        }
        for (const id of chain) {
            const n = sim.get(id).geometry.coordinates.length;
            result.perId.set(id, { before: n, after: 2 });
            if (n > 2) touched.add(id);
        }

        // Rights: every moved node and every touched segment, saved segments visible in the map extent.
        const blocker = await nodeMoveBlocker(sim, touched, result.moves);
        if (blocker) return refuse('locked', blocker.kind, blocker.id);
        Object.assign(result, { ids: [...touched], chain, ends: [nodes[0], nodes[nodes.length - 1]] });
        return result;
    }

    /**
     * Aligns the planned chain: moves the planned nodes onto the line, then reduces the chain segments to their two
     * nodes and puts the end points of the other touched segments on their (moved) nodes. Everything is re-checked
     * and reserved before the first write, so that the cap or a refusal never leaves a half-aligned chain;
     * each move is verified by re-reading the node.
     */
    async function alignSegments({ ids, moves, chain }) {
        const chainIds = new Set(chain);
        await writeNodeMoves({ ids, moves }, {
            label: 'alignement',
            reserve: true,
            nodeChange: 'alignNode',
            segmentChange: 'align',
            countRemoved: true,
            coordsFor: (id, c, from, to) => (!from || !to ? null : chainIds.has(id) ? [from, to] : [from, ...c.slice(1, -1), to]),
        });
    }

    /**
     * Shared write of the node-moving actions (align, GPS traces, move actions). Re-checks every segment (still
     * editable, and unchanged since the plan when `geoms` is given) and every moved node (unchanged, movable), then
     * reserves them all at once when `reserve`, so that the cap or a refusal never leaves a half-done change. Moves the
     * nodes (each move verified by re-reading the node), then rewrites every touched segment with `coordsFor(id,
     * current coordinates, re-read from node, re-read to node)` (null skips it; `logChange` gets the points removed
     * when `countRemoved`).
     */
    async function writeNodeMoves({ ids, moves, geoms }, { label, reserve, nodeChange, segmentChange, countRemoved, coordsFor }) {
        const stop = (why) => console.warn(`[${SCRIPT_ID}] ${label} abandonné : ${why}`);
        for (const id of ids) {
            const seg = await segmentById(id);
            if (await geometryRefusal(seg, null)) return stop(`segment ${id} absent ou non modifiable`);
            if (!geoms) continue;
            const c = seg.geometry.coordinates;
            const planned = geoms.get(id).from;
            if (c.length !== planned.length || c.some((p, i) => haversine(p, planned[i]) > 0.01)) return stop(`segment ${id} modifié depuis le plan`);
        }
        for (const { nodeId, from } of moves) {
            const node = await nodeById(nodeId);
            if (!node || haversine(node.geometry.coordinates, from) > 0.01) return stop(`nœud ${nodeId} absent ou déplacé depuis le plan`);
            if (!(await canMoveNode(nodeId))) return stop(`nœud ${nodeId} non modifiable`);
        }
        if (reserve && !reserveEdits([...ids.map(editKey), ...moves.map(({ nodeId }) => `n${nodeId}`)])) return;

        for (const { nodeId, to } of moves) {
            try {
                await sdk.DataModel.Nodes.moveNode({ id: nodeId, geometry: { type: 'Point', coordinates: to } });
            } catch (e) {
                console.warn(`[${SCRIPT_ID}] déplacement impossible du nœud ${nodeId}`, e);
                return;
            }
            const node = await nodeById(nodeId);
            if (!node || haversine(node.geometry.coordinates, to) > 0.05) return stop(`nœud ${nodeId} non déplacé`);
            logChange(nodeChange, [nodeId]);
        }

        let done = 0;
        for (const id of ids) {
            const seg = await segmentById(id);
            if (!seg) continue;
            const c = seg.geometry.coordinates;
            const from = (await nodeById(seg.fromNodeId))?.geometry?.coordinates;
            const to = (await nodeById(seg.toNodeId))?.geometry?.coordinates;
            const coords = coordsFor(id, c, from, to);
            if (!coords || (coords.length === c.length && coords.every((p, i) => haversine(p, c[i]) < 0.01))) continue;
            try {
                await sdk.DataModel.Segments.updateSegment({ segmentId: id, geometry: { type: 'LineString', coordinates: coords } });
                logChange(segmentChange, [id], countRemoved ? c.length - coords.length : 0);
                done++;
            } catch (e) {
                console.warn(`[${SCRIPT_ID}] ${label} impossible du segment ${id}`, e);
            }
        }
        console.log(`[${SCRIPT_ID}] ${label} : ${moves.length} nœud(s) déplacé(s), ${done} segment(s) réécrit(s)`);
    }

    /** Planned geometry of a touched segment, its ends on the re-read nodes (the planned ends when a node is unreadable). */
    function plannedCoords(geoms) {
        return (id, c, from, to) => {
            const planned = geoms.get(id).to;
            return [from ?? planned[0], ...planned.slice(1, -1), to ?? planned[planned.length - 1]];
        };
    }

    // ------------------------------------------------------- GPS traces

    /** GPS tiles already read: `x/y` -> { time, data } (RGBA pixels, null for a tile without traces). */
    const gpsTileCache = new Map();
    const TRACE_WORLD_PX = TRACE_TILE_PX * 2 ** TRACE_TILE_ZOOM;

    /**
     * Timings of the current planTrace (debug log), null outside it: tiles = wall time waiting for the tiles,
     * fetched/cached = tiles downloaded/read from the cache, measure = time spent in the pixel loop (yields to the
     * browser excluded), yields = time given back to the browser, samples/pixels = samples measured, pixels read.
     */
    let traceTiming = null;

    /** URL template of WME's own GPS traces layer (`gps_points`, `${z}/${x}/${y}`), or null when it cannot be found. */
    function gpsTileUrlTemplate() {
        try {
            const layer = pageWindow.W?.map?.getLayers?.().find((l) => l.name === 'gps_points');
            const url = Array.isArray(layer?.url) ? layer.url[0] : layer?.url;
            return typeof url === 'string' && url.includes('${z}') ? url : null;
        } catch (e) {
            return null;
        }
    }

    /** Web Mercator pixel of a position at TRACE_TILE_ZOOM (tiles of TRACE_TILE_PX pixels, y from the top). */
    function toWorldPixel([lon, lat]) {
        const r = lat * Math.PI / 180;
        return [(lon + 180) / 360 * TRACE_WORLD_PX, (1 - Math.log(Math.tan(r) + 1 / Math.cos(r)) / Math.PI) / 2 * TRACE_WORLD_PX];
    }

    /**
     * Pixels (RGBA) of a GPS tile, null when the server has none there (no trace). Cached for TRACE_CACHE_MS.
     * The tiles come from WME's own server (same origin), so their pixels can be read. Throws on a network error.
     */
    async function gpsTile(template, x, y) {
        const key = `${x}/${y}`;
        const hit = gpsTileCache.get(key);
        if (hit && Date.now() - hit.time < TRACE_CACHE_MS) {
            if (traceTiming) traceTiming.cached++;
            return hit.data;
        }
        if (traceTiming) traceTiming.fetched++;
        const url = template.replace('${z}', TRACE_TILE_ZOOM).replace('${x}', x).replace('${y}', y);
        const res = await fetch(url, { credentials: 'include' });
        let data = null;
        if (res.ok && res.status !== 204) {
            const bitmap = await createImageBitmap(await res.blob());
            const canvas = document.createElement('canvas');
            canvas.width = TRACE_TILE_PX;
            canvas.height = TRACE_TILE_PX;
            const ctx = canvas.getContext('2d', { willReadFrequently: true });
            ctx.drawImage(bitmap, 0, 0, TRACE_TILE_PX, TRACE_TILE_PX);
            data = ctx.getImageData(0, 0, TRACE_TILE_PX, TRACE_TILE_PX).data;
            bitmap.close?.();
        } else if (res.status !== 404) {
            throw new Error(`HTTP ${res.status} (${url})`);
        }
        gpsTileCache.delete(key);
        gpsTileCache.set(key, { time: Date.now(), data });
        while (gpsTileCache.size > TRACE_CACHE_TILES) gpsTileCache.delete(gpsTileCache.keys().next().value);
        return data;
    }

    /** Hue in degrees of a saturated pixel, -1 for a greyish one. On the GPS layer the hue is the heading (0 = north, 90 = east). */
    function pixelHue(r, g, b) {
        const max = Math.max(r, g, b);
        const d = max - Math.min(r, g, b);
        if (d < 100) return -1;
        const h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
        return (h * 60 + 360) % 360;
    }

    /** Smallest gap in degrees between two headings. */
    function headingGap(a, b) {
        return Math.abs((((a - b) % 360) + 540) % 360 - 180);
    }

    /**
     * Peak of a cross-track histogram (bins of TRACE_BIN_M from -TRACE_SEARCH_M): among the local maxima of the
     * histogram smoothed by TRACE_SMOOTH_M (Gaussian) at least TRACE_PEAK_RATIO of the highest one, the nearest to the
     * segment (a busier parallel road a few meters away must not win), refined by the mean of the pixels within
     * TRACE_PEAK_M of it. Null offset when there are
     * too few pixels, when they are too scattered (less than TRACE_MIN_SHARE around the peak) or when the peak lies at
     * the edge of the search band (probably another road).
     */
    function tracePeak(hist, minPixels = TRACE_MIN_PIXELS) {
        const total = hist.reduce((a, b) => a + b, 0);
        if (total < minPixels) return { offset: null, pixels: total, share: 0 };
        const sigma = TRACE_SMOOTH_M / TRACE_BIN_M;
        const reach = Math.ceil(3 * sigma);
        const smooth = hist.map((_, i) => {
            let v = 0;
            for (let d = -reach; d <= reach; d++) {
                const j = i + d;
                if (j >= 0 && j < hist.length) v += hist[j] * Math.exp(-(d * d) / (2 * sigma * sigma));
            }
            return v;
        });
        const highest = Math.max(...smooth);
        const center = (hist.length - 1) / 2;
        let best = -1;
        for (let i = 0; i < smooth.length; i++) {
            const peak = smooth[i] >= TRACE_PEAK_RATIO * highest && (i === 0 || smooth[i] >= smooth[i - 1])
                && (i === smooth.length - 1 || smooth[i] >= smooth[i + 1]);
            if (peak && (best < 0 || Math.abs(i - center) < Math.abs(best - center))) best = i;
        }
        const half = Math.round(TRACE_PEAK_M / TRACE_BIN_M);
        let weight = 0;
        let sum = 0;
        for (let j = Math.max(0, best - half); j <= Math.min(hist.length - 1, best + half); j++) {
            weight += hist[j];
            sum += hist[j] * (j * TRACE_BIN_M - TRACE_SEARCH_M);
        }
        const share = weight / total;
        const offset = sum / weight;
        if (share < TRACE_MIN_SHARE || Math.abs(offset) > TRACE_SEARCH_M - TRACE_PEAK_M) return { offset: null, pixels: total, share };
        return { offset, pixels: total, share };
    }

    /**
     * Measures how far the GPS traces lie from the polyline `coords` (A to B), read from WME's GPS layer tiles
     * (arrows whose hue is their heading). Samples every TRACE_SAMPLE_M, the tangent taken between the neighbouring
     * samples; at each one, the pixels within the window along the line (TRACE_WINDOW_M, shortened in curves down to
     * TRACE_WINDOW_MIN_M so that the curve drifts at most TRACE_CURVE_BLUR_M from the tangent) and TRACE_SEARCH_M
     * across it whose heading is within TRACE_HUE_TOLERANCE_DEG (plus the turn along the window) of
     * an allowed direction (`headings`: 0 = A to B, 180 = B to A, relative to the local bearing) make one
     * cross-track histogram per direction. The sample's offset (meters, positive to the left of A to B) is the
     * mean of the directions' peaks, null unless every direction has one (a two-way road is centered between its
     * lanes, never moved onto one of them). Local equirectangular projection around the first point.
     * `onProgress(fraction)` (optional) follows the tiles read (first 70%) then the samples measured; the measure
     * yields to the browser now and then so that a progress bar is repainted.
     * Returns { samples: [{ xy, normal, offset, lanes }], toLonLat }. Throws { traceRefusal } past TRACE_MAX_TILES,
     * and network errors.
     */
    async function measureTraces(coords, headings, template, onProgress = () => {}) {
        const rad = Math.PI / 180;
        const { toXY, toLonLat } = localFrame(coords[0]);
        const pts = [];
        for (const c of coords.map(toXY)) {
            const last = pts[pts.length - 1];
            if (!last || Math.hypot(c[0] - last[0], c[1] - last[1]) > 1e-6) pts.push(c);
        }
        const cum = [0];
        for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
        const length = cum[cum.length - 1];
        const n = Math.max(1, Math.ceil(length / TRACE_SAMPLE_M));
        const positions = [];
        let piece = 1;
        for (let i = 0; i <= n; i++) {
            const at = (length * i) / n;
            while (piece < pts.length - 1 && cum[piece] < at) piece++;
            const [a, b] = [pts[piece - 1], pts[piece]];
            const k = Math.min(1, Math.max(0, (at - cum[piece - 1]) / (cum[piece] - cum[piece - 1])));
            positions.push([a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]);
        }
        // Tangent from the neighbouring samples (no jump at a shape point); curvature from the turn between them.
        const direction = (a, b) => {
            const d = Math.hypot(b[0] - a[0], b[1] - a[1]);
            return [(b[0] - a[0]) / d, (b[1] - a[1]) / d];
        };
        const turn = positions.map((p, i) => {
            if (i === 0 || i === n) return 0;
            const [u, v] = [direction(positions[i - 1], p), direction(p, positions[i + 1])];
            return Math.acos(Math.min(1, Math.max(-1, u[0] * v[0] + u[1] * v[1]))) / (length / n);
        });
        const samples = positions.map((xy, i) => {
            const tangent = direction(positions[Math.max(0, i - 1)], positions[Math.min(n, i + 1)]);
            const curvature = Math.max(turn[Math.max(0, i - 1)], turn[i], turn[Math.min(n, i + 1)]);
            const window = curvature > 0
                ? Math.min(TRACE_WINDOW_M, Math.max(TRACE_WINDOW_MIN_M, Math.sqrt((2 * TRACE_CURVE_BLUR_M) / curvature)))
                : TRACE_WINDOW_M;
            const lonLat = toLonLat(xy);
            const mpp = Math.cos(lonLat[1] * rad) * 2 * Math.PI * WEB_MERCATOR_RADIUS_M / TRACE_WORLD_PX;
            return {
                xy, tangent, normal: [-tangent[1], tangent[0]], pixel: toWorldPixel(lonLat), mpp, window,
                hueTolerance: TRACE_HUE_TOLERANCE_DEG + (curvature * window) / rad,
            };
        });

        // Tiles covering every sample's window, all read before measuring.
        const tileKeys = new Set();
        for (const s of samples) {
            const r = Math.hypot(TRACE_WINDOW_M, TRACE_SEARCH_M) / s.mpp + 1;
            for (let ty = Math.floor((s.pixel[1] - r) / TRACE_TILE_PX); ty <= Math.floor((s.pixel[1] + r) / TRACE_TILE_PX); ty++) {
                for (let tx = Math.floor((s.pixel[0] - r) / TRACE_TILE_PX); tx <= Math.floor((s.pixel[0] + r) / TRACE_TILE_PX); tx++) tileKeys.add(`${tx}/${ty}`);
            }
        }
        if (tileKeys.size > TRACE_MAX_TILES) throw { traceRefusal: 'tooManyTiles' };
        let read = 0;
        const tilesStart = performance.now();
        const tiles = new Map(await Promise.all([...tileKeys].map(async (key) => {
            const [tx, ty] = key.split('/').map(Number);
            const data = await gpsTile(template, tx, ty);
            onProgress((0.7 * ++read) / tileKeys.size);
            return [key, data];
        })));
        if (traceTiming) traceTiming.tiles += performance.now() - tilesStart;

        const bins = Math.round((2 * TRACE_SEARCH_M) / TRACE_BIN_M) + 1;
        let busy = performance.now();
        for (const [index, s] of samples.entries()) {
            if (index % 10 === 0) {
                onProgress(0.7 + (0.3 * index) / samples.length);
                const pause = performance.now();
                if (traceTiming) traceTiming.measure += pause - busy;
                await new Promise((resolve) => setTimeout(resolve, 0));
                busy = performance.now();
                if (traceTiming) traceTiming.yields += busy - pause;
            }
            const hist = headings.map(() => new Float64Array(bins));
            const pixels = traceHistograms(s, headings, tiles, hist);
            if (traceTiming) traceTiming.pixels += pixels;
            s.hist = hist; // read by the direction analysis (measureDirections)
            s.lanes = hist.map((h) => tracePeak(h, (TRACE_MIN_PIXELS * s.window) / TRACE_WINDOW_M));
            s.offset = s.lanes.every((l) => l.offset != null) ? s.lanes.reduce((sum, l) => sum + l.offset, 0) / s.lanes.length : null;
        }
        if (traceTiming) {
            traceTiming.measure += performance.now() - busy;
            traceTiming.samples += samples.length;
        }
        return { samples, toLonLat };
    }

    /** East offsets `e` (meters) where |e * coef + constant| <= limit: [lo, hi], unbounded when coef is 0, null when empty. */
    function bandRange(coef, constant, limit) {
        if (Math.abs(coef) < 1e-12) return Math.abs(constant) <= limit ? [-Infinity, Infinity] : null;
        const a = (-limit - constant) / coef;
        const b = (limit - constant) / coef;
        return a < b ? [a, b] : [b, a];
    }

    /**
     * Fills the cross-track histograms `hist` (one per heading) of the sample `s` from the tiles (measureTraces).
     * Hot loop: each row only walks the pixels of the band (s.window along, TRACE_SEARCH_M across), widened by one
     * pixel on each side and then tested exactly, and looks its tile up once per tile it crosses. Returns the number
     * of pixels read.
     */
    function traceHistograms(s, headings, tiles, hist) {
        const rad = Math.PI / 180;
        const bearing = (Math.atan2(s.tangent[0], s.tangent[1]) / rad + 360) % 360;
        const target0 = bearing + headings[0];
        const target1 = headings.length > 1 ? bearing + headings[1] : NaN;
        const [hist0, hist1] = hist;
        const tolerance = s.hueTolerance;
        const [px, py] = s.pixel;
        const { mpp, window } = s;
        const [t0, t1] = s.tangent;
        const [n0, n1] = s.normal;
        const r = Math.ceil(Math.hypot(window, TRACE_SEARCH_M) / mpp);
        const xMin = Math.floor(px - r);
        const xMax = Math.ceil(px + r);
        let pixels = 0;
        for (let y = Math.floor(py - r); y <= Math.ceil(py + r); y++) {
            const north = (py - y - 0.5) * mpp;
            const along = bandRange(t0, north * t1, window);
            const across = bandRange(n0, north * n1, TRACE_SEARCH_M);
            if (!along || !across) continue;
            const lo = Math.max(along[0], across[0]);
            const hi = Math.min(along[1], across[1]);
            if (lo > hi) continue;
            const xFrom = Math.max(xMin, Math.floor(lo / mpp + px - 0.5) - 1);
            const xTo = Math.min(xMax, Math.ceil(hi / mpp + px - 0.5) + 1);
            const ty = Math.floor(y / TRACE_TILE_PX);
            const rowBase = (y - ty * TRACE_TILE_PX) * TRACE_TILE_PX;
            for (let x = xFrom; x <= xTo;) {
                const tx = Math.floor(x / TRACE_TILE_PX);
                const xOrigin = tx * TRACE_TILE_PX;
                const tileEnd = Math.min(xTo, xOrigin + TRACE_TILE_PX - 1);
                const data = tiles.get(`${tx}/${ty}`);
                if (data) {
                    for (let xx = x; xx <= tileEnd; xx++) {
                        const east = (xx + 0.5 - px) * mpp;
                        if (Math.abs(east * t0 + north * t1) > window) continue;
                        const off = east * n0 + north * n1;
                        if (Math.abs(off) > TRACE_SEARCH_M) continue;
                        pixels++;
                        const o = (rowBase + xx - xOrigin) * 4;
                        if (data[o + 3] < 128) continue;
                        const hue = pixelHue(data[o], data[o + 1], data[o + 2]);
                        if (hue < 0) continue;
                        const bin = Math.round((off + TRACE_SEARCH_M) / TRACE_BIN_M);
                        if (headingGap(hue, target0) <= tolerance) hist0[bin]++;
                        if (hist1 && headingGap(hue, target1) <= tolerance) hist1[bin]++;
                    }
                }
                x = tileEnd + 1;
            }
        }
        return pixels;
    }

    /**
     * Offsets of every sample: the missing ones interpolated between their measured neighbours (the nearest one past
     * the ends), then smoothed so that the GPS noise never bends the segment into waves. The smoothing (whittakerSmooth)
     * penalizes the curvature of the offsets only: a shift or a rotation of the segment costs nothing, bends shorter
     * than TRACE_SMOOTH_WAVELENGTH_M are flattened. When the smoothed offsets stay within TRACE_TOLERANCE_M of their
     * straight-line fit (linearFit), the straight-line fit is used: the segment keeps its shape and is only shifted and
     * rotated, its shape changes only where the traces really demand it.
     */
    function fillTraceOffsets(raw) {
        const known = raw.map((v, i) => (v == null ? -1 : i)).filter((i) => i >= 0);
        const filled = raw.map((v, i) => {
            if (v != null) return v;
            const before = known.filter((k) => k < i).pop();
            const after = known.find((k) => k > i);
            if (before == null) return raw[after];
            if (after == null) return raw[before];
            return raw[before] + (raw[after] - raw[before]) * (i - before) / (after - before);
        });
        const weights = raw.map((v) => (v == null ? TRACE_FILLED_WEIGHT : 1));
        const lambda = (TRACE_SMOOTH_WAVELENGTH_M / (2 * Math.PI * TRACE_SAMPLE_M)) ** 4;
        const smooth = whittakerSmooth(filled, weights, lambda);
        const linear = linearFit(filled, weights);
        return smooth.every((v, i) => Math.abs(v - linear[i]) <= TRACE_TOLERANCE_M) ? linear : smooth;
    }

    /** Weighted least-squares straight line through the values (index as abscissa), evaluated at every index. */
    function linearFit(values, weights) {
        let sw = 0, sx = 0, sy = 0, sxx = 0, sxy = 0;
        values.forEach((y, x) => {
            const w = weights[x];
            sw += w; sx += w * x; sy += w * y; sxx += w * x * x; sxy += w * x * y;
        });
        const det = sw * sxx - sx * sx;
        const slope = Math.abs(det) < 1e-12 ? 0 : (sw * sxy - sx * sy) / det;
        const intercept = (sy - slope * sx) / sw;
        return values.map((_, x) => intercept + slope * x);
    }

    /**
     * Whittaker smoother: the values z minimizing sum(w_i (z_i - y_i)^2) + lambda * sum((z_{i-1} - 2 z_i + z_{i+1})^2).
     * Only the second differences are penalized, so a straight line (shift and rotation of the segment) passes
     * unchanged. Solves the pentadiagonal system (W + lambda D'D) z = W y by banded Gaussian elimination (symmetric
     * positive definite, no pivoting needed).
     */
    function whittakerSmooth(values, weights, lambda) {
        const n = values.length;
        if (n < 3) return values.slice();
        // band[i][k] holds A[i][i + k - 2], k = 0..4.
        const band = values.map(() => new Float64Array(5));
        const rhs = values.map((v, i) => weights[i] * v);
        weights.forEach((w, i) => { band[i][2] += w; });
        const c = [1, -2, 1];
        for (let r = 0; r + 2 < n; r++) {
            for (let a = 0; a < 3; a++) for (let b = 0; b < 3; b++) band[r + a][b - a + 2] += lambda * c[a] * c[b];
        }
        for (let i = 0; i < n; i++) {
            const pivot = band[i][2];
            for (let j = i + 1; j <= Math.min(n - 1, i + 2); j++) {
                const factor = band[j][i - j + 2] / pivot;
                if (!factor) continue;
                for (let col = i; col <= Math.min(n - 1, i + 2); col++) band[j][col - j + 2] -= factor * band[i][col - i + 2];
                rhs[j] -= factor * rhs[i];
            }
        }
        const z = new Array(n);
        for (let i = n - 1; i >= 0; i--) {
            let sum = rhs[i];
            for (let col = i + 1; col <= Math.min(n - 1, i + 2); col++) sum -= band[i][col - i + 2] * z[col];
            z[i] = sum / band[i][2];
        }
        return z;
    }

    /**
     * Fits the polyline `coords` on the GPS traces: measures (measureTraces), moves every sample by its offset
     * (fillTraceOffsets), then measures again along the moved line, up to TRACE_PASSES times or until the remaining
     * offset is under TRACE_CONVERGED_M: a segment cutting a curve gets its tangents and normals right from the second
     * pass on (checked in WME on curves shifted 4 m: mean gap to the traces ~1.5 m after one pass, ~0.5 m after three).
     * The first pass is refused (null max, `jumps`) when its measures jump by more than TRACE_JUMP_M between neighbours
     * on more than TRACE_MAX_JUMPS of them (seen under the stacked ramps of an interchange).
     * The previous line is kept when a later pass has too few traces, does not reduce the remaining offset, or would
     * move a point further than TRACE_MAX_SHIFT_M from the original line (drifting toward another road). Returns { coverage, mean, max } of the first
     * pass (null mean/max when it has too few traces) and `line` (dense, one point per sample; null when the first
     * pass is within TRACE_TOLERANCE_M: already aligned). `onProgress(fraction)` follows the passes.
     */
    async function fitTraces(coords, headings, template, onProgress = () => {}) {
        let line = coords;
        let first = null;
        let previous = Infinity;
        for (let pass = 0; pass < TRACE_PASSES; pass++) {
            const m = await measureTraces(line, headings, template, (f) => onProgress((pass + f) / TRACE_PASSES));
            const raw = m.samples.map((s) => s.offset);
            const coverage = raw.filter((v) => v != null).length / raw.length;
            if (coverage < TRACE_MIN_COVERAGE) {
                if (!first) return { coverage, mean: null, max: null, samples: raw.length, line: null };
                break;
            }
            if (!first) {
                // Measures jumping from one road to another (stacked or parallel ramps): no reliable line.
                const known = raw.filter((v) => v != null);
                const jumps = known.filter((v, i) => i > 0 && Math.abs(v - known[i - 1]) > TRACE_JUMP_M).length;
                if (jumps > TRACE_MAX_JUMPS * known.length) return { coverage, mean: null, max: null, samples: raw.length, line: null, jumps };
            }
            const offsets = fillTraceOffsets(raw);
            const max = Math.max(...offsets.map(Math.abs));
            if (!first) {
                first = { coverage, mean: offsets.reduce((a, b) => a + Math.abs(b), 0) / offsets.length, max, samples: raw.length, passes: 1 };
                if (max <= TRACE_TOLERANCE_M) return { ...first, line: null };
            } else if (max >= previous) break;
            const next = m.samples.map((s, i) => m.toLonLat([s.xy[0] + s.normal[0] * offsets[i], s.xy[1] + s.normal[1] * offsets[i]]));
            if (next.some((p) => distanceToLine(p, coords) > TRACE_MAX_SHIFT_M)) break;
            line = next;
            previous = max;
            first.passes = pass + 1;
            if (max <= TRACE_CONVERGED_M) break;
        }
        onProgress(1);
        // Every pass refused (first one included): nothing reliable to move the segment onto.
        if (line === coords) return { ...first, line: null, drifted: true };
        return { ...first, line };
    }

    /** Distance in meters from a position to a polyline (local equirectangular projection around the position). */
    function distanceToLine(p, line) {
        const { toXY: xy } = localFrame(p);
        let best = Infinity;
        for (let i = 1; i < line.length; i++) {
            const [a, b] = [xy(line[i - 1]), xy(line[i])];
            const [dx, dy] = [b[0] - a[0], b[1] - a[1]];
            const len2 = dx * dx + dy * dy;
            const t = len2 ? Math.max(0, Math.min(1, -(a[0] * dx + a[1] * dy) / len2)) : 0;
            best = Math.min(best, Math.hypot(a[0] + t * dx, a[1] + t * dy));
        }
        return best;
    }

    /**
     * Plans the alignment of the selected segments on the GPS traces (read-only). Each selected segment (never a
     * roundabout one, at least TRACE_MIN_LENGTH_M long) is measured by measureTraces in its allowed directions; a
     * segment with traces on less than TRACE_MIN_COVERAGE of its samples is left alone. A measured segment whose
     * offset stays within TRACE_TOLERANCE_M everywhere is already aligned. The others are rebuilt from the line fitted
     * on the traces (fitTraces, several passes for the curves), then simplified (douglasPeucker, TRACE_DP_EPSILON_M).
     * Their end nodes move by the mean of the moves wanted at that end by every measured selected segment (none for
     * an aligned one) (not a node of a roundabout, not under
     * TRACE_TOLERANCE_M); unselected segments connected to a moved node follow by that end. All-or-nothing like the
     * alignment: every moved node and every touched segment editable (saved ones visible), none shorter than
     * zero length. Returns { ids, moves, geoms: id -> { from, to }, stats: id -> { mean, max, coverage, before,
     * after }, maxOffset, log }, or { refusal (translated), why (English) }.
     */
    async function planTrace(sim, deleted) {
        const refuse = (key, ...args) => {
            const text = (messages) => {
                const v = messages.traceWhy[key];
                return typeof v === 'function' ? v(...args) : v;
            };
            return { refusal: text(MESSAGES[lang] ?? MESSAGES.en), why: text(MESSAGES.en) };
        };
        const result = { ids: [], moves: [], geoms: new Map(), stats: new Map(), maxOffset: null, log: [] };
        const selected = (await selectedSegmentIds()).filter((id) => !deleted.has(id));
        if (!selected.length) return result;
        const template = gpsTileUrlTemplate();
        if (!template) return refuse('noLayer');
        const progress = showProgress(t('traceProgress', 1, selected.length, 0));
        const timing = { tiles: 0, fetched: 0, cached: 0, measure: 0, yields: 0, samples: 0, pixels: 0 };
        traceTiming = timing;
        const start = performance.now();
        try {
            return await planTraceSegments(sim, selected, template, refuse, result, (index, fraction) => {
                progress.update(t('traceProgress', index + 1, selected.length, Math.round(fraction * 100)), (index + fraction) / selected.length);
            });
        } finally {
            traceTiming = null;
            progress.close();
            if (debugEnabled()) {
                const ms = (v) => `${Math.round(v)} ms`;
                console.log(`[${SCRIPT_ID}] debug: trace timing: total ${ms(performance.now() - start)}, tiles ${ms(timing.tiles)}`
                    + ` (${timing.fetched} downloaded, ${timing.cached} from the cache), pixel loop ${ms(timing.measure)}`
                    + ` (${timing.samples} samples, ${timing.pixels} pixels), yields ${ms(timing.yields)}`);
            }
        }
    }

    /** planTrace once the selection and the layer are known; `onProgress(segment index, fraction of that segment)`. */
    async function planTraceSegments(sim, selected, template, refuse, result, onProgress) {
        const measured = new Map();
        for (const [index, id] of selected.entries()) {
            onProgress(index, 0);
            const seg = sim.get(id);
            const skip = (why) => result.log.push(`segment ${id}: ignored (${why})`);
            if (!seg || seg.fromNodeId == null || seg.toNodeId == null) { skip('unknown segment or missing node'); continue; }
            if (seg.junctionId != null) { skip('roundabout segment'); continue; }
            if (seg.flagAttributes?.tunnel) { skip('tunnel, no GPS signal: the traces nearby belong to other roads'); continue; }
            if (seg.elevationLevel < 0) { skip(`elevation ${seg.elevationLevel}, below ground: the traces nearby belong to other roads`); continue; }
            const length = lineLength(seg.geometry);
            if (length < TRACE_MIN_LENGTH_M) { skip(`${length.toFixed(1)} m, too short to measure (< ${TRACE_MIN_LENGTH_M} m)`); continue; }
            const headings = seg.isTwoWay || (!seg.isAtoB && !seg.isBtoA) ? [0, 180] : seg.isAtoB ? [0] : [180];
            let fit;
            try {
                fit = await fitTraces(seg.geometry.coordinates, headings, template, (fraction) => onProgress(index, fraction));
            } catch (e) {
                if (e?.traceRefusal) return refuse(e.traceRefusal);
                console.warn(`[${SCRIPT_ID}] lecture des traces GPS impossible`, e);
                return refuse('fetchFailed');
            }
            const { coverage, mean, max, samples, line, passes } = fit;
            const directions = headings.length === 2 ? 'both directions' : 'its direction';
            if (fit.jumps != null) {
                skip(`the traces jump between roads (${fit.jumps} jumps over ${TRACE_JUMP_M} m in ${samples} samples): stacked or parallel roads`);
                continue;
            }
            if (max == null) {
                skip(`not enough GPS traces in ${directions}: ${Math.round(coverage * 100)}% of the ${samples} samples, ${Math.round(TRACE_MIN_COVERAGE * 100)}% needed`);
                continue;
            }
            if (fit.drifted) {
                skip(`the traces lead more than ${TRACE_MAX_SHIFT_M} m away from the segment (another road?)`);
                continue;
            }
            measured.set(id, { seg, line, mean, max, coverage });
            result.maxOffset = Math.max(result.maxOffset ?? 0, max);
            result.log.push(`segment ${id}: traces in ${directions} on ${Math.round(coverage * 100)}% of ${samples} samples, offset mean ${mean.toFixed(2)} m, max ${max.toFixed(2)} m`
                + (line ? `, to be moved onto the traces (${passes} pass(es))` : `, aligned (<= ${TRACE_TOLERANCE_M} m)`));
        }
        if (!measured.size) return refuse('noTraces');
        const corrected = [...measured.values()].filter((v) => v.line);
        if (!corrected.length) return result;

        // End nodes: mean of the moves every measured segment wants at that end (none for an aligned segment).
        const rad = Math.PI / 180;
        const shiftMeters = ([lon1, lat1], [lon2, lat2]) => [(lon2 - lon1) * rad * Math.cos(lat1 * rad) * EARTH_RADIUS_M, (lat2 - lat1) * rad * EARTH_RADIUS_M];
        const votes = new Map();
        const vote = (nodeId, shift) => {
            if (!votes.has(nodeId)) votes.set(nodeId, []);
            votes.get(nodeId).push(shift);
        };
        for (const { seg, line } of measured.values()) {
            const c = seg.geometry.coordinates;
            vote(seg.fromNodeId, line ? shiftMeters(c[0], line[0]) : [0, 0]);
            vote(seg.toNodeId, line ? shiftMeters(c[c.length - 1], line[line.length - 1]) : [0, 0]);
        }
        const targets = new Map();
        const touched = new Set(corrected.map((v) => v.seg.id));
        for (const nodeId of new Set(corrected.flatMap((v) => [v.seg.fromNodeId, v.seg.toNodeId]))) {
            const node = await nodeById(nodeId);
            if (!node) return refuse('locked', 'node', nodeId);
            const segmentIds = [...(node.connectedSegmentIds ?? [])];
            if (segmentIds.some((id) => sim.get(id)?.junctionId != null)) {
                result.log.push(`node ${nodeId}: not moved (roundabout node)`);
                continue;
            }
            const list = votes.get(nodeId);
            const east = list.reduce((a, v) => a + v[0], 0) / list.length;
            const north = list.reduce((a, v) => a + v[1], 0) / list.length;
            const distance = Math.hypot(east, north);
            if (distance <= TRACE_TOLERANCE_M) {
                result.log.push(`node ${nodeId}: not moved (${distance.toFixed(2)} m from the traces, <= ${TRACE_TOLERANCE_M} m)`);
                continue;
            }
            const [lon, lat] = node.geometry.coordinates;
            const to = [lon + east / (rad * Math.cos(lat * rad) * EARTH_RADIUS_M), lat + north / (rad * EARTH_RADIUS_M)];
            targets.set(nodeId, to);
            result.moves.push({ nodeId, from: node.geometry.coordinates, to, distance, segmentIds });
            for (const id of segmentIds) touched.add(id);
            result.log.push(`node ${nodeId}: moved ${distance.toFixed(2)} m onto the traces (segments [${segmentIds.join(', ')}] follow)`);
        }

        // New geometries: corrected segments rebuilt from their shifted samples, the others follow their moved nodes.
        const correctedById = new Map(corrected.map((v) => [v.seg.id, v]));
        for (const id of touched) {
            const seg = sim.get(id) ?? await segmentById(id);
            if (!seg) return refuse('locked', 'segment', id);
            const c = seg.geometry.coordinates;
            const start = targets.get(seg.fromNodeId) ?? c[0];
            const end = targets.get(seg.toNodeId) ?? c[c.length - 1];
            const v = correctedById.get(id);
            let to;
            if (v) {
                to = douglasPeucker([start, ...v.line.slice(1, -1), end], TRACE_DP_EPSILON_M);
                result.stats.set(id, { mean: v.mean, max: v.max, coverage: v.coverage, before: c.length, after: to.length });
            } else {
                to = [start, ...c.slice(1, -1), end];
            }
            if (lineLength({ coordinates: to }) <= ZERO_LENGTH_M) return refuse('shortSegment');
            result.geoms.set(id, { from: c, to });
        }

        const blocker = await nodeMoveBlocker(sim, touched, result.moves);
        if (blocker) return refuse('locked', blocker.kind, blocker.id);
        result.ids = [...touched];
        return result;
    }

    /**
     * Writes the planned GPS alignment: segments and nodes must be unchanged since the plan and still editable; every
     * touched segment and moved node is reserved at once before the first write. Moves the nodes (each move verified
     * by re-reading the node), then rewrites every touched segment with its planned geometry, its ends on the
     * re-read nodes.
     */
    async function traceSegments({ ids, moves, geoms }) {
        await writeNodeMoves({ ids, moves, geoms }, {
            label: 'alignement sur les traces GPS',
            reserve: true,
            nodeChange: 'traceNode',
            segmentChange: 'trace',
            coordsFor: plannedCoords(geoms),
        });
    }

    // ------------------------------------------------ direction analysis

    /** Direction of a segment as the SDK writes it ('A_TO_B', 'B_TO_A', 'TWO_WAY'), null when unknown. */
    function segmentDirection(s) {
        return s.isTwoWay ? 'TWO_WAY' : s.isAtoB ? 'A_TO_B' : s.isBtoA ? 'B_TO_A' : null;
    }

    /**
     * Trace pixels heading A to B (`forward`) and B to A (`backward`) along the polyline `coords`, from the histograms
     * of measureTraces (both directions): at each sample, the peak of the two directions together (tracePeak, the
     * nearest road wins) and the pixels within ANALYZE_BAND_M of it, so that the other side of a dual carriageway or
     * a parallel road is not counted. `coverage` = share of the samples with a peak. Throws like measureTraces.
     */
    async function measureDirections(coords, template, onProgress) {
        const { samples } = await measureTraces(coords, [0, 180], template, onProgress);
        const half = Math.round(ANALYZE_BAND_M / TRACE_BIN_M);
        let forward = 0;
        let backward = 0;
        let measured = 0;
        for (const s of samples) {
            const [h0, h1] = s.hist;
            const sum = h0.map((v, i) => v + h1[i]);
            const peak = tracePeak(sum, (TRACE_MIN_PIXELS * s.window) / TRACE_WINDOW_M);
            if (peak.offset == null) continue;
            const center = Math.round((peak.offset + TRACE_SEARCH_M) / TRACE_BIN_M);
            for (let j = Math.max(0, center - half); j <= Math.min(sum.length - 1, center + half); j++) {
                forward += h0[j];
                backward += h1[j];
            }
            measured++;
        }
        return { forward, backward, coverage: measured / samples.length, samples: samples.length };
    }

    /**
     * Direction problem of a measured segment, or null: `kind` (reversed, bothWays, oneWayOnly, unknown) and `fix`
     * (the direction the traces suggest). One-way: reversed from ANALYZE_REVERSE_SHARE of the traces the other way,
     * two-way from ANALYZE_BOTH_SHARE. Two-way: one-way when a direction is under ANALYZE_ONE_WAY_SHARE. Unknown
     * direction: always reported, one-way when the other direction is under ANALYZE_BOTH_SHARE.
     */
    function directionFinding(seg, { forward, backward }) {
        const back = backward / (forward + backward);
        switch (segmentDirection(seg)) {
            case 'A_TO_B':
                if (back >= ANALYZE_REVERSE_SHARE) return { kind: 'reversed', fix: 'B_TO_A' };
                return back >= ANALYZE_BOTH_SHARE ? { kind: 'bothWays', fix: 'TWO_WAY' } : null;
            case 'B_TO_A':
                if (1 - back >= ANALYZE_REVERSE_SHARE) return { kind: 'reversed', fix: 'A_TO_B' };
                return 1 - back >= ANALYZE_BOTH_SHARE ? { kind: 'bothWays', fix: 'TWO_WAY' } : null;
            case 'TWO_WAY':
                if (back <= ANALYZE_ONE_WAY_SHARE) return { kind: 'oneWayOnly', fix: 'A_TO_B' };
                return 1 - back <= ANALYZE_ONE_WAY_SHARE ? { kind: 'oneWayOnly', fix: 'B_TO_A' } : null;
            default:
                return { kind: 'unknown', fix: back < ANALYZE_BOTH_SHARE ? 'A_TO_B' : 1 - back < ANALYZE_BOTH_SHARE ? 'B_TO_A' : 'TWO_WAY' };
        }
    }

    /** Why a segment is not analyzed (English, for the debug log), or null. */
    function analysisSkip(seg) {
        if (seg.fromNodeId == null || seg.toNodeId == null) return 'missing node';
        if (seg.junctionId != null) return 'roundabout segment';
        if (ANALYZE_IGNORED_ROAD_TYPES.has(seg.roadType)) return `road type ${seg.roadType} (non-routable or ferry)`;
        if (seg.flagAttributes?.tunnel) return 'tunnel, no GPS signal';
        if (seg.elevationLevel < 0) return `elevation ${seg.elevationLevel}, below ground`;
        const length = lineLength(seg.geometry);
        if (length < TRACE_MIN_LENGTH_M) return `${length.toFixed(1)} m, too short to measure (< ${TRACE_MIN_LENGTH_M} m)`;
        return null;
    }

    /**
     * Segments to analyze: the selection, otherwise the segments visible in the map extent (at most
     * ANALYZE_MAX_SEGMENTS, nearest the map center first), minus those analysisSkip rejects.
     * Returns { segments, dropped, log }.
     */
    async function analysisTargets() {
        const selected = await selectedSegmentIds();
        const all = selected.length
            ? (await Promise.all(selected.map(segmentById))).filter(Boolean)
            : [...(await getVisibleSegments()).values()];
        const log = [];
        const kept = all.filter((seg) => {
            const why = analysisSkip(seg);
            if (why) log.push(`segment ${seg.id}: ignored (${why})`);
            return !why;
        });
        if (selected.length || kept.length <= ANALYZE_MAX_SEGMENTS) return { segments: kept, dropped: 0, log };
        let center = null;
        try {
            const e = await sdk.Map.getMapExtent();
            center = [(e[0] + e[2]) / 2, (e[1] + e[3]) / 2];
        } catch (e) { /* no extent: loading order */ }
        if (center) {
            const distance = new Map(kept.map((seg) => [seg.id, Math.min(...seg.geometry.coordinates.map((c) => haversine(center, c)))]));
            kept.sort((a, b) => distance.get(a.id) - distance.get(b.id));
        }
        return { segments: kept.slice(0, ANALYZE_MAX_SEGMENTS), dropped: kept.length - ANALYZE_MAX_SEGMENTS, log };
    }

    /**
     * Analyze button (read-only): measures the GPS traces of the selection (otherwise of the visible segments) by
     * heading and lists, in the panel, the segments whose direction does not match them (directionFinding). Each row
     * has its own fix button (fixDirection); nothing is written before it is clicked.
     */
    async function runAnalyze() {
        if (isModal()) return;
        hideShiftPanel();
        const template = gpsTileUrlTemplate();
        if (!template) {
            showToast(t('analyzeFailed', t('traceWhy').noLayer), 5000);
            return;
        }
        setBusy(true);
        hideReport();
        const progress = showProgress(t('analyzeProgress', 0, 0, 0));
        const findings = [];
        let measured = 0;
        let failed = false;
        let dropped = 0;
        const log = [];
        try {
            await refreshCountry();
            const targets = await analysisTargets();
            dropped = targets.dropped;
            log.push(...targets.log);
            const { segments } = targets;
            for (const [index, seg] of segments.entries()) {
                const update = (f) => progress.update(t('analyzeProgress', index + 1, segments.length, Math.round(f * 100)), (index + f) / segments.length);
                update(0);
                let m;
                try {
                    m = await measureDirections(seg.geometry.coordinates, template, update);
                } catch (e) {
                    if (e?.traceRefusal) {
                        log.push(`segment ${seg.id}: ignored (too long, more than ${TRACE_MAX_TILES} tiles)`);
                        continue;
                    }
                    console.warn(`[${SCRIPT_ID}] lecture des traces GPS impossible`, e);
                    failed = true;
                    break;
                }
                const total = m.forward + m.backward;
                const shares = total ? `A->B ${Math.round((100 * m.forward) / total)}%, B->A ${Math.round((100 * m.backward) / total)}%` : 'no trace';
                if (m.coverage < ANALYZE_MIN_COVERAGE || total < ANALYZE_MIN_PIXELS) {
                    log.push(`segment ${seg.id}: not enough traces (${Math.round(m.coverage * 100)}% of ${m.samples} samples, ${total} pixels; `
                        + `${Math.round(ANALYZE_MIN_COVERAGE * 100)}% and ${ANALYZE_MIN_PIXELS} needed)`);
                    continue;
                }
                measured++;
                const finding = directionFinding(seg, m);
                log.push(`segment ${seg.id}: direction ${segmentDirection(seg) ?? 'unknown'}, traces ${shares}`
                    + (finding ? ` -> ${finding.kind}, fix ${finding.fix}` : ' -> consistent'));
                if (!finding) continue;
                const locked = await canModify(seg, DIRECTION_PERMISSIONS) ? null : lastRefusal || 'refused';
                findings.push({
                    id: seg.id, ...finding, current: segmentDirection(seg), forward: m.forward, backward: m.backward,
                    length: lineLength(seg.geometry), name: await segmentName(seg.id), locked,
                });
            }
        } catch (e) {
            console.error(`[${SCRIPT_ID}] erreur de l'analyse`, e);
            failed = true;
        } finally {
            progress.close();
            setBusy(false);
        }
        if (debugEnabled()) for (const line of log) console.log(`[${SCRIPT_ID}] debug: analyze: ${line}`);
        if (!findings.length) {
            if (failed) showToast(t('analyzeFailed', t('traceWhy').fetchFailed), 5000);
            else showToast(measured ? t('analyzeNothing', measured) : t('analyzeNoSegment'), 5000);
            return;
        }
        findings.sort((a, b) => a.name.localeCompare(b.name) || a.id - b.id);
        showAnalysis(findings, measured, dropped);
    }

    /**
     * Panel of the analysis: the table of the inconsistent segments and notes. No halo around the listed segments:
     * only the row under the mouse gets one (showHoverHalo). `keepPos`: redrawn in place (after a save).
     */
    function showAnalysis(findings, measured, dropped, keepPos = false) {
        const pos = reportPos;
        const notes = [{ text: t('analyzeStats', measured) }];
        if (dropped) notes.push({ text: t('analyzeLimit', ANALYZE_MAX_SEGMENTS, dropped) });
        showPanel(t('analyzeTitle', findings.length), [], null, notes, [{ label: t('close'), onClick: hideReport }],
            directionTable(findings));
        // Not modal (it writes nothing until a fix is clicked): the map can be moved and edited while it stays
        // open. Small, in the top right corner, so that it hides as little of the map as possible.
        reportModal = false;
        updateModal();
        reportPanel.style.maxWidth = 'min(460px, calc(100vw - 8px))';
        reportPos = keepPos && pos ? pos : { left: window.innerWidth, top: 70 };
        positionReportPanel();
        analysisShown = { findings, measured, dropped };
    }

    /** After a save: the analysis stays open, without the segments fixed since (closed when none is left). */
    function pruneAnalysisAfterSave() {
        if (!analysisShown || reportPanel?.style.display !== 'block') return;
        const { findings, measured, dropped } = analysisShown;
        const left = findings.filter((f) => !f.fixed);
        if (left.length === findings.length) return;
        if (!left.length) hideReport();
        else showAnalysis(left, measured, dropped, true);
    }

    /**
     * Table of the analysis, one row per segment: name, id, length, current direction, what the traces show and a
     * fix button (disabled when the segment is not editable). Hovering a row draws the red halo around the segment,
     * a click centers the map on it and selects it.
     */
    function directionTable(findings) {
        const scroller = document.createElement('div');
        Object.assign(scroller.style, { maxHeight: 'min(260px, 40vh)', overflowY: 'auto', marginTop: '2px', border: '1px solid var(--gf-table-border)' });
        const table = document.createElement('table');
        Object.assign(table.style, { width: '100%', borderCollapse: 'collapse', font: '11px sans-serif' });
        const cellStyle = { padding: '2px 4px', borderBottom: '1px solid var(--gf-row-border)', textAlign: 'left', verticalAlign: 'top' };
        const head = table.createTHead().insertRow();
        for (const text of t('analyzeHeaders')) {
            const th = document.createElement('th');
            th.textContent = text;
            Object.assign(th.style, cellStyle, { position: 'sticky', top: '0', background: 'var(--gf-th-bg)' });
            head.appendChild(th);
        }
        const names = t('directionNames');
        const tbody = table.createTBody();
        for (const f of findings) {
            const row = tbody.insertRow();
            row.title = `${t('savedSelect')} (${f.id})`;
            row.style.cursor = 'pointer';
            row.addEventListener('click', () => {
                centerOnSegment(f.id);
                selectSegments([f.id]);
            });
            row.addEventListener('mouseenter', () => {
                row.style.background = 'var(--gf-row-hover)';
                showHoverHalo(f.id);
            });
            row.addEventListener('mouseleave', () => {
                row.style.background = '';
                showHoverHalo(null);
            });
            const total = f.forward + f.backward;
            const values = [f.name, f.id >= 0 ? String(f.id) : t('tableNew'), formatLength(f.length), names[f.current ?? 'unknown']];
            values.forEach((text, i) => {
                const cell = row.insertCell();
                cell.textContent = text;
                Object.assign(cell.style, cellStyle);
                if (i > 0) cell.style.whiteSpace = 'nowrap';
                if (i === 1 || i === 2) cell.style.textAlign = 'right';
            });
            const traces = row.insertCell();
            Object.assign(traces.style, cellStyle);
            for (const text of [t('analyzeKind')[f.kind], t('analyzeShares', Math.round((100 * f.forward) / total), Math.round((100 * f.backward) / total))]) {
                const line = document.createElement('div');
                line.textContent = text;
                traces.appendChild(line);
            }
            const action = row.insertCell();
            Object.assign(action.style, cellStyle, { whiteSpace: 'nowrap', textAlign: 'center' });
            const button = document.createElement('button');
            button.textContent = t('analyzeFix');
            Object.assign(button.style, BTN_STYLE, { height: '22px', padding: '0 8px', border: '1px solid var(--gf-accent)', borderRadius: '4px', color: 'var(--gf-accent)' });
            button.title = f.locked ? t('analyzeLocked') : t('analyzeFixTitle', names[f.fix]);
            button.disabled = Boolean(f.locked);
            if (f.locked) button.style.opacity = '0.45';
            button.addEventListener('click', async (e) => {
                e.stopPropagation();
                button.disabled = true;
                if (!(await fixDirection(f))) {
                    button.disabled = false;
                    return;
                }
                f.fixed = true;
                const done = document.createElement('span');
                done.textContent = `✓ ${t('analyzeFixed')}`;
                done.style.color = 'var(--gf-note)';
                action.replaceChildren(done);
                row.style.opacity = '0.6';
            });
            action.appendChild(button);
        }
        scroller.appendChild(table);
        return scroller;
    }

    /**
     * Fix button of the analysis: sets the direction the traces suggest on one segment. Re-checks that the segment
     * still has the analyzed direction and is editable (canModify, DIRECTION_PERMISSIONS), reserves its edit (cap),
     * writes it, and verifies it by re-reading the segment. The write is flagged as the script's (rollback button).
     * Returns true on success.
     */
    async function fixDirection(f) {
        const seg = await segmentById(f.id);
        if (!seg || segmentDirection(seg) !== f.current) {
            showToast(t('analyzeChanged', f.id), 4000);
            return false;
        }
        if (!(await canModify(seg, DIRECTION_PERMISSIONS))) {
            showToast(t('analyzeLockedToast', f.id), 4000);
            return false;
        }
        await refreshCountry();
        quotaBlocked = false;
        cleanRunning = true;
        runLog = new Map();
        try {
            if (!reserveEdits([editKey(f.id)])) return false;
            // The SDK has no updateDirection: the direction is an updateSegment attribute.
            await sdk.DataModel.Segments.updateSegment({ segmentId: f.id, direction: f.fix });
            // Never count a success without checking it.
            const after = await segmentById(f.id);
            if (!after || segmentDirection(after) !== f.fix) {
                console.warn(`[${SCRIPT_ID}] segment ${f.id} : sens toujours ${after ? segmentDirection(after) : '?'} après l'écriture de ${f.fix}`);
                showToast(t('analyzeFixFailed', f.id), 4000);
                return false;
            }
            logChange('direction', [f.id]);
            return true;
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] sens du segment ${f.id} non modifié`, e);
            showToast(t('analyzeFixFailed', f.id), 4000);
            return false;
        } finally {
            runLog = null;
            cleanRunning = false;
            updateQuotaLabel();
        }
    }

    /**
     * Ids of every segment of the roundabout `junctionId`: from `Junctions.getById` when the SDK has it (null if one
     * of them is not loaded, so that a roundabout is never moved in part), otherwise the loaded segments carrying
     * that junction id.
     */
    async function roundaboutSegmentIds(junctionId, sim) {
        let ids = null;
        try {
            ids = (await sdk.DataModel.Junctions?.getById({ junctionId }))?.segmentIds ?? null;
        } catch (e) { /* no junction model: loaded segments below */ }
        if (ids?.length) return ids.every((id) => sim.has(id)) ? [...ids] : null;
        const loaded = [...sim.values()].filter((s) => s.junctionId === junctionId).map((s) => s.id);
        return loaded.length ? loaded : null;
    }

    /**
     * Plans the clone of the selection (read-only): copies of the selected segments, every point shifted by
     * CLONE_OFFSET_M to the east when the selection is rather vertical (sum of the north-south extents of its edges
     * larger than the east-west one, local equirectangular projection), to the south otherwise; the same offset for
     * every copy. `addSegment` never connects a new segment to anything, so the copies are connected with the SDK
     * splits instead: the selection is cut into chains (segments joined end to end through the nodes they share;
     * at a node shared by 3 or 4 selected segments, the straightest pairs go through it), each chain is created as
     * one segment then split at its inner nodes (`cuts`: the two pieces share the new node). At such a junction, the
     * chains are joined by `addIntersection`; a chain ending there is first extended by CLONE_EXTENSION_M past the node
     * (`extensions`) so that it crosses the other one, the extension being deleted afterwards. A closed loop keeps one
     * unconnected point (where it starts). Refused when a selected segment belongs to a roundabout or ends on itself,
     * when more than 4 selected segments share a node, or when a copy's end lands within CLONE_NODE_CLEARANCE_M of an
     * existing node (it must never touch existing segments). The originals are never modified: no rights are needed.
     * Returns { ids (originals), offset, chains: [{ coords, segIds }], cuts: [point], junctions: [{ nodeId, point,
     * extensions: [point] }], pieces: [{ sourceId, first, last }], log }, or { refusal (translated), why (English) }.
     */
    async function planClone(sim, deleted) {
        const refuse = (key, ...args) => {
            const text = (messages) => {
                const v = messages.cloneWhy[key];
                return typeof v === 'function' ? v(...args) : v;
            };
            return { refusal: text(MESSAGES[lang] ?? MESSAGES.en), why: text(MESSAGES.en) };
        };
        const result = { ids: [], offset: null, chains: [], cuts: [], junctions: [], pieces: [], log: [] };
        const selected = (await selectedSegmentIds()).filter((id) => !deleted.has(id) && sim.has(id));
        if (!selected.length) return result;
        const segs = selected.map((id) => sim.get(id));
        const onRoundabout = segs.find((s) => s.junctionId != null);
        if (onRoundabout) return refuse('roundabout', onRoundabout.id);
        const selfLoop = segs.find((s) => s.fromNodeId == null || s.toNodeId == null || s.fromNodeId === s.toNodeId);
        if (selfLoop) return refuse('selfLoop', selfLoop.id);

        const rad = Math.PI / 180;
        const lat0 = segs.reduce((sum, s) => sum + s.geometry.coordinates[0][1], 0) / segs.length;
        const { kx, ky } = localFrame([0, lat0]);
        let dx = 0;
        let dy = 0;
        for (const s of segs) {
            const c = s.geometry.coordinates;
            for (let i = 1; i < c.length; i++) {
                dx += Math.abs(c[i][0] - c[i - 1][0]) * kx;
                dy += Math.abs(c[i][1] - c[i - 1][1]) * ky;
            }
        }
        const vertical = dy > dx;
        const offset = vertical
            ? { dir: 'right', distance: CLONE_OFFSET_M, east: CLONE_OFFSET_M, north: 0 }
            : { dir: 'down', distance: CLONE_OFFSET_M, east: 0, north: -CLONE_OFFSET_M };
        const move = ([lon, lat]) => [lon + offset.east / kx, lat + offset.north / ky];
        result.log.push(`selection rather ${vertical ? 'vertical' : 'horizontal'} (north-south ${dy.toFixed(1)} m, east-west ${dx.toFixed(1)} m): copies ${CLONE_OFFSET_M} m ${vertical ? 'east (right)' : 'south (down)'}`);

        // Shifted coordinates of a segment, oriented away from one of its nodes.
        const shifted = new Map(segs.map((s) => [s.id, s.geometry.coordinates.map(move)]));
        const from = (id, nodeId) => {
            const c = shifted.get(id);
            return sim.get(id).fromNodeId === nodeId ? c : [...c].reverse();
        };
        for (const s of segs) {
            const c = shifted.get(s.id);
            result.pieces.push({ sourceId: s.id, first: c[0], last: c[c.length - 1] });
        }

        // A copy's end on (or very near) an existing node could be connected to it: refused.
        let nodes = [];
        try {
            nodes = (await sdk.DataModel.Nodes.getAll()).filter((n) => n?.geometry);
        } catch (e) { /* nodes unreadable: checked again after each creation */ }
        for (const { sourceId, first, last } of result.pieces) {
            for (const end of [first, last]) {
                const near = nodes.find((n) => haversine(n.geometry.coordinates, end) < CLONE_NODE_CLEARANCE_M);
                if (near) return refuse('nearNode', sourceId, near.id);
            }
        }

        // Selected segments at each node, and how they pass through it (partner = the segment the chain goes on with).
        const arms = new Map();
        for (const s of segs) {
            for (const nodeId of [s.fromNodeId, s.toNodeId]) {
                if (!arms.has(nodeId)) arms.set(nodeId, []);
                arms.get(nodeId).push(s.id);
            }
        }
        const partner = new Map(); // `${nodeId}:${segId}` -> segId
        const pair = (nodeId, a, b) => {
            partner.set(`${nodeId}:${a}`, b);
            partner.set(`${nodeId}:${b}`, a);
        };
        // Direction leaving the node along a segment (meters), towards its first point distinct from the node.
        const heading = (id, nodeId) => {
            const c = from(id, nodeId);
            const next = c.find((p) => haversine(p, c[0]) > 0.01) ?? c[c.length - 1];
            return [(next[0] - c[0][0]) * kx, (next[1] - c[0][1]) * ky];
        };
        const angle = (nodeId, a, b) => {
            const [ax, ay] = heading(a, nodeId);
            const [bx, by] = heading(b, nodeId);
            const cos = (ax * bx + ay * by) / ((Math.hypot(ax, ay) * Math.hypot(bx, by)) || 1);
            return Math.acos(Math.max(-1, Math.min(1, cos))) / rad;
        };
        const junctionByNode = new Map();
        for (const [nodeId, list] of arms) {
            if (list.length === 1) continue;
            const point = from(list[0], nodeId)[0];
            if (list.length === 2) {
                pair(nodeId, list[0], list[1]);
                result.cuts.push(point);
                continue;
            }
            if (list.length > 4) return refuse('junction', nodeId);
            const [a, b, c, d] = list;
            if (list.length === 3) {
                // The straightest pair goes through, the third segment ends at the node.
                const [best] = [[a, b], [a, c], [b, c]].sort((p, q) => angle(nodeId, ...q) - angle(nodeId, ...p));
                pair(nodeId, ...best);
            } else {
                const [best] = [[[a, b], [c, d]], [[a, c], [b, d]], [[a, d], [b, c]]]
                    .sort((p, q) => (angle(nodeId, ...q[0]) + angle(nodeId, ...q[1])) - (angle(nodeId, ...p[0]) + angle(nodeId, ...p[1])));
                for (const [x, y] of best) pair(nodeId, x, y);
            }
            const junction = { nodeId, point, extensions: [] };
            junctionByNode.set(nodeId, junction);
            result.junctions.push(junction);
        }

        // Extension of a chain ending at a junction: CLONE_EXTENSION_M past the node, away from the chain.
        const extend = (nodeId, coords, atStart) => {
            const junction = junctionByNode.get(nodeId);
            const end = atStart ? coords[0] : coords[coords.length - 1];
            const inner = (atStart ? coords : [...coords].reverse()).find((p) => haversine(p, end) > 0.01);
            if (!junction || !inner) return;
            const ex = (end[0] - inner[0]) * kx;
            const ey = (end[1] - inner[1]) * ky;
            const k = CLONE_EXTENSION_M / (Math.hypot(ex, ey) || 1);
            const point = [end[0] + ex * k / kx, end[1] + ey * k / ky];
            junction.extensions.push(point);
            if (atStart) coords.unshift(point);
            else coords.push(point);
        };

        // Chains: from each segment end with no partner, following the partners; what is left forms closed loops.
        const used = new Set();
        const walk = (startId, startNode) => {
            const coords = [];
            const segIds = [];
            let id = startId;
            let nodeId = startNode;
            for (;;) {
                used.add(id);
                segIds.push(id);
                const c = from(id, nodeId);
                coords.push(...(coords.length ? c.slice(1) : c));
                nodeId = sim.get(id).fromNodeId === nodeId ? sim.get(id).toNodeId : sim.get(id).fromNodeId;
                const next = partner.get(`${nodeId}:${id}`);
                if (next == null || used.has(next)) break;
                id = next;
            }
            return { coords, segIds, startNode, endNode: nodeId };
        };
        for (const [nodeId, list] of arms) {
            for (const id of list) {
                if (used.has(id) || partner.has(`${nodeId}:${id}`)) continue;
                const chain = walk(id, nodeId);
                extend(chain.startNode, chain.coords, true);
                if (!partner.has(`${chain.endNode}:${chain.segIds[chain.segIds.length - 1]}`)) extend(chain.endNode, chain.coords, false);
                result.chains.push(chain);
            }
        }
        for (const s of segs) {
            if (used.has(s.id)) continue;
            const chain = walk(s.id, s.fromNodeId);
            result.chains.push(chain);
            result.log.push(`closed loop [${chain.segIds.join(', ')}]: its copy stays unconnected at node ${s.fromNodeId}`);
        }
        for (const { segIds, coords } of result.chains) result.log.push(`chain [${segIds.join(', ')}]: created as one segment (${coords.length} points), then cut at each of its ${segIds.length - 1} inner node(s)`);
        for (const { nodeId, extensions } of result.junctions) result.log.push(`node ${nodeId}: ${arms.get(nodeId).length} selected segments, copies joined by an intersection${extensions.length ? ` (${extensions.length} chain(s) extended by ${CLONE_EXTENSION_M} m, extension deleted)` : ''}`);
        Object.assign(result, { ids: selected, offset });
        return result;
    }

    /**
     * Writes a clone plan (see planClone). Every copy is reserved first (key `c<original id>`). Then: each chain is
     * created as one segment (`addSegment`, all with the same road type since `addIntersection` requires it), the
     * junctions are joined (`addIntersection` on the two copies passing through the node; on failure they are only
     * split there, unconnected), the copies are split at every inner node (`splitSegment`), the extensions are deleted,
     * and each piece gets the attributes of its original (`copySegmentAttributes`, reversed when the piece runs the
     * other way). The copies are found by id (negative ids absent before the run), never through the return values.
     * A copy connected to anything but other copies cancels the whole clone (every copy deleted). The ids of the
     * copies are stored in `step.created` (selected at the end of the run).
     */
    async function cloneSegments(step) {
        step.created = [];
        if (!reserveEdits(step.ids.map((id) => `c${id}`))) return;
        const segments = await sdk.DataModel.Segments.getAll();
        const before = new Set(segments.map((s) => s.id));
        const sources = new Map(step.ids.map((id) => [id, segments.find((s) => s.id === id)]));
        if ([...sources.values()].some((s) => !s)) return console.warn(`[${SCRIPT_ID}] clonage abandonné : segment d'origine introuvable`);
        const roadType = sources.get(step.ids[0]).roadType;
        const copies = async () => (await sdk.DataModel.Segments.getAll()).filter((s) => s.id < 0 && !before.has(s.id));
        const near = (p, q) => haversine(p, q) < 0.05;
        const interior = (s, p) => s.geometry.coordinates.slice(1, -1).some((q) => near(p, q));
        const ends = (s) => [s.geometry.coordinates[0], s.geometry.coordinates[s.geometry.coordinates.length - 1]];
        const joins = (s, a, b) => {
            const [p, q] = ends(s);
            return (near(p, a) && near(q, b)) || (near(p, b) && near(q, a));
        };
        // Segments other than the copies connected to a copy.
        const foreignLinks = async () => {
            const all = await copies();
            const ids = new Set(all.map((s) => s.id));
            const foreign = new Set();
            for (const s of all) {
                for (const nodeId of [s.fromNodeId, s.toNodeId]) {
                    if (nodeId == null) continue;
                    for (const other of (await nodeById(nodeId))?.connectedSegmentIds ?? []) if (!ids.has(other)) foreign.add(other);
                }
            }
            return [...foreign];
        };
        const cancel = async (why) => {
            console.warn(`[${SCRIPT_ID}] clonage annulé : ${why}`);
            for (const s of await copies()) {
                try {
                    await sdk.DataModel.Segments.deleteSegment({ segmentId: s.id });
                    logChange('cloneUndo', [s.id]);
                } catch (e) {
                    console.warn(`[${SCRIPT_ID}] clonage : suppression impossible de la copie ${s.id}`, e);
                }
            }
        };

        for (const { coords, segIds } of step.chains) {
            try {
                const id = await sdk.DataModel.Segments.addSegment({ geometry: { type: 'LineString', coordinates: coords }, roadType });
                logChange('clone', [id]);
            } catch (e) {
                console.warn(`[${SCRIPT_ID}] clonage : création impossible de la copie de [${segIds.join(', ')}]`, e);
                continue;
            }
            const foreign = await foreignLinks();
            if (foreign.length) return cancel(`copie connectée aux segments existants [${foreign.join(', ')}]`);
        }

        // Junctions: the two copies passing through the node are joined by an intersection.
        for (const { nodeId, point } of step.junctions) {
            const crossing = (await copies()).filter((s) => interior(s, point));
            if (crossing.length !== 2) {
                console.warn(`[${SCRIPT_ID}] clonage : nœud ${nodeId}, ${crossing.length} copie(s) au lieu de 2 le traversent, non connecté`);
                continue;
            }
            try {
                await sdk.DataModel.Segments.addIntersection({ segmentIds: crossing.map((s) => s.id) });
                logChange('cloneJoin', crossing.map((s) => s.id));
            } catch (e) {
                console.warn(`[${SCRIPT_ID}] clonage : intersection impossible au nœud ${nodeId}, copies non connectées`, e);
            }
        }

        // Inner nodes (and junctions whose intersection failed): split the copy passing through the point.
        for (const point of [...step.cuts, ...step.junctions.map((j) => j.point)]) {
            for (let guard = 0; guard < 4; guard++) {
                const s = (await copies()).find((c) => interior(c, point));
                if (!s) break;
                try {
                    await sdk.DataModel.Segments.splitSegment({ segmentId: s.id, splitPoint: { type: 'Point', coordinates: point } });
                    logChange('cloneSplit', [s.id]);
                } catch (e) {
                    console.warn(`[${SCRIPT_ID}] clonage : coupure impossible de la copie ${s.id}`, e);
                    break;
                }
            }
        }

        // Extensions past the junctions.
        for (const { point, extensions } of step.junctions) {
            for (const extension of extensions) {
                for (const s of (await copies()).filter((c) => joins(c, point, extension))) {
                    try {
                        await sdk.DataModel.Segments.deleteSegment({ segmentId: s.id });
                        logChange('cloneTrim', [s.id]);
                    } catch (e) {
                        console.warn(`[${SCRIPT_ID}] clonage : suppression impossible du prolongement ${s.id}`, e);
                    }
                }
            }
        }

        const foreign = await foreignLinks();
        if (foreign.length) return cancel(`copie connectée aux segments existants [${foreign.join(', ')}]`);

        // Attributes of each original onto its piece.
        const pieces = await copies();
        for (const piece of pieces) {
            const match = step.pieces.find(({ first, last }) => joins(piece, first, last));
            if (!match) {
                console.warn(`[${SCRIPT_ID}] clonage : la copie ${piece.id} ne correspond à aucun segment d'origine`);
                continue;
            }
            editKeyAliases.set(piece.id, `c${match.sourceId}`); // later edits on the copy count with it
            await copySegmentAttributes(sources.get(match.sourceId), piece, !near(ends(piece)[0], match.first));
        }

        // Connections obtained: at each shared node, the copies ending there must share one node.
        let connected = 0;
        const points = [...step.cuts, ...step.junctions.map((j) => j.point)];
        const final = await copies();
        for (const point of points) {
            const nodeIds = new Set();
            for (const s of final) {
                const [p, q] = ends(s);
                if (near(p, point)) nodeIds.add(s.fromNodeId);
                if (near(q, point)) nodeIds.add(s.toNodeId);
            }
            if (nodeIds.size === 1) connected++;
            else console.warn(`[${SCRIPT_ID}] clonage : copies non connectées en [${point.map((x) => x.toFixed(7)).join(', ')}] (nœuds ${[...nodeIds].join(', ')})`);
        }
        step.created = final.map((s) => s.id);
        console.log(`[${SCRIPT_ID}] clonage : ${final.length} copie(s) [${step.created.join(', ')}], ${connected}/${points.length} connexion(s) entre copies`);
    }

    /**
     * Copies road type, direction, elevation, flags, speed limits and street/city of `source` onto the new segment
     * `copy`; `reversed` when the copy runs the other way (direction and speed limits swapped).
     */
    async function copySegmentAttributes(source, copy, reversed) {
        const directionOf = (s) => (s.isTwoWay ? 'TWO_WAY' : s.isAtoB ? 'A_TO_B' : s.isBtoA ? 'B_TO_A' : null);
        const swap = { A_TO_B: 'B_TO_A', B_TO_A: 'A_TO_B', TWO_WAY: 'TWO_WAY' };
        const direction = reversed ? swap[directionOf(source)] ?? null : directionOf(source);
        const [fwd, rev] = reversed ? [source.revSpeedLimit, source.fwdSpeedLimit] : [source.fwdSpeedLimit, source.revSpeedLimit];
        // updateSegment fails when nothing changes: only the attributes that differ.
        const changes = {};
        if (source.roadType !== copy.roadType) changes.roadType = source.roadType;
        if (direction && direction !== directionOf(copy)) changes.direction = direction;
        if (source.elevationLevel != null && source.elevationLevel !== copy.elevationLevel) changes.elevationLevel = source.elevationLevel;
        const flags = {};
        for (const flag of ['unpaved', 'tunnel', 'nearbyHOV', 'headlights']) {
            if (source.flagAttributes?.[flag] != null && !!source.flagAttributes[flag] !== !!copy.flagAttributes?.[flag]) flags[flag] = !!source.flagAttributes[flag];
        }
        if (Object.keys(flags).length) changes.flagAttributes = flags;
        if (fwd != null && fwd !== copy.fwdSpeedLimit) changes.fwdSpeedLimit = fwd;
        if (rev != null && rev !== copy.revSpeedLimit) changes.revSpeedLimit = rev;
        if (Object.keys(changes).length) {
            try {
                await sdk.DataModel.Segments.updateSegment({ segmentId: copy.id, ...changes });
                logChange('cloneAttributes', [copy.id]);
            } catch (e) {
                console.warn(`[${SCRIPT_ID}] clonage : attributs non copiés sur ${copy.id}`, changes, e);
            }
        }
        if (source.primaryStreetId != null) {
            try {
                await sdk.DataModel.Segments.updateAddress({
                    segmentId: copy.id,
                    addressData: { primaryStreetId: source.primaryStreetId, alternateStreetIds: [...(source.alternateStreetIds ?? [])] },
                });
                logChange('cloneAddress', [copy.id]);
            } catch (e) {
                console.warn(`[${SCRIPT_ID}] clonage : adresse non copiée sur ${copy.id}`, e);
            }
        }
    }

    /**
     * Plans the shift of the selection (read-only): every selected segment, its shape points and its end nodes move
     * by `shift.east`/`shift.north` meters (local equirectangular projection, the map is north up). When a selected
     * segment belongs to a roundabout, the whole roundabout is added to the moved segments (`roundaboutSegmentIds`).
     * A node joining an unselected roundabout stays in place (`fixedNodeIds`): the segment ends there keep it. Unselected
     * segments connected to a moved node follow: only their end on that node moves, or the whole segment when both
     * its nodes move. All-or-nothing, like the alignment: every moved node and every touched segment must be editable
     * (saved segments visible in the map extent), and no segment may become of zero length.
     * Returns { ids, selected, moves: [{ nodeId, from, to, distance, segmentIds }], geoms: id -> { from, to, whole },
     * log } (see planMove), or { refusal (translated), why (English, for the console) }.
     */
    async function planShift(sim, deleted, shift) {
        const refuse = moveRefusal;
        const result = { ids: [], selected: [], moves: [], geoms: new Map(), log: [] };
        if (!shift || !(shift.distance > 0 && shift.distance <= SHIFT_MAX_M)) return refuse('distance');
        const picked = (await selectedSegmentIds()).filter((id) => !deleted.has(id) && sim.has(id));
        if (!picked.length) return result;

        // Roundabouts: when a selected segment belongs to a roundabout, every segment of that roundabout moves too,
        // as if selected. A node joining a roundabout none of whose segments is selected stays in place.
        const selected = [...picked];
        const inSelection = new Set(picked);
        const nodes = new Map();
        const readNode = async (nodeId) => {
            if (!nodes.has(nodeId)) nodes.set(nodeId, await nodeById(nodeId));
            return nodes.get(nodeId);
        };
        const selectedJunctions = new Set(picked.map((id) => sim.get(id).junctionId).filter((j) => j != null));
        for (const junctionId of selectedJunctions) {
            const ids = await roundaboutSegmentIds(junctionId, sim);
            if (!ids || ids.some((rid) => deleted.has(rid))) return refuse('roundabout', junctionId);
            const added = ids.filter((rid) => !inSelection.has(rid));
            for (const rid of added) {
                inSelection.add(rid);
                selected.push(rid);
            }
            result.log.push(`roundabout ${junctionId} [${ids.join(', ')}] moved as a whole${added.length ? ` (added [${added.join(', ')}])` : ''}`);
        }
        const fixedNodeIds = new Set();
        for (const id of selected) {
            const seg = sim.get(id);
            for (const nodeId of [seg.fromNodeId, seg.toNodeId]) {
                if (nodeId == null || fixedNodeIds.has(nodeId)) continue;
                for (const other of (await readNode(nodeId))?.connectedSegmentIds ?? []) {
                    const junctionId = (sim.get(other) ?? await segmentById(other))?.junctionId;
                    if (junctionId == null || selectedJunctions.has(junctionId)) continue;
                    fixedNodeIds.add(nodeId);
                    result.log.push(`node ${nodeId}: joins roundabout ${junctionId} (not selected), stays in place`);
                    break;
                }
            }
        }
        const segs = selected.map((id) => sim.get(id));

        // Constant offset in degrees, computed at the mean latitude of the selection.
        const lat0 = segs.reduce((sum, s) => sum + s.geometry.coordinates[0][1], 0) / segs.length;
        const { kx, ky } = localFrame([0, lat0]);
        const dLon = shift.east / kx;
        const dLat = shift.north / ky;
        const move = ([lon, lat, ...rest]) => [lon + dLon, lat + dLat, ...rest];
        return planMove(sim, selected, move, refuse, result, readNode, (id) => (picked.includes(id) ? 'selected' : 'part of a roundabout'), fixedNodeIds);
    }

    /**
     * Second half of the move plans (shift, rotate, resize): the segments `wholeIds` and their end nodes are moved
     * by `move` ([lon, lat] -> [lon, lat]); unselected segments connected to a moved node follow (only their end on
     * that node, or the whole segment when both its nodes move). All-or-nothing: every moved node and every touched
     * segment must be editable (saved segments need not be visible), and no segment may become shorter than
     * zero length. The nodes in `fixedNodeIds` never move: the ends of the whole segments on them stay in place.
     * Fills and returns `result` ({ ids, selected, moves, geoms: id -> { from, to, whole }, log }), or a refusal.
     */
    async function planMove(sim, wholeIds, move, refuse, result, readNode, whyWhole, fixedNodeIds = new Set()) {
        const segs = wholeIds.map((id) => sim.get(id));
        const nodeIds = new Set();
        for (const s of segs) for (const n of [s.fromNodeId, s.toNodeId]) if (n != null && !fixedNodeIds.has(n)) nodeIds.add(n);
        const touched = new Set(wholeIds);
        for (const nodeId of nodeIds) {
            const node = await readNode(nodeId);
            if (!node?.geometry) return refuse('locked', 'node', nodeId);
            const segmentIds = [...(node.connectedSegmentIds ?? [])];
            const from = node.geometry.coordinates;
            const to = move(from);
            result.moves.push({ nodeId, from, to, distance: haversine(from, to), segmentIds });
            for (const id of segmentIds) touched.add(id);
        }

        const wholeSet = new Set(wholeIds);
        for (const id of touched) {
            const seg = sim.get(id) ?? await segmentById(id);
            if (!seg) return refuse('locked', 'segment', id);
            const c = seg.geometry.coordinates;
            const atFrom = nodeIds.has(seg.fromNodeId);
            const atTo = nodeIds.has(seg.toNodeId);
            const whole = wholeSet.has(id) || (atFrom && atTo);
            const fixedFrom = fixedNodeIds.has(seg.fromNodeId);
            const fixedTo = fixedNodeIds.has(seg.toNodeId);
            const coords = whole
                ? c.map((p, i) => ((i === 0 && fixedFrom) || (i === c.length - 1 && fixedTo) ? p : move(p)))
                : c.map((p, i) => ((i === 0 && atFrom) || (i === c.length - 1 && atTo) ? move(p) : p));
            const before = lineLength(seg.geometry);
            const after = lineLength({ coordinates: coords });
            if (after <= ZERO_LENGTH_M && before > ZERO_LENGTH_M) return refuse('shortSegment', id);
            result.geoms.set(id, { from: c, to: coords, whole });
            result.log.push(whole
                ? `segment ${id}: ${wholeSet.has(id) ? whyWhole(id) : 'both nodes moved'}, moved as a whole`
                : `segment ${id}: not selected, its end on node ${atFrom ? seg.fromNodeId : seg.toNodeId} follows (${before.toFixed(1)} → ${after.toFixed(1)} m)`);
        }

        const refusal = await moveRightsRefusal(sim, touched, result.moves);
        if (refusal) return refusal;
        Object.assign(result, { ids: [...touched], selected: wholeIds });
        return result;
    }

    /**
     * Rights of a move plan: every moved node and every touched segment must be editable. Saved segments need not be
     * visible in the map extent: a selection is often only partly on screen when shifted. Returns the refusal, or
     * null when everything is allowed.
     */
    async function moveRightsRefusal(sim, touched, moves) {
        const blocker = await nodeMoveBlocker(sim, touched, moves, false);
        return blocker && moveRefusal('locked', blocker.kind, blocker.id);
    }

    /**
     * Local frame of a roundabout: center = mean of its points (each segment's last point is the next one's first:
     * skipped), radius = their mean distance to it (local equirectangular projection, meters).
     */
    function roundaboutFrame(ids, sim) {
        const points = ids.flatMap((id) => sim.get(id).geometry.coordinates.slice(0, -1));
        const ref = points[0];
        const { toXY, toLonLat } = localFrame(ref);
        const xy = points.map(toXY);
        const cx = xy.reduce((sum, [x]) => sum + x, 0) / xy.length;
        const cy = xy.reduce((sum, [, y]) => sum + y, 0) / xy.length;
        const radius = xy.reduce((sum, [x, y]) => sum + Math.hypot(x - cx, y - cy), 0) / xy.length;
        return { toXY, toLonLat, cx, cy, radius };
    }

    /**
     * Plans the move of node A (from) or B (to) of the single selected roundabout segment (read-only),
     * op { node: A|B, dir: in|out }. The roundabout geometry does not change: the node goes to the next geometry point,
     * that of the selected segment for "in" (the segment gets shorter, its ring neighbour gains the node's old
     * position as a geometry point) or that of the neighbouring ring segment for "out" (the reverse). The node must
     * join exactly two ring segments, the segment giving the point must have one between its nodes, and both must stay
     * of non-zero length; the other segments connected to the node follow by their end. Same rights as planMove.
     */
    async function planRoundaboutNode(sim, deleted, op) {
        const result = { ids: [], selected: [], moves: [], geoms: new Map(), log: [] };
        const picked = (await selectedSegmentIds()).filter((id) => !deleted.has(id) && sim.has(id));
        if (!picked.length) return result;
        const seg = sim.get(picked[0]);
        if (picked.length !== 1 || seg.junctionId == null) return moveRefusal('singleRoundabout');
        const ids = await roundaboutSegmentIds(seg.junctionId, sim);
        if (!ids || ids.some((id) => deleted.has(id))) return moveRefusal('roundabout', seg.junctionId);
        const nodeId = op?.node === 'A' ? seg.fromNodeId : seg.toNodeId;
        const node = nodeId == null ? null : await nodeById(nodeId);
        if (!node?.geometry) return moveRefusal('roundaboutNode', nodeId);
        const connected = [...(node.connectedSegmentIds ?? [])];
        const ringIds = connected.filter((id) => ids.includes(id));
        const neighbourId = ringIds.find((id) => id !== seg.id);
        if (ringIds.length !== 2 || !ringIds.includes(seg.id) || neighbourId == null) return moveRefusal('roundaboutNode', nodeId);
        const neighbour = sim.get(neighbourId);

        // Each ring segment's points ordered from the node outwards (and back to its own direction afterwards).
        const from = node.geometry.coordinates;
        const outwards = (s) => {
            const c = s.geometry.coordinates;
            const ordered = s.fromNodeId === nodeId ? [...c] : [...c].reverse();
            ordered[0] = from;
            return ordered;
        };
        const back = (s, ordered) => (s.fromNodeId === nodeId ? ordered : [...ordered].reverse());
        const own = outwards(seg);
        const other = outwards(neighbour);
        const [giver, giverPts, taker, takerPts] = op.dir === 'out' ? [neighbour, other, seg, own] : [seg, own, neighbour, other];
        if (giverPts.length < 3) return moveRefusal('noShapePoint', giver.id);
        const target = giverPts[1];
        const newGiver = giverPts.slice(1);
        const newTaker = [target, ...takerPts];
        for (const [s, pts] of [[giver, newGiver], [taker, newTaker]]) {
            const len = lineLength({ coordinates: pts });
            if (len <= ZERO_LENGTH_M && lineLength(s.geometry) > ZERO_LENGTH_M) return moveRefusal('shortSegment', s.id);
            result.geoms.set(s.id, { from: s.geometry.coordinates, to: back(s, pts), whole: true });
        }
        result.moves.push({ nodeId, from, to: target, distance: haversine(from, target), segmentIds: connected });
        result.log.push(`node ${op.node} (${nodeId}) of segment ${seg.id}: moved ${haversine(from, target).toFixed(2)} m ${op.dir === 'out' ? 'away' : 'closer'}, onto the next geometry point of segment ${giver.id} (${giverPts.length} → ${newGiver.length} points; segment ${taker.id} ${takerPts.length} → ${newTaker.length})`);

        // The other segments of the node follow by their end.
        for (const id of connected.filter((cid) => !ringIds.includes(cid))) {
            const s = sim.get(id) ?? await segmentById(id);
            if (!s) return moveRefusal('locked', 'segment', id);
            const c = s.geometry.coordinates;
            const coords = c.map((p, i) => ((i === 0 && s.fromNodeId === nodeId) || (i === c.length - 1 && s.toNodeId === nodeId) ? target : p));
            if (lineLength({ coordinates: coords }) <= ZERO_LENGTH_M && lineLength(s.geometry) > ZERO_LENGTH_M) return moveRefusal('shortSegment', id);
            result.geoms.set(id, { from: c, to: coords, whole: false });
            result.log.push(`segment ${id}: not on the roundabout, its end on node ${nodeId} follows`);
        }

        const touched = new Set(result.geoms.keys());
        const refusal = await moveRightsRefusal(sim, touched, result.moves);
        if (refusal) return refusal;
        Object.assign(result, { ids: [...touched], selected: [seg.id], nodeId });
        return result;
    }

    /** Plan of a move action (MOVE_ACTIONS) with its options. */
    function planMoveAction(sim, deleted, key, options) {
        if (key === 'shift') return planShift(sim, deleted, options.shift);
        if (key === 'nodeMove') return planRoundaboutNode(sim, deleted, options.nodeMove);
        return planRoundabout(sim, deleted, key, options[key]);
    }

    /** Refusal builder of the move plans: { refusal (translated), why (English, for the console) } from `shiftWhy`. */
    function moveRefusal(key, ...args) {
        const text = (messages) => {
            const v = messages.shiftWhy[key];
            return typeof v === 'function' ? v(...args) : v;
        };
        return { refusal: text(MESSAGES[lang] ?? MESSAGES.en), why: text(MESSAGES.en) };
    }

    /**
     * Plans the rotation (`key` 'rotate', op { dir: left|right, degrees }, left = counterclockwise) or the diameter
     * change ('resize', op { dir: shrink|grow, meters }) of the roundabout every selected segment belongs to
     * (read-only). The center is the mean of the roundabout's points and the diameter twice their mean distance to it
     * (local equirectangular projection); every point of the roundabout is rotated or scaled around the center
     * (diameter never below ROUNDABOUT_MIN_DIAMETER_M), and the connected segments follow by their end (planMove).
     * Also returns `diameter` { before, after } for the resize.
     */
    async function planRoundabout(sim, deleted, key, op) {
        const result = { ids: [], selected: [], moves: [], geoms: new Map(), log: [] };
        if (key === 'rotate' && !(op?.degrees > 0 && op.degrees <= ROTATE_MAX_DEG)) return moveRefusal('angle');
        if (key === 'resize' && !(op?.meters > 0 && op.meters <= SHIFT_MAX_M)) return moveRefusal('distance');
        const picked = (await selectedSegmentIds()).filter((id) => !deleted.has(id) && sim.has(id));
        if (!picked.length) return result;
        const junctions = new Set(picked.map((id) => sim.get(id).junctionId ?? null));
        const [junctionId] = junctions;
        if (junctions.size !== 1 || junctionId == null) return moveRefusal('notRoundabout');
        const ids = await roundaboutSegmentIds(junctionId, sim);
        if (!ids || ids.some((id) => deleted.has(id))) return moveRefusal('roundabout', junctionId);

        const { toXY, toLonLat, cx, cy, radius } = roundaboutFrame(ids, sim);
        const rad = Math.PI / 180;
        let transform;
        if (key === 'rotate') {
            const a = (op.dir === 'left' ? 1 : -1) * op.degrees * rad;
            const cos = Math.cos(a);
            const sin = Math.sin(a);
            transform = ([x, y]) => [cx + (x - cx) * cos - (y - cy) * sin, cy + (x - cx) * sin + (y - cy) * cos];
            result.log.push(`roundabout ${junctionId} [${ids.join(', ')}]: rotated ${op.degrees}° ${op.dir === 'left' ? 'counterclockwise' : 'clockwise'} around its center (diameter ${(2 * radius).toFixed(1)} m)`);
        } else {
            const before = 2 * radius;
            const after = before + (op.dir === 'grow' ? op.meters : -op.meters);
            if (after < ROUNDABOUT_MIN_DIAMETER_M) return moveRefusal('tooSmall');
            const k = after / before;
            transform = ([x, y]) => [cx + (x - cx) * k, cy + (y - cy) * k];
            result.diameter = { before, after };
            result.log.push(`roundabout ${junctionId} [${ids.join(', ')}]: diameter ${before.toFixed(1)} → ${after.toFixed(1)} m around its center`);
        }
        const move = ([lon, lat, ...rest]) => {
            return [...toLonLat(transform(toXY([lon, lat]))), ...rest];
        };
        const nodes = new Map();
        const readNode = async (nodeId) => {
            if (!nodes.has(nodeId)) nodes.set(nodeId, await nodeById(nodeId));
            return nodes.get(nodeId);
        };
        return planMove(sim, ids, move, moveRefusal, result, readNode, () => `part of roundabout ${junctionId}`);
    }

    /**
     * Writes a move plan (shift, rotate, resize): moves the planned nodes, then rewrites every touched segment (the planned
     * geometry, its end points on their nodes as re-read). Everything is re-checked (segments and nodes unchanged
     * since the plan, still editable) before the first write; each move is verified by re-reading the node. These writes
     * never count toward the scripted-edit cap (no reserveEdits).
     */
    async function moveSegments({ ids, moves, geoms }) {
        // Shifting segments and reshaping roundabouts never count toward the scripted-edit cap: no reserveEdits here.
        await writeNodeMoves({ ids, moves, geoms }, {
            label: 'décalage',
            reserve: false,
            nodeChange: 'moveNode',
            segmentChange: 'move',
            coordsFor: plannedCoords(geoms),
        });
    }

    /** Greys out the Clean and action buttons while the summary is computed or the plan is applied. */
    function setBusy(busy) {
        busyNow = busy;
        updateModal();
        // Hover, press and disabled looks come from the toolbar stylesheet.
        for (const button of [cleanButton, rollbackButton, reloadButton, ...Object.values(actionButtons), ...Object.values(shiftButtons), ...Object.values(roundaboutButtons)]) {
            button.disabled = busy;
            if (!busy) button.blur();
        }
        // Without a selection, the selection-only buttons stay disabled.
        if (!busy) for (const key of SELECTION_ACTIONS) if (actionButtons[key]) actionButtons[key].disabled = !hasSelection;
        if (!busy && actionButtons.connectedSuggestions) actionButtons.connectedSuggestions.disabled = !koiMode;
    }

    /**
     * Clean button (checked actions) or action button (`keys` = that action): computes the changes
     * without writing anything, then shows the summary. `excluded` holds the segment ids the user removed
     * from the summary, `excludedNodes` the node ids whose merge the user removed; when nothing is left to
     * apply, the window closes.
     */
    async function runClean(keys = new Set(ACTIONS.filter(actionChecked)), keepPanel = false, excluded = new Set(), excludedNodes = new Set()) {
        hideShiftPanel();
        setBusy(true);
        if (!keepPanel) hideReport();
        try {
            const plan = await buildPlan(keys, {}, excluded, excludedNodes);
            // Nothing to apply: a toast is enough and the window closes.
            if (!(plan.rows?.length) && !(plan.notes?.length)) {
                if (keepPanel) hideReport();
                showToast(t('planNoneToast'), 3000);
            } else showPlan(plan);
        } catch (e) {
            console.error(`[${SCRIPT_ID}] erreur du résumé`, e);
        } finally {
            setBusy(false);
        }
    }

    /**
     * Rollback button: undoes the script's own changes (the top of the undo stack, up to the first user action), through WME's own undo manager
     * (`W.model.actionManager`, the SDK has no undo), so WME redo can restore them. Writes nothing itself:
     * no quota reservation; the pending reservations are dropped by refresh once nothing is left unsaved.
     */
    /**
     * Mirror of WME's undo stack telling which actions were added by the script (flag true) and which by the
     * user. `manager.add` is wrapped: an action added while a run is in progress (`runLog` set) is the script's.
     * `undo`/`redo` move `undoIndex`; an empty undo stack (after a save) resets the mirror.
     */
    const undoFlags = [];
    const undoReserved = []; // parallel to undoFlags: the reservations each action made
    let undoIndex = 0;
    let undoTracked = false;

    function trackUndoStack() {
        const manager = pageWindow.W?.model?.actionManager;
        if (undoTracked || typeof manager?.add !== 'function' || typeof manager.undo !== 'function') return;
        undoTracked = true;
        const wrap = (name, after) => {
            const original = manager[name];
            if (typeof original !== 'function') return;
            manager[name] = function (...args) {
                if (typeof manager.canUndo === 'function' && !manager.canUndo()) { undoFlags.length = undoReserved.length = 0; undoIndex = 0; }
                const before = typeof manager.canUndo === 'function' ? manager.canUndo() : true;
                const result = original.apply(this, args);
                after(before);
                return result;
            };
        };
        wrap('add', () => {
            undoFlags.length = undoReserved.length = undoIndex;
            undoFlags.push(runLog !== null);
            undoReserved.push(reservedSinceAdd);
            reservedSinceAdd = [];
            undoIndex++;
        });
        // An undone edit is not saved, so it must not count toward the cap; a redo counts it again.
        wrap('undo', (before) => {
            if (before && undoIndex > 0) { undoIndex--; setReserved(undoReserved[undoIndex], false); }
        });
        wrap('redo', () => {
            if (undoIndex < undoFlags.length) { setReserved(undoReserved[undoIndex], true); undoIndex++; }
        });
    }

    /** Number of script actions on top of WME's undo stack (stops at the first user action). */
    function scriptUndoCount() {
        const manager = pageWindow.W?.model?.actionManager;
        if (!manager?.canUndo?.()) return 0;
        let n = 0;
        while (n < undoIndex && undoFlags[undoIndex - 1 - n]) n++;
        return n;
    }

    async function runRollback() {
        if (isModal()) return;
        const manager = pageWindow.W?.model?.actionManager;
        if (typeof manager?.undo !== 'function' || typeof manager.canUndo !== 'function') {
            showToast(t('rollbackUnavailable'), 4000);
            return;
        }
        const count = scriptUndoCount();
        if (!count) {
            showToast(t('rollbackNothing'), 3000);
            return;
        }
        if (!window.confirm(t('rollbackConfirm', count))) return;
        hideShiftPanel();
        setBusy(true);
        let undone = 0;
        try {
            // One undo per WME action; bounded in case undo stops making progress.
            for (let guard = 0; undone < count && manager.canUndo() && guard < ROLLBACK_MAX_UNDOS; guard++) {
                manager.undo();
                undone++;
            }
        } catch (e) {
            console.error(`[${SCRIPT_ID}] erreur d'annulation`, e);
            showToast(t('rollbackFailed', e?.message ?? e), 6000);
            return;
        } finally {
            setBusy(false);
            await refresh();
        }
        const left = await sdk.Editing.getUnsavedChangesCount();
        showToast(left ? t('rollbackPartial', undone, left) : t('rollbackDone', undone), 4000);
    }

    /** Number of segments and nodes in WME's data model. */
    function loadedObjectCount() {
        const model = pageWindow.W?.model;
        return (model?.segments?.getObjectArray?.().length ?? 0) + (model?.nodes?.getObjectArray?.().length ?? 0);
    }

    /**
     * Reload button: empties WME's data model (`W.model.clearAllData(W.editingMediator, {})`, legacy model,
     * the SDK has no equivalent) then asks WME to reload the visible area (`W.controller.reloadData()`).
     * Refused with unsaved changes, which the clearing could lose. Writes nothing: no quota reservation.
     * Checked in WME: both calls run without error (WME already drops most off-screen data on its own).
     */
    async function runReloadData() {
        if (isModal() || busyNow) return;
        const W = pageWindow.W;
        if (typeof W?.controller?.reloadData !== 'function') {
            showToast(t('reloadDataUnavailable'), 4000);
            return;
        }
        const unsaved = await sdk.Editing.getUnsavedChangesCount();
        if (unsaved) {
            showToast(t('reloadDataUnsaved', unsaved), 5000);
            return;
        }
        hideShiftPanel();
        setBusy(true);
        const before = loadedObjectCount();
        try {
            if (typeof W.model?.clearAllData === 'function') W.model.clearAllData(W.editingMediator, {});
            W.controller.reloadData();
            // Waits for WME to finish loading (bounded).
            await new Promise((resolve) => setTimeout(resolve, 500));
            for (let i = 0; i < RELOAD_WAIT_STEPS && W.controller.isMapDataLoading === true; i++) {
                await new Promise((resolve) => setTimeout(resolve, 500));
            }
        } catch (e) {
            console.error(`[${SCRIPT_ID}] erreur de rechargement`, e);
            showToast(t('reloadDataFailed', e?.message ?? e), 6000);
            return;
        } finally {
            setBusy(false);
            scheduleRefresh();
        }
        showToast(t('reloadDataDone', before, loadedObjectCount()), 4000);
    }

    /**
     * Standalone action button (straighten, align): plans the action on the selection and applies it at once
     * (no summary). The plan still filters what may be written (visibility, rank, zone) and the run counts
     * against the cap. A refused plan (`plan.refusal`) or an empty one only shows a toast.
     * `options` carries the action's parameters (shift: direction and distance), kept in the plan.
     */
    async function runDirect(key, options = {}) {
        setBusy(true);
        hideReport();
        let plan = null;
        try {
            plan = await buildPlan(new Set([key]), options);
        } catch (e) {
            console.error(`[${SCRIPT_ID}] erreur (${key})`, e);
        } finally {
            setBusy(false);
        }
        if (!plan) return;
        if (plan.refusal) {
            showToast(t(`${key}Refused`, plan.refusal), 5000);
            return;
        }
        if (!plan.steps.has(key)) {
            showToast(plan.nothing ?? t((await selectedSegmentIds()).length ? `${key}Nothing` : `${key}NoSelection`), 4000);
            return;
        }
        await applyPlan(plan);
    }

    /**
     * Dry run of the checked actions. Returns { countryKey, unsavedCount, steps, estimate } where `steps` maps
     * a category to { ids, extra }. Later steps see the attribute changes of the earlier ones (simulated copies),
     * so that the merges planned after a clean are the ones that will really happen.
     */
    async function buildPlan(actions, options = {}, excluded = new Set(), excludedNodes = new Set()) {
        await refreshCountry();
        await primeJunctionKeys();
        updateQuotaLabel();
        const checked = (key) => actions.has(key);
        const plan = {
            keys: actions,
            options,
            excluded,
            excludedNodes,
            countryKey: currentCountry.key,
            unsavedCount: await sdk.Editing.getUnsavedChangesCount(),
            steps: new Map(),
            notes: [],
            estimate: 0,
        };
        const add = (kind, ids, extra = 0) => { if (ids.length) plan.steps.set(kind, { ids, extra }); };
        const all = await sdk.DataModel.Segments.getAll();
        const sim = new Map(all.map((s) => [s.id, s]));
        const patch = (id, change) => sim.set(id, { ...sim.get(id), ...change });

        // Segments the user removed from the summary (cross): skipped by every step.
        const deleted = new Set(excluded);
        const unsaved = () => all.filter((s) => s.id < 0 && !deleted.has(s.id)).map((s) => sim.get(s.id));
        if (checked('clean')) {
            // Segments whose street or city is not "None" yet. The simulated copies all get the same street id
            // (that of a segment already on "None", if any), so the merges planned after the clean see them as equal.
            const ids = [];
            let emptyId = null;
            for (const s of unsaved()) {
                const address = await readAddress(s.id);
                if (needsNoneAddress(address, s)) ids.push(s.id);
                else if (address && isEmptyAddress(address, s)) emptyId ??= s.primaryStreetId;
            }
            // Saved unnamed segments (no street at all: no name is erased) of the selection, otherwise visible.
            for (const s of await savedUnnamedTargets()) {
                if (!deleted.has(s.id)) ids.push(s.id);
            }
            for (const id of ids) patch(id, { primaryStreetId: emptyId ?? 'goldfish-none' });
            add('clean', ids);
        }
        for (const [key, action] of Object.entries(ATTRIBUTE_ACTIONS)) {
            if (!checked(key)) continue;
            const ids = unsaved().filter(action.needs).map((s) => s.id);
            for (const id of ids) patch(id, action.simulate(sim.get(id)));
            add(key, ids);
        }
        if (checked('geometry')) {
            // Saved segments are limited to those visible on screen (even when selected); unsaved ones are not.
            // Saved segments: lock level and editing rights (zone) checked, so that nothing outside them is offered.
            const visible = await getVisibleSegments();
            const targets = [];
            const mergeable = new Set();
            // `options.targets`: explicit ids (the koi's segments added from suggestions) instead of the usual targets.
            const { segments: targetSegments, visibleFallback } = options.targets
                ? { segments: new Map(options.targets.filter((id) => sim.has(id) && !deleted.has(id)).map((id) => [id, sim.get(id)])), visibleFallback: false }
                : await getTargetSegments(deleted);
            for (const id of targetSegments.keys()) {
                const skip = (why) => console.log(`[${SCRIPT_ID}] geometry: segment ${id} ignored (${why})`);
                // Edits in progress: only the new segments are touched, never the saved ones.
                if (plan.unsavedCount > 0 && id >= 0) { skip('saved segment while edits are in progress'); continue; }
                if (deleted.has(id)) { skip('removed from the summary'); continue; }
                const why = await simplifyRefusal(sim.get(id), visible);
                if (why) { skip(why); continue; }
                targets.push(id);
                if (!(await mergeEligibilityRefusal(sim.get(id)))) mergeable.add(id);
            }
            let nodes = await findMergeableNodes(mergeable, sim, excludedNodes);
            const ids = [];
            const perId = new Map();
            let points = 0;
            for (const id of targets) {
                const coords = sim.get(id).geometry.coordinates;
                const simplified = douglasPeucker(coords, DP_EPSILON_M, true, !plan.options.targets);
                const after = simplified.length;
                const removed = coords.length - after;
                if (!simplificationWorthIt(coords, removed)) {
                    console.log(`[${SCRIPT_ID}] geometry: segment ${id} ignored (${removed} point(s) to remove${removed > 0 ? `, under ${LONG_SEGMENT_MIN_REMOVED} on a segment over ${LONG_SEGMENT_M} m` : ''}; ${coords.length} points)`,
                        coords.map((c, i) => `#${i}: ${haversine(coords[0], c).toFixed(1)} m from start, ${haversine(coords[coords.length - 1], c).toFixed(1)} m from end`));
                    continue;
                }
                ids.push(id);
                const kept = new Set(simplified);
                const removedPoints = [];
                coords.forEach((c, index) => { if (!kept.has(c)) removedPoints.push({ index, coords: c }); });
                perId.set(id, { before: coords.length, after, removedPoints });
                points += removed;
            }
            if (visibleFallback) {
                const limited = await limitVisibleEdits(nodes, ids, sim);
                if (limited.dropped) {
                    nodes = limited.nodes;
                    ids.splice(0, ids.length, ...limited.ids);
                    points = ids.reduce((sum, id) => sum + perId.get(id).before - perId.get(id).after, 0);
                    plan.notes.push({ text: t('planVisibleLimit', VISIBLE_EDIT_LIMIT, limited.dropped) });
                }
            }
            add('merge', [...new Set(nodes.flatMap((n) => n.ids))], nodes.length);
            if (plan.steps.has('merge')) plan.steps.get('merge').nodes = nodes;
            add('geometry', ids, points);
            if (plan.steps.has('geometry')) plan.steps.get('geometry').perId = perId;
        }
        if (checked('straighten')) {
            // Selected segments only (never the unsaved or visible fallback); saved ones visible and editable.
            const selected = await selectedSegmentIds();
            const visible = await visibleIfSaved(selected);
            const ids = [];
            const perId = new Map();
            let points = 0;
            for (const id of selected) {
                const skip = (why) => console.log(`[${SCRIPT_ID}] straighten: segment ${id} ignored (${why})`);
                if (deleted.has(id)) { skip('removed from the summary'); continue; }
                const seg = sim.get(id);
                const why = await straightenRefusal(seg, visible);
                if (why) { skip(why); continue; }
                const n = seg.geometry.coordinates.length;
                ids.push(id);
                perId.set(id, { before: n, after: 2 });
                points += n - 2;
            }
            add('straighten', ids, points);
            if (plan.steps.has('straighten')) plan.steps.get('straighten').perId = perId;
        }
        if (checked('align')) {
            const result = await planAlign(sim, deleted);
            if (result.refusal) plan.refusal = result.refusal;
            else if (result.ids.length) {
                add('align', result.ids, result.moves.length);
                Object.assign(plan.steps.get('align'), { moves: result.moves, perId: result.perId, chain: result.chain });
            }
        }
        if (checked('trace')) {
            const result = await planTrace(sim, deleted);
            if (result.refusal) plan.refusal = result.refusal;
            else if (result.ids.length) {
                add('trace', result.ids, result.moves.length);
                Object.assign(plan.steps.get('trace'), { moves: result.moves, geoms: result.geoms, stats: result.stats });
            } else if (result.maxOffset != null) plan.nothing = t('traceAligned', result.maxOffset.toFixed(1));
        }
        if (checked('clone')) {
            const result = await planClone(sim, deleted);
            if (result.refusal) plan.refusal = result.refusal;
            else if (result.ids.length) {
                add('clone', result.ids, result.ids.length);
                const { offset, chains, cuts, junctions, pieces } = result;
                Object.assign(plan.steps.get('clone'), { offset, chains, cuts, junctions, pieces });
            }
        }
        for (const key of MOVE_ACTIONS.filter(checked)) {
            const result = await planMoveAction(sim, deleted, key, options);
            if (result.refusal) plan.refusal = result.refusal;
            else if (result.ids.length) {
                add(key, result.ids, result.moves.length);
                Object.assign(plan.steps.get(key), { moves: result.moves, geoms: result.geoms, selected: result.selected, op: options[key], diameter: result.diameter, nodeId: result.nodeId });
            }
        }
        plan.rows = await describeSegments(plan, new Map(all.map((s) => [s.id, s])));
        if (debugEnabled()) {
            try {
                await explainSelection(actions, sim, deleted, options, excludedNodes);
            } catch (e) {
                console.warn(`[${SCRIPT_ID}] debug: explanation failed`, e);
            }
        }

        // Estimated scripted edits: one per object (as reserveEdits counts them). A merge result and later edits
        // on it count with the merged segments (editKey), so a merge adds nothing.
        const pending = pendingEdits.get(plan.countryKey) ?? new Set();
        const keys = new Set();
        for (const [kind, { ids, moves }] of plan.steps) {
            if (MOVE_ACTIONS.includes(kind)) continue; // shifts and roundabout changes never count toward the cap
            // A copy is a new object: counted once per original (key c<id>), the original is not modified.
            for (const id of ids) if (kind === 'clone') keys.add(`c${id}`); else keys.add(editKey(id));
            for (const { nodeId } of moves ?? []) keys.add(`n${nodeId}`);
        }
        plan.estimate = [...keys].filter((k) => !pending.has(k)).length;
        return plan;
    }

    /**
     * Debug mode: logs in the console, for each selected segment and each requested action, why it is (or is not)
     * part of the plan; with several selected segments, also why each adjacent pair is (or is not) merged.
     * Reads the simulated copies `sim` (earlier planned steps applied), like the plan itself. Writes nothing.
     */
    async function explainSelection(actions, sim, deleted, options = {}, excludedNodes = new Set()) {
        const tag = `[${SCRIPT_ID}] debug:`;
        const selection = await sdk.Editing.getSelection();
        if (!selection || String(selection.objectType).toLowerCase() !== 'segment' || !selection.ids?.length) {
            console.log(`${tag} no segment selected, nothing to explain (select segments, then click an action)`);
            return;
        }
        const ids = selection.ids.slice(0, 20);
        const visible = actions.has('geometry') || actions.has('straighten') ? await visibleIfSaved(ids) : null;
        console.log(`${tag} actions [${[...actions].join(', ')}], selected segments [${ids.join(', ')}], country ${currentCountry.label}`);
        if (actions.has('align')) {
            const result = await planAlign(sim, deleted);
            if (result.refusal) console.log(`${tag} align: refused (${result.why})`);
            else {
                console.log(`${tag} align: chain [${result.chain.join(', ')}], end nodes ${result.ends.join(' and ')} kept`);
                for (const line of result.log) console.log(`${tag} align: ${line}`);
                if (!result.ids.length) console.log(`${tag} align: nothing to do, already straight and aligned`);
            }
        }
        if (actions.has('trace')) {
            const result = await planTrace(sim, deleted);
            if (result.refusal) console.log(`${tag} trace: refused (${result.why})`);
            else {
                for (const line of result.log) console.log(`${tag} trace: ${line}`);
                if (!result.ids.length) console.log(`${tag} trace: nothing to do`);
            }
        }
        if (actions.has('clone')) {
            const result = await planClone(sim, deleted);
            if (result.refusal) console.log(`${tag} clone: refused (${result.why})`);
            else for (const line of result.log) console.log(`${tag} clone: ${line}`);
        }
        for (const key of MOVE_ACTIONS.filter((k) => actions.has(k))) {
            const result = await planMoveAction(sim, deleted, key, options);
            const label = `${key} ${JSON.stringify(options[key] ?? {})}`;
            if (result.refusal) console.log(`${tag} ${label}: refused (${result.why})`);
            else for (const line of result.log) console.log(`${tag} ${label}: ${line}`);
        }

        for (const id of ids) {
            const seg = sim.get(id);
            const log = (action, text) => console.log(`${tag} segment ${id} / ${action}: ${text}`);
            if (!seg) { log('*', 'unknown to the simulation (not loaded?)'); continue; }
            const saved = id >= 0;
            const wasDeleted = deleted.has(id);
            for (const action of actions) {
                if (wasDeleted) { log(action, 'ignored: removed from the summary'); continue; }
                if (action === 'clean' || isAttributeAction(action)) {
                    if (saved && action === 'clean') {
                        const why = await savedCleanRefusal(seg);
                        log(action, why ? `untouched: ${why}` : 'set to "None": saved unnamed segment (no primaryStreetId)');
                        continue;
                    }
                    if (saved) { log(action, 'untouched: saved segment (this action only edits unsaved ones)'); continue; }
                    if (action === 'clean') {
                        const address = await readAddress(id);
                        if (seg?.primaryStreetId == null) log(action, `set to "None": unnamed segment (no primaryStreetId, address ${address ? 'readable' : 'unreadable'})`);
                        else if (!address) log(action, 'untouched: address cannot be read');
                        else if (isEmptyAddress(address, seg)) log(action, 'untouched: already "None" street and "None" city');
                        else log(action, `set to "None": primaryStreetId ${seg?.primaryStreetId}, current street "${address.street?.name ?? ''}", city "${address.city?.name ?? ''}"`);
                    } else {
                        const { needs, changed, untouched } = ATTRIBUTE_ACTIONS[action];
                        log(action, needs(seg) ? `changed: ${changed(seg)}` : `untouched: ${untouched}`);
                    }
                    continue;
                }
                if (action === 'align') continue; // explained for the whole chain above
                if (action === 'straighten') {
                    const why = await straightenRefusal(seg, visible);
                    log(action, why ? `ignored: ${why}` : `straightened: ${seg.geometry.coordinates.length} -> 2 points`);
                    continue;
                }
                if (action !== 'geometry') continue;
                // Geometry: shape points, then the merges at each end node.
                const why = await simplifyRefusal(seg, visible);
                if (why) log('geometry', `ignored: ${why}`);
                else {
                    const coords = seg.geometry.coordinates;
                    const after = douglasPeucker(coords, DP_EPSILON_M, true).length;
                    if (after < coords.length && !simplificationWorthIt(coords, coords.length - after)) log('geometry', `ignored: only ${coords.length - after} point(s) removable on a segment over ${LONG_SEGMENT_M} m (at least ${LONG_SEGMENT_MIN_REMOVED} needed)`);
                    else if (after < coords.length) log('geometry', `simplified: ${coords.length} -> ${after} point(s)`);
                    else log('geometry', `no shape point removed (${coords.length} point(s), all further than ${DP_EPSILON_M} m from their chord, or protected near a node)`);
                }
                for (const nodeId of new Set([seg.fromNodeId, seg.toNodeId])) {
                    if (nodeId == null) continue;
                    const node = await sdk.DataModel.Nodes.getById({ nodeId });
                    const connected = node?.connectedSegmentIds ?? [];
                    if (connected.length !== 2) { log('merge', `node ${nodeId}: ${connected.length} segment(s) connected, a merge needs exactly 2`); continue; }
                    const otherId = connected.find((c) => c !== id);
                    if (!ids.includes(otherId)) { log('merge', `node ${nodeId}: not merged, the other segment ${otherId} is not selected (a merge only touches the selection)`); continue; }
                    // Both ends selected: reported once, in the pair section below.
                }
            }
        }

        if (!actions.has('geometry') || ids.length < 2) return;
        for (let i = 0; i < ids.length; i++) {
            for (let j = i + 1; j < ids.length; j++) {
                const a = sim.get(ids[i]);
                const b = sim.get(ids[j]);
                const pair = `${ids[i]} + ${ids[j]}`;
                if (!a || !b) continue;
                const shared = [a.fromNodeId, a.toNodeId].filter((n, k, arr) => n != null && arr.indexOf(n) === k && (n === b.fromNodeId || n === b.toNodeId));
                if (!shared.length) {
                    const ends = (s) => [s.geometry.coordinates[0], s.geometry.coordinates[s.geometry.coordinates.length - 1]];
                    const gap = Math.min(...ends(a).flatMap((p) => ends(b).map((q) => haversine(p, q))));
                    console.log(`${tag} merge ${pair}: no, not adjacent (no shared node; closest end points ${gap.toFixed(2)} m apart${gap < 0.5 ? ': overlapping but distinct nodes, which cannot be connected by script' : ''})`);
                    continue;
                }
                for (const nodeId of shared) {
                    const node = await sdk.DataModel.Nodes.getById({ nodeId });
                    const connected = node?.connectedSegmentIds ?? [];
                    const say = (text) => console.log(`${tag} merge ${pair} at node ${nodeId}: ${text}`);
                    if (connected.length !== 2) { say(`no, ${connected.length} segment(s) connected to the node [${connected.join(', ')}], a merge needs exactly 2`); continue; }
                    if (excludedNodes.has(nodeId)) { say('no, node kept by the user (removed from the summary)'); continue; }
                    const blocked = (await Promise.all([a, b].map(async (s) => {
                        const why = await mergeEligibilityRefusal(s);
                        return why && `segment ${s.id}: ${why}`;
                    }))).filter(Boolean);
                    if (blocked.length) { say(`no, ${blocked.join('; ')}`); continue; }
                    const refusal = mergeRefusal(nodeId, a, b);
                    if (refusal) {
                        const detail = refusal.startsWith('different road') ? ` (${a.roadType} vs ${b.roadType})`
                            : refusal.startsWith('different streets') ? ` (street ids ${a.primaryStreetId} vs ${b.primaryStreetId})`
                            : '';
                        say(`no, ${refusal}${detail}`);
                        continue;
                    }
                    if (await mergeWouldDuplicate(nodeId, a, b, sim)) { say('no, would duplicate an existing segment joining the same two nodes'); continue; }
                    say(`yes, planned (angle ${angleAtNode(nodeId, a, b).toFixed(1)}°)`);
                }
            }
        }
    }

    /** Name of a segment for the summary: "street, city", or the no-name label. */
    async function segmentName(id) {
        let address = null;
        try {
            address = await sdk.DataModel.Segments.getAddress({ segmentId: id });
        } catch (e) { /* segment not found: no name */ }
        const street = address?.street?.name || '';
        const city = address?.city?.name || '';
        return [street || t('savedNoName'), city].filter(Boolean).join(', ');
    }

    /** Length for the summary: one decimal under 10 m, whole meters above. */
    function formatLength(m) {
        return m < 10 ? `${m.toFixed(1)} m` : `${Math.round(m)} m`;
    }

    /** Localized road type names (id -> name), from the SDK; the id itself when unknown. */
    async function roadTypeNames() {
        const names = new Map();
        try {
            for (const type of await sdk.DataModel.Segments.getRoadTypes()) names.set(type.id, type.localizedName || type.name);
        } catch (e) { /* names unavailable: ids shown */ }
        return (id) => names.get(id) ?? String(id ?? '?');
    }

    /**
     * Every segment the plan modifies, one row per segment, with each change described as "before → after"
     * from the original segments (`original`, id -> segment as read before any simulated change), in the order
     * the steps are applied. Returns [{ id, name, length, changes: [text] }], sorted by name then id.
     */
    async function describeSegments(plan, original) {
        const describe = t('change');
        const typeName = await roadTypeNames();
        const changesById = new Map(); // id -> [text]
        const removedPointsById = new Map(); // id -> [{ index, coords }] shape points the simplification removes
        const push = (id, text) => {
            if (!changesById.has(id)) changesById.set(id, []);
            changesById.get(id).push(text);
        };
        const names = new Map();
        const nameOf = async (id) => {
            if (!names.has(id)) names.set(id, await segmentName(id));
            return names.get(id);
        };
        for (const [kind, step] of plan.steps) {
            if (kind === 'merge') {
                for (const { nodeId, ids: [a, b] } of step.nodes ?? []) {
                    push(a, describe.merge(b >= 0 ? b : t('tableNew'), nodeId));
                    push(b, describe.merge(a >= 0 ? a : t('tableNew'), nodeId));
                }
                continue;
            }
            if (kind === 'align') {
                for (const id of step.chain) {
                    const { before, after } = step.perId.get(id);
                    if (before !== after) push(id, describe.align(before, after));
                }
                for (const { nodeId, distance, segmentIds } of step.moves) {
                    for (const id of segmentIds) push(id, describe.alignNode(nodeId, distance.toFixed(2)));
                }
                continue;
            }
            if (kind === 'trace') {
                for (const id of step.ids) {
                    const stats = step.stats.get(id);
                    if (stats) push(id, describe.trace(stats.mean.toFixed(1), stats.max.toFixed(1), stats.before, stats.after));
                }
                for (const { nodeId, distance, segmentIds } of step.moves) {
                    for (const id of segmentIds) push(id, describe.traceNode(nodeId, distance.toFixed(1)));
                }
                continue;
            }
            if (kind === 'clone') {
                for (const id of step.ids) push(id, describe.clone(step.offset.distance, t('shiftArrow')[step.offset.dir]));
                continue;
            }
            if (MOVE_ACTIONS.includes(kind)) {
                const { op } = step;
                const wholeText = kind === 'shift' ? describe.shift(op.distance, t('shiftArrow')[op.dir])
                    : kind === 'rotate' ? describe.rotate(op.degrees, t('rotateDir')[op.dir])
                    : kind === 'nodeMove' ? describe.nodeMove(op.node, step.nodeId, op.dir === 'out')
                    : describe.resize(step.diameter.before.toFixed(1), step.diameter.after.toFixed(1));
                for (const id of step.ids) {
                    if (step.geoms.get(id)?.whole) {
                        push(id, wholeText);
                        continue;
                    }
                    for (const { nodeId, segmentIds } of step.moves) {
                        if (segmentIds.includes(id)) push(id, describe.followNode(nodeId));
                    }
                }
                continue;
            }
            for (const id of new Set(step.ids)) {
                const seg = original.get(id);
                if (kind === 'clean') push(id, describe.clean(await nameOf(id)));
                else if (isAttributeAction(kind)) push(id, ATTRIBUTE_ACTIONS[kind].describe(describe, seg, typeName));
                else if (kind === 'geometry' || kind === 'straighten') {
                    const { before, after } = step.perId?.get(id) ?? {};
                    push(id, describe[kind](before ?? '?', after ?? '?'));
                    if (kind === 'geometry' && step.perId?.get(id)?.removedPoints?.length) removedPointsById.set(id, step.perId.get(id).removedPoints);
                } else push(id, describe[kind]?.() ?? kind);
            }
        }
        const rows = [];
        for (const [id, changes] of changesById) {
            const segment = original.get(id) ?? await sdk.DataModel.Segments.getById({ segmentId: id });
            rows.push({
                id,
                name: await nameOf(id),
                length: segment ? lineLength(segment.geometry) : 0,
                changes,
                removedPoints: removedPointsById.get(id) ?? [],
            });
        }
        return rows.sort((a, b) => a.name.localeCompare(b.name) || a.id - b.id);
    }

    /** Applies the summary's plan, step by step; nothing outside the plan is written. */
    async function applyPlan(plan) {
        // Single window: the summary stays open during the run, then closes (a toast gives the result).
        setBusy(true);
        markPanelApplying();
        await refreshCountry();
        await primeJunctionKeys();
        // The map changed since the summary (other edit, other country): recompute and show it again.
        if (currentCountry.key !== plan.countryKey || await sdk.Editing.getUnsavedChangesCount() !== plan.unsavedCount) {
            showToast(t('planStale'), 4000);
            setBusy(false);
            const direct = DIRECT_ACTIONS.find((k) => plan.keys.has(k));
            return direct ? runDirect(direct, plan.options) : runClean(plan.keys, true, plan.excluded, plan.excludedNodes);
        }
        quotaBlocked = false;
        cleanRunning = true;
        updateQuotaLabel();
        runLog = new Map();
        // A merge replaces segments by new ones (new ids): remember the selection to restore it after the run.
        const selectedBefore = await selectedSegmentIds();
        const idsBefore = new Set((await sdk.DataModel.Segments.getAll()).map((s) => s.id));
        const steps = [
            ['clean', cleanNewSegments],
            ...Object.keys(ATTRIBUTE_ACTIONS).map((key) => [key, (step) => applyAttributeAction(key, step)]),
            ['straighten', straightenSegments],
            ['align', alignSegments],
            ['trace', traceSegments],
            ['clone', cloneSegments],
            ['shift', moveSegments],
            ['rotate', moveSegments],
            ['resize', moveSegments],
            ['nodeMove', moveSegments],
        ];
        try {
            for (const [key, fn] of steps) {
                if (!plan.steps.has(key)) continue;
                if (quotaBlocked) break; // cap reached: do not chain the next steps
                try {
                    await fn(plan.steps.get(key));
                } catch (e) {
                    console.error(`[${SCRIPT_ID}] erreur (${key})`, e);
                }
            }
            if (!quotaBlocked && (plan.steps.has('merge') || plan.steps.has('geometry'))) await simplifyGeometry(plan);
        } finally {
            const actions = [...runLog.values()].reduce((sum, e) => sum + e.actions, 0);
            runLog = null;
            hideReport();
            // After a clone, the copies are selected (ready to be shifted); otherwise the selection is restored.
            const copies = plan.steps.get('clone')?.created ?? [];
            if (copies.length) await selectSegments(copies);
            else await restoreSelection(selectedBefore, idsBefore);
            if (quotaBlocked) showToast(t('appliedStopped', actions), 6000);
            else showToast(t('appliedDone', actions), 4000);
            cleanRunning = false;
            setBusy(false);
            await refresh();
        }
    }

    /** Ids of the selected segments (empty when the selection is something else). */
    async function selectedSegmentIds() {
        const selection = await sdk.Editing.getSelection();
        if (!selection || String(selection.objectType).toLowerCase() !== 'segment') return [];
        return [...(selection.ids ?? [])];
    }

    /**
     * Restores the selection after a run: the selected segments that still exist, plus the segments created by the
     * merges (negative id, absent before the run). With a selection, the steps only touch it, so every new segment
     * comes from it. Does nothing if there was no selection.
     */
    async function restoreSelection(selectedBefore, idsBefore) {
        if (!selectedBefore.length) return;
        try {
            const now = (await sdk.DataModel.Segments.getAll()).map((s) => s.id);
            const wanted = new Set(selectedBefore);
            const ids = now.filter((id) => wanted.has(id) || (id < 0 && !idsBefore.has(id)));
            if (ids.length) await sdk.Editing.setSelection({ selection: { ids, objectType: 'segment' } });
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] selection not restored`, e);
        }
    }

    // ------------------------------------------------------- target

    /**
     * Target segments: the selection if there is one, otherwise the unsaved segments (negative id, wherever
     * they are; `exclude` holds those removed from the summary), otherwise all visible segments (loaded in the
     * current map extent). Returns { segments: Map id -> segment, visibleFallback } where `visibleFallback`
     * is true for the last case (planned edits then limited to VISIBLE_EDIT_LIMIT).
     */
    async function getTargetSegments(exclude = new Set()) {
        const targets = new Map();
        const selection = await sdk.Editing.getSelection();
        if (selection && String(selection.objectType).toLowerCase() === 'segment' && selection.ids?.length) {
            for (const id of selection.ids) {
                const segment = await sdk.DataModel.Segments.getById({ segmentId: id });
                if (segment) targets.set(id, segment);
            }
            return { segments: targets, visibleFallback: false };
        }
        for (const segment of await sdk.DataModel.Segments.getAll()) {
            if (segment.id < 0 && !exclude.has(segment.id)) targets.set(segment.id, segment);
        }
        if (targets.size) return { segments: targets, visibleFallback: false };
        return { segments: await getVisibleSegments(), visibleFallback: true };
    }

    /**
     * Keeps at most VISIBLE_EDIT_LIMIT edited objects (editKey, as the estimate counts them) among the planned
     * merges (`nodes`) and simplified segments (`ids`), nearest the map center first. A merge whose segments
     * are all kept anyway is kept too (it costs nothing, and the apply step would merge it). Returns
     * { nodes, ids, dropped } where `dropped` is the number of merges and segments left out.
     */
    async function limitVisibleEdits(nodes, ids, segments) {
        let center = null;
        try {
            const e = await sdk.Map.getMapExtent();
            center = [(e[0] + e[2]) / 2, (e[1] + e[3]) / 2];
        } catch (e) { /* no extent: planning order */ }
        const distance = (id) => {
            const coords = segments.get(id)?.geometry?.coordinates;
            return center && coords?.length ? haversine(center, coords[Math.floor(coords.length / 2)]) : 0;
        };
        const units = [
            ...nodes.map((node) => ({ node, segIds: node.ids })),
            ...ids.map((id) => ({ id, segIds: [id] })),
        ].map((u) => ({ ...u, distance: Math.min(...u.segIds.map(distance)) }));
        units.sort((a, b) => a.distance - b.distance);
        const keys = new Set();
        const kept = new Set();
        for (const unit of units) {
            const added = unit.segIds.map(editKey).filter((k) => !keys.has(k));
            if (keys.size + new Set(added).size > VISIBLE_EDIT_LIMIT) continue;
            for (const k of added) keys.add(k);
            kept.add(unit);
        }
        for (const unit of units) if (unit.node && unit.segIds.every((id) => keys.has(editKey(id)))) kept.add(unit);
        return {
            nodes: nodes.filter((node) => [...kept].some((u) => u.node === node)),
            ids: ids.filter((id) => [...kept].some((u) => u.id === id)),
            dropped: units.length - kept.size,
        };
    }

    /**
     * True when the piece [a, b] ([lon, lat]) has a part inside the extent [minLon, minLat, maxLon, maxLat]
     * (Liang-Barsky clipping), so a piece crossing the screen with both ends outside counts.
     */
    function pieceInExtent(a, b, extent) {
        const dx = b[0] - a[0];
        const dy = b[1] - a[1];
        let t0 = 0;
        let t1 = 1;
        for (const [p, q] of [[-dx, a[0] - extent[0]], [dx, extent[2] - a[0]], [-dy, a[1] - extent[1]], [dy, extent[3] - a[1]]]) {
            if (p === 0) {
                if (q < 0) return false;
                continue;
            }
            const r = q / p;
            if (p < 0) t0 = Math.max(t0, r);
            else t1 = Math.min(t1, r);
            if (t0 > t1) return false;
        }
        return true;
    }

    /** True when some part of the line (not only one of its points) lies inside the extent. */
    function lineInExtent(coords, extent) {
        if (coords.length === 1) return pieceInExtent(coords[0], coords[0], extent);
        for (let i = 1; i < coords.length; i++) if (pieceInExtent(coords[i - 1], coords[i], extent)) return true;
        return false;
    }

    /** All loaded segments with a part inside the map extent, even when none of their points is (ignoring the selection). */
    async function getVisibleSegments() {
        const targets = new Map();
        let extent = null;
        try {
            extent = await sdk.Map.getMapExtent(); // [minLon, minLat, maxLon, maxLat]
        } catch (e) { /* no extent: take all loaded segments */ }
        for (const segment of await sdk.DataModel.Segments.getAll()) {
            if (extent && !lineInExtent(segment.geometry.coordinates, extent)) continue;
            targets.set(segment.id, segment);
        }
        return targets;
    }

    // ----------------------------------------------- Douglas-Peucker

    /** Distance (m) from a point to the segment [a, b], in a local planar frame. */
    function pointToSegmentDist(p, a, b) {
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const len2 = dx * dx + dy * dy;
        if (len2 === 0) return Math.hypot(p.x - a.x, p.y - a.y);
        const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / len2));
        return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
    }

    /**
     * Douglas-Peucker on a list of GeoJSON positions [lon, lat].
     * Distances are computed in meters (local equirectangular projection);
     * the end points are always kept, and so are the first and last shape points distinct from their node when they lie within
     * DOGLEG_PROTECT_M of their node and the line turns there by at least DOGLEG_MIN_DEVIATION_DEG (micro-doglegs set the junction angle, hence the turn instruction).
     * Points superimposed on a neighbour are always removed (dropCoincidentPoints), dogleg or not, and so are the shape
     * points where the line folds back sharper than MIN_SHAPE_ANGLE_DEG (dropSharpAngles).
     * With `keepDoglegs` (segment simplification), the micro-doglegs of the original geometry (doglegPoints) are never
     * removed: dropShortDoglegs is skipped, and neither dropSharpAngles nor Douglas-Peucker touches them.
     * `protectDoglegs` false (with `keepDoglegs`): no dogleg is protected, the whole segment can be simplified.
     */
    function douglasPeucker(coords, epsilonM, keepDoglegs = false, protectDoglegs = true) {
        const start = dropCoincidentPoints(coords);
        // Without protection (segments added from suggestions: no junction angle to preserve), nothing is fixed.
        const fixed = keepDoglegs ? (protectDoglegs ? doglegPoints(start) : new Set()) : null;
        const dropShort = keepDoglegs ? (c) => c : dropShortDoglegs;
        // A single pass is not idempotent (chords change once points are removed):
        // repeat until a fixed point so that applying it again changes nothing.
        let current = dropSharpAngles(dropShort(start), fixed);
        for (;;) {
            const next = douglasPeuckerPass(current, epsilonM, fixed ?? doglegPoints(current));
            const trimmed = dropSharpAngles(dropShort(next), fixed);
            if (trimmed.length === current.length) return current;
            current = trimmed;
        }
    }

    /**
     * Removes the shape points where the line folds back on itself: while a shape point's two pieces meet at an angle
     * sharper than MIN_SHAPE_ANGLE_DEG (0 = U-turn, 180 = straight), the sharpest one is removed (removing it can
     * sharpen its neighbours, hence the loop). The end points are always kept, and so are the points in `kept`
     * (Set of the position arrays themselves, or null). Local equirectangular projection.
     */
    function dropSharpAngles(coords, kept = null) {
        const rad = Math.PI / 180;
        let out = coords;
        for (;;) {
            let sharpest = -1;
            let sharpestAngle = MIN_SHAPE_ANGLE_DEG;
            for (let i = 1; i < out.length - 1; i++) {
                if (kept?.has(out[i])) continue;
                const [lon, lat] = out[i];
                const kx = Math.cos(lat * rad);
                const u = [(out[i - 1][0] - lon) * kx, out[i - 1][1] - lat];
                const v = [(out[i + 1][0] - lon) * kx, out[i + 1][1] - lat];
                const norm = Math.hypot(...u) * Math.hypot(...v);
                if (!norm) continue;
                const angle = Math.acos(Math.min(1, Math.max(-1, (u[0] * v[0] + u[1] * v[1]) / norm))) / rad;
                if (angle < sharpestAngle) {
                    sharpestAngle = angle;
                    sharpest = i;
                }
            }
            if (sharpest < 0) return out;
            out = out.filter((_, i) => i !== sharpest);
        }
    }

    /**
     * Removes the interior points lying exactly on the previous kept point (or on the last point): two superimposed
     * points are redundant whatever their situation (dogleg protection included). The end points are always kept.
     */
    function dropCoincidentPoints(coords) {
        const last = coords.length - 1;
        const same = (a, b) => a[0] === b[0] && a[1] === b[1];
        const out = [];
        coords.forEach((c, i) => {
            if (i === 0 || i === last || (!same(c, out[out.length - 1]) && !same(c, coords[last]))) out.push(c);
        });
        return out.length === coords.length ? coords : out;
    }

    /**
     * Removes the shape points lying less than DOGLEG_REMOVE_M from an end node: such a dogleg is too
     * small to matter, whatever its angle. The end points are always kept.
     */
    function dropShortDoglegs(coords) {
        const last = coords.length - 1;
        if (last < 2) return coords;
        const out = coords.filter((c, i) => i === 0 || i === last
            || (haversine(coords[0], c) >= DOGLEG_REMOVE_M && haversine(coords[last], c) >= DOGLEG_REMOVE_M));
        return out.length === coords.length ? coords : out;
    }

    /**
     * Micro-doglegs of a geometry: the first and last shape points distinct from their node (points lying exactly on
     * the node set no angle, as in angleAtNode), when they lie within DOGLEG_PROTECT_M of it and the line turns there
     * by at least DOGLEG_MIN_DEVIATION_DEG (else almost aligned: no dogleg). They set the junction angle, hence the
     * turn instruction. Returns a Set of the position arrays themselves (they survive the filters).
     */
    function doglegPoints(coords) {
        const result = new Set();
        const last = coords.length - 1;
        if (last < 2) return result;
        const rad = Math.PI / 180;
        const { toXY } = localFrame(coords[0]);
        const pts = coords.map((c) => {
            const [x, y] = toXY(c);
            return { x, y };
        });
        const same = (i, j) => coords[i][0] === coords[j][0] && coords[i][1] === coords[j][1];
        // First index from `start` in direction `step` whose point differs from coords[ref], or -1.
        const nextDistinct = (start, step, ref) => {
            for (let i = start; i >= 0 && i <= last; i += step) if (!same(i, ref)) return i;
            return -1;
        };
        const isDogleg = (node, shape, step) => {
            if (shape <= 0 || shape >= last) return false;
            if (haversine(coords[node], coords[shape]) > DOGLEG_PROTECT_M) return false;
            const after = nextDistinct(shape + step, step, shape);
            if (after === -1) return false;
            const ax = pts[shape].x - pts[node].x, ay = pts[shape].y - pts[node].y;
            const bx = pts[after].x - pts[shape].x, by = pts[after].y - pts[shape].y;
            const cos = (ax * bx + ay * by) / (Math.hypot(ax, ay) * Math.hypot(bx, by));
            const deviation = Math.acos(Math.max(-1, Math.min(1, cos))) / rad;
            return deviation >= DOGLEG_MIN_DEVIATION_DEG;
        };
        const first = nextDistinct(1, 1, 0);
        if (isDogleg(0, first, 1)) result.add(coords[first]);
        const lastShape = nextDistinct(last - 1, -1, last);
        if (isDogleg(last, lastShape, -1)) result.add(coords[lastShape]);
        return result;
    }

    /** One Douglas-Peucker pass; the points in `kept` (Set of position arrays: micro-doglegs) stay whatever their offset. */
    function douglasPeuckerPass(coords, epsilonM, kept) {
        if (coords.length < 3) return coords;
        const { toXY } = localFrame(coords[0]);
        const pts = coords.map((c) => {
            const [x, y] = toXY(c);
            return { x, y };
        });
        const last = coords.length - 1;
        const keep = coords.map((c, i) => i === 0 || i === last || kept.has(c));
        // Douglas-Peucker on each stretch between two kept points.
        const anchors = keep.flatMap((k, i) => (k ? [i] : []));
        const stack = anchors.slice(1).map((end, i) => [anchors[i], end]);
        while (stack.length) {
            const [from, to] = stack.pop();
            let maxD = 0;
            let idx = -1;
            for (let i = from + 1; i < to; i++) {
                const d = pointToSegmentDist(pts[i], pts[from], pts[to]);
                if (d > maxD) { maxD = d; idx = i; }
            }
            if (idx !== -1 && maxD > epsilonM) {
                keep[idx] = true;
                stack.push([from, idx], [idx, to]);
            }
        }
        return coords.filter((_, i) => keep[i]);
    }

    /** Shows a transient message at the bottom of the screen, which disappears on its own after `durationMs`. */
    /**
     * Persistent toast with a progress bar, in the same stack as showToast. Returns { update(text, fraction), close() };
     * `fraction` (0 to 1) sets the bar. Closing it twice is harmless.
     */
    function showProgress(text) {
        const box = document.createElement('div');
        Object.assign(box.style, {
            margin: '4px 0', padding: '8px 16px', borderRadius: '6px', minWidth: '260px',
            background: 'rgba(0,0,0,0.8)', color: '#fff', font: '13px sans-serif', pointerEvents: 'none',
        });
        const label = document.createElement('div');
        const track = document.createElement('div');
        Object.assign(track.style, { marginTop: '6px', height: '4px', borderRadius: '2px', background: 'rgba(255,255,255,0.25)', overflow: 'hidden' });
        const bar = document.createElement('div');
        Object.assign(bar.style, { height: '100%', width: '0%', background: '#4fc3f7', transition: 'width 0.15s' });
        track.appendChild(bar);
        box.append(label, track);
        toastStack().appendChild(box);
        const update = (value, fraction) => {
            label.textContent = value;
            if (fraction != null) bar.style.width = `${Math.round(Math.min(1, Math.max(0, fraction)) * 100)}%`;
        };
        update(text, 0);
        return { update, close: () => box.remove() };
    }

    /** Stack of the toasts (bottom center), created on first use. */
    function toastStack() {
        let stack = document.getElementById(`${SCRIPT_ID}-toasts`);
        if (!stack) {
            stack = document.createElement('div');
            stack.id = `${SCRIPT_ID}-toasts`;
            Object.assign(stack.style, {
                position: 'fixed', bottom: '40px', left: '50%', transform: 'translateX(-50%)',
                zIndex: 10003, display: 'flex', flexDirection: 'column', alignItems: 'center',
                pointerEvents: 'none',
            });
            document.body.appendChild(stack);
        }
        return stack;
    }

    function showToast(text, durationMs = 2500) {
        const toast = document.createElement('div');
        toast.textContent = text;
        Object.assign(toast.style, {
            position: 'fixed', bottom: '40px', left: '50%', transform: 'translateX(-50%)',
            zIndex: 10003, padding: '8px 16px', borderRadius: '6px',
            background: 'rgba(0,0,0,0.8)', color: '#fff', font: '13px sans-serif',
            pointerEvents: 'none', opacity: '0', transition: 'opacity 0.3s',
        });
        Object.assign(toast.style, { position: 'static', transform: 'none', margin: '4px 0' });
        toastStack().appendChild(toast);
        requestAnimationFrame(() => { toast.style.opacity = '1'; });
        setTimeout(() => {
            toast.style.opacity = '0';
            setTimeout(() => toast.remove(), 300);
        }, durationMs);
    }

    /**
     * True if the node `nodeId` joining `a` and `b` is "useless": same road type, same street (name and city),
     * compatible directions, same speed limits, same "unpaved" option and same restrictions, no loop. The angle at
     * the node does not matter.
     */
    function canMergeAt(nodeId, a, b) {
        return mergeRefusal(nodeId, a, b) === null;
    }

    /** Reason why the node `nodeId` joining `a` and `b` cannot be merged (see canMergeAt), or null if it can. */
    function mergeRefusal(nodeId, a, b) {
        if (!a || !b || a.id === b.id) return 'segments missing or identical';
        // Direction of the segment seen from the node: 'both', 'in' (arrives at the node) or 'out' (leaves the node).
        const dirAt = (seg) => {
            if (seg.isTwoWay) return 'both';
            return seg.isAtoB === (nodeId === seg.toNodeId) ? 'in' : 'out';
        };
        if (a.roadType !== b.roadType) return 'different road types';
        if (a.primaryStreetId !== b.primaryStreetId) return 'different streets';
        if (Boolean(a.isTwoWay) !== Boolean(b.isTwoWay)) return 'different directions (one-way/two-way)';
        if (!a.isTwoWay && dirAt(a) === dirAt(b)) return 'incompatible one-way directions';
        if (Boolean(a.flagAttributes?.unpaved) !== Boolean(b.flagAttributes?.unpaved)) return 'different unpaved option';
        if (JSON.stringify(a.restrictions ?? []) !== JSON.stringify(b.restrictions ?? [])) return 'different restrictions';
        // Speed limits: compared in each travel direction through the node.
        const speedIn = (s) => (nodeId === s.toNodeId ? s.fwdSpeedLimit : s.revSpeedLimit);
        const speedOut = (s) => (nodeId === s.fromNodeId ? s.fwdSpeedLimit : s.revSpeedLimit);
        if ((speedIn(a) ?? null) !== (speedOut(b) ?? null)) return 'different speed limits';
        if ((speedOut(a) ?? null) !== (speedIn(b) ?? null)) return 'different speed limits';
        if (otherEnd(a, nodeId) === otherEnd(b, nodeId)) return 'the merged segment would be a loop';
        return null;
    }

    /** Node at the end of `segment` opposite to `nodeId`. */
    function otherEnd(segment, nodeId) {
        return nodeId === segment.fromNodeId ? segment.toNodeId : segment.fromNodeId;
    }

    /**
     * True if a segment other than `a` and `b` already joins the two nodes the merge of `a` and `b` at `nodeId`
     * would join: the merged segment would duplicate it, so the node must not be merged.
     */
    async function mergeWouldDuplicate(nodeId, a, b, segments) {
        const ends = [otherEnd(a, nodeId), otherEnd(b, nodeId)];
        const node = await sdk.DataModel.Nodes.getById({ nodeId: ends[0] });
        for (const id of node?.connectedSegmentIds ?? []) {
            if (id === a.id || id === b.id) continue;
            let seg = segments.get(id);
            if (!seg) {
                try { seg = await sdk.DataModel.Segments.getById({ segmentId: id }); } catch { seg = null; }
            }
            if (!seg) continue;
            const nodes = [seg.fromNodeId, seg.toNodeId];
            if (ends.every((n) => nodes.includes(n))) return true;
        }
        return false;
    }

    /**
     * Angle in degrees (0 to 180) between segments `a` and `b` at the node `nodeId` they share, measured between
     * the node and the first distinct shape point of each segment (local equirectangular projection).
     * 180 means the two segments are aligned. NaN when it cannot be computed.
     */
    function angleAtNode(nodeId, a, b) {
        const leg = (seg) => {
            const coords = seg.geometry?.coordinates ?? [];
            const pts = nodeId === seg.fromNodeId ? coords : nodeId === seg.toNodeId ? [...coords].reverse() : [];
            const next = pts.slice(1).find((p) => p[0] !== pts[0][0] || p[1] !== pts[0][1]);
            return next ? [pts[0], next] : null;
        };
        const la = leg(a);
        const lb = leg(b);
        if (!la || !lb) return NaN;
        const rad = Math.PI / 180;
        const cosLat = Math.cos(la[0][1] * rad);
        const vec = ([o, p]) => [(p[0] - o[0]) * cosLat, p[1] - o[1]];
        const [ax, ay] = vec(la);
        const [bx, by] = vec(lb);
        const cos = (ax * bx + ay * by) / (Math.hypot(ax, ay) * Math.hypot(bx, by));
        return Math.acos(Math.max(-1, Math.min(1, cos))) / rad;
    }

    /**
     * Useless nodes whose two segments are both in `ids`, the segments being read from `segments`
     * (id -> segment, possibly simulated copies), except the nodes in `excludedNodes` (kept by the user in the
     * summary). Returns [{ nodeId, ids: [a, b], coords }].
     */
    async function findMergeableNodes(ids, segments, excludedNodes = new Set()) {
        const result = [];
        const seen = new Set();
        // Second phantom-node test, independent of Nodes.isVirtual: ends of every loaded segment, by node.
        const endsAt = new Map();
        try {
            for (const seg of await sdk.DataModel.Segments.getAll()) {
                for (const n of [seg.fromNodeId, seg.toNodeId]) {
                    if (n == null) continue;
                    if (!endsAt.has(n)) endsAt.set(n, new Set());
                    endsAt.get(n).add(seg.id);
                }
            }
        } catch (e) { /* no second test */ }
        for (const id of ids) {
            const segment = segments.get(id);
            if (!segment) continue;
            for (const nodeId of [segment.fromNodeId, segment.toNodeId]) {
                if (nodeId == null || seen.has(nodeId)) continue;
                seen.add(nodeId);
                if (excludedNodes.has(nodeId)) { console.log(`[${SCRIPT_ID}] merge: node ${nodeId} not merged: kept by the user (removed from the summary)`); continue; }
                const node = await sdk.DataModel.Nodes.getById({ nodeId });
                const connected = node?.connectedSegmentIds ?? [];
                if (connected.length === 2 && await isVirtualNode(nodeId)) { console.log(`[${SCRIPT_ID}] merge: node ${nodeId} not merged: virtual (phantom) node`); continue; }
                if (connected.length === 2 && [...(endsAt.get(nodeId) ?? [])].some((c) => !connected.includes(c))) { console.log(`[${SCRIPT_ID}] merge: node ${nodeId} not merged: it is the end of another segment (phantom node)`); continue; }
                if (connected.length !== 2 || !connected.every((c) => ids.has(c))) {
                    if (connected.length === 2) console.log(`[${SCRIPT_ID}] merge: node ${nodeId} (segments ${connected.join(', ')}) not merged: a segment is not eligible (saved segment in a country where only unsaved ones may be merged, rights, lock, or not targeted)`);
                    continue;
                }
                const [a, b] = connected.map((c) => segments.get(c));
                const refusal = mergeRefusal(nodeId, a, b);
                if (refusal) { console.log(`[${SCRIPT_ID}] merge: node ${nodeId} (segments ${connected.join(', ')}) not merged: ${refusal}`); continue; }
                if (await mergeWouldDuplicate(nodeId, a, b, segments)) { console.log(`[${SCRIPT_ID}] merge: node ${nodeId} (segments ${connected.join(', ')}) not merged: would duplicate an existing segment`); continue; }
                result.push({ nodeId, ids: connected, coords: node.geometry?.coordinates ?? null });
            }
        }
        return result;
    }

    /**
     * Merges the planned segments (`allowedIds`) joined by useless nodes, plus the segments those merges create
     * (`isCreated`). Unsaved segments only where mergeUnsavedOnly(). Returns the number of merges.
     */
    async function mergeUselessNodes(allowedIds, isCreated, mergedAway, excludedNodes = new Set()) {
        let total = 0;
        // mergeSegments refuses groups of more than 2 segments: merge two at a time,
        // then re-read the data (ids change) until there is nothing left to merge.
        for (let pass = 0; pass < 20; pass++) {
            const current = new Map();
            for (const seg of await sdk.DataModel.Segments.getAll()) {
                if (!allowedIds.has(seg.id) && !isCreated(seg.id)) continue;
                if (await mergeEligibilityRefusal(seg)) continue;
                current.set(seg.id, seg);
            }
            const n = await mergePass(current, mergedAway, excludedNodes);
            if (n === 0 || quotaBlocked) break;
            total += n;
        }
        return total;
    }

    /** One pass: merges disjoint pairs of segments. Returns the number of successful merges. */
    async function mergePass(segments, mergedAway, excludedNodes) {
        const pairs = [];
        const used = new Set();
        for (const { ids } of await findMergeableNodes(new Set(segments.keys()), segments, excludedNodes)) {
            if (ids.some((id) => used.has(id))) continue;
            for (const id of ids) used.add(id);
            pairs.push(ids);
        }

        let merged = 0;
        for (const ids of pairs) {
            // A merge touches the two original segments; the segment it creates counts with the first one
            // (editKey alias), so that merging again or simplifying it adds nothing.
            const keys = ids.map(editKey);
            if (!reserveEdits(keys)) break;
            try {
                const before = new Set((await sdk.DataModel.Segments.getAll()).map((s) => s.id));
                await sdk.DataModel.Segments.mergeSegments({ segmentIds: ids });
                for (const s of await sdk.DataModel.Segments.getAll()) if (!before.has(s.id)) editKeyAliases.set(s.id, keys[0]);
                logChange('merge', ids);
                for (const id of ids) mergedAway.add(id);
                merged++;
            } catch (e) {
                console.warn(`[${SCRIPT_ID}] fusion impossible des segments ${ids.join(', ')}`, e);
                showToast(t('mergeFailed', e?.message ?? e), 6000);
            }
        }
        return merged;
    }

    /**
     * Merges the planned useless nodes, then reduces the shape points of the planned segments and of the
     * segments created by the merges, without moving their end points.
     */
    async function simplifyGeometry(plan) {
        try {
            const mergeStep = plan.steps.get('merge');
            const geometryStep = plan.steps.get('geometry');
            // A merge creates a new unsaved segment (negative id, absent before): it comes from planned segments.
            const initial = new Set((await sdk.DataModel.Segments.getAll()).map((s) => s.id));
            const isCreated = (id) => id < 0 && !initial.has(id);
            // Ids consumed by a merge no longer exist (the merge recreates the segment): never write to them.
            const mergedAway = new Set();
            const merged = mergeStep ? await mergeUselessNodes(new Set(mergeStep.ids), isCreated, mergedAway, plan.excludedNodes) : 0;
            const planned = new Set([...(geometryStep?.ids ?? []), ...(mergeStep?.ids ?? [])]);
            let removed = 0;
            for (const segment of await sdk.DataModel.Segments.getAll()) {
                const id = segment.id;
                if (mergedAway.has(id)) continue;
                if (!planned.has(id) && !isCreated(id)) continue;
                if (await simplifyRefusal(segment, null)) continue;
                if (quotaBlocked) break;
                const coords = segment.geometry.coordinates;
                const simplified = douglasPeucker(coords, DP_EPSILON_M, true, !plan.options?.targets);
                if (!simplificationWorthIt(coords, coords.length - simplified.length)) continue;
                if (!reserveEdits([editKey(id)])) break;
                try {
                    await sdk.DataModel.Segments.updateSegment({
                        segmentId: id,
                        geometry: { type: 'LineString', coordinates: simplified },
                    });
                    removed += coords.length - simplified.length;
                    logChange('geometry', [id], coords.length - simplified.length);
                } catch (e) {
                    console.warn(`[${SCRIPT_ID}] simplification impossible du segment ${id}`, e);
                }
            }
            console.log(`[${SCRIPT_ID}] simplify geometry : ${removed} point(s) de forme supprimé(s), ${merged} nœud(s) inutile(s) fusionné(s)`);
        } catch (e) {
            console.error(`[${SCRIPT_ID}] erreur de simplification de géométrie`, e);
        }
    }

    // ---------------------------------------------------------- refresh

    async function refresh() {
        // Avoids concurrent runs; a request received during a refresh triggers another one.
        if (refreshing) {
            refreshAgain = true;
            return;
        }
        refreshing = true;
        try {
            do {
                refreshAgain = false;
                await refreshCountry();
                // No unsaved change left: everything was undone, nothing to count.
                if (!cleanRunning && await sdk.Editing.getUnsavedChangesCount() === 0) discardPendingEdits();
                shortSegments = await findShortSegments();
                unconnectedNodes = await findUnconnectedNodes();
                closeShapeEnds = await findCloseShapeEnds();
                googleSuggestions = await findGoogleSuggestions();
                shortSuggestions = await findShortSuggestions();
                await drawHighlights();
                updateToolbar();
            } while (refreshAgain);
        } catch (e) {
            console.error(`[${SCRIPT_ID}] erreur de rafraîchissement`, e);
        } finally {
            refreshing = false;
        }
    }

    function scheduleRefresh() {
        clearTimeout(refreshTimer);
        refreshTimer = setTimeout(refresh, REFRESH_DELAY_MS);
    }

    function registerEvents() {
        sdk.Events.trackDataModelEvents({ dataModelName: 'segments' });
        sdk.Events.trackDataModelEvents({ dataModelName: 'segmentSuggestions' });

        sdk.Events.on({
            eventName: 'wme-data-model-objects-changed',
            eventHandler: ({ dataModelName }) => {
                if (dataModelName === 'segments' || dataModelName === 'segmentSuggestions') scheduleRefresh();
            },
        });
        sdk.Events.on({
            eventName: 'wme-data-model-objects-added',
            eventHandler: ({ dataModelName }) => {
                // Segments loaded from the server too: their ends close to a shape point get a purple circle.
                if (dataModelName === 'segmentSuggestions' || dataModelName === 'segments') scheduleRefresh();
            },
        });
        sdk.Events.on({
            eventName: 'wme-data-model-objects-removed',
            eventHandler: ({ dataModelName }) => {
                if (dataModelName === 'segments' || dataModelName === 'segmentSuggestions') scheduleRefresh();
            },
        });
        sdk.Events.on({
            eventName: 'wme-data-model-objects-saved',
            eventHandler: ({ dataModelName }) => {
                if (dataModelName !== 'segments') return;
                commitPendingEdits();
                // The direction analysis is not modal: it may stay open across a save, minus what was applied.
                if (analysisShown) pruneAnalysisAfterSave();
                else hideReport();
                scheduleRefresh();
            },
        });

        try {
            sdk.Events.on({ eventName: 'wme-selection-changed', eventHandler: onSelectionChanged });
        } catch (e) {
            console.warn(`[${SCRIPT_ID}] selection events unavailable`, e);
        }

        for (const eventName of ['wme-after-edit', 'wme-after-undo', 'wme-after-redo-clear', 'wme-map-data-loaded']) {
            sdk.Events.on({ eventName, eventHandler: scheduleRefresh });
        }
    }
})();
