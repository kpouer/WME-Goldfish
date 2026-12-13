# WME Goldfish 🐟

**Goldfish, a fish to help you manage Koifish.**

Goldfish is a userscript for the **Waze Map Editor**, mainly meant to handle **Koifish**, the code name of Waze's project to integrate Google Maps data into WME. It helps clean up the segments imported this way (or drawn in the editor): tiny segments, dangling nodes, leftover names, overly detailed geometry. It can also **realign the selected segments on the GPS traces**. Every cleanup change is shown in a summary first and only applied after you confirm it.

The interface follows the WME language (English and French).

## Features

### Detection on the map

Goldfish draws markers on the map and updates them automatically while you edit:

- **Segments that are too short**: unsaved segments shorter than 1 m are circled in red, and a badge on the button shows how many there are. Saved segments are never reported.
- **Unconnected nodes**: a dangling node is marked when another segment is closer than 5 m (at any distance for Primary Street, Minor/Major Highway, Freeway and Ramp).
- **Shape point too close to a node**: a segment end lying less than 1 m from the next shape point is circled in purple (saved or unsaved segment), so you can fix that dogleg by hand.
- **Short suggestions**: open segment suggestions shorter than 1 m get a dashed red circle: they must be rejected (WME refuses to save them).
- **Google suggestions**: open segment-creation suggestions from the Google account, for road types above Street, get a green halo (read-only).

### Cleanup actions

A button in the edit toolbar (it can also be dragged anywhere on the map) gives you:

| Button | Action | Segments concerned |
|---|---|---|
| 🐟 | **Clean**: merges the useless nodes then simplifies the geometry, after a summary | Those of Simplify geometry |
| 〰 | Simplify geometry | Selection, otherwise the unsaved segments, otherwise the segments visible on the map |
| | **Straighten**: keep only the two end points | Selection |
| | **Align**: put the intermediate nodes of a chain on the line between its two ends | Selection (a single chain) |
| | **GPS traces**: realign on the GPS traces (see below) | Selection |
| | **Clone**: copy the selection 5 m to the east (or south), connections included | Selection (not roundabouts) |
| | **Direction analysis**: list the segments whose direction does not match the GPS traces (see below) | Selection, otherwise the visible segments |
| ↶ | **Rollback**: undo Goldfish's own changes (not yours) with WME's undo | |
| « | Collapse the bar to the fish and its counters (» expands it) | |

With segment suggestions selected, the fish becomes the koi: it rejects those shorter than 1 m ("Looks like a bug") and adds the others to the map; the segments it adds to the map get street and city "None", the *Street* road type, two-way and no *unpaved* flag (these changes are only made by the koi), then the useless nodes between them are merged and their geometry is simplified, as **Simplify geometry** does.

Straighten, align, GPS traces and clone need a selection (their buttons are disabled otherwise) and are applied at once, without a summary (WME's undo reverts them). Keyboard shortcuts, editable in the WME *Scripts* tab: `1` fish, `2` straighten, `3` align, `4` GPS traces.

**Simplify geometry** does two things:

1. It merges segments joined by a useless node (exactly two segments with the same road type, street, direction, *unpaved* flag, restrictions and speed limits, whatever the angle at the node, and never when the merged segment would join the same two nodes as another segment). By default, and always in France, only unsaved segments are merged.
2. It removes useless shape points (Douglas-Peucker, 0.5 m tolerance). End points are kept, and so are the first and last shape points when they lie within 10 m of their node and turn the line by at least 5°: these micro-doglegs set the junction angle, and therefore the turn instruction. Doglegs are never simplified, whatever their length; other shape points sharper than 20° are always removed. Roundabout segments are never touched.

Saved segments are only touched when they are visible on screen and when your rank (lock level) and editing area allow it.

### Realign on the GPS traces

Select segments and click the **GPS traces** button: Goldfish reads WME's GPS traces layer (only the traces running the segment's way; a two-way road is centered between its two directions) and measures every 5 m how far the segment lies from them. A segment more than 2 m away is redrawn onto the traces, curves included, and its end nodes follow; otherwise you are told it is already aligned. Tunnels, underground segments, roundabouts, little-used roads and stacked interchanges are left alone. Like the other standalone buttons (straighten, align, clone), it applies at once; WME's undo reverts it.

### Check the direction

The **direction analysis** button reads the same GPS traces on the selection, otherwise on the visible segments, and lists the segments whose direction does not match: one-way roads driven the other way or both ways, two-way roads driven one way only, unknown directions. Nothing is written until you click a row's fix button; the list stays open while you move and edit the map. Check before fixing: some traces may come from a nearby road or from isolated wrong-way drivers.

### Move the selection

Hover the fish with segments selected: a panel offers four arrows to **shift** the selection by a chosen distance (1 m by default). When the selection is a roundabout, it also offers **rotation**, **diameter** change (shrink / grow) and, for a single roundabout segment, moving each of its two nodes one shape point in or out. Moves never count toward the hourly cap.

### Summary before applying

The cleanup actions never write anything directly. You first get a **summary**: a table listing each segment that will change, with its name, id, length and every change as "before → after", plus an estimate of the scripted edits against the hourly cap. The planned segments are highlighted with a halo on the map (its color can be set in the WME *Scripts* tab), and clicking a row selects the segment.

Nothing changes until you click **Apply**. While the summary is open, the map, the Save button and WME keyboard shortcuts are blocked, so the map cannot change under your feet. If it did change anyway, the summary is recomputed.

After the run, a message gives the number of changes applied. Everything can be reverted with WME's own **undo**.

## Safety

- Goldfish **never saves**: you review the result and save in WME as usual.
- It **never adds** any road on its own (a merge only replaces segments with one; only the clone button copies the selection, on request) and never erases the name of a saved road.
- It follows the French community's [charter on scripts and mass editing](https://www.waze.com/discuss/t/scripts-et-edition-de-masse-la-doctrine-de-la-communaute-france/414279), applied by default in every country:
  - **500 scripted edits per sliding hour**, counted per country and shared between WME tabs. Each object counts once until it is saved. When the cap is reached, the run stops and you are told so.
  - Merging is limited to unsaved segments.
  - An action your rank or editing area does not allow is never offered.
- The country is read from the map and shown in the toolbar, with the edit counter.
- The toolbar glows green, orange or red depending on whether your installed version is current, ahead of or behind the one published on Greasy Fork (a button then opens the update).
- A **debug mode** (WME *Scripts* tab) logs in the console why each segment is or is not touched.

## Usage

1. Draw or import segments, or select the ones to process.
2. Choose the actions run by **Clean** in the WME *Scripts* tab, or click a single action button.
3. Check the summary, then click **Apply**.
4. Check the result, then save in WME.

## Limitations

- Connecting two overlapping nodes is not possible: the WME SDK has no method that really merges two nodes.
- GPS traces realignment depends on the traffic recorded by Waze, and the traces are only precise to a meter or two.

## Links

- Source code and issues: <https://github.com/kpouer/WME-Goldfish>
- License: MIT

---

# WME Goldfish 🐟 (français)

**Goldfish, un poisson pour vous aider à gérer Koifish.**

Goldfish est un script pour le **Waze Map Editor**, principalement destiné à gérer **Koifish**, le nom de code du projet Waze d'intégration des données Google Maps dans WME. Il aide à nettoyer les segments importés de cette façon (ou dessinés dans l'éditeur) : segments minuscules, nœuds non connectés, noms résiduels, géométrie trop détaillée. Il peut aussi **réaligner les segments sélectionnés sur les traces GPS**. Chaque modification de nettoyage est d'abord présentée dans un résumé et n'est appliquée qu'après validation.

L'interface suit la langue de WME (français et anglais).

## Fonctions

### Détection sur la carte

Goldfish place des repères sur la carte et les met à jour automatiquement pendant l'édition :

- **Segments trop courts** : les segments non enregistrés de moins de 1 m sont entourés en rouge, et un badge sur le bouton en indique le nombre. Les segments enregistrés ne sont jamais signalés.
- **Nœuds non connectés** : un nœud en bout de segment est signalé quand un autre segment est à moins de 5 m (à toute distance pour Primary Street, Minor/Major Highway, Freeway et Ramp).
- **Point de forme trop proche d'un nœud** : une extrémité de segment à moins de 1 m du point de forme suivant est entourée en violet (segment enregistré ou non), pour corriger ce dogleg à la main.
- **Suggestions trop courtes** : les suggestions de segment ouvertes de moins de 1 m sont entourées d'un cercle rouge en pointillés : elles doivent être rejetées (WME refuse de les enregistrer).
- **Suggestions Google** : les suggestions de création de segment ouvertes du compte Google, pour les types de route supérieurs à Street, reçoivent un halo vert (lecture seule).

### Actions de nettoyage

Un bouton dans la barre d'édition (il peut aussi être déplacé n'importe où sur la carte) propose :

| Bouton | Action | Segments concernés |
|---|---|---|
| 🐟 | **Nettoyer** : fusionne les nœuds inutiles puis simplifie la géométrie, après un résumé | Ceux de Simplifier la géométrie |
| 〰 | Simplifier la géométrie | Sélection, sinon les segments non enregistrés, sinon les segments visibles |
| | **Rendre rectiligne** : ne garde que les deux extrémités | Sélection |
| | **Aligner** : place les nœuds intermédiaires d'une chaîne sur la droite entre ses deux extrémités | Sélection (une seule chaîne) |
| | **Traces GPS** : réaligne sur les traces GPS (voir plus bas) | Sélection |
| | **Cloner** : copie la sélection à 5 m à l'est (ou au sud), connexions comprises | Sélection (hors ronds-points) |
| | **Analyse du sens** : liste les segments dont le sens ne correspond pas aux traces GPS (voir plus bas) | Sélection, sinon les segments visibles |
| ↶ | **Annuler** : défait les modifications de Goldfish (pas les vôtres) avec l'annulation de WME | |
| « | Réduire la barre au poisson et à ses compteurs (» la déplie) | |

Quand des suggestions de segment sont sélectionnées, le poisson devient le koï : il rejette celles de moins de 1 m (« Looks like a bug ») et ajoute les autres à la carte ; les segments qu'il ajoute à la carte passent en rue et ville « Aucune », en type *Street*, en double sens et sans option *non bitumé* (seul le koï fait ces changements), puis les nœuds inutiles entre eux sont fusionnés et leur géométrie simplifiée, comme le fait **Simplifier la géométrie**.

Rendre rectiligne, aligner, traces GPS et cloner nécessitent une sélection (leurs boutons sont désactivés sinon) et s'appliquent directement, sans résumé (l'annulation de WME les défait). Raccourcis clavier, modifiables dans l'onglet *Scripts* de WME : `1` poisson, `2` rectiligne, `3` aligner, `4` traces GPS.

**Simplifier la géométrie** fait deux choses :

1. Elle fusionne les segments reliés par un nœud inutile (exactement deux segments de même type de route, même rue, même sens, même option *non bitumé*, mêmes restrictions et mêmes limitations de vitesse, quel que soit l'angle au nœud, et jamais si le segment fusionné relierait les mêmes deux nœuds qu'un autre segment). Par défaut, et toujours en France, seuls les segments non enregistrés sont fusionnés.
2. Elle retire les points de forme inutiles (Douglas-Peucker, tolérance 0,5 m). Les extrémités sont conservées, ainsi que le premier et le dernier point de forme lorsqu'ils sont à moins de 10 m de leur nœud et font tourner la ligne d'au moins 5° : ces micro-doglegs fixent l'angle de l'intersection, et donc l'instruction de navigation. Les doglegs ne sont jamais simplifiés, quelle que soit leur longueur ; les autres points de forme à angle inférieur à 20° sont toujours retirés. Les segments de rond-point ne sont jamais touchés.

Les segments enregistrés ne sont touchés que s'ils sont visibles à l'écran et si votre rang (niveau de verrouillage) et votre zone d'édition le permettent.

### Réaligner sur les traces GPS

Sélectionnez des segments et cliquez sur le bouton **traces GPS** : Goldfish lit le calque des traces GPS de WME (seulement les traces dans le sens du segment ; un double sens est centré entre ses deux sens) et mesure tous les 5 m l'écart entre le segment et les traces. Un segment à plus de 2 m est redessiné sur les traces, virages compris, et ses nœuds d'extrémité suivent ; sinon, un message indique qu'il est déjà aligné. Les tunnels, segments souterrains, ronds-points, routes peu fréquentées et échangeurs empilés ne sont pas modifiés. Comme les autres boutons indépendants (rendre rectiligne, aligner, cloner), il s'applique directement ; l'annulation de WME le défait.

### Vérifier le sens de circulation

Le bouton d'**analyse du sens** lit les mêmes traces GPS sur la sélection, sinon sur les segments visibles, et liste les segments dont le sens ne correspond pas : sens uniques parcourus à contresens ou dans les deux sens, doubles sens parcourus dans un seul sens, sens inconnus. Rien n'est écrit avant de cliquer sur le bouton de correction d'une ligne ; la liste reste ouverte pendant que vous déplacez et modifiez la carte. Vérifiez avant de corriger : certaines traces peuvent venir d'une route voisine ou de rares conducteurs à contresens.

### Déplacer la sélection

Survolez le poisson avec des segments sélectionnés : un panneau propose quatre flèches pour **décaler** la sélection d'une distance choisie (1 m par défaut). Si la sélection est un rond-point, il propose aussi la **rotation**, le changement de **diamètre** (réduire / agrandir) et, pour un seul segment de rond-point, le déplacement de chacun de ses deux nœuds d'un point de forme vers l'intérieur ou l'extérieur. Ces déplacements ne comptent jamais dans le plafond horaire.

### Résumé avant application

Les actions de nettoyage n'écrivent jamais directement. Vous obtenez d'abord un **résumé** : un tableau listant chaque segment qui va changer, avec son nom, son id, sa longueur et chaque changement « avant → après », ainsi qu'une estimation des éditions scriptées par rapport au plafond horaire. Les segments prévus sont entourés d'un halo sur la carte (couleur réglable dans l'onglet *Scripts* de WME), et un clic sur une ligne sélectionne le segment.

Rien n'est modifié avant de cliquer sur **Appliquer**. Tant que le résumé est ouvert, la carte, le bouton Enregistrer et les raccourcis clavier de WME sont bloqués, pour que la carte ne change pas sous vos pieds. Si elle a changé malgré tout, le résumé est recalculé.

À la fin, un message indique le nombre de modifications appliquées. Tout se défait avec l'**annulation** de WME.

## Sécurité

- Goldfish **n'enregistre jamais** : vous vérifiez le résultat et enregistrez dans WME comme d'habitude.
- Il **n'ajoute aucune route** de lui-même (une fusion ne fait que remplacer des segments par un seul ; seul le bouton de clonage copie la sélection, à la demande) et n'efface jamais le nom d'une route enregistrée.
- Il respecte la [doctrine de la communauté France sur les scripts et l'édition de masse](https://www.waze.com/discuss/t/scripts-et-edition-de-masse-la-doctrine-de-la-communaute-france/414279), appliquée par défaut dans tous les pays :
  - **500 éditions scriptées par heure glissante**, comptées par pays et partagées entre les onglets WME. Chaque objet compte une seule fois jusqu'à son enregistrement. Quand le plafond est atteint, l'exécution s'arrête et vous en êtes averti.
  - La fusion est limitée aux segments non enregistrés.
  - Une action que votre rang ou votre zone d'édition n'autorise pas n'est jamais proposée.
- Le pays est lu sur la carte et affiché dans la barre d'outils, avec le compteur d'éditions.
- La barre d'outils est entourée d'un halo vert, orange ou rouge selon que la version installée est à jour, en avance ou en retard sur celle publiée sur Greasy Fork (un bouton ouvre alors la mise à jour).
- Un **mode debug** (onglet *Scripts* de WME) explique dans la console pourquoi chaque segment est ou n'est pas touché.

## Utilisation

1. Dessinez ou importez des segments, ou sélectionnez ceux à traiter.
2. Choisissez les actions lancées par **Nettoyer** dans l'onglet *Scripts* de WME, ou cliquez sur le bouton d'une seule action.
3. Vérifiez le résumé, puis cliquez sur **Appliquer**.
4. Vérifiez le résultat, puis enregistrez dans WME.

## Limitations

- Il est impossible de connecter deux nœuds superposés : le SDK WME n'a aucune méthode qui fusionne réellement deux nœuds.
- Le réalignement sur les traces GPS dépend du trafic enregistré par Waze, et les traces ne sont précises qu'à un ou deux mètres.

## Liens

- Code source et signalements : <https://github.com/kpouer/WME-Goldfish>
- Licence : MIT
